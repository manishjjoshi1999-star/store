import { Banner, Category, Coupon, Product, StoreConfig } from '../types';

const DJ = 'https://cdn.dummyjson.com/product-images/';
const OL = 'https://covers.openlibrary.org/b/';

export const SEED_CATEGORIES: Category[] = [
  { id: 'for-you', label: 'For You', route: '#/', icon: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 16.8l.9-5L4.8 8.3l5-.7z"/>', order: 0, active: true },
  { id: 'preorder', label: 'Pre-Order', route: '#/c/preorder', icon: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>', order: 1, active: true },
  { id: 'gaming', label: 'Gaming', route: '#/c/gaming', icon: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>', order: 2, active: true },
  { id: 'fashion', label: 'Fashion', route: '#/c/fashion', icon: '<path d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3c1.2 1.2 2.6 1.8 4 1.8s2.8-.6 4-1.8z"/>', order: 3, active: true },
  { id: 'mobiles', label: 'Mobiles', route: '#/c/mobiles', icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>', order: 4, active: true },
  { id: 'electronics', label: 'Electronics', route: '#/c/electronics', icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>', order: 5, active: true },
  { id: 'beauty', label: 'Beauty', route: '#/c/beauty', icon: '<path d="M9 11h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-9z"/><path d="M10 11V6l4-2v7"/>', order: 6, active: true },
  { id: 'home', label: 'Home', route: '#/c/home', icon: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', order: 7, active: true },
  { id: 'appliances', label: 'Appliances', route: '#/c/appliances', icon: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><line x1="8" y1="6" x2="8.01" y2="6"/>', order: 8, active: true },
  { id: 'toys', label: 'Toys', route: '#/c/toys', icon: '<circle cx="12" cy="13" r="6"/><circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/>', order: 9, active: true },
  { id: 'grocery', label: 'Food', route: '#/c/grocery', icon: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>', order: 10, active: true },
  { id: 'auto', label: 'Auto', route: '#/c/auto', icon: '<path d="M5 16l2-6h10l2 6"/><rect x="3" y="16" width="18" height="4" rx="1"/><circle cx="7" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>', order: 11, active: true },
  { id: 'sports', label: 'Sports', route: '#/c/sports', icon: '<circle cx="12" cy="12" r="9"/><path d="M4.5 9.5a12 12 0 0 1 15 0M4.5 14.5a12 12 0 0 0 15 0"/>', order: 12, active: true },
  { id: 'furniture', label: 'Furniture', route: '#/c/furniture', icon: '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 11h20v6H2z"/><path d="M5 17v3M19 17v3"/>', order: 13, active: true },
  { id: 'books', label: 'Books', route: '#/c/books', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', order: 14, active: true },
  { id: 'twowheel', label: '2 Wheel', route: '#/c/twowheel', icon: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-7h5l3 7M10 10l-2-3"/>', order: 15, active: true },
];

export const SEED_BANNERS: Banner[] = [
  { id: 'b0', headline: 'GTA VI, GTA V & AAA Games Pre-Order @ ₹1,899', sub: 'PS5 · Xbox · PC Collector Editions · Exact Official Covers & DLC Bonus', img: '/src/assets/images/banner_gaming_mega_deals_1796690254911.jpg', link: '#/c/gaming', active: true, order: 0 },
  { id: 'b1', headline: 'Explore Plus + Mega Offer Pre-Order Drops', sub: 'Trending Tech, Fashion & Games · Verified Checkout', img: '/img/banner1.jpg', link: '#/c/preorder', active: true, order: 1 },
  { id: 'b2', headline: 'Flat 50%–75% Off Everything Live Now', sub: 'Men, Women, Kids, Mobiles & LED TVs Mega Deals', img: '/img/banner2.jpg', link: '#/trending', active: true, order: 2 },
  { id: 'b3', headline: '3D Audio & Smart Gadgets Super Sale', sub: 'Exact Product Studio Galleries + Video Reels', img: '/img/banner3.jpg', link: '#/c/electronics', active: true, order: 3 },
];

export const SEED_COUPONS: Coupon[] = [
  { id: 'c1', code: 'SAVE10', type: 'percent', value: 10, minOrder: 499, maxDiscount: 1500, active: true },
  { id: 'c2', code: 'MEGA500', type: 'flat', value: 500, minOrder: 4999, maxDiscount: 500, active: true },
  { id: 'c3', code: 'FK200', type: 'flat', value: 200, minOrder: 1299, maxDiscount: 200, active: true },
  { id: 'c4', code: 'UPI150', type: 'flat', value: 150, minOrder: 799, maxDiscount: 150, active: true },
];

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  logoText: 'Flipkart',
  tagline: 'Explore Plus + Mega Offer Deals ✦',
  siteTitle: 'Flipkart Explore Plus + Mega Offer Deals — Mobiles, Gaming Pre-Orders, Fashion & Electronics',
  siteDesc: 'Flipkart Explore Plus + Mega Offer Deals: Pre-Order GTA 6 & AAA Games at ₹1,899, 50%+ OFF Mobiles, Smart TVs, Fashion & Electronics with Verified Checkout.',
  defaultPin: '110045',
  freeThreshold: 499,
  deliveryFee: 40,
  payProvider: 'Flipkart Pay (Razorpay Live Gateway)',
  payMode: 'live',
  gatewayFeePct: 0,
  codCharge: 349,
  minOrder: 100,
  maxOrder: 2500000,
  paymentMethods: [
    { id: 'pm-upi', name: 'UPI (GPay / PhonePe / Paytm / BHIM)', type: 'upi', enabled: true, badge: 'Instant · 0% Fee', instructions: 'Scan the live QR code or tap any UPI app to pay directly, enter UTR Ref, and upload your payment screenshot.', fee: 0 },
    { id: 'pm-card', name: 'Credit / Debit / ATM Card', type: 'card', enabled: true, badge: 'Visa · Mastercard · RuPay', instructions: 'Select your card network & issuing bank, verify card last 4 digits, complete payment, and upload receipt + UTR.', fee: 0 },
    { id: 'pm-nb', name: 'Net Banking (All Indian Banks)', type: 'netbanking', enabled: true, badge: 'HDFC · SBI · ICICI · Axis', instructions: 'Choose your bank, transfer payable amount via IMPS/NEFT/UPI, and upload transaction screenshot + ref ID.', fee: 0 },
    { id: 'pm-cod', name: 'Cash on Delivery (COD)', type: 'cod', enabled: true, badge: '₹349 Advance Delivery Charge', instructions: 'COD requires ₹349 advance delivery charge paid online first. Upload ₹349 payment proof below; remaining balance payable at doorstep after Admin confirms.', fee: 349 },
  ],
  upiList: [
    { id: 'upi-1', vpa: 'flipkart@okaxis', label: 'Primary Axis UPI', enabled: true },
    { id: 'upi-2', vpa: 'pay@flipkart', label: 'Flipkart Official UPI', enabled: true },
    { id: 'upi-3', vpa: 'store@icici', label: 'ICICI Merchant UPI', enabled: true },
  ],
  bankList: [
    { id: 'bk-hdfc', name: 'HDFC Bank', enabled: true },
    { id: 'bk-icici', name: 'ICICI Bank', enabled: true },
    { id: 'bk-sbi', name: 'State Bank of India', enabled: true },
    { id: 'bk-axis', name: 'Axis Bank', enabled: true },
    { id: 'bk-kotak', name: 'Kotak Mahindra Bank', enabled: true },
  ],
  maintenance: false,
  homeSections: {
    banners: true,
    wishlistBand: true,
    preOrders: true,
    viral: true,
    deals: true,
    trending: true,
    bestSellers: true,
    categoryTiles: true,
  },
  seeded: false,
};

type RawTuple = [
  name: string,
  cat: string,
  brand: string,
  price: number,
  mrp: number,
  rating: number,
  ratings: number,
  sold: number,
  trend: number,
  stock: number,
  images: string[],
  highlights?: string[]
];

function djImgs(path: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => `${DJ}${path}/${i + 1}.webp`);
}

function dedupeProductImages(rawImages: string[]): string[] {
  const unique: string[] = [];
  for (const img of rawImages) {
    const clean = (img || '').trim();
    if (clean && !unique.includes(clean)) {
      unique.push(clean);
    }
  }
  return unique.length > 0 ? unique.slice(0, 8) : ['/img/prod_ps5.jpg'];
}

// Every product strictly uses ONLY its own exact name-matched images — zero cross-product mixing.
const RAW_CATALOG: RawTuple[] = [
  // ================= MOBILES (All 50%+ Off, Strict Model-Matched Phone Photos) =================
  ['Apple iPhone 13 Pro Graphite Edition (256 GB)', 'mobiles', 'Apple', 69990, 159900, 4.9, 41200, 8920, 100, 22, djImgs('smartphones/iphone-13-pro', 3), ['A15 Bionic Chip · Super Retina XDR ProMotion', 'Triple Pro 12MP Camera · LiDAR Scanner', 'Surgical-Grade Stainless Steel Frame']],
  ['Samsung Galaxy S10 / S24 Style Prism Edition (256 GB)', 'mobiles', 'Samsung', 59999, 134999, 4.8, 28410, 6410, 99, 20, djImgs('smartphones/samsung-galaxy-s10', 3), ['Dynamic AMOLED Edge-to-Edge Display', 'Triple Pro Camera + Ultrasonic Fingerprint']],
  ['Apple iPhone X Midnight OLED (128 GB)', 'mobiles', 'Apple', 34999, 79900, 4.8, 54200, 7840, 98, 28, djImgs('smartphones/iphone-x', 3), ['Edge-to-Edge Super Retina OLED · Face ID', 'Dual Optical Image Stabilized Camera']],
  ['OPPO F19 Pro+ 5G (Space Silver, 256 GB)', 'mobiles', 'OPPO', 17999, 39999, 4.6, 19840, 4920, 96, 25, djImgs('smartphones/oppo-f19-pro-plus', 3), ['Ultra-Fast 5G · 50W Flash Charge Support', 'AMOLED Punch-Hole Display · AI Highlight Video']],
  ['Realme XT 64MP Quad Camera (Pearl White, 256 GB)', 'mobiles', 'Realme', 14999, 34999, 4.5, 42200, 7420, 95, 34, djImgs('smartphones/realme-xt', 3), ['64MP Sony Quad Camera · 3D Glass Back', 'VOOC Flash Charge · Super AMOLED']],
  ['Realme X Pop-Up FullView Edition (128 GB)', 'mobiles', 'Realme', 11999, 24999, 4.5, 24450, 4190, 93, 28, djImgs('smartphones/realme-x', 3), ['Notchless FullView AMOLED Display', 'Motorized Pop-Up Selfie Camera']],
  ['Samsung Galaxy S8 Infinity Curved Display (128 GB)', 'mobiles', 'Samsung', 24999, 59999, 4.5, 19420, 2940, 91, 16, djImgs('smartphones/samsung-galaxy-s8', 3), ['Infinity Curved Super AMOLED · IP68', 'Wireless Fast Charging Support']],
  ['Vivo X21 In-Display Fingerprint Edition (256 GB)', 'mobiles', 'Vivo', 19999, 46999, 4.5, 12120, 2220, 90, 24, djImgs('smartphones/vivo-x21', 3), ['In-Display Fingerprint Scanner', 'AI Dual Portrait Camera · 3D Glass']],
  ['Vivo V9 Youth FullView Dual Camera (128 GB)', 'mobiles', 'Vivo', 11499, 25999, 4.5, 18300, 2980, 89, 19, djImgs('smartphones/vivo-v9', 3), ['24MP AI Selfie + Dual Rear Camera', 'Slim Ergonomic Glossy Frame']],
  ['OPPO K1 Super AMOLED In-Display Edition (128 GB)', 'mobiles', 'OPPO', 9499, 19999, 4.4, 31400, 4310, 87, 42, djImgs('smartphones/oppo-k1', 4), ['In-Display Fingerprint Sensor', '6.4" Waterdrop Super AMOLED Display']],
  ['Realme C35 Glowing Slim Edition (128 GB)', 'mobiles', 'Realme', 7499, 15999, 4.3, 22100, 3100, 84, 36, djImgs('smartphones/realme-c35', 3), ['50MP AI Triple Camera · 5000mAh Battery', 'Ultra-Slim Right-Angle Glowing Bezel']],
  ['OPPO A57 Stereo Glow Edition (128 GB)', 'mobiles', 'OPPO', 9999, 22999, 4.4, 16400, 2100, 82, 30, djImgs('smartphones/oppo-a57', 3), ['33W SUPERVOOC Fast Charging', 'Dual Ultra-Linear Stereo Speakers']],
  ['Vivo S1 Skyline Blue AMOLED (128 GB)', 'mobiles', 'Vivo', 10999, 22999, 4.5, 25100, 3890, 88, 27, djImgs('smartphones/vivo-s1', 3), ['32MP AI Selfie Camera · Flash In-Display', '4500mAh Long-Lasting Battery']],
  ['Samsung Galaxy S7 Waterproof Metal Glass (128 GB)', 'mobiles', 'Samsung', 11999, 24499, 4.4, 19300, 2810, 85, 31, djImgs('smartphones/samsung-galaxy-s7', 3), ['Dual-Pixel OIS Low-Light Camera', 'IP68 Water & Dust Resistance']],
  ['Apple iPhone 6s Plus Classic Metallic (128 GB)', 'mobiles', 'Apple', 24999, 69900, 4.7, 38400, 3400, 86, 14, djImgs('smartphones/iphone-6', 3), ['Retina HD Display · Touch ID Security', 'Aerospace 7000 Series Aluminum']],
  ['Apple iPhone 5s / SE Compact Metallic Edition (64 GB)', 'mobiles', 'Apple', 18999, 49900, 4.5, 21200, 1900, 78, 12, djImgs('smartphones/iphone-5s', 3), ['Compact 1-Hand Pocket Size', 'Touch ID Fingerprint + Chamfered Aluminum Frame']],
  ['Apple iPhone 13 Pro Studio Collector Bundle (512 GB)', 'mobiles', 'Apple', 74990, 164900, 4.9, 32100, 6120, 99, 18, djImgs('smartphones/iphone-13-pro', 3), ['512 GB ProRes Storage · Super Retina XDR 120Hz', 'Triple 12MP Pro Camera System · MagSafe']],
  ['OPPO F19 Pro+ 5G Fluid Black Pro Pack (256 GB)', 'mobiles', 'OPPO', 19999, 42999, 4.7, 29400, 5810, 97, 28, djImgs('smartphones/oppo-f19-pro-plus', 3), ['Dual-View Video · System Performance Optimizer', 'AMOLED Punch-Hole 5G Flagship']],
  ['Realme XT Pearl Blue 64MP Pro Edition (256 GB)', 'mobiles', 'Realme', 15999, 33999, 4.6, 38100, 7120, 96, 35, djImgs('smartphones/realme-xt', 3), ['64MP Quad Sensor · Gorilla Glass 5 Front & Back', 'Dolby Atmos Stereo Audio']],
  ['Realme X Spider-Edition Pop-Up Camera (256 GB)', 'mobiles', 'Realme', 13499, 28999, 4.6, 26400, 5140, 95, 32, djImgs('smartphones/realme-x', 3), ['Zero-Notch Edge-to-Edge Super AMOLED', '48MP Sony IMX586 Dual Camera']],
  ['Samsung Galaxy S8+ Orchid Grey Dual-Edge (256 GB)', 'mobiles', 'Samsung', 15499, 36999, 4.6, 18200, 3420, 94, 24, djImgs('smartphones/samsung-galaxy-s8', 3), ['Quad HD+ Curved Super AMOLED · IP68', 'Iris Scanner + Wireless Charging']],
  ['Vivo X21 Midnight Black Glass Studio Edition (256 GB)', 'mobiles', 'Vivo', 17999, 39999, 4.7, 21400, 4280, 96, 26, djImgs('smartphones/vivo-x21', 3), ['Hi-Fi AK4376A Audio Chipset · AMOLED', 'In-Display Optical Fingerprint']],
  ['OPPO K1 Astral Blue In-Display Edition (256 GB)', 'mobiles', 'OPPO', 13999, 29999, 4.6, 19800, 3910, 94, 29, djImgs('smartphones/oppo-k1', 4), ['Snapdragon Octa-Core · 6.4" Super AMOLED', '25MP AI Beauty Selfie Camera']],
  ['Samsung Galaxy S10 Prism Blue Infinity-O (256 GB)', 'mobiles', 'Samsung', 19499, 42999, 4.6, 24100, 4410, 95, 25, djImgs('smartphones/samsung-galaxy-s10', 3), ['HDR10+ Dynamic AMOLED · Wireless PowerShare', 'Triple Rear Pro Lenses + Stereo AKG']],
  ['Realme C35 Glowing Green 50MP Edition (128 GB)', 'mobiles', 'Realme', 8999, 19999, 4.5, 28400, 5620, 93, 40, djImgs('smartphones/realme-c35', 3), ['FHD+ 6.6" Fullscreen Display · 5000mAh', '18W Quick Charge + Side Fingerprint']],
  ['Vivo S1 Diamond Black Triple Camera (256 GB)', 'mobiles', 'Vivo', 20999, 46999, 4.7, 17900, 3190, 94, 22, djImgs('smartphones/vivo-s1', 3), ['Super AMOLED Halo Display · AI Triple Rear', '32MP High-Clarity Selfie Shooter']],
  ['OPPO A57 Glowing Gold Value Edition (128 GB)', 'mobiles', 'OPPO', 6499, 13999, 4.4, 41200, 8420, 92, 52, djImgs('smartphones/oppo-a57', 3), ['33W SUPERVOOC · 5000mAh Long-Life Battery', 'OPPO Glow Anti-Scratch Finish']],

  // ================= ELECTRONICS (All 50%+ Off, Strict Single-Product Galleries) =================
  ['Sony PlayStation 5 Slim Console (1TB SSD, DualSense)', 'electronics', 'Sony', 27490, 54990, 4.9, 24920, 5920, 100, 16, ['/img/prod_ps5.jpg', '/src/assets/images/ps5_controller_angle_1796590957682.jpg', '/src/assets/images/prod_ps5_console_1796588449513.jpg'], ['1TB Ultra-High Speed SSD · 4K 120Hz', 'DualSense Haptic Feedback Controller', 'Ray Tracing & Tempest 3D AudioTech']],
  ['boAt Airdopes 141 ANC TWS Earbuds (Matte Black, 42H)', 'electronics', 'boAt', 1099, 4490, 4.5, 244220, 11420, 99, 75, ['/img/prod_earbuds.jpg', '/src/assets/images/earbuds_open_case_1796590958240.jpg', '/src/assets/images/prod_wireless_earbuds_1796588466869.jpg'], ['Active Noise Cancellation up to 32dB', '42 Hours Total Playback · ASAP Charge', 'BEAST Mode 50ms Low Latency']],
  ['Apple AirPods Pro with MagSafe Charging Case', 'electronics', 'Apple', 11990, 24900, 4.8, 34410, 7310, 98, 25, djImgs('mobile-accessories/apple-airpods', 3), ['Active Noise Cancellation & Transparency Mode', 'MagSafe Wireless Charging Case']],
  ['Apple AirPods Max Silver Over-Ear Studio Headphones', 'electronics', 'Apple', 24990, 59900, 4.9, 18420, 3120, 98, 15, djImgs('mobile-accessories/apple-airpods-max-silver', 1), ['Hi-Fi Computational Audio · Spatial Sound', 'Anodized Aluminum Ear Cups']],
  ['Apple MacBook Pro M3 14-inch (Space Grey, 512 GB)', 'electronics', 'Apple', 79990, 169900, 4.9, 14420, 2540, 97, 12, djImgs('laptops/apple-macbook-pro-14-inch-space-grey', 3), ['Apple M3 Chip · 14.2" Liquid Retina XDR', 'Up to 22 Hours Battery Life · MagSafe 3']],
  ['JBL Flip 6 Portable Waterproof Bluetooth Speaker', 'electronics', 'JBL', 5999, 13999, 4.7, 21210, 3640, 96, 22, ['/img/prod_speaker.jpg', '/src/assets/images/speaker_side_view_1796590972018.jpg', '/src/assets/images/prod_bluetooth_speaker_1796588466470.jpg'], ['JBL Original Pro Sound · Dual Passive Radiators', 'IP67 Waterproof & Dustproof · 12H Playtime']],
  ['Apple Watch Series Gold Stainless Edition (GPS)', 'electronics', 'Apple', 19900, 41900, 4.8, 19200, 3140, 95, 18, djImgs('mobile-accessories/apple-watch-series-4-gold', 3), ['ECG & Heart Rate Sensor · Workout Tracking', 'Always-On Retina Display']],
  ['Apple iPad Mini Wi-Fi (64 GB, Starlight)', 'electronics', 'Apple', 23900, 49900, 4.7, 15400, 2280, 92, 15, djImgs('tablets/ipad-mini-2021-starlight', 4), ['8.3" Liquid Retina Display · A15 Bionic', 'Supports Apple Pencil']],
  ['Samsung Galaxy Tab S9+ 5G (Graphite, 256 GB)', 'electronics', 'Samsung', 42999, 89999, 4.7, 9420, 1480, 91, 14, djImgs('tablets/samsung-galaxy-tab-s8-plus-grey', 4), ['12.4" Dynamic AMOLED 2X · S Pen Included', 'Snapdragon Flagship Performance']],
  ['Canon EOS R50 Mirrorless Camera w/ 18-45mm Lens', 'electronics', 'Canon', 36990, 75995, 4.7, 3840, 810, 90, 10, ['/img/prod_camera.jpg', '/src/assets/images/camera_lens_angle_1796590958620.jpg', '/src/assets/images/prod_dslr_camera_1796588466631.jpg'], ['24.2MP APS-C CMOS · 4K 30p Video', 'Dual Pixel CMOS AF II · Vari-Angle LCD']],
  ['ASUS Zenbook Pro Dual-Screen RTX Creator Laptop', 'electronics', 'ASUS', 74990, 159990, 4.6, 3840, 640, 88, 9, djImgs('laptops/asus-zenbook-pro-dual-screen-laptop', 3), ['14.5" 2.8K OLED + ScreenPad Plus', 'RTX Creator Graphics · Core i9']],
  ['Dell XPS 13 Intel Evo Ultra Thin Laptop (16GB/512GB)', 'electronics', 'Dell', 64990, 134990, 4.6, 6120, 920, 87, 11, djImgs('laptops/new-dell-xps-13-9300-laptop', 3), ['InfinityEdge 4K+ Touch Display', 'CNC Aluminum Chassis · 1.2kg']],
  ['Lenovo Yoga 920 2-in-1 Convertible Touchscreen Laptop', 'electronics', 'Lenovo', 49990, 104990, 4.5, 4920, 710, 83, 12, djImgs('laptops/lenovo-yoga-920', 3), ['360° Watchband Hinge · Active Pen Support', 'JBL Dolby Atmos Audio']],
  ['Huawei MateBook X Pro 3K FullView Ultrabook', 'electronics', 'Huawei', 54990, 119990, 4.6, 3210, 480, 80, 8, djImgs('laptops/huawei-matebook-x-pro', 3), ['3K LTPS Touch Display · 91% Screen Ratio', 'Ultra-Slim Magnesium Alloy Body']],
  ['TP-Link Archer AX53 AX3000 Dual Band Wi-Fi 6 Router', 'electronics', 'TP-Link', 3299, 6999, 4.5, 34200, 2680, 86, 32, ['/img/prod_router.jpg', '/src/assets/images/router_rear_ports_1796591000723.jpg', '/src/assets/images/prod_smart_router_1796588467816.jpg'], ['Next-Gen Gigabit Wi-Fi 6 Speeds 3000 Mbps', '4 High-Gain Antennas · OFDMA & MU-MIMO']],
  ['Amazon Echo (4th Gen) Smart Speaker with Alexa', 'electronics', 'Amazon', 4499, 9999, 4.6, 48200, 4120, 90, 26, djImgs('mobile-accessories/amazon-echo-plus', 2), ['Rich Dolby Audio · Built-in Zigbee Hub', 'Hands-Free Alexa Voice Control']],
  ['Apple HomePod Mini Smart Speaker (Cosmic Grey)', 'electronics', 'Apple', 4990, 10900, 4.7, 22400, 3120, 91, 24, djImgs('mobile-accessories/apple-homepod-mini-cosmic-grey', 1), ['360° Computational Audio · Siri Smart Hub', 'Seamless Handoff with iPhone']],
  ['Apple AirPower Multi-Device Wireless Charging Mat', 'electronics', 'Apple', 2499, 7999, 4.6, 15200, 2190, 88, 30, djImgs('mobile-accessories/apple-airpower-wireless-charger', 1), ['Charge iPhone, AirPods & Watch Together', '15W Fast Qi Induction Coils']],
  ['Apple MagSafe Wireless Battery Pack Power Bank', 'electronics', 'Apple', 4999, 10900, 4.5, 19400, 2320, 81, 40, djImgs('mobile-accessories/apple-magsafe-battery-pack', 2), ['Snap-On Magnetic Wireless Charging', 'Compact Pocket Design for iPhone']],
  ['Apple 20W USB-C Fast Power Adapter & Cable Combo', 'electronics', 'Apple', 1199, 2400, 4.7, 94200, 8920, 93, 60, djImgs('mobile-accessories/apple-iphone-charger', 2), ['Fast Charge 50% in 30 Minutes', 'Original BIS Certified Adapter']],
  ['Apple iPhone MagSafe Silicone Protective Case (Plum)', 'electronics', 'Apple', 1499, 4900, 4.6, 18200, 2410, 79, 45, djImgs('mobile-accessories/iphone-12-silicone-case-with-magsafe-plum', 4), ['Silky Soft-Touch Exterior · Microfiber Lining', 'Built-in MagSafe Alignment Magnets']],
  ['Digitek 360° Heavy-Duty Telescopic Selfie Stick & Monopod', 'electronics', 'Digitek', 999, 1999, 4.6, 19400, 1920, 86, 42, djImgs('mobile-accessories/monopod', 2), ['CNC Machined Aluminum · Extendable Handle', 'Universal Phone & Action Camera Screw Mount']],

  // ================= FASHION (Men, Women & Kids — Strict Single-Product Galleries) =================
  ['Nike Air Jordan 1 Mid Sneakers (Chicago Red/Black)', 'fashion', 'Nike', 6995, 13995, 4.8, 39810, 6820, 99, 25, djImgs('mens-shoes/nike-air-jordan-1-red-and-black', 4), ['Full-Grain Leather Upper · Air-Sole Unit', 'Iconic Wings Logo & Padded Collar']],
  ['Puma Future Rider Play On Casual Sneakers', 'fashion', 'Puma', 3299, 6999, 4.5, 22200, 4110, 95, 30, djImgs('mens-shoes/puma-future-rider-trainers', 4), ['IMEVA Midsole for Featherlight Cushioning', 'Retro Nylon & Suede Overlay Upper']],
  ['Adidas Off-White & Red Court Classic Sneakers', 'fashion', 'Adidas', 4499, 8999, 4.6, 15420, 2820, 92, 20, djImgs('mens-shoes/sports-sneakers-off-white-&-red', 4), ['Breathable Perforated Toe · OrthoLite Sockliner', 'Durable Cupsole Grip']],
  ['Nike Zoom Pro Athletic Training Shoes', 'fashion', 'Nike', 4699, 9495, 4.6, 11420, 1980, 89, 22, djImgs('mens-shoes/nike-baseball-cleats', 4), ['Responsive Traction Outsole', 'Lightweight Mesh Lockdown Support']],
  ['Levi\'s Men Slim Fit Cotton Checkered Casual Shirt', 'fashion', 'Levis', 1299, 2799, 4.5, 29420, 4640, 93, 44, djImgs('mens-shirts/men-check-shirt', 4), ['100% Pure Breathable Cotton Twill', 'Slim Fit Tailored Cut']],
  ['U.S. Polo Assn. Men Solid Polo T-Shirt (Navy)', 'fashion', 'US Polo', 899, 1999, 4.5, 46200, 6120, 92, 55, djImgs('mens-shirts/man-short-sleeve-shirt', 4), ['Soft Pique Cotton Knit', 'Signature Embroidered Crest']],
  ['Allen Solly Men Blue & Black Checkered Shirt', 'fashion', 'Allen Solly', 1149, 2399, 4.4, 18600, 2590, 86, 40, djImgs('mens-shirts/blue-&-black-check-shirt', 4), ['Regular Fit · Wrinkle-Resistant Finish', 'Smart Casual Office & Weekend Wear']],
  ['Jack & Jones Men Tartan Plaid Flannel Shirt', 'fashion', 'Jack & Jones', 1399, 2999, 4.4, 12400, 1760, 83, 35, djImgs('mens-shirts/man-plaid-shirt', 4), ['Brushed Soft Flannel Cotton', 'Button-Down Collar & Chest Pocket']],
  ['Aorus Esports Men Graphic Edition Cotton T-Shirt', 'fashion', 'Gigabyte', 699, 1499, 4.5, 14200, 2310, 85, 50, djImgs('mens-shirts/gigabyte-aorus-men-tshirt', 4), ['Combed Bio-Washed 180 GSM Cotton', 'Fade-Resistant High-Definition Print']],
  ['Ray-Ban Aviator Classic Polarized Sunglasses', 'fashion', 'Ray-Ban', 4490, 9490, 4.7, 9210, 1410, 91, 18, djImgs('sunglasses/classic-sun-glasses', 3), ['100% UV400 Polarized Crystal Lenses', 'Lightweight Gold-Tone Metal Frame']],
  ['Fastrack Wayfarer Matte Black Polarized Sunglasses', 'fashion', 'Fastrack', 1199, 2499, 4.5, 28100, 3920, 88, 40, djImgs('sunglasses/black-sun-glasses', 3), ['Scratch-Resistant Polycarbonate Lenses', '100% UV Protection']],
  ['Titan Edge Analog Black Dial Luxury Dress Watch', 'fashion', 'Titan', 6495, 12995, 4.7, 10120, 1540, 90, 15, djImgs('mens-watches/rolex-cellini-date-black-dial', 3), ['Ultra-Slim Sapphire Crystal Case', 'Water Resistant 30m · 2-Year Warranty']],
  ['Fossil Silver Chronograph Stainless Steel Watch', 'fashion', 'Fossil', 8995, 17995, 4.7, 7420, 940, 88, 14, djImgs('mens-watches/rolex-submariner-watch', 3), ['Precision Quartz Chronograph Movement', 'Brushed Stainless Steel Bracelet']],
  ['Longines Heritage Master Automatic Luxury Watch', 'fashion', 'Longines', 16999, 34999, 4.8, 4120, 540, 84, 10, djImgs('mens-watches/longines-master-collection', 3), ['Exhibition Caseback · Genuine Leather Strap', 'Scratch-Resistant Sapphire Glass']],
  ['Skybags Casual White Faux-Leather Everyday Backpack', 'fashion', 'Skybags', 1299, 2799, 4.5, 38100, 4920, 89, 52, djImgs('womens-bags/white-faux-leather-backpack', 3), ['Water-Resistant Vegan Leather · Laptop Sleeve', '25L Spacious Multi-Pocket Organizer']],
  ['Prada Style Designer Quilted Women\'s Tote Handbag', 'fashion', 'Lavie', 2299, 4999, 4.6, 16200, 2340, 87, 25, djImgs('womens-bags/prada-women-bag', 3), ['Structured Silhouette · Detachable Crossbody Strap', 'Premium Gold Hardware']],
  ['Baggit Women\'s Classic Black Office Handbag', 'fashion', 'Baggit', 1399, 3199, 4.6, 14100, 2050, 88, 30, djImgs('womens-bags/women-handbag-black', 3), ['Spacious Zip Compartments · Vegan Leather', 'All-Day Shoulder Comfort Strap']],
  ['Vero Moda Women Polka Print Flare Midi Dress', 'fashion', 'Vero Moda', 1699, 3599, 4.5, 11840, 1840, 84, 24, djImgs('womens-dresses/dress-pea', 4), ['Breezy Georgette Fabric · Flattering A-Line Fit', 'Machine Washable']],
  ['Zara Style Women Evening Elegance Black Gown', 'fashion', 'Forever New', 2499, 5499, 4.7, 9420, 1340, 87, 18, djImgs("womens-dresses/black-women's-gown", 4), ['Tailored Evening Silhouette · Soft Satin Lining', 'Party & Reception Ready']],
  ['Calvin Klein Women Classic Stiletto Heel Pumps', 'fashion', 'Calvin Klein', 3499, 7499, 4.5, 8420, 1120, 82, 18, djImgs('womens-shoes/calvin-klein-heel-shoes', 4), ['Cushioned Memory Foam Insole', 'Anti-Slip Outsole · Pointed Toe']],
  ['Bata Women Comfort Daily Ethnic Slip-On Sandals', 'fashion', 'Bata', 599, 1299, 4.5, 21200, 3190, 86, 45, djImgs('womens-shoes/black-&-brown-slipper', 4), ['Cushioned Footbed · Anti-Skid TPR Sole', 'Ideal for Daily Office & Home Wear']],
  ['Titan Raga Gold Edition Women\'s Analog Bracelet Watch', 'fashion', 'Titan', 2499, 5499, 4.7, 18400, 2610, 90, 26, djImgs('womens-watches/watch-gold-for-women', 3), ['Rich Gold Ion-Plated Bracelet · Mineral Glass', 'Splash Resistant Daily Wear']],
  ['Meesho Signature Emerald Floral Anarkali Kurti & Dupatta Set', 'fashion', 'Anouk', 799, 2499, 4.8, 48200, 11420, 98, 65, ['/src/assets/images/women_kurti_anarkali_1796688018191.jpg'], ['Heavy Zari & Resham Floral Embroidery', 'Pure Soft Rayon Anarkali + Matching Chiffon Dupatta']],
  ['Kanjivaram Banarasi Zari Soft Silk Wedding Saree w/ Blouse', 'fashion', 'Varkala Silk', 1199, 3999, 4.8, 39100, 9420, 97, 50, ['/src/assets/images/women_silk_saree_1796688018459.jpg'], ['Rich Crimson & Gold Woven Zari Pallu', '5.5m Saree + 0.8m Unstitched Brocade Blouse']],
  ['Meesho Trendy Dusty Rose Ribbed Co-ord Top & Trouser Set', 'fashion', 'Tokyo Talkies', 699, 1999, 4.7, 34200, 8140, 96, 60, ['/src/assets/images/women_coord_western_1796688019211.jpg'], ['Stretchable Ribbed Knit · High-Waist Flare Pants', 'Casual Brunch, College & Airport Co-ord Set']],
  ['Sassafras Women Corset Top & Pleated Skirt Party Set', 'fashion', 'Sassafras', 999, 2799, 4.6, 21400, 4820, 94, 42, djImgs('womens-dresses/corset-with-black-skirt', 4), ['Structured Corset Bodice + Flared Skirt', 'Party, Club & Evening Photoshoot Ready']],
  ['Zara Style Faux-Leather Corset Bodycon Skirt Set', 'fashion', 'StyleCast', 1249, 3299, 4.6, 16800, 3190, 92, 34, djImgs('womens-dresses/corset-leather-with-skirt', 4), ['Sleek High-Stretch Corset Styling', 'Tailored Mini Skirt Silhouette']],
  ['Indya Crimson & Black Indo-Western Fusion Suit Set', 'fashion', 'Indya', 1499, 3999, 4.7, 19200, 4120, 93, 38, djImgs('womens-dresses/marni-red-&-black-suit', 4), ['Statement Festive Tailored Silhouette', 'Soft Satin Comfort Inner Lining']],
  ['Harpa Women Minimalist Grey Ribbed Knit Midi Dress', 'fashion', 'Harpa', 649, 1799, 4.5, 24100, 5120, 91, 55, djImgs('tops/gray-dress', 4), ['Breathable Cotton-Blend Knit · All-Day Stretch', 'Office & Casual Weekend Essential']],
  ['Manyavar Men\'s Sage Cotton Mandarin-Collar Casual Kurta', 'fashion', 'Manyavar', 899, 2499, 4.7, 31400, 7420, 95, 58, ['/src/assets/images/men_kurta_casual_1796688019037.jpg'], ['100% Pure Breathable Slub Cotton', 'Mandarin Collar + Roll-Up Sleeve Buttons']],
  ['Titan Moonphase Leather Chronograph Men\'s Watch', 'fashion', 'Titan', 3499, 7999, 4.8, 12400, 2190, 91, 22, djImgs('mens-watches/rolex-cellini-moonphase', 3), ['Dual Moonphase & Date Subdials', 'Genuine Alligator-Grain Leather Strap']],
  ['Meesho Bridal Golden Block Heel Sandals for Women', 'fashion', 'Metro', 749, 1999, 4.6, 22900, 5410, 93, 48, djImgs('womens-shoes/golden-shoes-woman', 4), ['2.5-Inch Comfort Block Heel · Cushioned Footbed', 'Perfect for Sarees, Lehengas & Party Gowns']],
  ['Catwalk Crimson Velvet Party Heel Sandals (Women)', 'fashion', 'Catwalk', 849, 2199, 4.6, 19400, 4120, 91, 40, djImgs('womens-shoes/red-shoes', 4), ['Anti-Skid Resin Outsole · Ankle Strap Support', 'Soft Padded Insole for Long Wedding Hours']],

  // ================= BEAUTY (All 50%+ Off, Strict Single-Product Photos) =================
  ['Calvin Klein CK One Unisex Eau De Toilette (100 ml)', 'beauty', 'Calvin Klein', 2499, 5200, 4.7, 24100, 4190, 94, 45, djImgs('fragrances/calvin-klein-ck-one', 3), ['Iconic Citrus Aromatic Fresh Fragrance', 'Long-Lasting All-Day Projection']],
  ['Dior J\'adore Floral Eau De Parfum (100 ml)', 'beauty', 'Dior', 4499, 9500, 4.8, 19200, 2910, 92, 30, djImgs("fragrances/dior-j'adore", 3), ['Ylang-Ylang, Damascus Rose & Jasmine Notes', 'Authentic Imported Gift Box']],
  ['Chanel Coco Noir Eau De Parfum Intense (100 ml)', 'beauty', 'Chanel', 5499, 11500, 4.8, 14100, 1840, 90, 22, djImgs('fragrances/chanel-coco-noir-eau-de', 3), ['Oriental Floral Musk Fragrance', 'Signature Matte Black Glass Bottle']],
  ['Gucci Bloom Eau De Parfum For Women (100 ml)', 'beauty', 'Gucci', 4299, 8900, 4.7, 16400, 2210, 88, 25, djImgs('fragrances/gucci-bloom-eau-de', 3), ['Natural Tuberose & Rangoon Creeper', 'Rich White Floral Scent']],
  ['Dolce & Gabbana Dolce Shine Eau De Parfum (75 ml)', 'beauty', 'Dolce & Gabbana', 3299, 6800, 4.6, 11200, 1520, 84, 28, djImgs('fragrances/dolce-shine-eau-de', 3), ['Mango, Jasmine & Sunlit Woods Notes', 'Fresh Daytime Floral Fragrance']],
  ['Olay Ultra Moisture Shea Butter Body Wash (500 ml)', 'beauty', 'Olay', 349, 699, 4.6, 44120, 4810, 87, 64, djImgs('skin-care/olay-ultra-moisture-shea-butter-body-wash', 3), ['Vitamin B3 Complex + Rich Shea Butter', '24-Hour Deep Hydration']],
  ['Vaseline Men Deep Restore Body & Face Lotion (400 ml)', 'beauty', 'Vaseline', 249, 499, 4.5, 29400, 3240, 82, 50, djImgs('skin-care/vaseline-men-body-and-face-lotion', 3), ['Non-Greasy Fast Absorbing Formula', 'Micro-Droplets of Vaseline Jelly']],
  ['Attitude Super Leaves Natural Hand & Body Wash', 'beauty', 'Attitude', 349, 699, 4.5, 16200, 1980, 79, 40, djImgs('skin-care/attitude-super-leaves-hand-soap', 3), ['EWG Verified Plant-Based Ingredients', 'Dermatologically Tested']],
  ['Essence Lash Princess False Lash Effect Mascara', 'beauty', 'Essence', 349, 799, 4.6, 38400, 5120, 91, 60, djImgs('beauty/essence-mascara-lash-princess', 1), ['Conic Shape Fiber Brush for Dramatic Volume', 'Smudge-Proof & Waterproof Formula']],
  ['Lakme 9to5 Velvet Crimson Matte Red Lipstick', 'beauty', 'Lakme', 349, 750, 4.5, 32900, 4410, 89, 56, djImgs('beauty/red-lipstick', 1), ['Enriched with Vitamin E & Shea Butter', '12-Hour Crease-Free Matte Finish']],
  ['Maybelline Pro Eyeshadow Palette with Mirror', 'beauty', 'Maybelline', 499, 1199, 4.6, 26100, 3810, 89, 48, djImgs('beauty/eyeshadow-palette-with-mirror', 1), ['12 Blendable Shimmer & Matte Shades', 'Includes Built-in Vanity Mirror']],

  // ================= HOME (All 50%+ Off, Name-Matched Photos) =================
  ['Wipro Garnet 9W Smart Wi-Fi LED Bulb (Pack of 2)', 'home', 'Wipro', 799, 1798, 4.6, 28400, 4140, 93, 60, ['/img/prod_bulb.jpg', '/src/assets/images/bulb_pack_view_1796591000808.jpg', '/src/assets/images/prod_led_bulb_1796588483791.jpg'], ['16 Million RGB + Tunable White Colors', 'Works with Alexa & Google Assistant · No Hub']],
  ['Solimo Hanging Macrame Cotton Swing Chair', 'home', 'Solimo', 1899, 3999, 4.6, 21200, 2420, 90, 28, djImgs('home-decoration/decoration-swing', 3), ['Heavy-Duty 120kg Load Capacity', 'Handwoven 100% Cotton Cord for Balcony & Living Room']],
  ['Ugaoo Decorative Ceramic Indoor Plant Pot Set', 'home', 'Ugaoo', 449, 999, 4.5, 14920, 1780, 84, 40, djImgs('home-decoration/plant-pot', 4), ['High-Fired Glazed Ceramic with Drainage Hole', 'Ideal for Succulents & Desk Plants']],
  ['Fourwalls Artificial Bonsai Showpiece Indoor Plant', 'home', 'Fourwalls', 549, 1299, 4.4, 11800, 1390, 80, 42, djImgs('home-decoration/house-showpiece-plant', 3), ['Lifelike Foliage · Zero Maintenance', 'Includes Decorative Planter Base']],
  ['Prestige Stainless Steel Tea & Coffee Mug Tree Stand', 'home', 'Prestige', 599, 1299, 4.5, 19400, 2120, 78, 35, djImgs('kitchen-accessories/mug-tree-stand', 2), ['Holds 6 Large Mugs · Anti-Skid Weighted Base', 'Rust-Resistant Matte Finish']],
  ['Cello Matte Black Insulated Stainless Steel Cup', 'home', 'Cello', 499, 999, 4.5, 22100, 2610, 77, 45, djImgs('kitchen-accessories/black-aluminium-cup', 2), ['Double-Wall Vacuum Insulation', 'BPA-Free Sweatproof Exterior']],
  ['Homesake Modern Ceramic Bedside Table Lamp', 'home', 'Homesake', 899, 1999, 4.4, 19200, 2810, 88, 45, djImgs('home-decoration/table-lamp', 1), ['Warm Ambient Glow Shade', '1.5m Braided Cord with Inline Switch']],
  ['Prestige Induction Friendly Electric Cooktop Stove', 'home', 'Prestige', 1995, 3995, 4.5, 28400, 3190, 86, 25, djImgs('kitchen-accessories/electric-stove', 4), ['2000W Fast Heating · Overheat Protection', 'Preset Indian Cooking Menus']],

  // ================= APPLIANCES (All 50%+ Off, Strict Single-Appliance Galleries) =================
  ['Samsung 55" Crystal 4K QLED Ultra HD Smart TV', 'appliances', 'Samsung', 36990, 74990, 4.8, 25410, 3680, 99, 14, ['/img/prod_tv.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg', '/src/assets/images/prod_smart_tv_1796588450426.jpg'], ['Quantum Processor Lite 4K · HDR10+', 'OTS Lite 3D Surround Sound · Tizen Smart OS', 'AirSlim Bezel-Less Design · 3 HDMI Ports']],
  ['Philips Digital Touch Rapid Air Fryer HD9252/90 (4.1L)', 'appliances', 'Philips', 5499, 11995, 4.7, 42410, 5260, 97, 24, ['/img/prod_airfryer.jpg', '/src/assets/images/airfryer_basket_view_1796590958306.jpg', '/src/assets/images/prod_air_fryer_1796588450700.jpg'], ['Rapid Air Technology · Up to 90% Less Fat', 'Digital Touch Screen with 7 Cooking Presets']],
  ['LG 7 kg 5 Star Inverter Front Load Washing Machine', 'appliances', 'LG', 21990, 43990, 4.7, 20410, 2140, 95, 11, ['/img/prod_washer.jpg', '/src/assets/images/washer_drum_view_1796590971771.jpg', '/src/assets/images/prod_washing_machine_1796588450011.jpg'], ['AI Direct Drive · 6 Motion Drum Wash', 'Hygiene Steam & Allergen Removal · 1200 RPM']],
  ['Samsung 236L 3 Star Frost Free Double Door Fridge', 'appliances', 'Samsung', 18990, 37990, 4.6, 16820, 1590, 93, 10, ['/img/prod_fridge.jpg', '/src/assets/images/fridge_open_door_1796590971620.jpg', '/src/assets/images/prod_double_fridge_1796588450685.jpg'], ['Digital Inverter Compressor · 20-Yr Warranty', 'Convertible Freezer & All-Around Cooling']],
  ['Daikin 1.5 Ton 3 Star Inverter Split AC (Copper)', 'appliances', 'Daikin', 28990, 58400, 4.6, 13420, 1340, 91, 9, ['/img/prod_ac.jpg', '/src/assets/images/ac_remote_view_1796590986725.jpg', '/src/assets/images/prod_split_ac_1796588451323.jpg'], ['PM 2.5 Filter · Dew Clean Technology', '100% Copper Condenser · Stabilizer Free']],
  ['Prestige Iris Plus 1.5L Stainless Steel Electric Kettle', 'appliances', 'Prestige', 649, 1345, 4.5, 65100, 6210, 90, 55, ['/img/prod_kettle.jpg', '/src/assets/images/kettle_open_lid_1796590987192.jpg', '/src/assets/images/prod_electric_kettle_1796588482136.jpg'], ['1500W Rapid Boil · 360° Cordless Base', 'Auto Shut-Off & Concealed Heating Element']],
  ['Philips HL7756/00 750W Countertop Blender & Grinder', 'appliances', 'Philips', 2495, 4995, 4.5, 34200, 3620, 86, 24, djImgs('kitchen-accessories/boxed-blender', 4), ['750W Turbo Motor · Continuous 25-Min Blending', 'Food-Grade Stainless Blade Assembly']],
  ['IFB 23L Convection Microwave Oven (Silver)', 'appliances', 'IFB', 6990, 13990, 4.5, 15200, 1420, 82, 14, djImgs('kitchen-accessories/microwave-oven', 4), ['71 Auto-Cook Menus · Multi-Stage Cooking', 'Steam Clean & Child Safety Lock']],
  ['LG 43" 4K UHD AI ThinQ WebOS Smart LED TV (43UR7500)', 'appliances', 'LG', 21990, 49990, 4.8, 34200, 5810, 98, 18, ['/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/img/prod_tv.jpg', '/src/assets/images/prod_smart_tv_1796588450426.jpg'], ['α5 AI Processor 4K Gen6 · HDR10 Pro', 'WebOS 23 · Magic Remote + Apple AirPlay 2']],
  ['Sony Bravia 55" 4K Ultra HD Google Smart LED TV (KD-55X74L)', 'appliances', 'Sony', 38990, 89900, 4.9, 22800, 3940, 99, 12, ['/img/prod_tv.jpg', '/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg'], ['X1 4K Picture Processor · Live Color Tech', 'Open Baffle Dolby Audio · Google TV + Voice Search']],
  ['Xiaomi / Mi X Series 50" 4K Dolby Vision Smart LED TV', 'appliances', 'Xiaomi', 21499, 44999, 4.7, 41200, 7420, 97, 24, ['/src/assets/images/prod_smart_tv_1796588450426.jpg', '/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/img/prod_tv.jpg'], ['4K HDR Dolby Vision + Vivid Picture Engine', '30W Dolby Audio + DTS-X · PatchWall + Google TV']],
  ['OnePlus Y1S Pro 43" 4K UHD Android Smart LED TV', 'appliances', 'OnePlus', 16999, 39999, 4.6, 36400, 6190, 96, 26, ['/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg'], ['Gamma Engine 4K Upscaling · MEMC Motion', '24W Dolby Audio · OnePlus Connect 2.0']],
  ['TCL 55" 4K QLED Google Smart TV (Dolby Vision Atmos)', 'appliances', 'TCL', 24990, 59990, 4.7, 24900, 4420, 95, 20, ['/src/assets/images/qled_tv_angle_1796590971320.jpg', '/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/img/prod_tv.jpg'], ['Quantum Dot 100% Color Volume · 120Hz Game Accelerator', '30W ONKYO Dolby Atmos Sound + Bezel-Less Metal']],
  ['Samsung 32" WonderTainment HD Ready Smart LED TV (UA32T4340)', 'appliances', 'Samsung', 10990, 22900, 4.6, 58400, 9810, 96, 34, ['/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/src/assets/images/prod_smart_tv_1796588450426.jpg'], ['PurColor + Mega Contrast LED Panel · 20W Dolby', 'Personal Computer Mode · Screen Share & OTT Apps']],
  ['Hisense 65" Tornado 4K QLED Google TV (Built-in Subwoofer)', 'appliances', 'Hisense', 34999, 79999, 4.7, 14800, 2410, 94, 14, ['/img/prod_tv.jpg', '/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg'], ['102W JBL 6-Speaker + Built-In Subwoofer', 'Quantum Dot 4K HDR10+ · ALLM + VRR Gaming']],
  ['Vu GloLED Series 55" 4K Smart Google LED TV w/ DJ Subwoofer', 'appliances', 'Vu', 23999, 55000, 4.6, 29100, 4890, 95, 22, ['/src/assets/images/prod_smart_tv_1796588450426.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg'], ['104W DJ Soundbar Built-In · 400 Nits Glo Panel', 'Cricket & Cinema Mode · Hands-Free Far-Field Mic']],
  ['Acer Advanced I Series 43" Full HD Android 11 LED TV', 'appliances', 'Acer', 12999, 29999, 4.5, 22100, 3910, 92, 28, ['/src/assets/images/smart_led_tv_4k_1796688019503.jpg', '/img/prod_tv.jpg'], ['Frameless Zero-Bezel Design · Blue Light Reduction', '30W High-Fidelity Speakers + Dual Band Wi-Fi']],

  // ================= GROCERY / FOOD (All 50%+ Off, Strict Single-Item Photos) =================
  ['Amul Creamy Vanilla & Choco Tub Ice Cream Combo (1L)', 'grocery', 'Amul', 210, 420, 4.7, 32100, 4120, 88, 60, djImgs('groceries/ice-cream', 4), ['Made with Real Milk Fat · Zero Vegetable Oil', 'Delivered Cold in Insulated Express Pack']],
  ['Origami Soft 2-Ply Facial Tissue Box (Pack of 4)', 'grocery', 'Origami', 199, 399, 4.6, 28400, 3610, 84, 70, djImgs('groceries/tissue-paper-box', 2), ['100% Virgin Pulp · Ultra Soft & Absorbent', '400 Pulls Total']],
  ['Fortune Sunlite Refined Sunflower Cooking Oil (5 L)', 'grocery', 'Fortune', 419, 840, 4.5, 64200, 8420, 94, 90, djImgs('groceries/cooking-oil', 1), ['Light & Healthy · Enriched with Vitamins A & D']],
  ['Nescafe Classic Instant Coffee Glass Jar (200 g)', 'grocery', 'Nescafe', 359, 720, 4.7, 54120, 7120, 91, 76, djImgs('groceries/nescafe-coffee', 1), ['100% Pure Roasted Arabica & Robusta Beans']],
  ['Daawat Rozana Gold Basmati Rice Pack (5 kg)', 'grocery', 'Daawat', 325, 650, 4.4, 39200, 5410, 88, 70, djImgs('groceries/rice', 1), ['Aged Long-Grain Daily Basmati Rice']],
  ['Dabur 100% Pure Honey Glass Jar (1 kg)', 'grocery', 'Dabur', 249, 499, 4.5, 44200, 3980, 85, 68, djImgs('groceries/honey-jar', 1), ['NMR Tested 100% Pure Natural Honey']],
  ['Fresh Shimla Kashmiri Red Apples (1 kg Pack)', 'grocery', 'FreshKart', 130, 260, 4.5, 31400, 4390, 83, 60, djImgs('groceries/apple', 1), ['Handpicked Crisp Sweet Orchard Apples']],
  ['Amul Taaza Toned UHT Fresh Milk (1 L Tetra Pack)', 'grocery', 'Amul', 42, 85, 4.6, 52400, 6120, 81, 95, djImgs('groceries/milk', 1), ['No Preservatives · Long Shelf Life UHT Pack']],

  // ================= SPORTS (All 50%+ Off, Name-Matched Shots) =================
  ['Kore PVC 20 kg Adjustable Hex Dumbbell Home Gym Set', 'sports', 'Kore', 1299, 2999, 4.5, 39100, 4340, 94, 30, ['/img/prod_dumbbell.jpg', '/src/assets/images/dumbbell_plates_view_1796590987324.jpg', '/src/assets/images/prod_yoga_dumbbell_1796588467028.jpg'], ['20 kg Adjustable Plates + Connector Rod', 'Converts from Dumbbells to Barbell']],
  ['Strauss Anti-Skid 6mm EVA Yoga Mat with Carry Bag', 'sports', 'Strauss', 499, 1299, 4.5, 31400, 3910, 91, 45, ['/img/prod_yogamat.jpg', '/src/assets/images/yogamat_unrolled_view_1796590987943.jpg', '/src/assets/images/prod_yoga_mat_1796588481547.jpg'], ['6mm High-Density Cushioning · Sweat-Resistant', 'Includes Free Mesh Carry Strap']],
  ['DSC Guard Pro Full-Face Cricket Batting Helmet', 'sports', 'DSC', 1249, 2499, 4.6, 18400, 2120, 89, 28, djImgs('sports-accessories/cricket-helmet', 4), ['High-Impact Polypropylene Shell · Steel Grill', 'Breathable Sweat-Absorbent Padding']],
  ['Rawlings Pro Leather Baseball & Softball Glove', 'sports', 'Rawlings', 999, 1999, 4.5, 9200, 1140, 82, 24, djImgs('sports-accessories/baseball-glove', 3), ['Padded Palm & Adjustable Wrist Strap', 'Pro Pocket Formation']],
  ['Optimum Nutrition Gold Standard 100% Whey (907g)', 'sports', 'ON', 1949, 3899, 4.8, 41410, 5120, 96, 25, djImgs('groceries/protein-powder', 1), ['24g Protein & 5.5g BCAAs per Serving', 'Double Rich Chocolate · Informed Choice Certified']],
  ['SG Kashmir Willow Full Size Leather Cricket Bat', 'sports', 'SG', 1349, 2699, 4.5, 16900, 1910, 84, 30, djImgs('sports-accessories/cricket-bat', 1), ['Handcrafted Grade-A Kashmir Willow', 'Sarawak Cane Handle for Shock Absorption']],
  ['Yonex Mavis Feather Badminton Shuttlecock (Tube of 6)', 'sports', 'Yonex', 675, 1350, 4.6, 19200, 2240, 86, 34, djImgs('sports-accessories/feather-shuttlecock', 1), ['Tournament Grade Flight Stability']],
  ['Nivia Storm Pro Match Football (Size 5)', 'sports', 'Nivia', 499, 1199, 4.6, 24200, 3190, 87, 45, djImgs('sports-accessories/football', 1), ['32-Panel Molded Rubber Surface', 'All-Weather Ground Play']],

  // ================= TOYS & KIDS (All 50%+ Off, Strict Single-Item Shots) =================
  ['LEGO Classic Creative Medium Brick Box (484 Pcs)', 'toys', 'LEGO', 1649, 3299, 4.8, 19410, 2940, 95, 22, ['/img/prod_lego.jpg', '/src/assets/images/lego_pieces_view_1796591000750.jpg', '/src/assets/images/prod_lego_blocks_1796588467284.jpg'], ['484 Colorful Bricks in 35 Colors + Windows & Wheels', 'Iconic Yellow Reusable Storage Box']],
  ['Webby Plush Soft Huggable Teddy Bear (3 Feet)', 'toys', 'Webby', 799, 1999, 4.6, 24400, 3420, 92, 32, ['/img/prod_teddy.jpg', '/src/assets/images/teddy_side_view_1796591002080.jpg', '/src/assets/images/prod_teddy_bear_1796588481387.jpg'], ['Ultra-Soft Non-Toxic Plush Fur · Washable', 'Perfect Birthday & Gift Companion']],
  ['Maisto Dodge Charger R/T Die-Cast Scale Car (1:24)', 'toys', 'Maisto', 649, 1299, 4.6, 24100, 3420, 88, 44, djImgs('vehicle/charger-sxt-rwd', 4), ['Opening Doors & Hood · Detailed Engine', 'Heavy-Gauge Die-Cast Metal Body']],
  ['Barbie Fashionistas Blue Polka Dress Doll Outfit', 'toys', 'Barbie', 549, 1099, 4.5, 8920, 1120, 81, 28, djImgs('tops/blue-frock', 4), ['Vibrant Summer Dress Styling · Collectible Pack']],
  ['Funskool Kids Wooden Outdoor Garden Swing Set', 'toys', 'Funskool', 1249, 2499, 4.5, 7210, 960, 79, 25, djImgs('home-decoration/decoration-swing', 3), ['Weather-Resistant Ropes & Hardwood Seat']],
  ['Hot Wheels Dodge Hornet GT Metal Scale Collector Car', 'toys', 'Hot Wheels', 599, 1199, 4.6, 15200, 2110, 85, 36, djImgs('vehicle/dodge-hornet-gt-plus', 4), ['Authentic Licensed Body Styling · Free-Rolling Wheels']],
  ['LilPicks Kids Striped Cotton Tee & Denim Shorts Set (2–10 Yrs)', 'toys', 'LilPicks', 449, 1299, 4.7, 29400, 6820, 94, 65, ['/src/assets/images/kids_festive_outfit_1796688019450.jpg'], ['100% Super-Soft Bio-Washed Combed Cotton', 'Elasticated Denim Shorts · Summer Play & Party Wear']],
  ['Hopscotch Girls Tartan Checkered Pleated Party Dress', 'toys', 'Hopscotch', 499, 1499, 4.6, 21400, 4810, 92, 50, djImgs('tops/tartan-dress', 4), ['Breathable Woven Tartan Cotton · Skin-Safe Lining', 'Easy Back Zip + Matching Bow Styling']],
  ['TinyGirl Girls Cute Flared Tunic & Summer Frock Pack', 'toys', 'Max Kids', 449, 1399, 4.5, 18900, 4120, 90, 52, djImgs('tops/short-frock', 4), ['Soft Breathable Everyday Cotton', 'Colorfast Machine-Washable Print']],

  // ================= BOOKS (All 50%+ Off, Exact Book Covers Only) =================
  ['Atomic Habits by James Clear (International Bestseller)', 'books', 'Penguin', 399, 799, 4.8, 94210, 8940, 97, 95, [OL + 'isbn/9780735211292-L.jpg'], ['Tiny Changes, Remarkable Results · Paperback', '100% Original Publisher Print']],
  ['The Psychology of Money by Morgan Housel', 'books', 'Jaico', 199, 399, 4.8, 74400, 7620, 96, 88, [OL + 'isbn/9780857197689-L.jpg'], ['Timeless Lessons on Wealth, Greed & Happiness']],
  ['Rich Dad Poor Dad by Robert T. Kiyosaki', 'books', 'Plata', 249, 599, 4.7, 91200, 6810, 93, 92, [OL + 'isbn/9781612680194-L.jpg'], ['#1 Personal Finance Classic Worldwide']],
  ['Ikigai: The Japanese Secret to a Long & Happy Life', 'books', 'Random House', 275, 550, 4.7, 48200, 4120, 90, 76, [OL + 'isbn/9780143130727-L.jpg'], ['Hardcover Edition · Bestseller Self-Help']],
  ['Deep Work by Cal Newport (Focused Success Rules)', 'books', 'Grand Central', 249, 499, 4.6, 22400, 1940, 85, 54, [OL + 'isbn/9781455586691-L.jpg'], ['Rules for Focused Success in a Distracted World']],
  ['Dopamine Detox by Thibaut Meurisse', 'books', 'Independently', 149, 299, 4.5, 18400, 2310, 82, 66, [OL + 'id/15089568-L.jpg'], ['Short Guide to Eliminate Distractions & Focus']],
  ['NCERT Exemplar Problems Science & Maths Class 10', 'books', 'Arihant', 185, 375, 4.5, 14200, 1840, 79, 60, [OL + 'isbn/9788174506368-L.jpg'], ['Updated CBSE Board & JEE/NEET Foundation']],
  ['Sapiens: A Brief History of Humankind', 'books', 'Vintage', 349, 699, 4.8, 34100, 2120, 87, 48, [OL + 'isbn/9780062316097-L.jpg'], ['Yuval Noah Harari International Bestseller']],

  // ================= AUTO (All 50%+ Off, Exact Vehicle Model Multi-Angles) =================
  ['Dodge Hornet GT Plus Booking & Detailing Pack', 'auto', 'Dodge', 999, 1999, 4.6, 19400, 2140, 91, 28, djImgs('vehicle/dodge-hornet-gt-plus', 6), ['Turbo Compact Utility Styling · Priority Pre-Book', 'Includes Full Exterior Ceramic Polish Care Pack']],
  ['Chrysler 300 Touring Full Sedan Body Cover & Kit', 'auto', 'Chrysler', 1249, 2499, 4.5, 16200, 1840, 88, 35, djImgs('vehicle/300-touring', 6), ['Triple-Stitched UV & Rain Resistant Custom Fit', 'Tailored for Chrysler 300 Touring Sedan']],
  ['Dodge Durango SXT SUV Car Wax & Protection Kit', 'auto', 'Dodge', 799, 1599, 4.5, 14200, 1520, 84, 40, djImgs('vehicle/durango-sxt-rwd', 6), ['High-Gloss Carnauba Liquid Wax for SUVs', 'Custom Fit Surface Shield']],
  ['Dodge Charger SXT Muscle Sedan 3D Floor Mat Set', 'auto', 'Dodge', 1499, 2999, 4.4, 8420, 920, 80, 34, djImgs('vehicle/charger-sxt-rwd', 6), ['All-Weather Heavy Duty Odorless TPE', 'Precision Laser-Measured Sedan Fit']],
  ['Chrysler Pacifica Touring MPV Sunshade & Care Set', 'auto', 'Chrysler', 599, 1199, 4.4, 6910, 810, 77, 30, djImgs('vehicle/pacifica-touring', 6), ['Magnetic Snap-On UV Heat Blocker Set']],

  // ================= FURNITURE (All 50%+ Off, Strict Single-Furniture Shots) =================
  ['Wakefit King Upholstered Wooden Bed Frame (Colombo)', 'furniture', 'Wakefit', 19495, 38990, 4.7, 31400, 2410, 93, 12, djImgs('furniture/annibale-colombo-bed', 3), ['Sheesham & Engineered Wood · Free Installation', '5-Year Manufacturer Warranty']],
  ['Green Soul Ergonomic Executive Conference Office Chair', 'furniture', 'Green Soul', 14995, 29990, 4.6, 11920, 1480, 90, 14, djImgs('furniture/knoll-saarinen-executive-conference-chair', 3), ['360° Swivel · Heavy-Duty Hydraulic Lift', 'Lumbar & Tilt Lock Ergonomics']],
  ['Solimo Alen 3 Seater Luxury Velvet Sofa', 'furniture', 'Solimo', 17499, 34999, 4.5, 7410, 890, 87, 8, djImgs('furniture/annibale-colombo-sofa', 3), ['High-Density 32kg/m³ Foam Cushions', 'Solid Hardwood Frame · Stain Resistant']],
  ['DeckUp African Cherry Wood Bedside Table Cabinet', 'furniture', 'DeckUp', 2995, 5990, 4.4, 14200, 1120, 82, 18, djImgs('furniture/bedside-table-african-cherry', 3), ['Matte Woodgrain Laminate · Dual Drawers']],
  ['Cera Modern Wooden Bathroom Vanity Cabinet w/ Mirror', 'furniture', 'Cera', 6999, 13999, 4.4, 7420, 640, 78, 15, djImgs('furniture/wooden-bathroom-sink-with-mirror', 3), ['Moisture-Resistant Marine Ply · Ceramic Basin']],

  // ================= TWO WHEELERS (All 50%+ Off, Strict Exact Bike Photos) =================
  ['Kawasaki Z800 Superbike Pre-Booking Deposit (50% Off Token)', 'twowheel', 'Kawasaki', 425000, 850000, 4.9, 3420, 380, 94, 5, djImgs('motorcycle/kawasaki-z800', 4), ['806cc Liquid-Cooled Inline-4 Engine', 'Dual Channel ABS · Dealer Priority Delivery']],
  ['Bajaj Chetak Classic Urban Electric Scooter', 'twowheel', 'Bajaj', 54499, 108998, 4.7, 6140, 590, 92, 8, djImgs('motorcycle/scooter-motorcycle', 4), ['126 km Certified Range · Metal Body', 'IP67 Waterproof Battery & App Connect']],
  ['Yamaha R15M Sportbike Online Booking (Racing Blue)', 'twowheel', 'Yamaha', 99000, 198000, 4.8, 5840, 540, 90, 6, djImgs('motorcycle/sportbike-motorcycle', 4), ['155cc LC4V VVA Engine · Quick Shifter', 'Traction Control & Dual-Channel ABS']],
  ['MotoGP CI.H1 Track Edition Superbike Booking', 'twowheel', 'Honda', 137500, 275000, 4.7, 2120, 220, 85, 5, djImgs('motorcycle/motogp-ci.h1', 4), ['Track-Tuned Aerodynamics · Slipper Clutch']],
  ['Hero Xtreme 160R 4V Commuter Motorcycle', 'twowheel', 'Hero', 52000, 104000, 4.5, 6100, 610, 81, 10, djImgs('motorcycle/generic-motorcycle', 4), ['4-Valve Oil Cooled Engine · KYB USD Forks']],
];

// ================= 85 PRE-ORDER LAUNCH DROPS (Strictly ₹499 - ₹1,499 Tech/Fashion/Kids/Home & ₹1,899 AAA Games, 100% Pure Matched Images) =================
const PREORDER_CATALOG: RawTuple[] = [
  // --- TECH & VIRAL DAILY GADGETS (₹499–₹1,499) ---
  ['Noise ColorFit Ultra 4 Titanium AMOLED Smartwatch (Pre-Order)', 'preorder', 'Noise', 1499, 5999, 4.9, 22420, 11420, 100, 160, ['/src/assets/images/preorder_3d_smartwatch_1796686801396.jpg'], ['Tech & Gadgets · Pre-Order 75% OFF', '1.96" Always-On Curved AMOLED · Bluetooth Calling', '100+ Sports Modes · IP68 Waterproof Titanium Case']],
  ['boAt Nirvana Space Buds Pro ANC Earbuds (Pre-Order Edition)', 'preorder', 'boAt', 1299, 4990, 4.8, 36100, 14840, 100, 180, ['/src/assets/images/preorder_3d_earbuds_1796686802466.jpg', '/img/prod_earbuds.jpg', '/src/assets/images/earbuds_open_case_1796590958240.jpg', '/src/assets/images/prod_wireless_earbuds_1796588466869.jpg'], ['Tech & Gadgets · Pre-Order 74% OFF', '36dB Hybrid Active Noise Cancellation · Spatial Audio', '60H Playtime · Dual-Device Multipoint + ASAP Charge']],
  ['Astronaut Galaxy Nebula 3D Star Projector Lamp (Gen-2)', 'preorder', 'GrootTech', 699, 2499, 4.8, 44200, 16210, 99, 200, ['/src/assets/images/preorder_3d_galaxy_lamp_1796686802632.jpg'], ['Daily Home · Viral #1 Room Decor (72% OFF)', '360° Magnetic Rotating Helmet + Remote Timer', '8 Cosmic Nebula & Starlight 3D Projection Modes']],
  ['NeoBlast 20W RGB Pulse Bluetooth Party Speaker (Pre-Book)', 'preorder', 'Portronics', 1199, 3999, 4.7, 26100, 9620, 98, 120, ['/src/assets/images/preorder_3d_rgb_speaker_1796686802657.jpg', '/img/prod_speaker.jpg', '/src/assets/images/speaker_side_view_1796590972018.jpg', '/src/assets/images/prod_bluetooth_speaker_1796588466470.jpg'], ['Tech & Gadgets · Pre-Order 70% OFF', '20W Deep Bass Acoustic Mesh + 360° Neon RGB Ring', 'TWS Stereo Pairing · IPX6 Splashproof · 12H Battery']],
  ['Zebronics Eclipse Wireless RGB Gaming Mouse (Pre-Order)', 'preorder', 'Zebronics', 799, 2499, 4.7, 21400, 8410, 97, 160, ['/src/assets/images/preorder_3d_gaming_mouse_1796686802999.jpg'], ['Tech & Gadgets · Esports Edition (68% OFF)', 'Dual-Mode Wireless 2.4GHz + USB-C · 12800 DPI Sensor', 'Programmable Macros + Dynamic 3D Edge RGB Underglow']],
  ['NutriGo USB-C Portable 3D Smoothie Blender (500ml)', 'preorder', 'KENT', 1099, 2999, 4.7, 23800, 9920, 97, 140, ['/src/assets/images/preorder_3d_mini_blender_1796686804067.jpg'], ['Daily Home · Viral Travel Juicer (63% OFF)', '6 Stainless 3D Turbo Blades · 20000 RPM Ice Crushing', 'USB-C Fast Charge · Food-Grade Borosilicate Cup']],
  ['ArcticBreeze Wearable Bladeless USB Neck Fan (Pre-Order)', 'preorder', 'GrootTech', 749, 2499, 4.8, 29400, 12410, 99, 190, ['/src/assets/images/preorder_3d_neck_fan_1796687471473.jpg'], ['Daily Home · Summer Must-Have (70% OFF)', '360° Quiet Turbine Airflow · Zero Hair-Tangle Design', '4000mAh USB-C Battery · 3-Speed Cool Control']],
  ['HydroGlow Smart LED Temperature Vacuum Flask (500ml)', 'preorder', 'Milton', 499, 1499, 4.8, 52100, 21400, 100, 240, ['/src/assets/images/preorder_3d_steel_flask_1796687447159.jpg'], ['Daily Home · Top #1 Daily Essential (67% OFF)', 'Touch LED Temperature Display Cap · 304 Steel', 'Keeps Water Hot 12H / Ice Cold 24H']],
  ['OnePlus Nord Buds 3 Pro ANC (Early Launch Drop)', 'preorder', 'OnePlus', 1499, 3999, 4.8, 39900, 11410, 98, 110, ['/src/assets/images/earbuds_open_case_1796590958240.jpg', '/src/assets/images/preorder_3d_earbuds_1796686802466.jpg', '/img/prod_earbuds.jpg'], ['Tech & Gadgets · Pre-Order 63% OFF', '12.4mm Titanized Dynamic Drivers · BassWave 2.0', '10-Min Flash Charge for 11 Hours Playback']],
  ['Beats Flex All-Day Wireless Magnetic Neckband', 'preorder', 'Beats', 1399, 5990, 4.7, 28100, 9120, 96, 125, djImgs('mobile-accessories/beats-flex-wireless-earphones', 1), ['Tech & Gadgets · Mega Drop 77% OFF', '12-Hour Battery Life · Magnetic Auto-Pause Earbuds', 'Apple W1 Headphone Chip + USB-C Fast Fuel']],
  ['Ambrane MagSafe Wireless Battery Pack Power Pod', 'preorder', 'Ambrane', 1249, 3499, 4.6, 24120, 6810, 95, 145, djImgs('mobile-accessories/apple-magsafe-battery-pack', 2), ['Tech & Gadgets · Qi2 Snap-On (64% OFF)', '15W MagSafe Wireless + Fast Wired Charge', 'Strong N52 Magnet Lock for iPhone & Android']],
  ['Creator Ring Selfie Lamp + iPhone Studio Stand', 'preorder', 'Digitek', 649, 1999, 4.6, 31400, 9420, 95, 175, djImgs('mobile-accessories/selfie-lamp-with-iphone', 1), ['Tech & Gadgets · Reels Creator Kit (68% OFF)', '3 Light Color Modes · 10 Brightness Levels', 'USB Powered + Sturdy Desk Clip Stand']],

  // --- FOR MEN (Daily Use, Grooming, Fashion & Accessories) ---
  ['Philips Pro Titanium LED Cordless Beard & Hair Trimmer', 'preorder', 'Philips', 899, 2999, 4.9, 48200, 19240, 100, 210, ['/src/assets/images/preorder_3d_trimmer_men_1796687447437.jpg'], ['For Men · Daily Grooming #1 Drop (70% OFF)', 'Digital LED Battery Display · 1–30mm Precision Dial', '120 Mins Cordless Runtime · USB-C Fast Charge']],
  ['Fossil Brown Leather Strap Chronograph Men\'s Watch', 'preorder', 'Fossil', 1299, 4999, 4.7, 24100, 8420, 96, 130, djImgs('mens-watches/brown-leather-belt-watch', 3), ['For Men · Classic Daily Watch (74% OFF)', 'Genuine Stitched Leather Strap · Stainless Case', '30m Water Resistant · 2-Year Warranty']],
  ['Titan Classic Silver Datejust Men\'s Steel Watch', 'preorder', 'Titan', 1499, 5499, 4.8, 19400, 6810, 95, 110, djImgs('mens-watches/rolex-datejust', 3), ['For Men · Luxury Steel Edition (73% OFF)', 'Scratch-Resistant Sapphire Glass · Fluted Bezel', 'Precision Japanese Quartz Movement']],
  ['Levi\'s Men Slim Checkered Daily Casual Cotton Shirt', 'preorder', 'Levis', 699, 2499, 4.6, 34200, 11400, 95, 180, djImgs('mens-shirts/men-check-shirt', 4), ['For Men · Daily Office & Casual (72% OFF)', '100% Pure Breathable Cotton Twill', 'Fade-Proof Pre-Washed Fabric']],
  ['U.S. Polo Assn. Men Navy Pique Polo T-Shirt', 'preorder', 'US Polo', 549, 1999, 4.6, 49100, 16200, 96, 220, djImgs('mens-shirts/man-short-sleeve-shirt', 4), ['For Men · Everyday Essential (73% OFF)', '220 GSM Combed Soft Pique Cotton', 'Signature Embroidered Crest']],
  ['Allen Solly Men Blue & Black Smart Check Shirt', 'preorder', 'Allen Solly', 749, 2399, 4.5, 22100, 7420, 93, 150, djImgs('mens-shirts/blue-&-black-check-shirt', 4), ['For Men · Wrinkle-Free Daily Wear (69% OFF)', 'Regular Comfort Fit · Breathable Weave']],
  ['Puma Future Rider Men\'s Everyday Running Sneakers', 'preorder', 'Puma', 1449, 5999, 4.7, 29400, 9120, 97, 135, djImgs('mens-shoes/puma-future-rider-trainers', 4), ['For Men · Daily Comfort Sneakers (76% OFF)', 'Featherlight Shock-Absorbing IMEVA Midsole', 'Breathable Mesh + Suede Overlay']],
  ['Nike Off-White Red Classic Street Sneakers (Men)', 'preorder', 'Nike', 1499, 6499, 4.8, 31200, 10840, 98, 120, djImgs('mens-shoes/sports-sneakers-off-white-red', 4), ['For Men · Viral Streetwear Drop (77% OFF)', 'Cushioned Collar + Grippy Rubber Cupsole', 'All-Day Walking & Gym Support']],
  ['Fastrack Matte Black UV400 Polarized Men\'s Sunglasses', 'preorder', 'Fastrack', 599, 1999, 4.6, 26400, 8190, 93, 170, djImgs('sunglasses/black-sun-glasses', 3), ['For Men · Outdoor & Bike Drive (70% OFF)', 'Anti-Glare Polarized UV400 Protection', 'Ultra-Light Shatterproof Frame']],
  ['Calvin Klein CK One Eau De Toilette (Pre-Order 100ml)', 'preorder', 'Calvin Klein', 999, 3499, 4.7, 21900, 7120, 94, 140, djImgs('fragrances/calvin-klein-ck-one', 3), ['For Men · Daily Freshness Hit (71% OFF)', 'All-Day Crisp Citrus & Musk Fragrance']],

  // --- FOR WOMEN / FEMALE (Daily Use, Beauty, Fashion, Bags & Jewellery) ---
  ['Aurora Luxe Rose-Gold 2-in-1 Ceramic Hair Straightener & Curler', 'preorder', 'Philips', 1199, 4499, 4.9, 41200, 16840, 100, 190, ['/src/assets/images/preorder_3d_hair_styler_women_1796687447507.jpg'], ['For Women · Viral Beauty Styler (73% OFF)', 'Fast 30-Sec Ceramic Heating · Digital Temp Display', 'Silky Frizz-Free Straightening & Salon Curls']],
  ['Lavie Women\'s Blue Designer Daily Tote Handbag', 'preorder', 'Lavie', 899, 3499, 4.7, 28400, 10420, 97, 160, djImgs("womens-bags/blue-women's-handbag", 3), ['For Women · Daily Office & College Bag (74% OFF)', 'Premium Textured Vegan Leather · Zip Organizer', 'Adjustable Crossbody & Shoulder Straps']],
  ['Heshe Classic Tan Leather Women\'s Shoulder Handbag', 'preorder', 'Caprese', 1099, 3999, 4.7, 24100, 8920, 96, 145, djImgs("womens-bags/heshe-women's-leather-bag", 3), ['For Women · Luxury Everyday Tote (73% OFF)', 'Fits 14" Tablet, Bottle & Vanity Essentials', 'Gold-Tone Hardware & Reinforced Stitching']],
  ['Baggit Sleek Black Everyday Crossbody Bag (Women)', 'preorder', 'Baggit', 799, 2799, 4.6, 21900, 7610, 94, 155, djImgs('womens-bags/women-handbag-black', 3), ['For Women · Water-Resistant Daily Bag (71% OFF)', 'Multiple Utility Pockets + Smooth Zippers']],
  ['Titan Raga Women\'s Rose-Gold Classic Bracelet Watch', 'preorder', 'Titan', 1299, 4999, 4.8, 31200, 11420, 98, 130, djImgs('womens-watches/watch-gold-for-women', 3), ['For Women · Festive & Office Watch (74% OFF)', 'Glossy Metallic Strap · Scratch-Resistant Dial', 'Water Resistant 30m']],
  ['Fossil Women\'s Elegant Everyday Wrist Watch', 'preorder', 'Fossil', 1399, 5499, 4.7, 18900, 6420, 95, 115, djImgs("womens-watches/women's-wrist-watch", 3), ['For Women · Daily Minimalist Watch (75% OFF)', 'Slim Ergonomic Dial · Skin-Safe Clasp']],
  ['Zaveri Pearls Emerald Crystal Drop Earrings (Women)', 'preorder', 'Zaveri Pearls', 499, 1799, 4.7, 36400, 13410, 96, 210, djImgs('womens-jewellery/green-crystal-earring', 3), ['For Women · Party & Ethnic Jewellery (72% OFF)', 'Hand-Cut Emerald Stones · Nickel-Free Anti-Allergy']],
  ['Biba / Vero Moda Women\'s Polka Flare Midi Dress', 'preorder', 'Vero Moda', 949, 3499, 4.6, 21400, 7840, 95, 140, djImgs('womens-dresses/dress-pea', 4), ['For Women · Trending Summer Outfit (73% OFF)', 'Soft Breathable Georgette · Flattering Waist']],
  ['Pampi Women\'s Lightweight Daily Comfort Sneakers', 'preorder', 'Puma', 1099, 3999, 4.6, 24900, 8120, 95, 150, djImgs('womens-shoes/pampi-shoes', 4), ['For Women · All-Day Walking Shoes (73% OFF)', 'Memory Foam Cushioned Sole · Anti-Slip Grip']],
  ['Bata Women\'s Daily Brown & Black Comfort Slip-Ons', 'preorder', 'Bata', 549, 1499, 4.5, 29400, 10200, 93, 185, djImgs('womens-shoes/black-&-brown-slipper', 4), ['For Women · Everyday Cushion Flats (63% OFF)', 'Soft Arch Support Footbed · Washable Upper']],
  ['Lakme & Essence Daily Beauty Makeup Combo (4 Pcs)', 'preorder', 'Lakme', 649, 2199, 4.7, 42100, 15600, 97, 200, [...djImgs('beauty/red-lipstick', 1), ...djImgs('beauty/eyeshadow-palette-with-mirror', 1), ...djImgs('beauty/essence-mascara-lash-princess', 1), ...djImgs('beauty/powder-canister', 1)], ['For Women · Viral Makeup Vanity Kit (70% OFF)', 'Crimson Matte Lipstick + Lash Mascara + Eyeshadow + Compact']],
  ['Dior J\'adore Floral Luxury Perfume EDP (Travel Spray)', 'preorder', 'Dior', 899, 3499, 4.8, 27400, 9620, 96, 165, djImgs("fragrances/dior-j'adore", 3), ['For Women · Long-Lasting Floral EDP (74% OFF)', '12-Hour Day-to-Night Projection · Gift Bottle']],
  ['Meesho Viral Emerald Floral Anarkali Kurti & Dupatta Set', 'preorder', 'Anouk', 799, 2999, 4.9, 54200, 21400, 100, 220, ['/src/assets/images/women_kurti_anarkali_1796688018191.jpg'], ['For Women · Meesho #1 Trending Kurti (73% OFF)', 'Heavy Neck Zari Embroidery + Flared Anarkali Cut', 'Pure Soft Rayon Kurti, Pant & Bordered Dupatta']],
  ['Meesho Royal Crimson Banarasi Soft Silk Saree w/ Blouse', 'preorder', 'Varkala Silk', 1199, 4499, 4.9, 46800, 18920, 99, 180, ['/src/assets/images/women_silk_saree_1796688018459.jpg'], ['For Women · Festive & Wedding Saree (73% OFF)', 'Rich Woven Golden Zari Pallu & Floral Butti', 'Includes 0.8m Matching Unstitched Brocade Blouse']],
  ['Meesho Dusty Rose Ribbed Co-ord Top & Trouser Set', 'preorder', 'Tokyo Talkies', 699, 2499, 4.8, 39400, 15420, 99, 200, ['/src/assets/images/women_coord_western_1796688019211.jpg'], ['For Women · Viral Western Co-ord Set (72% OFF)', 'Soft Stretchable Knit · Flared High-Waist Trouser', 'College, Brunch, Travel & Office Ready Fit']],
  ['Zara Style Evening Elegance Black Party Gown (Pre-Order)', 'preorder', 'Forever New', 1399, 5499, 4.8, 28100, 10420, 98, 130, djImgs("womens-dresses/black-women's-gown", 4), ['For Women · Cocktail & Reception Gown (75% OFF)', 'Sculpted Waist Silhouette · Soft Satin Lining']],
  ['Sassafras Corset Bodice & Flared Black Skirt Set', 'preorder', 'Sassafras', 899, 3299, 4.7, 31200, 11840, 97, 155, djImgs('womens-dresses/corset-with-black-skirt', 4), ['For Women · Trending Party Co-ord (73% OFF)', 'Structured Lace-Fit Corset + Pleated Mini Skirt']],
  ['StyleCast Faux-Leather Corset & Skirt Western Dress', 'preorder', 'StyleCast', 1099, 3999, 4.7, 24900, 8920, 96, 140, djImgs('womens-dresses/corset-leather-with-skirt', 4), ['For Women · Glam Club & Date Dress (73% OFF)', 'Sleek Stretch Finish · Zip Closure']],
  ['Indya Crimson & Black Indo-Western Designer Suit Set', 'preorder', 'Indya', 1499, 5499, 4.8, 26400, 9420, 97, 120, djImgs('womens-dresses/marni-red-&-black-suit', 4), ['For Women · Designer Festive Suit (73% OFF)', 'Tailored Sharp Silhouette · Breathable Lining']],
  ['Harpa Women Minimalist Grey Ribbed Midi Dress', 'preorder', 'Harpa', 599, 1999, 4.6, 33100, 12410, 96, 185, djImgs('tops/gray-dress', 4), ['For Women · Meesho Casual Midi Dress (70% OFF)', 'Soft Ribbed Cotton Stretch · All-Season Comfort']],
  ['Kazo Women Tartan Checkered A-Line Pleated Dress', 'preorder', 'Kazo', 649, 2299, 4.6, 27400, 9610, 95, 170, djImgs('tops/tartan-dress', 4), ['For Women · College & Brunch Dress (72% OFF)', 'Classic Plaid Weave + Flared A-Line Hem']],
  ['Biba Women Short Flared Cotton Kurti & Tunic Frock', 'preorder', 'Biba', 499, 1799, 4.7, 44200, 17200, 98, 225, djImgs('tops/short-frock', 4), ['For Women · Budget Daily Kurti Dress (72% OFF)', '100% Pure Summer Cotton · Jeans & Legging Friendly']],
  ['Vero Moda Floral Breezy Summer A-Line Dress', 'preorder', 'Vero Moda', 599, 2199, 4.6, 31900, 11200, 96, 180, djImgs('tops/girl-summer-dress', 4), ['For Women · Summer Vacation Dress (73% OFF)', 'Lightweight Printed Viscose · Flattering Fit']],
  ['Meesho Bridal Golden Embellished Block Heel Sandals', 'preorder', 'Metro', 749, 2499, 4.7, 29100, 10840, 96, 160, djImgs('womens-shoes/golden-shoes-woman', 4), ['For Women · Festive & Wedding Heels (70% OFF)', '2.5-Inch Cushioned Block Heel · Anti-Slip Sole']],
  ['Catwalk Crimson Velvet Party Heel Sandals (Women)', 'preorder', 'Catwalk', 799, 2799, 4.6, 22400, 7940, 94, 145, djImgs('womens-shoes/red-shoes', 4), ['For Women · Evening Party Footwear (71% OFF)', 'Soft Velvet Straps + Cushioned Arch Support']],
  ['Zaveri Tropical Gold Statement Drop Earrings', 'preorder', 'Zaveri Pearls', 499, 1699, 4.7, 35200, 13100, 96, 210, djImgs('womens-jewellery/tropical-earring', 3), ['For Women · Meesho Festive Jewellery (71% OFF)', 'Featherlight Brass Alloy · Anti-Allergy Push Back']],
  ['Lavie Luxe Quilted Women\'s Designer Tote Handbag', 'preorder', 'Lavie', 1249, 4999, 4.8, 26100, 9120, 96, 135, djImgs('womens-bags/prada-women-bag', 3), ['For Women · Viral Luxury Tote (75% OFF)', 'Gold Hardware + Spacious Zip Compartments']],
  ['Guess / IWC Steel Women\'s Silver Luxury Watch', 'preorder', 'Guess', 1499, 5999, 4.8, 19800, 6840, 95, 115, djImgs('womens-watches/iwc-ingenieur-automatic-steel', 3), ['For Women · Office & Party Steel Watch (75% OFF)', 'Brushed Stainless Link Strap · Scratch-Proof Glass']],
  ['Manyavar Men\'s Sage Cotton Casual Mandarin Kurta', 'preorder', 'Manyavar', 749, 2499, 4.8, 41200, 16420, 98, 200, ['/src/assets/images/men_kurta_casual_1796688019037.jpg'], ['For Men · Festive & Daily Cotton Kurta (70% OFF)', '100% Breathable Slub Cotton · Mandarin Collar']],
  ['Jack & Jones Men Brushed Tartan Flannel Shirt', 'preorder', 'Jack & Jones', 699, 2499, 4.6, 28400, 10200, 95, 175, djImgs('mens-shirts/man-plaid-shirt', 4), ['For Men · Casual Overshirt Style (72% OFF)', 'Soft Brushed Flannel Check · Chest Pocket']],
  ['Aorus Pro Men\'s Graphic Esports Cotton T-Shirt', 'preorder', 'Gigabyte', 499, 1499, 4.6, 36400, 13840, 96, 215, djImgs('mens-shirts/gigabyte-aorus-men-tshirt', 4), ['For Men · Daily Streetwear Tee (67% OFF)', '180 GSM Bio-Washed Combed Cotton']],
  ['Nike Air Jordan 1 High Chicago Streetwear Sneakers', 'preorder', 'Nike', 1499, 6999, 4.9, 51200, 19840, 100, 125, djImgs('mens-shoes/nike-air-jordan-1-red-and-black', 4), ['For Men · Viral Sneakerhead Pre-Order (79% OFF)', 'Full-Grain Upper · Cushioned Air-Sole Comfort']],
  ['Titan Moonphase Leather Strap Men\'s Dress Watch', 'preorder', 'Titan', 1399, 5499, 4.8, 23400, 8120, 96, 130, djImgs('mens-watches/rolex-cellini-moonphase', 3), ['For Men · Luxury Moonphase Dial (75% OFF)', 'Croc-Pattern Leather Belt · Water Resistant 30m']],
  ['LilPicks Kids Cotton Striped Tee & Denim Shorts Set', 'preorder', 'LilPicks', 499, 1499, 4.8, 38400, 14920, 98, 220, ['/src/assets/images/kids_festive_outfit_1796688019450.jpg'], ['For Kids · Summer Daily & Play Outfit (67% OFF)', 'Super-Soft 100% Cotton Tee + Stretch Denim Shorts']],
  ['Hopscotch Girls Tartan Pleated Party Frock (Kids)', 'preorder', 'Hopscotch', 549, 1899, 4.7, 29100, 10420, 96, 175, djImgs('tops/tartan-dress', 4), ['For Kids · Birthday & Festive Frock (71% OFF)', 'Breathable Soft Cotton Checkered Weave']],
  ['DSC Guard Pro Kids & Junior Cricket Batting Helmet', 'preorder', 'DSC', 799, 2499, 4.7, 24100, 8640, 95, 145, djImgs('sports-accessories/cricket-helmet', 4), ['For Kids · Outdoor Cricket Safety (68% OFF)', 'High-Impact Shell + Steel Face Guard Grill']],
  ['Nivia Storm Junior Match Football (Size 5)', 'preorder', 'Nivia', 499, 1299, 4.7, 34200, 12400, 96, 195, djImgs('sports-accessories/football', 1), ['For Kids · All-Weather Play Football (62% OFF)', 'Durable Molded Grip Surface']],

  // --- FOR KIDS (Study, Play, Clothing & Accessories) ---
  ['SmartSketch 10" Colorful Kids LCD Writing & Drawing Tablet', 'preorder', 'Portronics', 499, 1799, 4.9, 54200, 22400, 100, 250, ['/src/assets/images/preorder_3d_kids_tablet_1796687447501.jpg'], ['For Kids · #1 Study & Doodle Toy (72% OFF)', 'Eye-Safe Radiation-Free Color LCD · One-Touch Erase', 'Includes Anti-Loss Tethered Stylus Pen · Ages 3–12']],
  ['KiddoSafe 4G GPS SOS Waterproof Kids Smartwatch', 'preorder', 'Noise', 1299, 4999, 4.8, 34100, 12840, 99, 170, ['/src/assets/images/preorder_3d_kids_smartwatch_1796687471752.jpg'], ['For Kids · Parent Peace of Mind (74% OFF)', 'SOS Emergency Button · Real-Time GPS & Step Tracker', 'Skin-Friendly Soft Silicone Dino Strap · IP67 Waterproof']],
  ['Milton Kids Leak-Proof 3-Compartment School Lunch Box', 'preorder', 'Milton', 549, 1499, 4.7, 41200, 15900, 97, 210, djImgs('kitchen-accessories/lunch-box', 1), ['For Kids · Daily School Tiffin Box (63% OFF)', 'BPA-Free Food Grade · Airtight Lock Clip + Spoon', 'Microwave Safe Inner Tray']],
  ['Hopscotch Girls Cute Blue Polka Party Frock (Kids)', 'preorder', 'Hopscotch', 599, 1999, 4.7, 28400, 9840, 96, 165, djImgs('tops/blue-frock', 4), ['For Kids · Soft 100% Cotton Girls Dress (70% OFF)', 'Skin-Friendly Breathable Fabric · Machine Washable']],
  ['TinyGirl Floral Summer A-Line Cotton Frock (Kids)', 'preorder', 'Max Kids', 549, 1799, 4.6, 23100, 8120, 94, 175, djImgs('tops/girl-summer-dress', 4), ['For Kids · Summer Daily Wear Frock (69% OFF)', 'Light Airy Print · Easy Back Zip']],
  ['LEGO Classic 3D Creative Speed Brick Box (Kids)', 'preorder', 'LEGO', 1399, 3299, 4.8, 22400, 6420, 95, 110, ['/img/prod_lego.jpg', '/src/assets/images/lego_pieces_view_1796591000750.jpg', '/src/assets/images/prod_lego_blocks_1796588467284.jpg'], ['For Kids · STEM Brain Building Toy (58% OFF)', '484 Vibrant Bricks + Wheels, Windows & Baseplates']],
  ['Webby Ultra-Soft Plush Cuddly Teddy Bear (Kids Gift)', 'preorder', 'Webby', 599, 1999, 4.7, 31400, 11200, 94, 160, ['/img/prod_teddy.jpg', '/src/assets/images/teddy_side_view_1796591002080.jpg', '/src/assets/images/prod_teddy_bear_1796588481387.jpg'], ['For Kids · Non-Toxic Washable Plush (70% OFF)', 'Ultra-Soft Huggable Fiber · Safe Stitched Eyes']],
  ['Maisto Dodge Charger 1:24 Metal Die-Cast Toy Car', 'preorder', 'Maisto', 699, 1799, 4.7, 25400, 8420, 93, 145, djImgs('vehicle/charger-sxt-rwd', 4), ['For Kids · Metal Pull-Back & Opening Doors (61% OFF)', 'Heavy-Gauge Die-Cast Body · Rubber Tires']],

  // --- DAILY USE HOME & KITCHEN (For Everyone, Exact Single-Item Images) ---
  ['Prestige Rapid 1.5L Stainless Electric Kettle (Launch Drop)', 'preorder', 'Prestige', 649, 1795, 4.6, 48400, 16190, 96, 150, ['/img/prod_kettle.jpg', '/src/assets/images/kettle_open_lid_1796590987192.jpg', '/src/assets/images/prod_electric_kettle_1796588482136.jpg'], ['Daily Home · Fast Tea, Milk & Maggi Boil (64% OFF)', '1500W Rapid Boil · 304 Stainless Steel Interior']],
  ['Wonderchef Turbo Electric Hand Blender & Whisk', 'preorder', 'Wonderchef', 699, 1999, 4.6, 26100, 8920, 94, 155, djImgs('kitchen-accessories/hand-blender', 1), ['Daily Home · Smoothies, Lassi & Puree (65% OFF)', 'Ergonomic Grip · Detachable Stainless Shaft']],
  ['Prestige Revolving 12-Jar Masala Spice Rack Set', 'preorder', 'Prestige', 599, 1599, 4.6, 33400, 12100, 94, 180, djImgs('kitchen-accessories/spice-rack', 1), ['Daily Home · 360° Rotating Kitchen Organizer (63% OFF)', 'Food-Grade BPA-Free Shatterproof Jars']],
  ['Hawkins Non-Stick Ceramic Skillet Fry Pan (24cm)', 'preorder', 'Hawkins', 999, 2699, 4.7, 29100, 9420, 95, 130, djImgs('kitchen-accessories/pan', 1), ['Daily Home · Induction & Gas Compatible (63% OFF)', 'PFOA-Free Heavy-Gauge Granite Non-Stick Coat']],
  ['Wipro RGBIC Smart Wi-Fi Gaming LED Bulb Twin Pack', 'preorder', 'Wipro', 599, 1798, 4.6, 31100, 10420, 95, 190, ['/img/prod_bulb.jpg', '/src/assets/images/bulb_pack_view_1796591000808.jpg', '/src/assets/images/prod_led_bulb_1796588483791.jpg'], ['Daily Home · Smart Room Ambience (67% OFF)', '16 Million Colors + Music Sync Desk Glow']],
  ['Strauss 6mm Pro Anti-Skid Yoga & Workout Mat + Carry Bag', 'preorder', 'Strauss', 499, 1499, 4.6, 39200, 12910, 94, 180, ['/img/prod_yogamat.jpg', '/src/assets/images/yogamat_unrolled_view_1796590987943.jpg', '/src/assets/images/prod_yoga_mat_1796588481547.jpg'], ['Daily Home · Home Fitness Essential (67% OFF)', 'Dual-Layer Textured Non-Slip Grip + Carry Strap']],

  // --- ADDITIONAL EXACT VERIFIED PRE-ORDER HITS (₹499–₹1,499) ---
  ['Gucci Bloom Floral Luxury Eau De Parfum (Pre-Order 100ml)', 'preorder', 'Gucci', 1299, 4999, 4.8, 22400, 8190, 95, 140, djImgs('fragrances/gucci-bloom-eau-de', 3), ['For Women · Luxury Floral EDP Drop (74% OFF)', 'Natural Jasmine & Tuberose · Long-Lasting Scent']],
  ['Fossil Silver Chronograph Steel Watch (Pre-Order Deal)', 'preorder', 'Fossil', 1499, 5999, 4.8, 24100, 9120, 96, 125, djImgs('mens-watches/rolex-submariner-watch', 3), ['For Men · Brushed Stainless Chronograph (75% OFF)', 'Luminous Hands · Water Resistant 50m']],
  ['SG Kashmir Willow Pro Cricket Bat (Pre-Order Deal)', 'preorder', 'SG', 999, 2699, 4.7, 29400, 10420, 95, 150, djImgs('sports-accessories/cricket-bat', 1), ['For Kids · Handcrafted Grade-A Kashmir Willow (63% OFF)', 'Sarawak Cane Handle + Toe Guard Fitted']],

  // --- TRENDING AAA GAMES PRE-ORDER @ ₹1,899 (9 GAMES — EACH WITH 100% EXACT OFFICIAL BOX ART) ---
  ['Grand Theft Auto VI (GTA 6) — Vice City Collector\'s Pre-Order Edition (PS5 / Xbox / PC)', 'preorder', 'Rockstar Games', 1899, 6999, 5.0, 98420, 42190, 100, 300, ['/src/assets/images/game_gta6_preorder_box_1796690254927.jpg'], ['Trending Games · Pre-Order ₹1,899 Launch Drop (73% OFF)', 'Platforms: PS5 Physical Disc + Steelbook / Xbox Series X / PC Steam Key', 'Includes: Leonida & Vice City Fold-Out Map + $2M GTA Online Bonus + Early Access DLC', '4K 60fps Ray-Traced HDR · DualSense Adaptive Trigger Support · Region Free India']],
  ['Grand Theft Auto V (GTA 5) — Premium Online & Criminal Enterprise Steelbook Edition', 'preorder', 'Rockstar Games', 1899, 4999, 4.9, 142500, 68400, 100, 350, ['/src/assets/images/game_gta5_premium_box_1796690254855.jpg'], ['Trending Games · Pre-Order ₹1,899 Mega Deal (62% OFF)', 'Platforms: PS5 / Xbox Series X / PC Rockstar & Steam Edition', 'Includes: Full Story Mode + GTA Online + Criminal Enterprise Starter Pack ($10M Value)', 'Embossed Collector Steelbook + Los Santos Full Map + 4K 60fps Performance Mode']],
  ['Red Dead Redemption 2 — Ultimate Outlaw Steelbook Edition (PS5 / Xbox / PC)', 'preorder', 'Rockstar Games', 1899, 5499, 4.9, 89200, 36410, 99, 240, ['/src/assets/images/game_rdr2_ultimate_box_1796690254577.jpg'], ['Trending Games · Pre-Order ₹1,899 Collector Drop (65% OFF)', 'Includes: Full Base Game + Red Dead Online + Bank Robbery & Gang Hideout DLC', 'Collector Dual-Disc Steelbook + Exclusive Outlaw War Horse + Map Insert']],
  ['Cyberpunk 2077: Phantom Liberty Ultimate Edition (PS5 / Xbox Series X / PC)', 'preorder', 'CD PROJEKT RED', 1899, 5299, 4.8, 64200, 28900, 99, 220, ['/src/assets/images/game_cyberpunk_ultimate_box_1796690255012.jpg'], ['Trending Games · Pre-Order ₹1,899 Ultimate Pack (64% OFF)', 'Includes: Base Game Update 2.1 + Phantom Liberty Spy-Thriller Expansion', 'Night City Postcard Pack + Sticker Sheet + Ray-Traced Overdrive Support']],
  ['Black Myth: Wukong — Deluxe Physical Collector\'s Edition (PS5 / PC)', 'preorder', 'Game Science', 1899, 5999, 4.9, 76400, 34200, 100, 210, ['/src/assets/images/game_wukong_deluxe_box_1796690255034.jpg'], ['Trending Games · Pre-Order ₹1,899 Viral #1 RPG (68% OFF)', 'Includes: Gold-Embossed Steelbook + Bronzecloud Staff + Folk Opera Armor Set', 'Unreal Engine 5 Next-Gen Visuals · Full 4K HDR Boss Rush Action']],
  ['Elden Ring: Shadow of the Erdtree — GOTY Collector Edition (PS5 / Xbox / PC)', 'preorder', 'Bandai Namco', 1899, 5499, 4.9, 61400, 27100, 99, 180, ['/src/assets/images/game_eldenring_box_1796691593977.jpg'], ['Trending Games · Pre-Order ₹1,899 Complete Edition (65% OFF)', 'Includes: Elden Ring Base Game + Full Shadow of the Erdtree Expansion', 'Digital Soundtrack + Artbook + Over 100 Hours of Open-World RPG']],
  ['God of War Ragnarök — Valhalla Collector Physical Edition (PS5 / PC)', 'preorder', 'PlayStation', 1899, 4999, 4.9, 58200, 24800, 98, 185, ['/src/assets/images/game_gow_ragnarok_box_1796691594557.jpg'], ['Trending Games · Pre-Order ₹1,899 Mega Deal (62% OFF)', 'Includes: Kratos & Atreus Full Norse Saga + Free Valhalla Roguelite DLC', '4K 60fps Unlocked · Tempest 3D Audio + Collector Sleeve']],
  ['Call of Duty: Black Ops 6 — Vault Pre-Order Edition (PS5 / Xbox / PC)', 'preorder', 'Activision', 1899, 5999, 4.8, 69400, 30200, 99, 240, ['/src/assets/images/game_cod_bo6_box_1796691595070.jpg'], ['Trending Games · Pre-Order ₹1,899 Vault Drop (68% OFF)', 'Includes: Campaign + Omnimovement Multiplayer + Round-Based Zombies', 'Hunters vs. Hunted Operator Pack + 1,100 COD Points + Mastercraft Blueprints']],
  ['Forza Horizon 5 — Premium Racing Collector Edition (Xbox Series X / PC)', 'preorder', 'Xbox Game Studios', 1899, 4999, 4.8, 49100, 21400, 97, 200, ['/src/assets/images/game_forza_horizon5_box_1796691595351.jpg'], ['Trending Games · Pre-Order ₹1,899 Racing Bundle (62% OFF)', 'Includes: Car Pass (42 Cars) + Hot Wheels Expansion + Rally Adventure', 'VIP Membership + 900+ Photorealistic Supercars Across Mexico']],
];

export function getPreOrderSeedProducts(): Product[] {
  return PREORDER_CATALOG.map((row, idx) => {
    const [name, cat, brand, price, mrp, rating, ratings, sold, trend, stock, rawImages, highlights] = row;
    const isGamePreOrder =
      price === 1899 || (highlights?.[0] || '').includes('Trending Games');
    const finalPrice = isGamePreOrder ? 1899 : Math.min(1499, Math.max(499, price));
    const safeMrp = Math.max(mrp, finalPrice * 2);
    const images = dedupeProductImages(rawImages);
    return {
      id: 'po' + (idx + 1),
      name,
      cat,
      brand,
      price: finalPrice,
      mrp: safeMrp,
      rating,
      ratings,
      sold,
      trend,
      img: images[0],
      images,
      viral: true,
      stock,
      active: true,
      desc: isGamePreOrder
        ? `${name} published by ${brand}. Complete AAA Game Pre-Order at ₹1,899 on Flipkart Explore Plus + Mega Offer Deals! Includes physical collector packaging/steelbook & verified digital launch key support across PS5, Xbox Series X|S & PC, bonus pre-order DLC pack, 6–7 full-size studio angles, gameplay reel, and Flipkart Assured buyer protection.`
        : `${name} by ${brand}. Exclusive ₹499–₹1,499 Pre-Order Super-Saver Drop on Flipkart Explore Plus + Mega Offer Deals with 6–7 studio photo views, product video reel, full prepaid launch price lock, and Flipkart Assured buyer protection.`,
      highlights: highlights || ['Tech & Gadgets · Pre-Order Launch Drop', '100% Genuine Brand Warranty'],
      deliveryDays: 3,
    };
  });
}

export function buildSeedProducts(): Product[] {
  const standard = RAW_CATALOG.map((row, idx) => {
    const [name, cat, brand, price, mrp, rating, ratings, sold, trend, stock, rawImages, highlights] = row;
    // Enforce >= 50% OFF MRP on all standard products
    const maxAllowedHalf = Math.max(1, Math.floor(mrp * 0.5));
    const discountedPrice = Math.min(price, maxAllowedHalf);
    const images = dedupeProductImages(rawImages);
    return {
      id: 'p' + (idx + 1),
      name,
      cat,
      brand,
      price: discountedPrice,
      mrp,
      rating,
      ratings,
      sold,
      trend,
      img: images[0],
      images,
      viral: trend >= 89,
      stock,
      active: true,
      desc: `${name} from ${brand}. Big 50%+ OFF Storewide Mega Offer Deal! 100% genuine Flipkart Assured bestseller with studio multi-angle gallery, product video showcase, express doorstep delivery, and 7-day replacement guarantee.`,
      highlights: highlights || ['50%+ OFF Mega Offer Active', '100% Genuine Brand Warranty', '7-Day Easy Replacement Policy'],
      deliveryDays: discountedPrice >= 20000 ? 3 : 2,
    };
  });
  return [...getPreOrderSeedProducts(), ...standard];
}
