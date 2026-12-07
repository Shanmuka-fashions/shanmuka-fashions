/**
 * Automated Verification Suite for Women's Dresses & Saree Boutique Expansion
 * Run with: node scripts/test_women_dresses.js
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

// Mock minimal browser globals before importing modules
const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; },
  clear: () => { Object.keys(store).forEach(k => delete store[k]); }
};
global.window = global;
global.document = {
  getElementById: () => null,
  querySelectorAll: () => [],
  createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} } })
};

const SFBarcode = require('./sf_barcode.js');
global.SFBarcode = SFBarcode;
const SFDatabase = require('./sf_database.js');
global.SFDatabase = SFDatabase;
const SFSupabase = require('./sf_supabase.js');
global.SFSupabase = SFSupabase;
const SFAdmin = require('./sf_admin.js');

console.log('=== Testing Women\'s Dresses & Boutique Merchandising Suite ===');

// 1. Verify all 6 generated dress collection images exist on disk
const rootDir = path.resolve(__dirname, '..');
const expectedDressImages = [
  'assets/collections/kurtis-sets.jpg',
  'assets/collections/anarkali-gowns.jpg',
  'assets/collections/lehengas-voni.jpg',
  'assets/collections/salwar-suits.jpg',
  'assets/collections/dress-materials.jpg',
  'assets/collections/coord-sets.jpg'
];
expectedDressImages.forEach(rel => {
  const full = path.join(rootDir, rel);
  assert(fs.existsSync(full), `Missing dress collection image: ${rel}`);
  assert(fs.statSync(full).size > 100000, `Image looks empty/corrupt: ${rel}`);
});
console.log('✓ 1. All 6 editorial women\'s dress collection images exist (>100KB each).');

// 2. Verify SFBarcode dress SKU prefixes & sticker rendering
const dressCatChecks = [
  ['Kurtis & Sets', 'SF-KRT-', '07'],
  ['Anarkalis & Gowns', 'SF-ANK-', '08'],
  ['Lehengas & Langa Voni', 'SF-LHG-', '09'],
  ['Salwar Suits', 'SF-SLW-', '10'],
  ['Dress Materials', 'SF-DRM-', '11'],
  ['Co-ord Sets', 'SF-CRD-', '12']
];
dressCatChecks.forEach(([cat, skuPrefix, code]) => {
  const sku = SFBarcode.generateUniqueSKU(cat, []);
  assert(sku.startsWith(skuPrefix), `Expected SKU ${sku} for ${cat} to start with ${skuPrefix}`);
  const bc = SFBarcode.generateUniqueBarcode(cat, []);
  assert(new RegExp(`^SF\\d{2}${code}\\d{4}$`).test(bc), `Expected barcode ${bc} for ${cat} to match SFYY${code}NNNN`);
});
const dressSticker = SFBarcode.renderStickerHTML({
  name: 'Jaipur Block-Print Chanderi Kurti Set',
  sku: 'SF-KRT-001',
  barcode: 'SF26070001',
  category: 'Kurtis & Sets',
  sizes: ['S', 'M', 'L', 'XL'],
  price: 2850,
  old: 3499
});
assert(dressSticker.includes('S/M/L/XL'), 'Barcode sticker should display available dress sizes');
console.log('✓ 2. Dress SKU prefixes, Code128 barcodes, and sized barcode stickers verified.');

// 3. Verify CLEAN_SEED remains 0 mock products and CRUD handles dress sizes cleanly
SFDatabase.resetToDemoData('Dress Test Runner');
assert.strictEqual(SFDatabase.getProducts().length, 0, 'Zero mock fallback rule violated: reset DB must have 0 products');

const createdDress = SFDatabase.saveProduct({
  name: 'Royal Rose Kalidar Anarkali Gown',
  category: 'Anarkalis & Gowns',
  price: 7850,
  old: 9499,
  purchase_cost: 4600,
  stock_qty: 6,
  fabric: 'Pure Georgette',
  color: 'Rosewood & Champagne Gold',
  occasion: 'Sangeet & Reception',
  sizes: ['S', 'M', 'L', 'XL', 'XXL']
});
assert(createdDress && createdDress.id, 'Failed to create dress product');
assert.strictEqual(createdDress.product_type, 'DRESS');
assert(createdDress.sku.startsWith('SF-ANK-'), `Unexpected SKU: ${createdDress.sku}`);
assert.deepStrictEqual(createdDress.sizes, ['S', 'M', 'L', 'XL', 'XXL']);

const updatedMaterial = SFDatabase.saveProduct({
  name: 'Pastel Mint Chanderi Unstitched Suit Set',
  category: 'Dress Materials',
  price: 3250,
  stock_qty: 4,
  fabric: 'Handloom Chanderi',
  color: 'Mint & Gold',
  sizes: ['Free Size (Unstitched)']
});
assert.strictEqual(updatedMaterial.product_type, 'DRESS');
assert(updatedMaterial.sku.startsWith('SF-DRM-'), `Unexpected SKU: ${updatedMaterial.sku}`);
assert.deepStrictEqual(updatedMaterial.sizes, ['Free Size (Unstitched)']);
console.log('✓ 3. Clean DB seed (0 mock items) and Dress CRUD with sizes verified.');

// 4. Verify POS Sale Transaction preserves selected Dress size and deducts stock
const saleOrder = SFDatabase.processSaleTransaction({
  channel: 'POS',
  customer_name: 'Lakshmi Devi',
  customer_phone: '9848011223',
  items: [{ product_id: createdDress.id, sku: createdDress.sku, name: createdDress.name, price: 7850, qty: 1, size: 'L' }],
  payment_method: 'UPI',
  payment_status: 'PAID',
  discount: 0
});
assert(saleOrder && saleOrder.id && saleOrder.id.startsWith('POS-'), 'POS dress sale failed');
assert.strictEqual(saleOrder.items[0].size, 'L', 'Order item size should persist as L');
assert.strictEqual(SFDatabase.getProduct(createdDress.id).stock_qty, 5, 'Stock should decrement from 6 to 5');
console.log('✓ 4. POS checkout with Dress size (L) and stock decrement verified.');

// 5. Verify Supabase schema-safe payload mapping & syncWithCloud dress rehydration
(async () => {
  let capturedBody = null;
  const origGetClient = SFSupabase.getClient;
  SFSupabase.getClient = () => ({
    from: () => ({
      upsert: (payload) => {
        capturedBody = payload;
        return { select: async () => ({ data: [payload], error: null }) };
      }
    })
  });

  await SFSupabase.saveProductToCloud(createdDress);
  SFSupabase.getClient = origGetClient;
  assert(capturedBody, 'saveProductToCloud should send a payload');
  assert.strictEqual(capturedBody.product_type, undefined, 'Must not send unmigrated product_type column to remote Supabase');
  assert.strictEqual(capturedBody.sizes, undefined, 'Must not send unmigrated sizes column to remote Supabase');
  assert.strictEqual(capturedBody.saree_length, 'Sizes: S, M, L, XL, XXL', 'Dress sizes must serialize safely into saree_length');

  // Mock cloud fetch returning a Dress row stored in Supabase format
  SFSupabase.fetchProducts = async () => ([
    {
      id: 777,
      sku: 'SF-CRD-007',
      barcode: '8905501120007',
      name: 'Ivory Zardosi Organza Co-ord Set',
      category: 'Co-ord Sets',
      collection: 'Cocktail Edit',
      price: 5400,
      old: 6500,
      purchase_cost: 3100,
      stock_qty: 8,
      status: 'Active',
      fabric: 'Pure Silk Organza',
      saree_length: 'Sizes: XS, S, M, L',
      images: JSON.stringify(['assets/collections/coord-sets.jpg']),
      img: 'assets/collections/coord-sets.jpg'
    }
  ]);

  await SFDatabase.syncWithCloud();
  const synced = SFDatabase.getProducts();
  const rehydrated = synced.find(p => p.id === 777);
  assert(rehydrated, 'Cloud dress row missing after syncWithCloud');
  assert.strictEqual(rehydrated.product_type, 'DRESS');
  assert.deepStrictEqual(rehydrated.sizes, ['XS', 'S', 'M', 'L']);
  console.log('✓ 5. Supabase schema-safe dress serialization & cloud rehydration verified.');

  // 6. Verify storefront index.html and admin exports
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  ['DRESS_CATEGORY_LIST', 'isDressProduct', 'getProductSizes', 'sfSizeGuideModal', 'openBoutiqueSizeGuide', 'assets/collections/kurtis-sets.jpg', 'assets/collections/lehengas-voni.jpg'].forEach(token => {
    assert(indexHtml.includes(token), `index.html missing expected dress token: ${token}`);
  });
  assert.strictEqual(typeof SFAdmin.handleModalProductTypeChange, 'function', 'SFAdmin.handleModalProductTypeChange must be exported');
  assert.strictEqual(typeof SFAdmin.updatePOSItemSize, 'function', 'SFAdmin.updatePOSItemSize must be exported');

  console.log('✓ 6. Storefront index.html & SFAdmin dress exports verified.');
  console.log('\nALL WOMEN\'S DRESSES VERIFICATION CHECKS PASSED ✅');
})().catch(err => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
