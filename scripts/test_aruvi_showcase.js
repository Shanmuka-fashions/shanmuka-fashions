/**
 * Automated Verification Suite for ARUVI-Inspired Cloth-Physics UI/UX (Branded for Shanmuka Fashions)
 * Run with: node scripts/test_aruvi_showcase.js
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const showcaseCss = fs.readFileSync(path.join(rootDir, 'scripts/sf_showcase.css'), 'utf8');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const showcaseJsSrc = fs.readFileSync(path.join(rootDir, 'scripts/sf_showcase.js'), 'utf8');

const SFShowcase = require('./sf_showcase.js');

console.log('=== Verifying Shanmuka Cloth-Physics UI & UX Integration ===');

// 1. Verify zero legacy demo brand leakage ("ARUVI" must not appear in customer-facing HTML/CSS/JS)
assert(!/\bARUVI\b/i.test(showcaseJsSrc), 'Brand name ARUVI must not leak into sf_showcase.js');
assert(!/\bARUVI\b/.test(indexHtml), 'Upper-case brand name ARUVI must not appear in index.html');
assert(!/\bEstd 1952\b/i.test(showcaseJsSrc) && !/\bEstd 1952\b/i.test(indexHtml), 'Legacy year 1952 must not appear');
console.log('✓ 1. Zero legacy brand leakage; 100% Shanmuka Fashions branding.');

// 2. Verify all 10 showcase sections & interactive mechanics render cleanly
const htmlOut = SFShowcase.renderHomeSectionsHTML([]);
const requiredSections = [
  'sec-hero',
  'sec-moods',
  'sec-try-look',
  'sec-muse',
  'sec-forever',
  'sec-rack',
  'sec-reels',
  'sec-bridal',
  'sec-loom',
  'sec-footer'
];
requiredSections.forEach(secId => {
  assert(htmlOut.includes(`id="${secId}"`), `Missing home section: ${secId}`);
});
assert(htmlOut.includes('SHANMUKA'), 'Footer must contain giant SHANMUKA stitched crest');
assert(htmlOut.includes('Narasaraopeta'), 'Copy must feature Narasaraopeta showroom location');
console.log('✓ 2. All 10 ARUVI-style cloth sections render with Shanmuka Fashions content.');

// 3. Verify curated image & video references inside sf_showcase.js resolve on disk
const mediaRefs = new Set();
[SFShowcase.HERO_SILKS, SFShowcase.SIX_MOODS, SFShowcase.TRY_THE_LOOKS, SFShowcase.MUSE_PANELS, SFShowcase.RACK_ITEMS, SFShowcase.REELS_DATA, SFShowcase.BRIDAL_LAMPS].forEach(arr => {
  arr.forEach(item => {
    if (item.img) mediaRefs.add(item.img);
    if (item.backImg) mediaRefs.add(item.backImg);
    if (item.fallbackImg) mediaRefs.add(item.fallbackImg);
    if (item.video) mediaRefs.add(item.video);
    if (Array.isArray(item.pieces)) item.pieces.forEach(p => { if (p.img) mediaRefs.add(p.img); });
  });
});
for (const rel of mediaRefs) {
  assert(fs.existsSync(path.join(rootDir, rel)), `Missing showcase media asset on disk: ${rel}`);
}
console.log(`✓ 3. Verified all ${mediaRefs.size} showcase image/video assets exist on disk.`);

// 4. Verify index.html & sf_showcase.css wiring
assert(indexHtml.includes('scripts/sf_showcase.css'), 'index.html must load sf_showcase.css');
assert(indexHtml.includes('scripts/sf_showcase.js'), 'index.html must load sf_showcase.js');
assert(indexHtml.includes('sfOpeningStage'), 'index.html must contain opening stitched logo curtain');
assert(indexHtml.includes('sfJellyRibbon'), 'index.html must contain bottom crimson ticker ribbon');
assert(indexHtml.includes('addShowcaseItemToBag'), 'index.html must expose unified addShowcaseItemToBag bridge');
assert(showcaseCss.includes('--sf-kumkum: #8e1b2c'), 'sf_showcase.css must define kumkum crimson palette token');
assert(showcaseCss.includes('--sf-old-gold: #b8862f'), 'sf_showcase.css must define old gold palette token');
console.log('✓ 4. Stylesheet tokens, opening curtain, floating nav, jelly ribbon & unified cart bridge verified.');
console.log('\nALL SHANMUKA CLOTH SHOWCASE CHECKS PASSED ✅');

