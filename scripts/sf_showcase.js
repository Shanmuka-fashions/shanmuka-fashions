/* ==========================================================================
   SHANMUKA FASHIONS — INTERACTIVE CLOTH-PHYSICS SHOWCASE ENGINE
   Implements the 10-scene cloth-physics saree & boutique experience:
   Opening Stitched Crest -> Floating Pill Nav -> 8 Hanging Silks Hero ->
   6 Moods Temple Arches -> Try the Look -> One Endless Saree ->
   Forever Drape Arc -> Swinging Rack -> Silk in Motion Reels ->
   Bridal Temple Lamps -> Interactive Loom -> Last Silk Footer & Jelly Ribbon
   ========================================================================== */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SFShowcase = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const HERO_SILKS = [
    {
      id: 'sh-hero-1',
      name: 'Magenta Shot Kanchipuram',
      subtitle: 'Dual-thread shot silk, magenta warp on royal violet weft',
      category: 'Kanchipuram',
      price: 29800,
      warp: '#a30f5a',
      weft: '#4f1278',
      zari: '#e4b85b',
      img: 'assets/hero-model-transparent.png',
      fallbackImg: 'assets/collections/kanchipuram-silk.jpeg'
    },
    {
      id: 'sh-hero-2',
      name: 'Vermillion Kumkum Bridal',
      subtitle: 'Pure mulberry silk with antique gold korvai temple border',
      category: 'Bridal',
      price: 38700,
      warp: '#981122',
      weft: '#4e0811',
      zari: '#e7bd63',
      img: 'assets/collections/bridal-crimson.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-3',
      name: 'Marigold Sunrise Kanjivaram',
      subtitle: 'Saffron gold warp woven with antique rudraksha motifs',
      category: 'Kanchipuram',
      price: 24600,
      warp: '#d97816',
      weft: '#7c2b0a',
      zari: '#f2cd72',
      img: 'assets/collections/festive-silk.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-4',
      name: 'Peacock Mayil Silk',
      subtitle: 'Deep teal peacock shot silk with silver-core gold zari',
      category: 'Banarasi',
      price: 27400,
      warp: '#0e6d6c',
      weft: '#093447',
      zari: '#e5bc64',
      img: 'assets/collections/banarasi-heritage.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-5',
      name: 'Emerald Zari Kadwa',
      subtitle: 'Forest emerald handloom silk bordered in temple spires',
      category: 'Silk',
      price: 26200,
      warp: '#17663d',
      weft: '#0b381f',
      zari: '#e8c26b',
      img: 'assets/collections/handloom-cotton.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-6',
      name: 'Rani Pink Anarkali Edit',
      subtitle: 'Boutique kalidar silk-chanderi ensemble with gota zari',
      category: 'Anarkalis & Gowns',
      product_type: 'DRESS',
      sizes: ['S', 'M', 'L', 'XL'],
      price: 16900,
      warp: '#b6195d',
      weft: '#5e0a31',
      zari: '#f0c76e',
      img: 'assets/collections/anarkali-gowns.jpg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-7',
      name: 'Neelambari Royal Indigo',
      subtitle: 'Sapphire midnight silk woven with celestial chakram',
      category: 'Designer',
      price: 31500,
      warp: '#1b317d',
      weft: '#0d1742',
      zari: '#e6bd65',
      img: 'assets/collections/designer-couture.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    },
    {
      id: 'sh-hero-8',
      name: 'Sandhanam Ivory Organza',
      subtitle: 'Champagne cream tussar tissue with subtle brushed gold',
      category: 'Organza',
      price: 19400,
      warp: '#c8a66e',
      weft: '#846535',
      zari: '#f7db94',
      img: 'assets/collections/floral-organza.jpeg',
      fallbackImg: 'assets/hero-model-transparent.png'
    }
  ];

  const SIX_MOODS = [
    {
      id: 'wedding',
      title: 'Wedding Edit',
      caption: 'Heirloom reds & sacred rituals',
      slug: 'bridal',
      curtainColor: '#981527',
      curtainShade: '#4a0812',
      img: 'assets/collections/bridal-crimson.jpeg'
    },
    {
      id: 'kanchipuram',
      title: 'Kanchipuram Icons',
      caption: 'Korvai silk & temple zari',
      slug: 'kanchipuram',
      curtainColor: '#0e7473',
      curtainShade: '#063d42',
      img: 'assets/collections/kanchipuram-silk.jpeg'
    },
    {
      id: 'banarasi',
      title: 'Banarasi Heirlooms',
      caption: 'Kadwa floral jaal weaves',
      slug: 'banarasi',
      curtainColor: '#6f167a',
      curtainShade: '#390840',
      img: 'assets/collections/banarasi-heritage.jpeg'
    },
    {
      id: 'festive',
      title: 'Festive Radiance',
      caption: 'Marigold, lamplight & grace',
      slug: 'silk',
      curtainColor: '#cc6f12',
      curtainShade: '#693204',
      img: 'assets/collections/festive-silk.jpeg'
    },
    {
      id: 'dresses',
      title: "Women's Couture",
      caption: 'Kurtis, Anarkalis & Langa Voni',
      slug: 'anarkalis',
      curtainColor: '#196f3d',
      curtainShade: '#0b381d',
      img: 'assets/collections/anarkali-gowns.jpg'
    },
    {
      id: 'bridal-elan',
      title: 'Bridal Élan',
      caption: 'Lehengas, vows & celebrations',
      slug: 'lehengas',
      curtainColor: '#b31a4b',
      curtainShade: '#540a21',
      img: 'assets/collections/lehengas-voni.jpg'
    }
  ];

  const TRY_THE_LOOKS = [
    {
      id: 'look-1',
      name: 'Turquoise Tide Kanjivaram',
      img: 'assets/collections/kanchipuram-silk.jpeg',
      pieces: [
        { name: 'Turquoise Kanchipuram Silk', price: 24600, img: 'assets/collections/kanchipuram-silk.jpeg', focus: [50, 58] },
        { name: 'Coral Rose Embroidered Blouse', price: 3900, img: 'assets/collections/designer-couture.jpeg', focus: [50, 28] },
        { name: 'Temple Pearl Choker', price: 8800, img: 'assets/collections/bridal-crimson.jpeg', focus: [50, 20] },
        { name: 'Kemp Stone Jhumka Pair', price: 4900, img: 'assets/collections/festive-silk.jpeg', focus: [42, 16] },
        { name: 'Antique Gold Bangles Set', price: 3400, img: 'assets/collections/banarasi-heritage.jpeg', focus: [62, 46] },
        { name: 'Lakshmi Coin Ottiyanam', price: 10400, img: 'assets/collections/lehengas-voni.jpg', focus: [50, 44] }
      ]
    },
    {
      id: 'look-2',
      name: 'Vermillion Muhurtham Edit',
      img: 'assets/collections/bridal-crimson.jpeg',
      pieces: [
        { name: 'Bridal Kumkum Silk Saree', price: 38700, img: 'assets/collections/bridal-crimson.jpeg', focus: [50, 62] },
        { name: 'Maggam Zardosi Blouse', price: 5400, img: 'assets/collections/designer-couture.jpeg', focus: [50, 30] },
        { name: 'Manga Mala Haram', price: 11200, img: 'assets/collections/festive-silk.jpeg', focus: [50, 22] },
        { name: 'Bridal Chandbali Drops', price: 4600, img: 'assets/collections/tussar-chanderi.jpeg', focus: [43, 15] },
        { name: 'Kundan Bangle Stack', price: 4100, img: 'assets/collections/kanchipuram-silk.jpeg', focus: [60, 45] },
        { name: 'Gilded Vanki & Waist Belt', price: 9600, img: 'assets/collections/lehengas-voni.jpg', focus: [50, 42] }
      ]
    },
    {
      id: 'look-3',
      name: 'Rosewood Kalidar Anarkali',
      img: 'assets/collections/anarkali-gowns.jpg',
      pieces: [
        { name: 'Kalidar Anarkali Ensemble', price: 14800, img: 'assets/collections/anarkali-gowns.jpg', focus: [50, 56] },
        { name: 'Chanderi Scalloped Dupatta', price: 3200, img: 'assets/collections/floral-organza.jpeg', focus: [48, 35] },
        { name: 'Polki Jadau Choker', price: 7900, img: 'assets/collections/salwar-suits.jpg', focus: [50, 20] },
        { name: 'Pearl Chaand Earrings', price: 3600, img: 'assets/collections/kurtis-sets.jpg', focus: [40, 14] },
        { name: 'Hammered Brass Kadas', price: 2400, img: 'assets/collections/coord-sets.jpg', focus: [60, 48] },
        { name: 'Embroidered Potli Clutch', price: 2900, img: 'assets/collections/dress-materials.jpg', focus: [64, 58] }
      ]
    },
    {
      id: 'look-4',
      name: 'Narasaraopeta Langa Voni',
      img: 'assets/collections/lehengas-voni.jpg',
      pieces: [
        { name: 'Pattu Half-Saree & Lehenga', price: 22400, img: 'assets/collections/lehengas-voni.jpg', focus: [50, 55] },
        { name: 'Zari Puffed Sleeve Blouse', price: 3800, img: 'assets/collections/festive-silk.jpeg', focus: [50, 28] },
        { name: 'Guttapusalu Pearl Necklace', price: 9200, img: 'assets/collections/bridal-crimson.jpeg', focus: [50, 21] },
        { name: 'Peacock Stone Jhumkas', price: 4200, img: 'assets/collections/kanchipuram-silk.jpeg', focus: [42, 16] },
        { name: 'Lacquer Gold Bangles', price: 2800, img: 'assets/collections/banarasi-heritage.jpeg', focus: [62, 48] },
        { name: 'Antique Temple Oddiyanam', price: 8600, img: 'assets/collections/designer-couture.jpeg', focus: [50, 44] }
      ]
    },
    {
      id: 'look-5',
      name: 'Banarasi Twilight Drape',
      img: 'assets/collections/banarasi-heritage.jpeg',
      pieces: [
        { name: 'Kadwa Banarasi Silk', price: 28500, img: 'assets/collections/banarasi-heritage.jpeg', focus: [50, 58] },
        { name: 'Brocade Boat-Neck Blouse', price: 4100, img: 'assets/collections/tussar-chanderi.jpeg', focus: [50, 27] },
        { name: 'Meenakari Gold Choker', price: 8400, img: 'assets/collections/festive-silk.jpeg', focus: [50, 20] },
        { name: 'Filigree Pearl Drops', price: 3700, img: 'assets/collections/floral-organza.jpeg', focus: [42, 15] },
        { name: 'Katan Gold Kadas', price: 3900, img: 'assets/collections/designer-couture.jpeg', focus: [62, 46] },
        { name: 'Resham Clutch Bag', price: 3100, img: 'assets/collections/salwar-suits.jpg', focus: [65, 62] }
      ]
    },
    {
      id: 'look-6',
      name: 'Jaipur Kurti & Palazzo Edit',
      img: 'assets/collections/kurtis-sets.jpg',
      pieces: [
        { name: 'Chanderi Block Kurti Set', price: 4600, img: 'assets/collections/kurtis-sets.jpg', focus: [50, 52] },
        { name: 'Handwoven Silk Dupatta', price: 2200, img: 'assets/collections/dress-materials.jpg', focus: [48, 36] },
        { name: 'Silver Oxidised Hasli', price: 2900, img: 'assets/collections/handloom-cotton.jpeg', focus: [50, 21] },
        { name: 'Afghani Mirror Jhumkas', price: 1800, img: 'assets/collections/coord-sets.jpg', focus: [42, 16] },
        { name: 'Engraved Silver Kadas', price: 1600, img: 'assets/collections/salwar-suits.jpg', focus: [62, 46] },
        { name: 'Embroidered Mojaris', price: 2400, img: 'assets/collections/anarkali-gowns.jpg', focus: [50, 86] }
      ]
    },
    {
      id: 'look-7',
      name: 'Sandhanam Organza Cocktail',
      img: 'assets/collections/floral-organza.jpeg',
      pieces: [
        { name: 'Handpainted Floral Organza', price: 15900, img: 'assets/collections/floral-organza.jpeg', focus: [50, 56] },
        { name: 'Raw Silk Pearl Halter', price: 3600, img: 'assets/collections/coord-sets.jpg', focus: [50, 26] },
        { name: 'Baroque Pearl Collar', price: 6200, img: 'assets/collections/tussar-chanderi.jpeg', focus: [50, 19] },
        { name: 'Dewdrop Studs', price: 2600, img: 'assets/collections/kurtis-sets.jpg', focus: [43, 15] },
        { name: 'Sleek Gold Cuffs', price: 2900, img: 'assets/collections/designer-couture.jpeg', focus: [60, 47] },
        { name: 'Shimmer Zari Belt', price: 3200, img: 'assets/collections/festive-silk.jpeg', focus: [50, 44] }
      ]
    },
    {
      id: 'look-8',
      name: 'Ivory Zardosi Co-ord Set',
      img: 'assets/collections/coord-sets.jpg',
      pieces: [
        { name: 'Tailored Silk Co-ord Set', price: 7800, img: 'assets/collections/coord-sets.jpg', focus: [50, 54] },
        { name: 'Structured Zari Cape', price: 3400, img: 'assets/collections/designer-couture.jpeg', focus: [50, 32] },
        { name: 'Sculpted Brass Neckpiece', price: 4200, img: 'assets/collections/tussar-chanderi.jpeg', focus: [50, 20] },
        { name: 'Minimalist Gold Hoops', price: 2100, img: 'assets/collections/salwar-suits.jpg', focus: [42, 16] },
        { name: 'Twin Gold Bangle Pair', price: 2500, img: 'assets/collections/festive-silk.jpeg', focus: [62, 46] },
        { name: 'Satin Box Clutch', price: 3300, img: 'assets/collections/bridal-crimson.jpeg', focus: [64, 58] }
      ]
    }
  ];

  const MUSE_PANELS = [
    { id: 'ms-1', name: 'Wine Georgette Flight', fabric: 'Pure Georgette Silk', price: 34800, img: 'assets/collections/designer-couture.jpeg' },
    { id: 'ms-2', name: 'Kanchipuram Temple Crimson', fabric: 'Pure Korvai Silk', price: 38900, img: 'assets/collections/bridal-crimson.jpeg' },
    { id: 'ms-3', name: 'Banarasi Twilight Kadwa', fabric: 'Katan Mulberry Silk', price: 31200, img: 'assets/collections/banarasi-heritage.jpeg' },
    { id: 'ms-4', name: 'Saffron Marigold Weave', fabric: 'Festive Kanchipuram', price: 24900, img: 'assets/collections/festive-silk.jpeg' },
    { id: 'ms-5', name: 'Rosewood Anarkali Muse', fabric: 'Pure Silk Chanderi', price: 14800, img: 'assets/collections/anarkali-gowns.jpg' },
    { id: 'ms-6', name: 'Mayil Peacock Blue', fabric: 'Shot Silk Handloom', price: 27400, img: 'assets/collections/kanchipuram-silk.jpeg' },
    { id: 'ms-7', name: 'Langa Voni Heirloom', fabric: 'Kanchipuram Bridal', price: 22400, img: 'assets/collections/lehengas-voni.jpg' },
    { id: 'ms-8', name: 'Pastel Organza Bloom', fabric: 'Handpainted Organza', price: 15900, img: 'assets/collections/floral-organza.jpeg' },
    { id: 'ms-9', name: 'Tussar Temple Checks', fabric: 'Artisan Handloom', price: 18500, img: 'assets/collections/tussar-chanderi.jpeg' },
    { id: 'ms-10', name: 'Royal Co-ord Silhouette', fabric: 'Boutique Crepe Silk', price: 7800, img: 'assets/collections/coord-sets.jpg' }
  ];

  const RACK_ITEMS = [
    { id: 'rk-1', type: 'Silk Sarees', name: 'Koorai Madras Checks Silk', price: 16900, img: 'assets/collections/tussar-chanderi.jpeg', backImg: 'assets/kanchipuram-loom.jpg', color: '#8f3926', border: '#d9b055', sizes: ['Free Size (6.3m + Blouse)'] },
    { id: 'rk-2', type: 'Silk Sarees', name: 'Royal Blue Korvai Kanchipuram', price: 28400, img: 'assets/collections/kanchipuram-silk.jpeg', backImg: 'assets/golden-silk-saree-clean.jpg', color: '#14338f', border: '#e3b859', sizes: ['Free Size (6.3m + Blouse)'] },
    { id: 'rk-3', type: 'Silk Sarees', name: 'Ivory Butta Katan Silk', price: 21500, img: 'assets/collections/floral-organza.jpeg', backImg: 'assets/handloom-weaving.jpg', color: '#e9decb', border: '#b8862f', sizes: ['Free Size (6.3m + Blouse)'] },
    { id: 'rk-4', type: 'Women\'s Dresses', name: 'Kalidar Festive Anarkali', price: 12900, img: 'assets/collections/anarkali-gowns.jpg', backImg: 'assets/collections/salwar-suits.jpg', color: '#9e1945', border: '#ecc46a', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    { id: 'rk-5', type: 'Lehengas & Voni', name: 'Guntur Zari Langa Voni', price: 22400, img: 'assets/collections/lehengas-voni.jpg', backImg: 'assets/collections/bridal-crimson.jpeg', color: '#a8134f', border: '#eab959', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'rk-6', type: 'Kurtis & Sets', name: 'Jaipur Chanderi Kurti Set', price: 4200, img: 'assets/collections/kurtis-sets.jpg', backImg: 'assets/collections/dress-materials.jpg', color: '#2b6a58', border: '#d4ab58', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 'rk-7', type: 'Silk Sarees', name: 'Gold Tissue Bridal Kanjivaram', price: 36900, img: 'assets/golden-silk-saree.jpg', backImg: 'assets/collections/festive-silk.jpeg', color: '#b78926', border: '#f4d57c', sizes: ['Free Size (6.3m + Blouse)'] },
    { id: 'rk-8', type: 'Women\'s Dresses', name: 'Pista Salwar Suit & Dupatta', price: 6800, img: 'assets/collections/salwar-suits.jpg', backImg: 'assets/collections/dress-materials.jpg', color: '#456f49', border: '#dfc06b', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'rk-9', type: 'Blouses', name: 'Maggam Temple Bridal Blouse', price: 4900, img: 'assets/collections/designer-couture.jpeg', backImg: 'assets/collections/bridal-crimson.jpeg', color: '#8e1b2c', border: '#e5bc63', sizes: ['34', '36', '38', '40', '42'] },
    { id: 'rk-10', type: 'Kurtis & Sets', name: 'Handloom Co-ord Tunic', price: 5400, img: 'assets/collections/coord-sets.jpg', backImg: 'assets/collections/kurtis-sets.jpg', color: '#7a2540', border: '#dfb35c', sizes: ['XS', 'S', 'M', 'L', 'XL'] }
  ];

  const REELS_DATA = [
    { id: 'rl-1', tag: 'GEORGETTE SILK', title: 'Galli Sindoor', loc: 'Narasaraopeta Lanes', duration: '0:38', price: 21500, img: 'assets/collections/bridal-crimson.jpeg', video: 'gemini_generated_video_e8550a2b.mp4' },
    { id: 'rl-2', tag: 'TISSUE KANJIVARAM', title: 'Ponni Gold Drape', loc: 'Kanchipuram Loom', duration: '0:16', price: 32900, img: 'assets/collections/festive-silk.jpeg', video: 'gemini_generated_video_e8550a2b.mp4' },
    { id: 'rl-3', tag: 'BOUTIQUE COUTURE', title: 'Marigold Mornings', loc: 'Showroom Edit', duration: '0:31', price: 14800, img: 'assets/collections/anarkali-gowns.jpg', video: 'gemini_generated_video_e8550a2b.mp4' },
    { id: 'rl-4', tag: 'BANARASI KATAN', title: 'Kaali Zari Grace', loc: 'Varanasi Brocade', duration: '0:17', price: 28400, img: 'assets/collections/banarasi-heritage.jpeg', video: 'gemini_generated_video_e8550a2b.mp4' },
    { id: 'rl-5', tag: 'LANGA VONI', title: 'Pachai Pattu Bride', loc: 'Muhurtham Edit', duration: '0:15', price: 24600, img: 'assets/collections/lehengas-voni.jpg', video: 'gemini_generated_video_e8550a2b.mp4' }
  ];

  const BRIDAL_LAMPS = [
    { id: 'br-1', name: 'Arakku Nischayam Silk', spec: 'Kanchipuram • Temple border', price: 38700, img: 'assets/collections/bridal-crimson.jpeg' },
    { id: 'br-2', name: 'Sindooram Zari Katan', spec: 'Banarasi • Meenakari Gold', price: 42500, img: 'assets/collections/banarasi-heritage.jpeg' },
    { id: 'br-3', name: 'Kumkum Pattu Langa Voni', spec: 'Half-Saree • Pure Silver Zari', price: 29400, img: 'assets/collections/lehengas-voni.jpg' },
    { id: 'br-4', name: 'Swarna Muhurtham Tissue', spec: 'Gold Tissue • 3-Ply Zari', price: 44200, img: 'assets/collections/festive-silk.jpeg' },
    { id: 'br-5', name: 'Mayil Peacock Reception', spec: 'Kanchipuram • Korvai Silk', price: 35800, img: 'assets/collections/kanchipuram-silk.jpeg' },
    { id: 'br-6', name: 'Chanderi Bridal Anarkali', spec: 'Sangeet • Hand Gota-Patti', price: 26900, img: 'assets/collections/anarkali-gowns.jpg' },
    { id: 'br-7', name: 'Maharani Designer Couture', spec: 'Atelier Edition • Hand Zardosi', price: 49900, img: 'assets/collections/designer-couture.jpeg' }
  ];

  const LOOM_SILKS = [
    { id: 'lm-1', name: 'Koorai Rani Checks', color: '#8f1b4d', accent: '#d8ab4c', price: 11800 },
    { id: 'lm-2', name: 'Neelambari Royal Blue', color: '#173799', accent: '#e5be62', price: 12400 },
    { id: 'lm-3', name: 'Sandhanam Ivory Cream', color: '#dfd1b8', accent: '#b38328', price: 10900 },
    { id: 'lm-4', name: 'Koorai Madras Checks', color: '#7a3f28', accent: '#e2b65c', price: 11100 },
    { id: 'lm-5', name: 'Magenta Shot Violet', color: '#a0135f', accent: '#efc46c', price: 13200 },
    { id: 'lm-6', name: 'Swarna Antique Gold', color: '#b48729', accent: '#ffe18c', price: 14500 },
    { id: 'lm-7', name: 'Haridra Turmeric Stripe', color: '#b68e23', accent: '#521520', price: 11200 },
    { id: 'lm-8', name: 'Marakatham Temple Green', color: '#155c3c', accent: '#e6be64', price: 12800 },
    { id: 'lm-9', name: 'Kunkuma Festive Pink', color: '#c41856', accent: '#f3ca72', price: 12000 }
  ];

  // Runtime state
  const state = {
    mounted: false,
    heroIdx: 0,
    prevHeroIdx: 0,
    heroFoldProgress: 1,
    activeMoodIdx: 3,
    lookIdx: 3,
    lookFocusedPiece: -1,
    museOffset: 0,
    museDragging: false,
    museLastX: 0,
    arcCat: 'All',
    arcColor: 'All',
    arcPrice: 'All',
    arcOffset: 0,
    rackFilter: 'All pieces',
    rackHoverX: -1,
    rackSelected: null,
    rackShowBack: false,
    rackSelectedSize: '',
    reelIdx: 2,
    reelPlaying: true,
    reelOpenIdx: -1,
    bridalLit: new Set([0, 1, 2, 3, 4]),
    bridalActiveIdx: 0,
    pointerX: 0.5,
    pointerY: 0.5,
    loomBorderIdx: 0,
    loomBodyIdx: 3,
    loomPalluIdx: null,
    loomRows: [],
    loomShuttleX: 0.15,
    loomLifted: false,
    rafId: null,
    tick: 0
  };

  let scrollHandlerAttached = false;
  let openingDismissed = false;

  function formatINR(n) {
    return '₹' + (Number(n) || 0).toLocaleString('en-IN');
  }

  function hexToRgb(hex) {
    const clean = (hex || '#8e1b2c').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function mixRgb(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * k),
      Math.round(c1[1] + (c2[1] - c1[1]) * k),
      Math.round(c1[2] + (c2[2] - c1[2]) * k)
    ];
  }

  // Shared two-thread silk & gold zari canvas painter (Pseudocode 4)
  function paintSilkField(ctx, w, h, warpHex, weftHex, zariHex, t, pointerX, foldProgress, prevWarpHex, prevWeftHex) {
    const cWarp = hexToRgb(warpHex);
    const cWeft = hexToRgb(weftHex);
    const prevWarp = prevWarpHex ? hexToRgb(prevWarpHex) : cWarp;
    const prevWeft = prevWeftHex ? hexToRgb(prevWeftHex) : cWeft;
    const foldX = Math.max(0, Math.min(1, foldProgress)) * w;

    // 1. Base silk gradient columns simulating realistic cloth waves & two-thread shot sheen
    const stripW = 10;
    for (let x = 0; x < w; x += stripW) {
      const u = x / w;
      const isNewSide = x <= foldX;
      const activeWarp = isNewSide ? cWarp : prevWarp;
      const activeWeft = isNewSide ? cWeft : prevWeft;

      const wave =
        Math.sin(u * 13 + t * 0.8 + pointerX * 2.4) * 0.45 +
        Math.sin(u * 27 - t * 0.5) * 0.25 +
        Math.cos(u * 7 + t * 0.35) * 0.3;

      // Shot silk effect: fold flank turns towards weft color, crest towards warp color
      const slopeMix = Math.max(0, Math.min(1, 0.5 + wave * 0.52));
      const base = mixRgb(activeWarp, activeWeft, slopeMix);

      // Stripe silk specular sheen across threads (never round spotlight)
      const sheenBand = Math.pow(Math.max(0, Math.cos((u * 11 + t * 0.45 - pointerX * 1.1) * Math.PI)), 6);
      // Deep shadow near rolling cloth fold transition
      const distFold = foldProgress < 0.999 ? Math.abs(x - foldX) : 9999;
      const foldCrest = distFold < 70 ? Math.cos((distFold / 70) * (Math.PI / 2)) * 38 : 0;

      const r = Math.min(255, Math.max(0, Math.round(base[0] + sheenBand * 78 - foldCrest * 0.5)));
      const g = Math.min(255, Math.max(0, Math.round(base[1] + sheenBand * 56 - foldCrest * 0.5)));
      const b = Math.min(255, Math.max(0, Math.round(base[2] + sheenBand * 64 - foldCrest * 0.5)));

      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, 0, stripW + 1, h);
    }

    // 2. Subtle silk cross-weave grain
    ctx.fillStyle = 'rgba(255, 244, 214, 0.035)';
    for (let y = 0; y < h; y += 6) {
      ctx.fillRect(0, y, w, 1);
    }

    // 3. Woven gold temple border along bottom with metallic specular highlights
    const borderTop = h - 78;
    const zariGrad = ctx.createLinearGradient(0, borderTop, 0, h);
    zariGrad.addColorStop(0, 'rgba(184, 134, 47, 0.1)');
    zariGrad.addColorStop(0.18, zariHex);
    zariGrad.addColorStop(0.55, '#9d6c16');
    zariGrad.addColorStop(1, '#3b2407');
    ctx.fillStyle = zariGrad;
    ctx.fillRect(0, borderTop, w, 78);

    // Temple spires (korvai triangles) catching light
    ctx.fillStyle = zariHex;
    const spireW = 28;
    for (let x = 0; x < w + spireW; x += spireW) {
      ctx.beginPath();
      ctx.moveTo(x, borderTop + 4);
      ctx.lineTo(x + spireW / 2, borderTop - 16);
      ctx.lineTo(x + spireW, borderTop + 4);
      ctx.closePath();
      ctx.fill();
    }

    // Scattered woven gold paisley & chakra motifs
    ctx.save();
    for (let i = 0; i < 12; i++) {
      const mx = ((i * 197 + 80) % Math.max(300, w - 80)) + Math.sin(t + i) * 5;
      const my = ((i * 131 + 110) % Math.max(200, borderTop - 120));
      const shine = 0.25 + 0.45 * Math.pow(Math.max(0, Math.sin(mx / w * 8 + t + pointerX)), 2);
      ctx.fillStyle = `rgba(232, 190, 98, ${shine.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(mx, my, 12, 18, 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Unified Bag / Wishlist Bridge to Shanmuka Fashions Storefront
  function dispatchAddToBag(item) {
    if (!item) return;
    if (typeof window !== 'undefined' && typeof window.addShowcaseItemToBag === 'function') {
      window.addShowcaseItemToBag(item);
      return;
    }
    if (typeof window !== 'undefined' && typeof window.addToCart === 'function' && item.dbId) {
      window.addToCart(item.dbId, 1, item.size || '');
    }
  }

  function dispatchToggleWishlist(item) {
    if (!item) return;
    if (typeof window !== 'undefined' && typeof window.toggleShowcaseWishlist === 'function') {
      window.toggleShowcaseWishlist(item);
    }
  }

  // ── OPENING CURTAIN CONTROLLER ──
  function runOpeningSequence() {
    if (typeof document === 'undefined') return;
    const stage = document.getElementById('sfOpeningStage');
    if (!stage) return;

    const alreadyPlayed = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('sf_opening_done') === '1';
    if (alreadyPlayed || openingDismissed) {
      stage.classList.add('is-hidden');
      return;
    }

    if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('sf_opening_done', '1');

    // Paint the falling silk curtain inside opening
    const c = document.getElementById('sfOpeningSilkCanvas');
    if (c && c.getContext) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = (window.innerWidth || 1280) * dpr;
      c.height = (window.innerHeight || 800) * dpr;
      const ctx = c.getContext('2d');
      ctx.scale(dpr, dpr);
      paintSilkField(ctx, window.innerWidth || 1280, window.innerHeight || 800, '#961326', '#460811', '#e4b85b', 0.4, 0.5, 1);
    }

    setTimeout(() => {
      if (openingDismissed) return;
      stage.classList.add('is-curtain-in');
    }, 1150);

    setTimeout(() => {
      if (openingDismissed) return;
      stage.classList.add('is-flying');
    }, 1650);

    setTimeout(() => {
      if (openingDismissed) return;
      stage.classList.add('is-curtain-out');
    }, 2050);

    setTimeout(() => {
      stage.classList.add('is-hidden');
      openingDismissed = true;
    }, 2650);
  }

  function skipOpening() {
    openingDismissed = true;
    if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('sf_opening_done', '1');
    const stage = typeof document !== 'undefined' ? document.getElementById('sfOpeningStage') : null;
    if (stage) stage.classList.add('is-hidden');
  }

  // ── FLOATING NAVBAR SCROLL & GOLD PILL TRACKER (Pseudocode 7) ──
  function initFloatingNav() {
    if (typeof window === 'undefined' || typeof document === 'undefined' || scrollHandlerAttached) return;
    scrollHandlerAttached = true;
    let lastScrollY = window.scrollY || 0;

    const moveGoldPillTo = (el) => {
      const pill = document.getElementById('sfNavGoldPill');
      const track = document.getElementById('sfNavLinksTrack');
      if (!pill || !track || !el) return;
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.transform = `translateX(${el.offsetLeft}px)`;
      pill.style.opacity = '1';
    };

    const refreshActiveSectionLink = () => {
      const links = document.querySelectorAll('.sf-fnav-link[data-sec]');
      if (!links.length) return;
      const mid = (window.innerHeight || 800) * 0.45;
      let activeEl = links[0];
      links.forEach(lnk => {
        const secId = lnk.getAttribute('data-sec');
        const sec = document.getElementById(secId);
        if (sec) {
          const r = sec.getBoundingClientRect();
          if (r.top <= mid && r.bottom >= mid * 0.5) {
            activeEl = lnk;
          }
        }
      });
      links.forEach(l => l.classList.remove('is-active'));
      if (activeEl) {
        activeEl.classList.add('is-active');
        moveGoldPillTo(activeEl);
      }
    };

    document.querySelectorAll('.sf-fnav-link').forEach(lnk => {
      lnk.addEventListener('mouseenter', () => moveGoldPillTo(lnk));
      lnk.addEventListener('mouseleave', refreshActiveSectionLink);
    });

    window.addEventListener('scroll', () => {
      const header = document.querySelector('header.main-header');
      const threadFill = document.getElementById('sfNavScrollFill');
      const y = window.scrollY || 0;

      if (threadFill && document.documentElement) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        threadFill.style.width = `${Math.min(100, Math.max(0, (y / maxScroll) * 100)).toFixed(1)}%`;
      }

      if (header) {
        if (y < 70) {
          header.classList.remove('is-nav-hidden');
        } else if (y - lastScrollY > 12) {
          header.classList.add('is-nav-hidden');
        } else if (lastScrollY - y > 12) {
          header.classList.remove('is-nav-hidden');
        }
      }
      lastScrollY = y;
      refreshActiveSectionLink();
    }, { passive: true });

    setTimeout(refreshActiveSectionLink, 120);
  }

  function jumpToSection(secId) {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#') {
      window.location.hash = '#/';
      setTimeout(() => {
        const el = document.getElementById(secId);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(secId);
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // ── CATALOG DATA FOR SECTION 5 (LIVE INVENTORY + CURATED SHOWCASE LOOKS) ──
  function getForeverCardsData(liveProducts) {
    const dbCards = (Array.isArray(liveProducts) ? liveProducts : [])
      .filter(p => p.status !== 'Archived')
      .map(p => ({
        dbId: p.id,
        id: 'db-' + p.id,
        name: p.name,
        category: p.category || 'Silk',
        fabric: p.fabric || 'Pure Silk',
        color: p.color || 'Royal Crimson',
        price: Number(p.price) || 0,
        img: p.img || 'assets/collections/kanchipuram-silk.jpeg',
        bg: '#8e1b2c',
        isDress: (p.product_type === 'DRESS') || /kurti|anarkali|lehenga|salwar|dress material|co-ord/i.test(p.category || '')
      }));

    if (dbCards.length >= 6) return dbCards;

    // Curated showcase lookbook cards (never written into CLEAN_SEED, pure visual showcase items)
    const palette = ['#7b34a8', '#0d8a86', '#d8a61e', '#1a68b8', '#9c1c36', '#1e7145', '#b1441b', '#5d2b73'];
    const showcaseCards = [
      { id: 'sc-1', name: 'Sandhanam Organza Silk', category: 'Organza', color: 'Ivory Cream', price: 15900, img: 'assets/collections/floral-organza.jpeg', bg: palette[0] },
      { id: 'sc-2', name: 'Maalai Marigold Silk', category: 'Silk', color: 'Marigold Gold', price: 18900, img: 'assets/collections/festive-silk.jpeg', bg: palette[1] },
      { id: 'sc-3', name: 'Arakku Temple Kanchipuram', category: 'Kanchipuram', color: 'Crimson Maroon', price: 28400, img: 'assets/collections/bridal-crimson.jpeg', bg: palette[2] },
      { id: 'sc-4', name: 'Kaavi Royal Kanjivaram', category: 'Kanchipuram', color: 'Peacock Blue', price: 34200, img: 'assets/collections/kanchipuram-silk.jpeg', bg: palette[3] },
      { id: 'sc-5', name: 'Rosewood Kalidar Anarkali', category: 'Anarkalis & Gowns', color: 'Rose Crimson', price: 14800, img: 'assets/collections/anarkali-gowns.jpg', bg: palette[4], isDress: true, sizes: ['S', 'M', 'L', 'XL'] },
      { id: 'sc-6', name: 'Narasaraopeta Langa Voni', category: 'Lehengas & Langa Voni', color: 'Magenta Gold', price: 22400, img: 'assets/collections/lehengas-voni.jpg', bg: palette[5], isDress: true, sizes: ['S', 'M', 'L', 'XL'] },
      { id: 'sc-7', name: 'Varanasi Kadwa Banarasi', category: 'Banarasi', color: 'Plum Purple', price: 29500, img: 'assets/collections/banarasi-heritage.jpeg', bg: palette[6] },
      { id: 'sc-8', name: 'Jaipur Block Kurti Set', category: 'Kurtis & Sets', color: 'Emerald Mint', price: 4600, img: 'assets/collections/kurtis-sets.jpg', bg: palette[7], isDress: true, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
      { id: 'sc-9', name: 'Pista Salwar Suit Set', category: 'Salwar Suits', color: 'Emerald Mint', price: 6800, img: 'assets/collections/salwar-suits.jpg', bg: palette[1], isDress: true, sizes: ['S', 'M', 'L', 'XL'] },
      { id: 'sc-10', name: 'Ivory Zardosi Co-ord Set', category: 'Co-ord Sets', color: 'Ivory Cream', price: 7800, img: 'assets/collections/coord-sets.jpg', bg: palette[0], isDress: true, sizes: ['XS', 'S', 'M', 'L'] }
    ];

    return [...dbCards, ...showcaseCards];
  }

  // ── HOME SECTIONS RENDERER ──
  function renderHomeSectionsHTML(liveProducts) {
    const heroSilk = HERO_SILKS[state.heroIdx] || HERO_SILKS[0];
    const currentLook = TRY_THE_LOOKS[state.lookIdx] || TRY_THE_LOOKS[0];
    const currentMuse = MUSE_PANELS[0];
    const lookTotal = currentLook.pieces.reduce((s, x) => s + x.price, 0);
    const lookDiscounted = Math.round(lookTotal * 0.9);
    const loomBorder = LOOM_SILKS[state.loomBorderIdx] || LOOM_SILKS[0];
    const loomBody = LOOM_SILKS[state.loomBodyIdx] || LOOM_SILKS[3];
    const loomPallu = state.loomPalluIdx !== null ? LOOM_SILKS[state.loomPalluIdx] : null;
    const loomRawPrice = loomBorder.price + loomBody.price + (loomPallu ? loomPallu.price : 0);
    const loomFinalPrice = Math.round(loomRawPrice * 0.9);

    return `
      <div class="sf-showcase-home" id="sfShowcaseHome">

        <!-- 1. HERO: EIGHT HANGING SILKS -->
        <section class="sf-stage-sec sf-stage-sec--dark" id="sec-hero" aria-label="Featured Hanging Silks">
          <canvas class="sf-hero-canvas" id="sfHeroCanvas"></canvas>

          <div class="sf-hero-headline-stitch" aria-hidden="true">
            <div class="sf-stitch-word-block">Silk<br>for the</div>
            <div></div>
            <div class="sf-stitch-word-block sf-stitch-word-block--right">woven<br>divine.</div>
          </div>

          <div class="sf-hero-model-stage">
            <img src="${heroSilk.img}" id="sfHeroModelImg" class="sf-hero-model-img" alt="${heroSilk.name}" onerror="this.src='${heroSilk.fallbackImg}'">
          </div>

          <div class="sf-hero-overlay">
            <div class="sf-hero-left-meta">
              <p class="sf-hero-subcopy">Handwoven sarees &amp; tailored women's ensembles from Shanmuka Fashions, Narasaraopeta — bordered in authentic silver-core zari.</p>
              <div class="sf-hero-cta-row">
                <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.jumpToSection('sec-try-look')">
                  Try the look <span class="sf-pill-circle">↗</span>
                </button>
                <button type="button" class="sf-pill-btn sf-pill-btn--ivory" onclick="SFShowcase.jumpToSection('sec-rack')">
                  Browse the rack <span class="sf-pill-circle">↗</span>
                </button>
              </div>
            </div>

            <div></div>

            <div class="sf-hero-right-meta">
              <div class="sf-swatch-row" id="sfHeroSwatchRow">
                <button type="button" class="sf-icon-round-btn sf-icon-round-btn--dark" onclick="SFShowcase.stepHero(-1)" aria-label="Previous silk">‹</button>
                ${HERO_SILKS.map((s, idx) => `
                  <button type="button" class="sf-silk-swatch ${idx === state.heroIdx ? 'is-active' : ''}"
                    style="background: linear-gradient(135deg, ${s.warp}, ${s.weft});"
                    title="${s.name}"
                    onclick="SFShowcase.selectHero(${idx})"></button>
                `).join('')}
                <button type="button" class="sf-icon-round-btn sf-icon-round-btn--dark" onclick="SFShowcase.stepHero(1)" aria-label="Next silk">›</button>
              </div>
              <h2 class="sf-hero-silk-title" id="sfHeroSilkTitle">${heroSilk.name}</h2>
              <div class="sf-hero-silk-sub" id="sfHeroSilkSub">${heroSilk.subtitle} &nbsp;&bull;&nbsp; <b>${formatINR(heroSilk.price)}</b></div>
              <div style="display: flex; align-items: center; gap: 10px;">
                <button type="button" class="sf-icon-round-btn" onclick="SFShowcase.wishlistHero()" aria-label="Save to wishlist">♡</button>
                <button type="button" class="sf-pill-btn sf-pill-btn--ivory" onclick="SFShowcase.addHeroToBag()">
                  Add to bag <span class="sf-pill-circle">+</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. SIX MOODS: SIX TEMPLE ARCHES -->
        <section class="sf-stage-sec sf-stage-sec--light sf-moods-sec" id="sec-moods" aria-label="Six Moods Temple Arches">
          <div class="sf-moods-header">
            <div>
              <div class="sf-sec-eyebrow">The Shanmuka Archive, Narasaraopeta</div>
              <h2 class="sf-sec-heading">Six moods. <span class="sf-shine-word">Timeless drapes.</span></h2>
            </div>
            <p style="font-size: 13.5px; color: var(--sf-stone); max-width: 260px; text-align: right; margin: 0;">Six windows, six signature weaves. Touch or point at an arch to part its silk curtain.</p>
          </div>

          <div class="sf-moods-arches-row" id="sfMoodsRow">
            ${SIX_MOODS.map((m, idx) => `
              <div class="sf-mood-arch ${idx === state.activeMoodIdx ? 'is-open' : ''}" data-mood-idx="${idx}"
                onmouseenter="SFShowcase.openMood(${idx})" onclick="SFShowcase.openMood(${idx})">
                <div class="sf-arch-frame">
                  <div class="sf-arch-backdrop" style="background-image: url('${m.img}');"></div>
                  <img src="${m.img}" alt="${m.title}" class="sf-arch-portrait" loading="lazy">
                  <div class="sf-arch-curtain-left" style="background: repeating-linear-gradient(90deg, ${m.curtainShade} 0px, ${m.curtainColor} 9px, ${m.curtainShade} 18px);"></div>
                  <div class="sf-arch-curtain-right" style="background: repeating-linear-gradient(90deg, ${m.curtainShade} 0px, ${m.curtainColor} 9px, ${m.curtainShade} 18px);"></div>
                  <div class="sf-arch-caption">
                    <h4>${m.caption}</h4>
                    <a href="#/collection/${m.slug}" class="sf-pill-btn sf-pill-btn--ivory" style="padding: 4px 4px 4px 14px; font-size: 12px;">
                      Step inside <span class="sf-pill-circle">→</span>
                    </a>
                  </div>
                </div>
                <div class="sf-mood-label">${m.title}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 3. TRY THE LOOK -->
        <section class="sf-stage-sec sf-stage-sec--light sf-look-sec" id="sec-try-look" aria-label="Try The Look">
          <div>
            <div class="sf-sec-eyebrow">Styled head to toe</div>
            <h2 class="sf-sec-heading">Try the <span class="sf-shine-word">Look.</span></h2>
            <p style="font-size: 13.5px; color: var(--sf-stone); margin: 6px 0 0;">Hover or hold any piece to zoom cleanly to where she wears it.</p>
          </div>

          <div class="sf-look-layout">
            <div class="sf-look-lineup-stage" id="sfLookLineupStage">
              ${TRY_THE_LOOKS.map((lk, idx) => `
                <div class="sf-look-muse-card" data-look-card="${idx}" onclick="SFShowcase.selectLook(${idx})">
                  <img src="${lk.img}" alt="${lk.name}" loading="lazy">
                </div>
              `).join('')}

              <div class="sf-look-nav-bar">
                <button type="button" class="sf-icon-round-btn" style="width: 32px; height: 32px;" onclick="SFShowcase.stepLook(-1)">‹</button>
                <div style="text-align: center; min-width: 150px;">
                  <div style="font-size: 13px; font-weight: 800; color: var(--sf-ink);" id="sfLookTitle">${currentLook.name}</div>
                  <div style="font-size: 11px; color: var(--sf-stone);" id="sfLookCounter">${state.lookIdx + 1} of ${TRY_THE_LOOKS.length}</div>
                </div>
                <button type="button" class="sf-icon-round-btn" style="width: 32px; height: 32px;" onclick="SFShowcase.stepLook(1)">›</button>
              </div>
            </div>

            <div>
              <div class="sf-look-pieces-grid" id="sfLookPiecesGrid">
                ${renderLookPiecesHTML(currentLook)}
              </div>
              <div class="sf-look-bundle-footer">
                <div>
                  <div style="display: flex; align-items: baseline; gap: 8px;">
                    <span style="font-size: 22px; font-weight: 800; color: var(--sf-ink);" id="sfLookFinalPrice">${formatINR(lookDiscounted)}</span>
                    <del style="font-size: 13px; color: var(--sf-stone);" id="sfLookOldPrice">${formatINR(lookTotal)}</del>
                  </div>
                  <small style="color: var(--sf-stone);">Six boutique pieces • 10% complete look privilege</small>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.addFullLookToBag()">
                    Add full look to bag <span class="sf-pill-circle">+</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. ONE ENDLESS SAREE (THE MUSE) -->
        <section class="sf-stage-sec sf-stage-sec--dark sf-dark-room sf-muse-sec" id="sec-muse" aria-label="One Endless Saree">
          <canvas class="sf-muse-canvas" id="sfMuseCanvas"></canvas>
          <div class="sf-muse-overlay">
            <div>
              <div class="sf-sec-eyebrow">The Muse</div>
              <h2 class="sf-sec-heading">One endless<br><span class="sf-shine-word--light">saree.</span></h2>
            </div>

            <div class="sf-muse-bottom-bar">
              <div style="display: flex; align-items: center; gap: 10px;">
                <button type="button" class="sf-icon-round-btn sf-icon-round-btn--dark" onclick="SFShowcase.nudgeMuse(-1)">‹</button>
                <span style="font-size: 13px; font-weight: 700; color: #ffffff;" id="sfMuseCounter">1 of ${MUSE_PANELS.length}</span>
                <button type="button" class="sf-icon-round-btn sf-icon-round-btn--dark" onclick="SFShowcase.nudgeMuse(1)">›</button>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 11px; color: var(--sf-light-gold); text-transform: uppercase; letter-spacing: 0.08em;" id="sfMuseFabric">${currentMuse.fabric}</div>
                <h3 style="font-size: 28px; font-weight: 800; color: #ffffff; margin: 2px 0;" id="sfMuseName">${currentMuse.name}</h3>
                <div style="font-size: 18px; font-weight: 700; color: var(--sf-light-gold); margin-bottom: 10px;" id="sfMusePrice">${formatINR(currentMuse.price)}</div>
                <button type="button" class="sf-pill-btn sf-pill-btn--ivory" onclick="SFShowcase.addActiveMuseToBag()">
                  Add to bag <span class="sf-pill-circle">+</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. FIND YOUR FOREVER DRAPE (ARC WHEEL) -->
        <section class="sf-stage-sec sf-stage-sec--light sf-forever-sec" id="sec-forever" aria-label="Find Your Forever Saree & Dress">
          <div class="sf-forever-top">
            <div>
              <div class="sf-sec-eyebrow">All Sarees &amp; Women's Dresses</div>
              <h2 class="sf-sec-heading">Find your <span class="sf-shine-word">forever drape.</span></h2>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <button type="button" class="sf-icon-round-btn" onclick="SFShowcase.stepArc(-1)">‹</button>
              <button type="button" class="sf-icon-round-btn" onclick="SFShowcase.stepArc(1)">›</button>
              <a href="#/catalogue" class="sf-pill-btn sf-pill-btn--cream" style="margin-left: 4px;">
                Full Catalogue <span class="sf-pill-circle">→</span>
              </a>
            </div>
          </div>

          <div class="sf-forever-filters">
            <div class="sf-filter-pills" id="sfArcCatPills">
              ${['All', 'Kanchipuram', 'Banarasi', 'Silk', 'Organza', "Women's Dresses", 'Kurtis & Sets', 'Anarkalis & Gowns', 'Lehengas & Langa Voni'].map(c => `
                <button type="button" class="sf-arc-pill ${state.arcCat === c ? 'is-active' : ''}" onclick="SFShowcase.setArcCat('${c.replace(/'/g, "\\'")}')">${c}</button>
              `).join('')}
            </div>
            <div style="display: flex; gap: 8px;">
              <select class="sf-arc-select" onchange="SFShowcase.setArcPrice(this.value)">
                <option value="All">All Prices</option>
                <option value="under10k">Under ₹10,000</option>
                <option value="10k25k">₹10,000 – ₹25,000</option>
                <option value="above25k">Above ₹25,000</option>
              </select>
            </div>
          </div>

          <div class="sf-arc-wheel-stage" id="sfArcWheelStage">
            ${renderArcWheelHTML(liveProducts)}
          </div>
        </section>

        <!-- 6. THE RACK (SWINGING CLOTHES RAIL) -->
        <section class="sf-stage-sec sf-stage-sec--light sf-rack-sec" id="sec-rack" aria-label="The Boutique Rack">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 20px;">
            <div></div>
            <div style="text-align: right;">
              <div class="sf-sec-eyebrow">The Rack</div>
              <h2 class="sf-sec-heading">Every silk, <span class="sf-shine-word">on the rail.</span></h2>
              <p style="font-size: 13.5px; color: var(--sf-stone); margin: 6px 0 0;">Brush along the silks to watch them sway, or tap a hanger to inspect front, back &amp; sizes.</p>
            </div>
          </div>

          <div class="sf-rack-rail-stage" id="sfRackStage">
            <canvas class="sf-rack-canvas" id="sfRackCanvas"></canvas>
            <div class="sf-rack-inspection" id="sfRackInspection"></div>
          </div>

          <div style="display: flex; justify-content: center;">
            <div class="sf-look-nav-bar" style="flex-wrap: wrap; justify-content: center;">
              ${['All pieces', 'Silk Sarees', "Women's Dresses", 'Lehengas & Voni', 'Kurtis & Sets', 'Blouses'].map(cat => `
                <button type="button" class="sf-arc-pill ${state.rackFilter === cat ? 'is-active' : ''}" onclick="SFShowcase.setRackFilter('${cat.replace(/'/g, "\\'")}')">${cat}</button>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 7. SILK IN MOTION (REELS) -->
        <section class="sf-stage-sec sf-stage-sec--light sf-reels-sec" id="sec-reels" aria-label="Silk in Motion">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 16px;">
            <div>
              <div class="sf-sec-eyebrow">The Shanmuka Reels</div>
              <h2 class="sf-sec-heading">Silk, <span class="sf-shine-word">in motion.</span></h2>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <p style="font-size: 13px; color: var(--sf-stone); max-width: 300px; text-align: right; margin: 0 10px 0 0;">Tap the centre reel to watch full screen with sound.</p>
              <button type="button" class="sf-icon-round-btn" onclick="SFShowcase.stepReel(-1)">‹</button>
              <button type="button" class="sf-icon-round-btn" style="background: var(--sf-ink); color: #fff;" onclick="SFShowcase.toggleReelPlay()" id="sfReelPlayBtn">❚❚</button>
              <button type="button" class="sf-icon-round-btn" onclick="SFShowcase.stepReel(1)">›</button>
            </div>
          </div>

          <div class="sf-reels-strip" id="sfReelsStrip">
            ${renderReelsStripHTML()}
          </div>
        </section>

        <!-- 8. THE BRIDAL COLLECTION (LAMPS & FLAME) -->
        <section class="sf-stage-sec sf-stage-sec--dark sf-dark-room sf-bridal-sec" id="sec-bridal" aria-label="Bridal Lamps Collection">
          <canvas class="sf-bridal-canvas" id="sfBridalCanvas"></canvas>
          <div class="sf-bridal-overlay">
            <div class="sf-bridal-top-grid">
              <div style="max-width: 410px; pointer-events: auto;">
                <div class="sf-sec-eyebrow">For the muhurtham, and every vow after</div>
                <h2 class="sf-sec-heading">The Bridal<br><span class="sf-shine-word--light">Collection.</span></h2>
                <p style="font-size: 13.5px; color: rgba(255,255,255,0.8); margin: 10px 0 0;">Carry the flame across the corridor. Touch a brass lamp to illuminate its bride.</p>
                <div class="sf-lamp-dots" id="sfBridalLampDots">
                  ${BRIDAL_LAMPS.map((_, i) => `<span class="sf-lamp-dot ${state.bridalLit.has(i) ? 'is-lit' : ''}"></span>`).join('')}
                  <span style="font-size: 11.5px; color: rgba(255,255,255,0.78); margin-left: 6px;" id="sfBridalLitLabel">${state.bridalLit.size} of ${BRIDAL_LAMPS.length} lamps lit</span>
                </div>
              </div>

              <div style="text-align: right; pointer-events: auto;" id="sfBridalActiveInfo">
                ${renderBridalInfoHTML()}
              </div>
            </div>

            <div class="sf-bridal-lamps-bar" id="sfBridalLampsBar">
              ${BRIDAL_LAMPS.map((b, i) => `
                <button type="button" class="sf-lamp-btn ${state.bridalLit.has(i) ? 'is-lit' : ''}" onclick="SFShowcase.lightBridalLamp(${i})">
                  <span class="sf-lamp-wick-glow"></span>
                  <span>🪔 Lamp ${i + 1}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 9. THE LOOM (WEAVE YOUR OWN) -->
        <section class="sf-stage-sec sf-stage-sec--light sf-loom-sec" id="sec-loom" aria-label="The Interactive Loom">
          <div class="sf-loom-layout">
            <div>
              <div class="sf-sec-eyebrow">Weave your own at Shanmuka Atelier</div>
              <h2 class="sf-sec-heading">Three silks,<br><span class="sf-shine-word">one weave.</span></h2>
              <p style="font-size: 13.5px; color: var(--sf-stone); margin: 10px 0 18px;">Glide across the loom to throw the shuttle. Pick Border, Body &amp; Pallu for 10% custom weave savings.</p>

              <div style="display: flex; flex-direction: column; gap: 10px; max-width: 390px;">
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-radius: 10px; background: #faf7f2; border: 1px solid rgba(21,17,13,0.08);">
                  <span><b style="color: var(--sf-kumkum);">1. Border</b> &nbsp; <span id="sfLoomBorderName">${loomBorder.name}</span></span>
                  <span style="font-size: 12px; color: var(--sf-stone);">${formatINR(loomBorder.price)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-radius: 10px; background: #faf7f2; border: 1px solid rgba(21,17,13,0.08);">
                  <span><b style="color: var(--sf-kumkum);">2. Body</b> &nbsp; <span id="sfLoomBodyName">${loomBody.name}</span></span>
                  <span style="font-size: 12px; color: var(--sf-stone);">${formatINR(loomBody.price)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-radius: 10px; background: #faf7f2; border: 1px solid rgba(21,17,13,0.08);">
                  <span><b style="color: var(--sf-kumkum);">3. Pallu</b> &nbsp; <span id="sfLoomPalluName">${loomPallu ? loomPallu.name : 'Choose a silk below'}</span></span>
                  <span style="font-size: 12px; color: var(--sf-stone);">${loomPallu ? formatINR(loomPallu.price) : 'Pending'}</span>
                </div>
              </div>

              <div style="margin-top: 14px; font-size: 12px; font-weight: 700; color: var(--sf-ink);" id="sfLoomPromptStep">
                ${loomPallu ? 'Custom saree woven! Add your 3-silk pairing below or weave another.' : 'Now pick a silk for the Pallu:'}
              </div>
              <div class="sf-loom-swatch-row" id="sfLoomSwatchRow">
                ${LOOM_SILKS.map((ls, idx) => `
                  <button type="button" class="sf-loom-chip ${(idx === state.loomBorderIdx || idx === state.loomBodyIdx || idx === state.loomPalluIdx) ? 'is-used' : ''}"
                    style="background: linear-gradient(135deg, ${ls.color} 68%, ${ls.accent} 68%);"
                    title="${ls.name}"
                    onclick="SFShowcase.pickLoomSilk(${idx})"></button>
                `).join('')}
              </div>

              <div style="display: flex; align-items: center; gap: 14px; margin-top: 18px; flex-wrap: wrap;">
                <div>
                  <span style="font-size: 24px; font-weight: 900; color: var(--sf-ink);" id="sfLoomTotal">${formatINR(loomFinalPrice)}</span>
                  <del style="font-size: 13px; color: var(--sf-stone); margin-left: 4px;">${formatINR(loomRawPrice)}</del>
                </div>
                <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.addLoomBundleToBag()">
                  Add custom weave to bag <span class="sf-pill-circle">+</span>
                </button>
                <button type="button" class="sf-pill-btn sf-pill-btn--cream" onclick="SFShowcase.resetLoom()">
                  Weave another <span class="sf-pill-circle">↻</span>
                </button>
              </div>
            </div>

            <div style="height: 100%; display: flex; align-items: center; justify-content: center;">
              <canvas class="sf-loom-canvas" id="sfLoomCanvas"></canvas>
            </div>
          </div>
        </section>

        <!-- 10. THE LAST SILK FOOTER -->
        <section class="sf-stage-sec sf-stage-sec--dark sf-cloth-footer-sec" id="sec-footer" aria-label="Shanmuka Fashions Footer">
          <canvas class="sf-footer-silk-canvas" id="sfFooterSilkCanvas"></canvas>
          <div class="sf-footer-overlay">
            <div class="sf-footer-giant-crest">SHANMUKA</div>

            <div class="sf-footer-cols-grid">
              <div>
                <h3 style="font-size: 22px; font-weight: 800; color: #ffffff; margin: 0 0 14px; line-height: 1.2;">Woven with heritage.<br>Tailored for today.</h3>
                <form class="sf-footer-newsletter" onsubmit="event.preventDefault(); SFShowcase.subscribeNewsletter(this);">
                  <input type="email" required placeholder="Your email address">
                  <button type="submit" class="sf-pill-btn sf-pill-btn--ivory" style="padding: 5px 14px; font-size: 12px;">Subscribe</button>
                </form>
              </div>

              <div class="sf-footer-col">
                <div class="sf-footer-col-title">Shop</div>
                <a href="#/catalogue?type=SAREE">Heritage Sarees</a>
                <a href="#/catalogue?type=DRESS">Women's Dresses</a>
                <a href="#/collection/kurtis">Kurtis &amp; Sets</a>
                <a href="#/collection/lehengas">Lehengas &amp; Langa Voni</a>
              </div>

              <div class="sf-footer-col">
                <div class="sf-footer-col-title">Explore</div>
                <a href="#/story">Our Weaver Story</a>
                <a href="#sec-try-look" onclick="event.preventDefault(); SFShowcase.jumpToSection('sec-try-look')">Try the Look</a>
                <a href="#sec-bridal" onclick="event.preventDefault(); SFShowcase.jumpToSection('sec-bridal')">Bridal Collection</a>
                <a href="#sec-loom" onclick="event.preventDefault(); SFShowcase.jumpToSection('sec-loom')">Weave Your Own</a>
              </div>

              <div class="sf-footer-col">
                <div class="sf-footer-col-title">Support</div>
                <a href="#/contact">Narasaraopeta Flagship</a>
                <a href="#/account">My Patron Account</a>
                <a href="#/story">Shipping &amp; Exchanges</a>
                <a href="tel:+919182237204">+91 91822 37204</a>
              </div>

              <div class="sf-footer-col">
                <div class="sf-footer-col-title">Atelier</div>
                <a href="#/admin">Admin &amp; POS Portal</a>
                <a href="#/login">Customer Sign In</a>
                <a href="#/contact">Boutique Concierge</a>
                <a href="#sec-hero" onclick="event.preventDefault(); window.scrollTo({top:0,behavior:'smooth'})">Back to Top ↑</a>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-top: 1px solid rgba(226, 182, 92, 0.25); padding-top: 14px;">
              <span style="font-size: 12px; color: rgba(255,255,255,0.78);">Narasaraopeta, Andhra Pradesh 522601 &bull; Silk Mark Authentic &amp; Boutique Couture</span>
              <span style="font-size: 12px; background: rgba(21,17,13,0.72); border: 1px solid rgba(226,182,92,0.4); color: #f4dfae; padding: 5px 14px; border-radius: 999px;">&copy; ${new Date().getFullYear()} Shanmuka Fashions. All rights reserved.</span>
            </div>
          </div>
        </section>

      </div>
    `;
  }

  function renderLookPiecesHTML(look) {
    return look.pieces.map((pc, idx) => `
      <div class="sf-look-piece ${state.lookFocusedPiece === idx ? 'is-focused' : ''}"
        onmouseenter="SFShowcase.focusLookPiece(${idx})"
        onmouseleave="SFShowcase.focusLookPiece(-1)">
        <div class="sf-look-piece-thumb">
          <img src="${pc.img}" alt="${pc.name}" loading="lazy">
        </div>
        <div class="sf-look-piece-row">
          <div>
            <div style="font-size: 12px; font-weight: 700; color: var(--sf-ink); line-height: 1.25;">${pc.name}</div>
            <div style="font-size: 12px; color: var(--sf-stone); margin-top: 2px;">${formatINR(pc.price)}</div>
          </div>
          <button type="button" class="sf-piece-plus-btn" title="Add to bag" onclick="event.stopPropagation(); SFShowcase.addLookPiece(${idx})">+</button>
        </div>
      </div>
    `).join('');
  }

  function renderArcWheelHTML(liveProducts) {
    let items = getForeverCardsData(liveProducts);
    if (state.arcCat === "Women's Dresses") {
      items = items.filter(x => x.isDress);
    } else if (state.arcCat !== 'All') {
      items = items.filter(x => String(x.category || '').toLowerCase().includes(state.arcCat.toLowerCase()));
    }
    if (state.arcPrice === 'under10k') items = items.filter(x => x.price < 10000);
    else if (state.arcPrice === '10k25k') items = items.filter(x => x.price >= 10000 && x.price <= 25000);
    else if (state.arcPrice === 'above25k') items = items.filter(x => x.price > 25000);

    if (!items.length) {
      return `<div style="text-align: center; color: var(--sf-stone);">No drapes match that filter. <button type="button" class="sf-arc-pill" onclick="SFShowcase.setArcCat('All')">Reset filters</button></div>`;
    }

    const n = items.length;
    const center = ((state.arcOffset % n) + n) % n;

    return items.map((item, idx) => {
      let diff = idx - center;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      const absD = Math.abs(diff);
      const visible = absD <= 3;
      const xShift = diff * 265;
      const yDrop = absD * absD * 22;
      const rot = diff * 5.2;
      const scale = Math.max(0.76, 1 - absD * 0.08);
      const z = 10 - Math.round(absD);
      const clickHandler = item.dbId
        ? `window.location.hash='#/product/${item.dbId}'`
        : `SFShowcase.addArcCard(${idx})`;

      return `
        <article class="sf-arc-card ${absD < 0.5 ? 'is-center' : ''}"
          style="transform: translate3d(${xShift}px, ${yDrop}px, 0) rotate(${rot}deg) scale(${scale}); opacity: ${visible ? 1 : 0}; pointer-events: ${visible ? 'auto' : 'none'}; z-index: ${z};"
          onclick="${clickHandler}">
          <div class="sf-arc-card-bg" style="background: radial-gradient(circle at 50% 35%, rgba(255,255,255,0.22), transparent 65%), ${item.bg};">
            <div class="sf-arc-halo"></div>
            <img src="${item.img}" alt="${item.name}" class="sf-arc-card-portrait" loading="lazy">
            <div class="sf-arc-card-zari-bar">
              <div>
                <div style="font-size: 13px; font-weight: 800; line-height: 1.2;">${item.name}</div>
                <div style="font-size: 12px; color: var(--sf-light-gold); margin-top: 2px;">${formatINR(item.price)}</div>
              </div>
              <button type="button" class="sf-icon-round-btn" style="width: 32px; height: 32px; background: rgba(255,255,255,0.16); color: #fff; border-color: rgba(255,255,255,0.4);"
                onclick="event.stopPropagation(); SFShowcase.addArcCard(${idx})">+</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderReelsStripHTML() {
    const n = REELS_DATA.length;
    return REELS_DATA.map((r, i) => {
      let diff = i - state.reelIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      const isCenter = diff === 0;
      const tilt = diff * -2.5;
      const scale = isCenter ? 1 : Math.max(0.84, 1 - Math.abs(diff) * 0.08);
      return `
        <div class="sf-reel-card ${isCenter ? 'is-center' : ''}"
          style="transform: scale(${scale}) rotate(${tilt}deg); opacity: ${Math.abs(diff) > 2 ? 0.35 : 1}; order: ${diff + 10};"
          onclick="${isCenter ? `SFShowcase.openReelModal(${i})` : `SFShowcase.selectReel(${i})`}">
          <img src="${r.img}" alt="${r.title}" loading="lazy">
          <div class="sf-reel-play-badge">▶</div>
          <div style="position: absolute; top: 10px; left: 10px; right: 10px; display: flex; justify-content: space-between; font-size: 10px; color: #fff; font-weight: 700;">
            <span>● REEL 0${i + 1}</span>
            <span>${r.duration}</span>
          </div>
          <div class="sf-reel-overlay-meta">
            <div style="font-size: 10px; color: var(--sf-light-gold); letter-spacing: 0.08em;">${r.tag}</div>
            <div style="font-size: 17px; font-weight: 800;">${r.title}</div>
            <div style="font-size: 11px; opacity: 0.78;">${r.loc}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderBridalInfoHTML() {
    const b = BRIDAL_LAMPS[state.bridalActiveIdx] || BRIDAL_LAMPS[0];
    return `
      <div style="font-size: 11px; color: var(--sf-light-gold); text-transform: uppercase; letter-spacing: 0.08em;">Featured Bride</div>
      <h3 style="font-size: clamp(1.6rem, 2.8vw, 2.6rem); font-weight: 900; color: #ffffff; margin: 4px 0 4px; line-height: 1.05;">${b.name}</h3>
      <div style="font-size: 13px; color: rgba(255,255,255,0.82); margin-bottom: 10px;">${b.spec}</div>
      <div style="font-size: 24px; font-weight: 800; color: var(--sf-light-gold); margin-bottom: 14px;">${formatINR(b.price)}</div>
      <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.addBridalToBag()">
        Add to bag <span class="sf-pill-circle">+</span>
      </button>
    `;
  }

  // ── INTERACTIVE CANVAS LOOPS ──
  function isInViewport(el) {
    if (!el || typeof window === 'undefined') return false;
    const r = el.getBoundingClientRect();
    return r.bottom > -80 && r.top < (window.innerHeight || 900) + 80;
  }

  function startAnimationLoop() {
    if (typeof window === 'undefined' || typeof document === 'undefined' || typeof requestAnimationFrame !== 'function') return;
    if (state.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(state.rafId);

    const tickFrame = () => {
      if (!state.mounted) return;
      if (document.hidden) {
        state.rafId = requestAnimationFrame(tickFrame);
        return;
      }

      state.tick += 0.018;

      // Hero Silk Canvas
      const heroSec = document.getElementById('sec-hero');
      const heroCanvas = document.getElementById('sfHeroCanvas');
      if (heroSec && heroCanvas && heroCanvas.getContext && isInViewport(heroSec)) {
        if (state.heroFoldProgress < 1) {
          state.heroFoldProgress = Math.min(1, state.heroFoldProgress + 0.055);
        }
        const cur = HERO_SILKS[state.heroIdx] || HERO_SILKS[0];
        const prev = HERO_SILKS[state.prevHeroIdx] || cur;
        const w = heroSec.clientWidth || 1280;
        const h = heroSec.clientHeight || 720;
        if (heroCanvas.width !== w || heroCanvas.height !== h) {
          heroCanvas.width = w;
          heroCanvas.height = h;
        }
        paintSilkField(heroCanvas.getContext('2d'), w, h, cur.warp, cur.weft, cur.zari, state.tick, state.pointerX, state.heroFoldProgress, prev.warp, prev.weft);
      }

      // One Endless Saree Canvas (Pseudocode 12)
      const museSec = document.getElementById('sec-muse');
      const museCanvas = document.getElementById('sfMuseCanvas');
      if (museSec && museCanvas && museCanvas.getContext && isInViewport(museSec)) {
        if (!state.museDragging) state.museOffset += 0.0028;
        drawMuseCanvas(museSec, museCanvas);
      }

      // The Rack Swinging Hangers Canvas (Pseudocode 14)
      const rackSec = document.getElementById('sec-rack');
      const rackCanvas = document.getElementById('sfRackCanvas');
      if (rackSec && rackCanvas && rackCanvas.getContext && isInViewport(rackSec) && !state.rackSelected) {
        drawRackCanvas(rackSec, rackCanvas);
      }

      // Bridal Multi-Lamp Light Canvas (Pseudocode 16)
      const bridalSec = document.getElementById('sec-bridal');
      const bridalCanvas = document.getElementById('sfBridalCanvas');
      if (bridalSec && bridalCanvas && bridalCanvas.getContext && isInViewport(bridalSec)) {
        drawBridalCanvas(bridalSec, bridalCanvas);
      }

      // Interactive Loom Canvas (Pseudocode 17)
      const loomSec = document.getElementById('sec-loom');
      const loomCanvas = document.getElementById('sfLoomCanvas');
      if (loomSec && loomCanvas && loomCanvas.getContext && isInViewport(loomSec)) {
        drawLoomCanvas(loomCanvas);
      }

      // Last Silk Footer Canvas
      const footSec = document.getElementById('sec-footer');
      const footCanvas = document.getElementById('sfFooterSilkCanvas');
      if (footSec && footCanvas && footCanvas.getContext && isInViewport(footSec)) {
        const w = footSec.clientWidth || 1280;
        const h = footSec.clientHeight || 720;
        if (footCanvas.width !== w || footCanvas.height !== h) {
          footCanvas.width = w;
          footCanvas.height = h;
        }
        paintSilkField(footCanvas.getContext('2d'), w, h, '#781020', '#3d060f', '#e2b65c', state.tick * 0.7, state.pointerX, 1);
      }

      state.rafId = requestAnimationFrame(tickFrame);
    };

    state.rafId = requestAnimationFrame(tickFrame);
  }

  function drawMuseCanvas(sec, canvas) {
    const w = sec.clientWidth || 1280;
    const h = sec.clientHeight || 720;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#140f0c';
    ctx.fillRect(0, 0, w, h);

    // Subtle dark silk sheen backdrop
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, 'rgba(142, 27, 44, 0.25)');
    bg.addColorStop(1, 'rgba(20, 15, 12, 1)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Draw flowing red-gold saree ribbon curve across screen
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-40, h * 0.78);
    ctx.bezierCurveTo(w * 0.25, h * 0.22, w * 0.72, h * 0.72, w + 40, h * 0.16);
    ctx.lineTo(w + 40, h * 0.44);
    ctx.bezierCurveTo(w * 0.72, h * 0.94, w * 0.25, h * 0.48, -40, h * 0.98);
    ctx.closePath();
    const ribGrad = ctx.createLinearGradient(0, h * 0.2, w, h * 0.8);
    ribGrad.addColorStop(0, '#620c18');
    ribGrad.addColorStop(0.5, '#a0182b');
    ribGrad.addColorStop(1, '#580a16');
    ctx.fillStyle = ribGrad;
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#d9ac50';
    ctx.stroke();
    ctx.restore();

    // Render 5 visible photographic panels woven along the curve
    const n = MUSE_PANELS.length;
    const centerIdx = ((Math.round(state.museOffset) % n) + n) % n;
    for (let d = -2; d <= 2; d++) {
      const idx = ((Math.floor(state.museOffset) + d) % n + n) % n;
      const frac = state.museOffset - Math.floor(state.museOffset);
      const pos = d - frac;
      const cx = w * 0.5 + pos * (w * 0.24);
      const cy = h * 0.48 - pos * (h * 0.08) + Math.sin(pos * 1.4) * 38;
      const scale = Math.max(0.55, 1 - Math.abs(pos) * 0.18);
      const pw = 210 * scale;
      const ph = 290 * scale;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(pos * -0.07);
      ctx.fillStyle = '#241412';
      ctx.fillRect(-pw / 2 - 6, -ph / 2 - 6, pw + 12, ph + 12);
      ctx.strokeStyle = '#e2b65c';
      ctx.lineWidth = 3;
      ctx.strokeRect(-pw / 2 - 4, -ph / 2 - 4, pw + 8, ph + 8);

      const panel = MUSE_PANELS[idx];
      if (!panel._imgObj && typeof Image !== 'undefined') {
        panel._imgObj = new Image();
        panel._imgObj.src = panel.img;
      }
      if (panel._imgObj && panel._imgObj.complete && panel._imgObj.naturalWidth > 0) {
        ctx.drawImage(panel._imgObj, -pw / 2, -ph / 2, pw, ph);
      } else {
        ctx.fillStyle = '#5d1422';
        ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      }
      ctx.restore();
    }

    // Sync counter/title in overlay
    const cp = MUSE_PANELS[centerIdx];
    const cntEl = document.getElementById('sfMuseCounter');
    const nameEl = document.getElementById('sfMuseName');
    const fabEl = document.getElementById('sfMuseFabric');
    const prEl = document.getElementById('sfMusePrice');
    if (cntEl && nameEl && cp) {
      cntEl.textContent = `${centerIdx + 1} of ${n}`;
      if (nameEl.textContent !== cp.name) {
        nameEl.textContent = cp.name;
        fabEl.textContent = cp.fabric;
        prEl.textContent = formatINR(cp.price);
      }
    }
  }

  function getFilteredRackItems() {
    if (state.rackFilter === 'All pieces') return RACK_ITEMS;
    return RACK_ITEMS.filter(r => r.type === state.rackFilter);
  }

  function drawRackCanvas(sec, canvas) {
    const w = sec.clientWidth || 1280;
    const h = canvas.parentElement ? canvas.parentElement.clientHeight : 440;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const railY = 38;
    // Subtle studio brass rail slight diagonal
    const railGrad = ctx.createLinearGradient(0, railY - 4, 0, railY + 6);
    railGrad.addColorStop(0, '#f0d082');
    railGrad.addColorStop(0.5, '#a87822');
    railGrad.addColorStop(1, '#5d3e0a');
    ctx.fillStyle = railGrad;
    ctx.fillRect(0, railY, w, 7);

    const items = getFilteredRackItems();
    const count = items.length;
    const padX = Math.max(70, (w - count * 124) / 2);
    const stepX = (w - padX * 2) / Math.max(1, count - 1 || 1);

    items.forEach((item, idx) => {
      const hookX = count === 1 ? w / 2 : padX + idx * stepX;
      // Spring sway response when pointer moves near hanger
      const dist = state.rackHoverX >= 0 ? (hookX - state.rackHoverX) : 9999;
      const influence = Math.abs(dist) < 150 ? Math.sin(dist * 0.03) * 0.24 : 0;
      const sway = Math.sin(state.tick * 1.4 + idx * 0.7) * 0.025 + influence;

      item._hitX = hookX;
      ctx.save();
      ctx.translate(hookX, railY + 4);
      ctx.rotate(sway);

      // Hook & wooden hanger
      ctx.strokeStyle = '#6c665f';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 4, 8, Math.PI, 0);
      ctx.stroke();

      ctx.strokeStyle = '#7b4c24';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-48, 34);
      ctx.lineTo(0, 14);
      ctx.lineTo(48, 34);
      ctx.stroke();

      // Draped folded cloth sheet
      const gw = 98;
      const gh = Math.min(290, h - 105);
      const grad = ctx.createLinearGradient(-gw / 2, 34, gw / 2, 34);
      grad.addColorStop(0, item.color);
      grad.addColorStop(0.5, item.color);
      grad.addColorStop(1, '#18100d');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(0,0,0,0.22)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 12;
      ctx.fillRect(-gw / 2, 34, gw, gh);
      ctx.shadowBlur = 0;

      // Woven fabric image preview clipped cleanly onto cloth
      if (!item._imgObj && typeof Image !== 'undefined') {
        item._imgObj = new Image();
        item._imgObj.src = item.img;
      }
      if (item._imgObj && item._imgObj.complete && item._imgObj.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(item._imgObj, -gw / 2, 34, gw, gh);
        ctx.restore();
      }

      // Vertical pleats & bottom gold border
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      for (let px = -gw / 2 + 16; px < gw / 2; px += 22) {
        ctx.fillRect(px, 34, 4, gh);
      }
      ctx.fillStyle = item.border;
      ctx.fillRect(-gw / 2, 34 + gh - 26, gw, 26);

      ctx.restore();
    });
  }

  function drawBridalCanvas(sec, canvas) {
    const w = sec.clientWidth || 1280;
    const h = sec.clientHeight || 720;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0d0907';
    ctx.fillRect(0, 0, w, h);

    // Temple corridor stone pillars fading into dark
    ctx.fillStyle = '#1b1410';
    for (let i = 1; i <= 4; i++) {
      const xL = w * (0.08 * i);
      const xR = w - w * (0.08 * i) - 44;
      ctx.fillRect(xL, 40, 44, h - 60);
      ctx.fillRect(xR, 40, 44, h - 60);
    }

    // Lit bridal portrait glow behind marigold arch (Pseudocode 16)
    const activeBride = BRIDAL_LAMPS[state.bridalActiveIdx] || BRIDAL_LAMPS[0];
    const isLit = state.bridalLit.has(state.bridalActiveIdx);
    const glowStrength = isLit ? 0.92 : 0.35;

    // Warm candlelight spread
    const lampGlow = ctx.createRadialGradient(w * 0.5, h * 0.58, 24, w * 0.5, h * 0.56, Math.max(w, h) * 0.45);
    lampGlow.addColorStop(0, `rgba(255, 198, 92, ${(glowStrength * 0.42).toFixed(2)})`);
    lampGlow.addColorStop(0.55, `rgba(142, 42, 18, ${(glowStrength * 0.24).toFixed(2)})`);
    lampGlow.addColorStop(1, 'rgba(13, 9, 7, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, w, h);

    // Bride portrait centered under marigold arch
    if (!activeBride._imgObj && typeof Image !== 'undefined') {
      activeBride._imgObj = new Image();
      activeBride._imgObj.src = activeBride.img;
    }
    if (activeBride._imgObj && activeBride._imgObj.complete && activeBride._imgObj.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.58, Math.min(w * 0.22, h * 0.4), Math.PI, 0, false);
      ctx.lineTo(w * 0.5 + Math.min(w * 0.22, h * 0.4), h * 0.92);
      ctx.lineTo(w * 0.5 - Math.min(w * 0.22, h * 0.4), h * 0.92);
      ctx.closePath();
      ctx.clip();
      ctx.globalAlpha = glowStrength;
      const bw = Math.min(440, w * 0.44);
      const bh = bw * 1.25;
      ctx.drawImage(activeBride._imgObj, w * 0.5 - bw / 2, h * 0.22, bw, bh);
      ctx.restore();
    }

    // Marigold floral arch border
    ctx.save();
    const archR = Math.min(w * 0.21, h * 0.42);
    for (let a = Math.PI; a <= Math.PI * 2; a += 0.09) {
      const fx = w * 0.5 + Math.cos(a) * archR;
      const fy = h * 0.56 + Math.sin(a) * archR;
      ctx.fillStyle = (Math.round(a * 12) % 2 === 0) ? '#e87917' : '#f4b427';
      ctx.beginPath();
      ctx.arc(fx, fy, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Pointer hand flame glow lighting whatever it touches
    const px = state.pointerX * w;
    const py = state.pointerY * h;
    const handFlame = ctx.createRadialGradient(px, py, 2, px, py, 140);
    handFlame.addColorStop(0, 'rgba(255, 224, 130, 0.42)');
    handFlame.addColorStop(1, 'rgba(255, 130, 30, 0)');
    ctx.fillStyle = handFlame;
    ctx.fillRect(px - 140, py - 140, 280, 280);
  }

  function drawLoomCanvas(canvas) {
    const parent = canvas.parentElement;
    const w = parent ? Math.max(420, parent.clientWidth) : 640;
    const h = parent ? Math.max(410, parent.clientHeight) : 480;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    // Ensure initial woven rows exist (per-row weave memory, Pseudocode 17)
    if (!state.loomRows.length) {
      for (let i = 0; i < 36; i++) {
        state.loomRows.push({
          border: LOOM_SILKS[state.loomBorderIdx],
          body: LOOM_SILKS[state.loomBodyIdx],
          pallu: state.loomPalluIdx !== null ? LOOM_SILKS[state.loomPalluIdx] : null
        });
      }
    }

    const loomL = w * 0.14;
    const loomR = w * 0.86;
    const loomW = loomR - loomL;
    const beamY = h * 0.36;

    // 1. Warp threads running back into the wooden loom frame
    ctx.strokeStyle = '#6c4023';
    ctx.lineWidth = 10;
    ctx.strokeRect(loomL - 18, 22, loomW + 36, beamY - 22);

    const activeBody = LOOM_SILKS[state.loomBodyIdx] || LOOM_SILKS[3];
    const activeBorder = LOOM_SILKS[state.loomBorderIdx] || LOOM_SILKS[0];
    for (let x = loomL + 10; x < loomR - 10; x += 9) {
      ctx.strokeStyle = (x < loomL + loomW * 0.16 || x > loomR - loomW * 0.16) ? activeBorder.color : activeBody.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + (w / 2 - x) * 0.18, 32);
      ctx.lineTo(x, beamY);
      ctx.stroke();
    }

    // 2. Wooden shuttle sliding across
    const sx = loomL + Math.max(0.05, Math.min(0.95, state.loomShuttleX)) * loomW;
    ctx.save();
    ctx.fillStyle = '#8b4e24';
    ctx.beginPath();
    ctx.ellipse(sx, beamY - 12, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e5be62';
    ctx.fillRect(sx - 12, beamY - 15, 24, 6);
    ctx.restore();

    // 3. Front breast beam
    ctx.fillStyle = '#5c3419';
    ctx.fillRect(loomL - 26, beamY, loomW + 52, 16);

    // 4. Woven saree cascading down over breast beam (each row remembers its woven silk!)
    const liftY = state.loomLifted ? -28 : 0;
    const rowH = Math.max(5, (h - beamY - 28) / state.loomRows.length);
    state.loomRows.forEach((row, idx) => {
      const y = beamY + 16 + idx * rowH + liftY;
      const borderW = loomW * 0.16;
      // Left Zari Border
      ctx.fillStyle = row.border.color;
      ctx.fillRect(loomL, y, borderW, rowH + 0.5);
      ctx.fillStyle = row.border.accent;
      ctx.fillRect(loomL + borderW - 6, y, 4, rowH + 0.5);
      // Right Zari Border
      ctx.fillStyle = row.border.color;
      ctx.fillRect(loomR - borderW, y, borderW, rowH + 0.5);
      ctx.fillStyle = row.border.accent;
      ctx.fillRect(loomR - borderW + 2, y, 4, rowH + 0.5);
      // Center Body (or Pallu if chosen for top rows)
      const centerSilk = (idx < 10 && row.pallu) ? row.pallu : row.body;
      ctx.fillStyle = centerSilk.color;
      ctx.fillRect(loomL + borderW, y, loomW - borderW * 2, rowH + 0.5);
      if (idx % 5 === 0) {
        ctx.fillStyle = centerSilk.accent;
        for (let bx = loomL + borderW + 30; bx < loomR - borderW - 20; bx += 48) {
          ctx.fillRect(bx, y + 1, 5, 4);
        }
      }
    });
  }

  // ── INTERACTIVE HANDLERS EXPORTED ON SFSHOWCASE ──
  function selectHero(idx) {
    if (idx === state.heroIdx) return;
    state.prevHeroIdx = state.heroIdx;
    state.heroIdx = ((idx % HERO_SILKS.length) + HERO_SILKS.length) % HERO_SILKS.length;
    state.heroFoldProgress = 0.05;
    const s = HERO_SILKS[state.heroIdx];
    const title = document.getElementById('sfHeroSilkTitle');
    const sub = document.getElementById('sfHeroSilkSub');
    const modelImg = document.getElementById('sfHeroModelImg');
    if (title) title.textContent = s.name;
    if (sub) sub.innerHTML = `${s.subtitle} &nbsp;&bull;&nbsp; <b>${formatINR(s.price)}</b>`;
    if (modelImg) {
      modelImg.src = s.img;
      modelImg.onerror = () => { modelImg.src = s.fallbackImg; };
    }
    document.querySelectorAll('#sfHeroSwatchRow .sf-silk-swatch').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.heroIdx);
    });
  }

  function stepHero(delta) {
    selectHero(state.heroIdx + delta);
  }

  function addHeroToBag() {
    dispatchAddToBag(HERO_SILKS[state.heroIdx]);
  }

  function wishlistHero() {
    dispatchToggleWishlist(HERO_SILKS[state.heroIdx]);
  }

  function openMood(idx) {
    state.activeMoodIdx = idx;
    document.querySelectorAll('.sf-mood-arch').forEach((el, i) => {
      el.classList.toggle('is-open', i === idx);
    });
  }

  function layoutLookLineup() {
    const cards = document.querySelectorAll('[data-look-card]');
    const n = TRY_THE_LOOKS.length;
    cards.forEach((card, i) => {
      let diff = i - state.lookIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      const absD = Math.abs(diff);
      const scale = absD === 0 ? 1 : (absD === 1 ? 0.72 : (absD === 2 ? 0.52 : 0.36));
      const x = diff * 135;
      const y = absD * -14;
      const blur = absD >= 2 ? 3 : 0;
      const z = 12 - absD;
      const opacity = absD > 3 ? 0 : Math.max(0.45, 1 - absD * 0.22);
      card.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      card.style.zIndex = String(z);
      card.style.opacity = String(opacity);
      card.style.filter = blur ? `blur(${blur}px)` : 'none';
    });
  }

  function selectLook(idx) {
    const n = TRY_THE_LOOKS.length;
    state.lookIdx = ((idx % n) + n) % n;
    state.lookFocusedPiece = -1;
    const lk = TRY_THE_LOOKS[state.lookIdx];
    const grid = document.getElementById('sfLookPiecesGrid');
    const title = document.getElementById('sfLookTitle');
    const cnt = document.getElementById('sfLookCounter');
    const fp = document.getElementById('sfLookFinalPrice');
    const op = document.getElementById('sfLookOldPrice');
    if (grid) {
      grid.classList.remove('has-focus');
      grid.innerHTML = renderLookPiecesHTML(lk);
    }
    if (title) title.textContent = lk.name;
    if (cnt) cnt.textContent = `${state.lookIdx + 1} of ${n}`;
    const total = lk.pieces.reduce((s, p) => s + p.price, 0);
    if (fp) fp.textContent = formatINR(Math.round(total * 0.9));
    if (op) op.textContent = formatINR(total);
    layoutLookLineup();
  }

  function stepLook(delta) {
    selectLook(state.lookIdx + delta);
  }

  function focusLookPiece(idx) {
    state.lookFocusedPiece = idx;
    const grid = document.getElementById('sfLookPiecesGrid');
    const centerCard = document.querySelector(`[data-look-card="${state.lookIdx}"] img`);
    if (grid) grid.classList.toggle('has-focus', idx >= 0);
    document.querySelectorAll('#sfLookPiecesGrid .sf-look-piece').forEach((el, i) => {
      el.classList.toggle('is-focused', i === idx);
    });
    if (centerCard) {
      if (idx >= 0) {
        const pt = TRY_THE_LOOKS[state.lookIdx].pieces[idx]?.focus || [50, 50];
        centerCard.style.transformOrigin = `${pt[0]}% ${pt[1]}%`;
        centerCard.style.transform = 'scale(1.68)';
      } else {
        centerCard.style.transform = 'scale(1)';
      }
    }
  }

  function addLookPiece(idx) {
    const lk = TRY_THE_LOOKS[state.lookIdx];
    const pc = lk.pieces[idx];
    if (pc) dispatchAddToBag({ id: `lk-${lk.id}-${idx}`, name: pc.name, price: pc.price, img: pc.img, category: 'Ensemble Piece' });
  }

  function addFullLookToBag() {
    const lk = TRY_THE_LOOKS[state.lookIdx];
    const total = Math.round(lk.pieces.reduce((s, p) => s + p.price, 0) * 0.9);
    dispatchAddToBag({ id: lk.id, name: `${lk.name} (6-Piece Look • 10% Off)`, price: total, img: lk.img, category: 'Complete Look' });
  }

  function nudgeMuse(delta) {
    state.museOffset += delta;
  }

  function addActiveMuseToBag() {
    const n = MUSE_PANELS.length;
    const idx = ((Math.round(state.museOffset) % n) + n) % n;
    dispatchAddToBag(MUSE_PANELS[idx]);
  }

  function refreshArcStage() {
    const stage = document.getElementById('sfArcWheelStage');
    const prods = (typeof window !== 'undefined' && Array.isArray(window.products)) ? window.products : [];
    if (stage) stage.innerHTML = renderArcWheelHTML(prods);
    document.querySelectorAll('#sfArcCatPills .sf-arc-pill').forEach(btn => {
      btn.classList.toggle('is-active', btn.textContent === state.arcCat);
    });
  }

  function setArcCat(cat) {
    state.arcCat = cat;
    state.arcOffset = 0;
    refreshArcStage();
  }

  function setArcPrice(val) {
    state.arcPrice = val;
    state.arcOffset = 0;
    refreshArcStage();
  }

  function stepArc(delta) {
    state.arcOffset += delta;
    refreshArcStage();
  }

  function addArcCard(idx) {
    const prods = (typeof window !== 'undefined' && Array.isArray(window.products)) ? window.products : [];
    let items = getForeverCardsData(prods);
    if (state.arcCat === "Women's Dresses") items = items.filter(x => x.isDress);
    else if (state.arcCat !== 'All') items = items.filter(x => String(x.category || '').toLowerCase().includes(state.arcCat.toLowerCase()));
    if (state.arcPrice === 'under10k') items = items.filter(x => x.price < 10000);
    else if (state.arcPrice === '10k25k') items = items.filter(x => x.price >= 10000 && x.price <= 25000);
    else if (state.arcPrice === 'above25k') items = items.filter(x => x.price > 25000);
    const chosen = items[idx];
    if (chosen) dispatchAddToBag(chosen);
  }

  function setRackFilter(cat) {
    state.rackFilter = cat;
    state.rackSelected = null;
    closeRackInspection();
    document.querySelectorAll('#sec-rack .sf-arc-pill').forEach(btn => {
      btn.classList.toggle('is-active', btn.textContent === cat);
    });
  }

  function openRackInspection(item) {
    state.rackSelected = item;
    state.rackShowBack = false;
    state.rackSelectedSize = (item.sizes && item.sizes[0]) || 'Free Size';
    const box = document.getElementById('sfRackInspection');
    if (!box) return;
    box.classList.add('active');
    renderRackInspectionContent();
  }

  function renderRackInspectionContent() {
    const box = document.getElementById('sfRackInspection');
    const item = state.rackSelected;
    if (!box || !item) return;
    const activePhoto = state.rackShowBack ? item.backImg : item.img;
    box.innerHTML = `
      <div style="display: flex; justify-content: center;">
        <img src="${activePhoto}" alt="${item.name}" style="max-height: 360px; max-width: 100%; border-radius: 16px; object-fit: cover; box-shadow: 0 22px 48px rgba(0,0,0,0.22);">
      </div>
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <span style="font-size: 12px; font-weight: 700; color: var(--sf-stone); text-transform: uppercase;">${item.type}</span>
          <button type="button" class="sf-pill-btn sf-pill-btn--cream" style="padding: 5px 14px;" onclick="SFShowcase.closeRackInspection()">Close ✕</button>
        </div>
        <h3 style="font-size: clamp(1.6rem, 2.8vw, 2.4rem); font-weight: 900; color: var(--sf-ink); margin: 0 0 8px;">${item.name}</h3>
        <div style="font-size: 22px; font-weight: 800; color: var(--sf-kumkum); margin-bottom: 14px;">${formatINR(item.price)}</div>
        <div style="display: inline-flex; background: #f3ede4; border-radius: 999px; padding: 3px; margin-bottom: 16px;">
          <button type="button" class="sf-arc-pill ${!state.rackShowBack ? 'is-active' : ''}" style="border:none;" onclick="SFShowcase.toggleRackSide(false)">Front</button>
          <button type="button" class="sf-arc-pill ${state.rackShowBack ? 'is-active' : ''}" style="border:none;" onclick="SFShowcase.toggleRackSide(true)">Back / Craft</button>
        </div>
        <div style="margin-bottom: 18px;">
          <div style="font-size: 12px; font-weight: 700; color: var(--sf-stone); margin-bottom: 6px;">Select Size</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${item.sizes.map(sz => `
              <button type="button" class="sf-rack-size-btn ${state.rackSelectedSize === sz ? 'is-selected' : ''}" onclick="SFShowcase.pickRackSize('${sz.replace(/'/g, "\\'")}')">${sz}</button>
            `).join('')}
          </div>
        </div>
        <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.addSelectedRackToBag()">
          Add to bag <span class="sf-pill-circle">+</span>
        </button>
      </div>
    `;
  }

  function toggleRackSide(isBack) {
    state.rackShowBack = isBack;
    renderRackInspectionContent();
  }

  function pickRackSize(sz) {
    state.rackSelectedSize = sz;
    renderRackInspectionContent();
  }

  function closeRackInspection() {
    state.rackSelected = null;
    const box = document.getElementById('sfRackInspection');
    if (box) box.classList.remove('active');
  }

  function addSelectedRackToBag() {
    if (!state.rackSelected) return;
    dispatchAddToBag({ ...state.rackSelected, size: state.rackSelectedSize });
    closeRackInspection();
  }

  function selectReel(idx) {
    const n = REELS_DATA.length;
    state.reelIdx = ((idx % n) + n) % n;
    const strip = document.getElementById('sfReelsStrip');
    if (strip) strip.innerHTML = renderReelsStripHTML();
  }

  function stepReel(delta) {
    selectReel(state.reelIdx + delta);
  }

  function toggleReelPlay() {
    state.reelPlaying = !state.reelPlaying;
    const btn = document.getElementById('sfReelPlayBtn');
    if (btn) btn.textContent = state.reelPlaying ? '❚❚' : '▶';
  }

  function openReelModal(idx) {
    const r = REELS_DATA[idx] || REELS_DATA[0];
    state.reelOpenIdx = idx;
    const modal = document.getElementById('sfReelStoryModal');
    const body = document.getElementById('sfReelStoryBody');
    if (!modal || !body) return;
    body.innerHTML = `
      <div style="position: relative; width: 100%; height: 100%;">
        <video src="${r.video}" autoplay loop controls playsinline style="width: 100%; height: 100%; object-fit: cover;"></video>
        <div style="position: absolute; top: 14px; left: 14px; right: 14px; display: flex; justify-content: space-between; align-items: center;">
          <span style="background: rgba(21,17,13,0.75); color: #fff; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">${r.tag} • ${r.title}</span>
          <button type="button" onclick="SFShowcase.closeReelModal()" style="width: 34px; height: 34px; border-radius: 50%; border: none; background: rgba(255,255,255,0.9); font-weight: 800; cursor: pointer;">✕</button>
        </div>
        <div style="position: absolute; left: 16px; right: 16px; bottom: 68px; display: flex; justify-content: space-between; align-items: center; background: rgba(21,17,13,0.85); padding: 10px 14px; border-radius: 14px; border: 1px solid rgba(226,182,92,0.4);">
          <div style="color: #fff;">
            <div style="font-size: 14px; font-weight: 800;">${r.title}</div>
            <div style="font-size: 12px; color: var(--sf-light-gold);">${formatINR(r.price)}</div>
          </div>
          <button type="button" class="sf-pill-btn sf-pill-btn--kumkum" onclick="SFShowcase.addReelToBag(${idx})">
            Add to bag <span class="sf-pill-circle">+</span>
          </button>
        </div>
      </div>
    `;
    modal.classList.add('active');
  }

  function closeReelModal() {
    const modal = document.getElementById('sfReelStoryModal');
    const body = document.getElementById('sfReelStoryBody');
    if (body) body.innerHTML = '';
    if (modal) modal.classList.remove('active');
  }

  function addReelToBag(idx) {
    const r = REELS_DATA[idx];
    if (r) dispatchAddToBag({ id: r.id, name: r.title, price: r.price, img: r.img, category: r.tag });
    closeReelModal();
  }

  function lightBridalLamp(idx) {
    state.bridalLit.add(idx);
    state.bridalActiveIdx = idx;
    document.querySelectorAll('#sfBridalLampsBar .sf-lamp-btn').forEach((btn, i) => {
      btn.classList.toggle('is-lit', state.bridalLit.has(i));
    });
    const dots = document.getElementById('sfBridalLampDots');
    if (dots) {
      dots.innerHTML = BRIDAL_LAMPS.map((_, i) => `<span class="sf-lamp-dot ${state.bridalLit.has(i) ? 'is-lit' : ''}"></span>`).join('') +
        `<span style="font-size: 11.5px; color: rgba(255,255,255,0.78); margin-left: 6px;">${state.bridalLit.size} of ${BRIDAL_LAMPS.length} lamps lit</span>`;
    }
    const info = document.getElementById('sfBridalActiveInfo');
    if (info) info.innerHTML = renderBridalInfoHTML();
  }

  function addBridalToBag() {
    const b = BRIDAL_LAMPS[state.bridalActiveIdx] || BRIDAL_LAMPS[0];
    dispatchAddToBag({ id: b.id, name: b.name, price: b.price, img: b.img, category: 'Bridal' });
  }

  function pickLoomSilk(idx) {
    if (state.loomPalluIdx !== null) {
      state.loomBorderIdx = idx;
      state.loomBodyIdx = (idx + 2) % LOOM_SILKS.length;
      state.loomPalluIdx = null;
      state.loomLifted = false;
    } else if (state.loomBodyIdx === null) {
      state.loomBodyIdx = idx;
    } else {
      state.loomPalluIdx = idx;
      state.loomLifted = true;
    }

    // Add woven rows with new choice so change travels down the cloth!
    for (let k = 0; k < 7; k++) {
      state.loomRows.unshift({
        border: LOOM_SILKS[state.loomBorderIdx],
        body: LOOM_SILKS[state.loomBodyIdx],
        pallu: state.loomPalluIdx !== null ? LOOM_SILKS[state.loomPalluIdx] : null
      });
      state.loomRows.pop();
    }

    const b = LOOM_SILKS[state.loomBorderIdx];
    const bd = LOOM_SILKS[state.loomBodyIdx];
    const pl = state.loomPalluIdx !== null ? LOOM_SILKS[state.loomPalluIdx] : null;
    const rawP = b.price + bd.price + (pl ? pl.price : 0);
    const bnEl = document.getElementById('sfLoomBorderName');
    const bdnEl = document.getElementById('sfLoomBodyName');
    const pnEl = document.getElementById('sfLoomPalluName');
    const totEl = document.getElementById('sfLoomTotal');
    const stepEl = document.getElementById('sfLoomPromptStep');
    if (bnEl) bnEl.textContent = b.name;
    if (bdnEl) bdnEl.textContent = bd.name;
    if (pnEl) pnEl.textContent = pl ? pl.name : 'Choose below';
    if (totEl) totEl.textContent = formatINR(Math.round(rawP * 0.9));
    if (stepEl) stepEl.textContent = pl ? 'Custom saree woven! Add to bag or weave another.' : 'Now pick a silk for the Pallu:';
    document.querySelectorAll('#sfLoomSwatchRow .sf-loom-chip').forEach((chip, i) => {
      chip.classList.toggle('is-used', i === state.loomBorderIdx || i === state.loomBodyIdx || i === state.loomPalluIdx);
    });
  }

  function resetLoom() {
    state.loomPalluIdx = null;
    state.loomLifted = false;
    state.loomRows = [];
    const pnEl = document.getElementById('sfLoomPalluName');
    if (pnEl) pnEl.textContent = 'Waiting for silk';
  }

  function addLoomBundleToBag() {
    const b = LOOM_SILKS[state.loomBorderIdx];
    const bd = LOOM_SILKS[state.loomBodyIdx];
    const pl = state.loomPalluIdx !== null ? LOOM_SILKS[state.loomPalluIdx] : LOOM_SILKS[4];
    const price = Math.round((b.price + bd.price + pl.price) * 0.9);
    dispatchAddToBag({
      id: `loom-${b.id}-${bd.id}-${pl.id}`,
      name: `Custom Loom Saree (${b.name} + ${bd.name} + ${pl.name})`,
      price,
      img: 'assets/kanchipuram-loom.jpg',
      category: 'Bespoke Loom'
    });
  }

  function subscribeNewsletter(form) {
    if (typeof window !== 'undefined' && typeof window.toast === 'function') {
      window.toast('Thank you for joining the Shanmuka Fashions Heritage Registry.');
    }
    if (form && typeof form.reset === 'function') form.reset();
  }

  function mountHome() {
    state.mounted = true;
    initFloatingNav();
    layoutLookLineup();
    startAnimationLoop();

    if (typeof document === 'undefined') return;

    // Track pointer for silk light/flame/shuttle interactions
    const home = document.getElementById('sfShowcaseHome');
    if (home && !home._sfPointerBound) {
      home._sfPointerBound = true;
      home.addEventListener('pointermove', (e) => {
        const w = window.innerWidth || 1280;
        const h = window.innerHeight || 800;
        state.pointerX = e.clientX / w;
        state.pointerY = e.clientY / h;
        state.loomShuttleX = e.clientX / w;

        const rack = document.getElementById('sfRackCanvas');
        if (rack) {
          const rr = rack.getBoundingClientRect();
          if (e.clientY >= rr.top && e.clientY <= rr.bottom) {
            state.rackHoverX = e.clientX - rr.left;
          } else {
            state.rackHoverX = -1;
          }
        }
      }, { passive: true });
    }

    const rackCanvas = document.getElementById('sfRackCanvas');
    if (rackCanvas && !rackCanvas._sfClickBound) {
      rackCanvas._sfClickBound = true;
      rackCanvas.addEventListener('click', (e) => {
        const rr = rackCanvas.getBoundingClientRect();
        const clickX = e.clientX - rr.left;
        const items = getFilteredRackItems();
        let best = null;
        let bestDist = 9999;
        items.forEach(item => {
          const d = Math.abs((item._hitX || 0) - clickX);
          if (d < bestDist) {
            bestDist = d;
            best = item;
          }
        });
        if (best && bestDist < 85) openRackInspection(best);
      });
    }

    const museCanvas = document.getElementById('sfMuseCanvas');
    if (museCanvas && !museCanvas._sfDragBound) {
      museCanvas._sfDragBound = true;
      museCanvas.addEventListener('pointerdown', (e) => {
        state.museDragging = true;
        state.museLastX = e.clientX;
      });
      window.addEventListener('pointermove', (e) => {
        if (!state.museDragging) return;
        const dx = e.clientX - state.museLastX;
        state.museLastX = e.clientX;
        state.museOffset -= dx * 0.01;
      }, { passive: true });
      window.addEventListener('pointerup', () => {
        state.museDragging = false;
      }, { passive: true });
    }
  }

  function unmountHome() {
    state.mounted = false;
    if (state.rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  return {
    HERO_SILKS,
    SIX_MOODS,
    TRY_THE_LOOKS,
    MUSE_PANELS,
    RACK_ITEMS,
    REELS_DATA,
    BRIDAL_LAMPS,
    LOOM_SILKS,
    renderHomeSectionsHTML,
    mountHome,
    unmountHome,
    runOpeningSequence,
    skipOpening,
    initFloatingNav,
    jumpToSection,
    selectHero,
    stepHero,
    addHeroToBag,
    wishlistHero,
    openMood,
    selectLook,
    stepLook,
    focusLookPiece,
    addLookPiece,
    addFullLookToBag,
    nudgeMuse,
    addActiveMuseToBag,
    setArcCat,
    setArcPrice,
    stepArc,
    addArcCard,
    setRackFilter,
    openRackInspection,
    toggleRackSide,
    pickRackSize,
    closeRackInspection,
    addSelectedRackToBag,
    selectReel,
    stepReel,
    toggleReelPlay,
    openReelModal,
    closeReelModal,
    addReelToBag,
    lightBridalLamp,
    addBridalToBag,
    pickLoomSilk,
    resetLoom,
    addLoomBundleToBag,
    subscribeNewsletter
  };
}));
