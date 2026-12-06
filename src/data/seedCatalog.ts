import { Banner, Category, Coupon, Product, StoreConfig } from '../types';

const DJ = 'https://cdn.dummyjson.com/product-images/';
const OL = 'https://covers.openlibrary.org/b/';

export const SEED_CATEGORIES: Category[] = [
  { id: 'for-you', label: 'For You', route: '#/', icon: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 16.8l.9-5L4.8 8.3l5-.7z"/>', order: 0, active: true },
  { id: 'fashion', label: 'Fashion', route: '#/c/fashion', icon: '<path d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3c1.2 1.2 2.6 1.8 4 1.8s2.8-.6 4-1.8z"/>', order: 1, active: true },
  { id: 'mobiles', label: 'Mobiles', route: '#/c/mobiles', icon: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>', order: 2, active: true },
  { id: 'electronics', label: 'Electronics', route: '#/c/electronics', icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>', order: 3, active: true },
  { id: 'beauty', label: 'Beauty', route: '#/c/beauty', icon: '<path d="M9 11h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-9z"/><path d="M10 11V6l4-2v7"/>', order: 4, active: true },
  { id: 'home', label: 'Home', route: '#/c/home', icon: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', order: 5, active: true },
  { id: 'appliances', label: 'Appliances', route: '#/c/appliances', icon: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><line x1="8" y1="6" x2="8.01" y2="6"/>', order: 6, active: true },
  { id: 'toys', label: 'Toys', route: '#/c/toys', icon: '<circle cx="12" cy="13" r="6"/><circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/>', order: 7, active: true },
  { id: 'grocery', label: 'Food', route: '#/c/grocery', icon: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>', order: 8, active: true },
  { id: 'auto', label: 'Auto', route: '#/c/auto', icon: '<path d="M5 16l2-6h10l2 6"/><rect x="3" y="16" width="18" height="4" rx="1"/><circle cx="7" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>', order: 9, active: true },
  { id: 'sports', label: 'Sports', route: '#/c/sports', icon: '<circle cx="12" cy="12" r="9"/><path d="M4.5 9.5a12 12 0 0 1 15 0M4.5 14.5a12 12 0 0 0 15 0"/>', order: 10, active: true },
  { id: 'furniture', label: 'Furniture', route: '#/c/furniture', icon: '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 11h20v6H2z"/><path d="M5 17v3M19 17v3"/>', order: 11, active: true },
  { id: 'books', label: 'Books', route: '#/c/books', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', order: 12, active: true },
  { id: 'twowheel', label: '2 Wheel', route: '#/c/twowheel', icon: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-7h5l3 7M10 10l-2-3"/>', order: 13, active: true },
];

export const SEED_BANNERS: Banner[] = [
  { id: 'b1', headline: 'Apple MacBook Pro M3 & PS5 Slim', sub: 'Viral Bestsellers · From ₹49,990 with No Cost EMI', img: '/img/banner1.jpg', link: '#/c/electronics', active: true, order: 0 },
  { id: 'b2', headline: 'Nike Air Jordan 1 & Sneaker Drops', sub: 'Trending Fashion Hits · Up to 54% Off', img: '/img/banner2.jpg', link: '#/c/fashion', active: true, order: 1 },
  { id: 'b3', headline: 'boAt & Apple Studio Audio', sub: 'Top Viral Audio Picks · Up to 75% Off', img: '/img/banner3.jpg', link: '#/trending', active: true, order: 2 },
];

export const SEED_COUPONS: Coupon[] = [
  { id: 'c1', code: 'SAVE10', type: 'percent', value: 10, minOrder: 500, maxDiscount: 1500, active: true },
  { id: 'c2', code: 'MEGA500', type: 'flat', value: 500, minOrder: 4999, maxDiscount: 500, active: true },
  { id: 'c3', code: 'FK200', type: 'flat', value: 200, minOrder: 1499, maxDiscount: 200, active: true },
  { id: 'c4', code: 'UPI150', type: 'flat', value: 150, minOrder: 999, maxDiscount: 150, active: true },
];

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  logoText: 'Flipkart',
  tagline: 'Explore Plus ✦',
  siteTitle: 'Flipkart — Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More',
  siteDesc: 'Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!',
  defaultPin: '110045',
  freeThreshold: 499,
  deliveryFee: 40,
  payProvider: 'Flipkart Pay (Razorpay)',
  payMode: 'live',
  gatewayFeePct: 0,
  codCharge: 49,
  minOrder: 100,
  maxOrder: 2500000,
  paymentMethods: [
    { id: 'pm-upi', name: 'UPI (GPay / PhonePe / Paytm / BHIM)', type: 'upi', enabled: true, badge: 'Instant · 0% Fee', instructions: 'Scan the QR code or enter your UPI ID to pay instantly.', fee: 0 },
    { id: 'pm-card', name: 'Credit / Debit / ATM Card', type: 'card', enabled: true, badge: 'Visa · Mastercard · RuPay', instructions: 'All domestic & international cards supported with 256-bit SSL.', fee: 0 },
    { id: 'pm-nb', name: 'Net Banking', type: 'netbanking', enabled: true, badge: 'All Major Banks', instructions: 'Select your bank for instant online transfer.', fee: 0 },
    { id: 'pm-cod', name: 'Cash on Delivery (COD)', type: 'cod', enabled: true, badge: 'Pay at Doorstep', instructions: 'Pay via cash or UPI at the time of delivery.', fee: 49 },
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

const RAW_CATALOG: RawTuple[] = [
  // ================= MOBILES (16 trending phones) =================
  ['Apple iPhone 16 Pro Max (Desert Titanium, 256 GB)', 'mobiles', 'Apple', 144900, 159900, 4.9, 41200, 8920, 100, 22, djImgs('smartphones/iphone-13-pro', 3), ['A18 Pro Chip · 6.9" Super Retina XDR', '48MP Fusion Camera · 5x Telephoto', 'Titanium Design · USB-C Fast Charge']],
  ['Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)', 'mobiles', 'Samsung', 119999, 134999, 4.8, 28410, 6410, 99, 20, djImgs('smartphones/samsung-galaxy-s10', 3), ['Galaxy AI · Built-in S Pen', '200MP Pro-Grade Quad Camera', 'Snapdragon 8 Gen 3 · 120Hz AMOLED']],
  ['Apple iPhone 15 (Midnight Black, 128 GB)', 'mobiles', 'Apple', 65999, 79900, 4.8, 54200, 7840, 98, 28, djImgs('smartphones/iphone-x', 3), ['Dynamic Island · 48MP Main Camera', 'A16 Bionic Chip · Ceramic Shield']],
  ['OnePlus 12R 5G (Cool Blue, 256 GB)', 'mobiles', 'OnePlus', 39999, 45999, 4.6, 19840, 4920, 96, 25, djImgs('smartphones/oppo-f19-pro-plus', 3), ['Snapdragon 8 Gen 2 · 100W SUPERVOOC', '120Hz ProXDR LTPO Display']],
  ['Xiaomi Redmi Note 13 Pro+ 5G (Fusion Purple, 256 GB)', 'mobiles', 'Xiaomi', 29999, 34999, 4.5, 42200, 7420, 95, 34, djImgs('smartphones/realme-xt', 3), ['200MP OIS Camera · IP68 Waterproof', '120W HyperCharge · Curved AMOLED']],
  ['Realme Narzo 70 Pro 5G (Glass Green, 128 GB)', 'mobiles', 'Realme', 18999, 24999, 4.5, 24450, 4190, 93, 28, djImgs('smartphones/realme-x', 3), ['Sony IMX890 OIS Camera · Air Gesture', '67W SuperVOOC · 120Hz AMOLED']],
  ['Samsung Galaxy S23 FE 5G (Mint, 128 GB)', 'mobiles', 'Samsung', 37999, 59999, 4.5, 19420, 2940, 91, 16, djImgs('smartphones/samsung-galaxy-s8', 3), ['50MP Nightography Camera · IP68', 'Dynamic AMOLED 2X Display']],
  ['Vivo V30 Pro 5G (Andaman Blue, 256 GB)', 'mobiles', 'Vivo', 41999, 46999, 4.5, 12120, 2220, 90, 24, djImgs('smartphones/vivo-x21', 3), ['ZEISS Triple 50MP Camera · Aura Light', 'Ultra-Slim 3D Curved AMOLED']],
  ['Motorola Edge 50 Fusion (Midnight Blue, 128 GB)', 'mobiles', 'Motorola', 22999, 25999, 4.5, 18300, 2980, 89, 19, djImgs('smartphones/vivo-v9', 3), ['Sony LYTIA 700C 50MP · IP68', '144Hz Endless Edge pOLED Display']],
  ['POCO X6 Neo 5G (Astral Black, 128 GB)', 'mobiles', 'POCO', 13999, 19999, 4.4, 31400, 4310, 87, 42, djImgs('smartphones/oppo-k1', 4), ['108MP Ultra-Clear Camera', '120Hz Bezel-less AMOLED']],
  ['Realme C55 5G (Sunshower Gold, 128 GB)', 'mobiles', 'Realme', 11999, 15999, 4.3, 22100, 3100, 84, 36, djImgs('smartphones/realme-c35', 3), ['64MP AI Camera · 5000mAh Battery', '33W SUPERVOOC Fast Charge']],
  ['OPPO A79 5G (Glowing Green, 128 GB)', 'mobiles', 'OPPO', 17499, 22999, 4.4, 16400, 2100, 82, 30, djImgs('smartphones/oppo-a57', 3), ['50MP AI Camera · Dual Stereo Speakers', '33W SUPERVOOC · 90Hz Sunlight Display']],
  ['Vivo T3 5G (Cosmic Flake, 128 GB)', 'mobiles', 'Vivo', 19999, 22999, 4.5, 25100, 3890, 88, 27, djImgs('smartphones/vivo-s1', 3), ['Dimensity 7200 5G · Sony IMX882 OIS', '120Hz Ultra Vision AMOLED']],
  ['Samsung Galaxy M35 5G (Moonlight Blue, 128 GB)', 'mobiles', 'Samsung', 18499, 24499, 4.4, 19300, 2810, 85, 31, djImgs('smartphones/samsung-galaxy-s7', 3), ['6000mAh Monster Battery · Vapor Cooling', '50MP No Shake Cam · sAMOLED']],
  ['Apple iPhone 14 Plus (Starlight, 128 GB)', 'mobiles', 'Apple', 54999, 69900, 4.7, 38400, 3400, 86, 14, djImgs('smartphones/iphone-6', 3), ['6.7" Super Retina XDR · All-Day Battery', 'A15 Bionic · Crash Detection']],
  ['Apple iPhone SE 5G Compact Edition (64 GB)', 'mobiles', 'Apple', 34999, 49900, 4.5, 21200, 1900, 78, 12, djImgs('smartphones/iphone-5s', 3), ['Compact 4.7" Retina HD · Touch ID', 'Fast A-Series Bionic Performance']],

  // ================= ELECTRONICS (18 viral gadgets) =================
  ['Sony PlayStation 5 Slim Console (1TB SSD, DualSense)', 'electronics', 'Sony', 49990, 54990, 4.9, 24920, 5920, 100, 16, ['/img/prod_ps5.jpg', '/src/assets/images/ps5_controller_angle_1796590957682.jpg', '/img/banner1.jpg'], ['1TB Ultra-High Speed SSD · 4K 120Hz', 'DualSense Haptic Feedback Controller', 'Ray Tracing & Tempest 3D AudioTech']],
  ['boAt Airdopes 141 ANC TWS Earbuds (Matte Black, 42H)', 'electronics', 'boAt', 1099, 4490, 4.5, 244220, 11420, 99, 75, ['/img/prod_earbuds.jpg', '/src/assets/images/earbuds_open_case_1796590958240.jpg', '/img/banner3.jpg'], ['Active Noise Cancellation up to 32dB', '42 Hours Total Playback · ASAP Charge', 'BEAST Mode 50ms Low Latency']],
  ['Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C)', 'electronics', 'Apple', 19990, 24900, 4.8, 34410, 7310, 98, 25, djImgs('mobile-accessories/apple-airpods', 3), ['H2 Chip · 2x More Active Noise Cancellation', 'Adaptive Audio & Personalized Spatial Audio']],
  ['Apple MacBook Pro M3 14-inch (Space Grey, 512 GB)', 'electronics', 'Apple', 154900, 169900, 4.9, 14420, 2540, 97, 12, djImgs('laptops/apple-macbook-pro-14-inch-space-grey', 3), ['Apple M3 Chip · 14.2" Liquid Retina XDR', 'Up to 22 Hours Battery Life · MagSafe 3']],
  ['JBL Flip 6 Portable Waterproof Bluetooth Speaker', 'electronics', 'JBL', 9499, 13999, 4.7, 21210, 3640, 96, 22, ['/img/prod_speaker.jpg', '/src/assets/images/speaker_side_view_1796590972018.jpg', '/img/banner3.jpg'], ['JBL Original Pro Sound · Dual Passive Radiators', 'IP67 Waterproof & Dustproof · 12H Playtime']],
  ['Apple Watch Series 9 GPS 41mm (Starlight Gold)', 'electronics', 'Apple', 38900, 41900, 4.8, 19200, 3140, 95, 18, djImgs('mobile-accessories/apple-watch-series-4-gold', 3), ['S9 SiP · Double Tap Gesture · ECG & Blood Oxygen', 'Always-On Retina Display 2000 Nits']],
  ['Apple iPad Mini Wi-Fi (64 GB, Starlight)', 'electronics', 'Apple', 46900, 49900, 4.7, 15400, 2280, 92, 15, djImgs('tablets/ipad-mini-2021-starlight', 4), ['8.3" Liquid Retina Display · A15 Bionic', 'Supports Apple Pencil (2nd Gen)']],
  ['Samsung Galaxy Tab S9+ 5G (Graphite, 256 GB)', 'electronics', 'Samsung', 69999, 89999, 4.7, 9420, 1480, 91, 14, djImgs('tablets/samsung-galaxy-tab-s8-plus-grey', 4), ['12.4" Dynamic AMOLED 2X · S Pen Included', 'Snapdragon 8 Gen 2 · IP68 Water Resistant']],
  ['Canon EOS R50 Mirrorless Camera w/ 18-45mm Lens', 'electronics', 'Canon', 63990, 75995, 4.7, 3840, 810, 90, 10, ['/img/prod_camera.jpg', '/src/assets/images/camera_lens_angle_1796590958620.jpg'], ['24.2MP APS-C CMOS · 4K 30p Uncropped Video', 'Dual Pixel CMOS AF II · Vari-Angle Touch LCD']],
  ['ASUS Zenbook Pro Dual-Screen RTX Creator Laptop', 'electronics', 'ASUS', 129990, 159990, 4.6, 3840, 640, 88, 9, djImgs('laptops/asus-zenbook-pro-dual-screen-laptop', 3), ['14.5" 2.8K 120Hz OLED + ScreenPad Plus', 'RTX 4050 Graphics · Intel Core i9']],
  ['Dell XPS 13 Intel Evo Ultra Thin Laptop (16GB/512GB)', 'electronics', 'Dell', 109990, 134990, 4.6, 6120, 920, 87, 11, djImgs('laptops/new-dell-xps-13-9300-laptop', 3), ['InfinityEdge 4K+ Touch Display', 'CNC Machined Aluminum Chassis · 1.2kg']],
  ['Lenovo Yoga 920 2-in-1 Convertible Touchscreen Laptop', 'electronics', 'Lenovo', 84990, 104990, 4.5, 4920, 710, 83, 12, djImgs('laptops/lenovo-yoga-920', 3), ['360° Watchband Hinge · Active Pen Support', 'JBL Dolby Atmos Audio']],
  ['Huawei MateBook X Pro 3K FullView Ultrabook', 'electronics', 'Huawei', 94990, 119990, 4.6, 3210, 480, 80, 8, djImgs('laptops/huawei-matebook-x-pro', 3), ['3K LTPS Touch Display · 91% Screen Ratio', 'Ultra-Slim 14.6mm Magnesium Alloy Body']],
  ['TP-Link Archer AX53 AX3000 Dual Band Wi-Fi 6 Router', 'electronics', 'TP-Link', 4299, 6999, 4.5, 34200, 2680, 86, 32, ['/img/prod_router.jpg', '/src/assets/images/router_rear_ports_1796591000723.jpg'], ['Next-Gen Gigabit Wi-Fi 6 Speeds 3000 Mbps', '4 High-Gain Antennas · OFDMA & MU-MIMO']],
  ['Amazon Echo (4th Gen) Smart Speaker with Alexa', 'electronics', 'Amazon', 5499, 9999, 4.6, 48200, 4120, 90, 26, djImgs('mobile-accessories/amazon-echo-plus', 2), ['Rich Dolby Audio · Built-in Zigbee Hub', 'Hands-Free Alexa Voice Control']],
  ['Apple MagSafe Wireless Battery Pack Power Bank', 'electronics', 'Apple', 7999, 10900, 4.5, 19400, 2320, 81, 40, djImgs('mobile-accessories/apple-magsafe-battery-pack', 2), ['Snap-On Magnetic Wireless Charging', 'Compact Pocket Design for iPhone 12-16']],
  ['Apple 20W USB-C Fast Power Adapter & Cable Combo', 'electronics', 'Apple', 1699, 2400, 4.7, 94200, 8920, 93, 60, djImgs('mobile-accessories/apple-iphone-charger', 2), ['Fast Charge 50% in 30 Minutes', 'Original BIS Certified Adapter']],
  ['Apple iPhone MagSafe Silicone Protective Case (Plum)', 'electronics', 'Apple', 2499, 4900, 4.6, 18200, 2410, 79, 45, djImgs('mobile-accessories/iphone-12-silicone-case-with-magsafe-plum', 4), ['Silky Soft-Touch Exterior · Microfiber Lining', 'Built-in MagSafe Alignment Magnets']],

  // ================= FASHION (18 trending fashion hits) =================
  ['Nike Air Jordan 1 Mid Sneakers (Chicago Red/Black)', 'fashion', 'Nike', 10795, 13995, 4.8, 39810, 6820, 99, 25, djImgs('mens-shoes/nike-air-jordan-1-red-and-black', 4), ['Full-Grain Leather Upper · Air-Sole Unit', 'Iconic Wings Logo & Padded Collar']],
  ['Puma Future Rider Play On Casual Sneakers', 'fashion', 'Puma', 3499, 6999, 4.5, 22200, 4110, 95, 30, djImgs('mens-shoes/puma-future-rider-trainers', 4), ['IMEVA Midsole for Featherlight Cushioning', 'Retro Nylon & Suede Overlay Upper']],
  ['Adidas Off-White & Red Court Classic Sneakers', 'fashion', 'Adidas', 4999, 8999, 4.6, 15420, 2820, 92, 20, djImgs('mens-shoes/sports-sneakers-off-white-&-red', 4), ['Breathable Perforated Toe · OrthoLite Sockliner', 'Durable Cupsole Grip']],
  ['Nike Zoom Pro Athletic Training Shoes', 'fashion', 'Nike', 5499, 9495, 4.6, 11420, 1980, 89, 22, djImgs('mens-shoes/nike-baseball-cleats', 4), ['Responsive Traction Outsole', 'Lightweight Mesh Lockdown Support']],
  ['Levi\'s Men Slim Fit Cotton Checkered Casual Shirt', 'fashion', 'Levis', 1399, 2799, 4.5, 29420, 4640, 93, 44, djImgs('mens-shirts/men-check-shirt', 4), ['100% Pure Breathable Cotton Twill', 'Slim Fit Tailored Cut']],
  ['U.S. Polo Assn. Men Solid Polo T-Shirt (Navy)', 'fashion', 'US Polo', 899, 1999, 4.5, 46200, 6120, 92, 55, djImgs('mens-shirts/man-short-sleeve-shirt', 4), ['Soft Pique Cotton Knit', 'Signature Embroidered Crest']],
  ['Allen Solly Men Blue & Black Checkered Shirt', 'fashion', 'Allen Solly', 1199, 2399, 4.4, 18600, 2590, 86, 40, djImgs('mens-shirts/blue-&-black-check-shirt', 4), ['Regular Fit · Wrinkle-Resistant Finish', 'Smart Casual Office & Weekend Wear']],
  ['Jack & Jones Men Tartan Plaid Flannel Shirt', 'fashion', 'Jack & Jones', 1499, 2999, 4.4, 12400, 1760, 83, 35, djImgs('mens-shirts/man-plaid-shirt', 4), ['Brushed Soft Flannel Cotton', 'Button-Down Collar & Chest Pocket']],
  ['Aorus Esports Men Graphic Edition Cotton T-Shirt', 'fashion', 'Gigabyte', 799, 1499, 4.5, 14200, 2310, 85, 50, djImgs('mens-shirts/gigabyte-aorus-men-tshirt', 4), ['Combed Bio-Washed 180 GSM Cotton', 'Fade-Resistant High-Definition Print']],
  ['Ray-Ban Aviator Classic Polarized Sunglasses', 'fashion', 'Ray-Ban', 6490, 9490, 4.7, 9210, 1410, 91, 18, djImgs('sunglasses/classic-sun-glasses', 3), ['100% UV400 Polarized Crystal Lenses', 'Lightweight Gold-Tone Metal Frame']],
  ['Fastrack Wayfarer Matte Black Polarized Sunglasses', 'fashion', 'Fastrack', 1299, 2499, 4.5, 28100, 3920, 88, 40, djImgs('sunglasses/black-sun-glasses', 3), ['Scratch-Resistant Polycarbonate Lenses', '100% UV Protection']],
  ['Titan Edge Analog Black Dial Luxury Dress Watch', 'fashion', 'Titan', 9495, 12995, 4.7, 10120, 1540, 90, 15, djImgs('mens-watches/rolex-cellini-date-black-dial', 3), ['Ultra-Slim Sapphire Crystal Case', 'Water Resistant 30m · 2-Year Warranty']],
  ['Fossil Silver Chronograph Stainless Steel Watch', 'fashion', 'Fossil', 12495, 17995, 4.7, 7420, 940, 88, 14, djImgs('mens-watches/rolex-submariner-watch', 3), ['Precision Quartz Chronograph Movement', 'Brushed Stainless Steel Bracelet']],
  ['Longines Heritage Master Automatic Luxury Watch', 'fashion', 'Longines', 24999, 34999, 4.8, 4120, 540, 84, 10, djImgs('mens-watches/longines-master-collection', 3), ['Exhibition Caseback · Genuine Leather Strap', 'Scratch-Resistant Sapphire Glass']],
  ['Skybags Casual White Faux-Leather Everyday Backpack', 'fashion', 'Skybags', 1299, 2799, 4.5, 38100, 4920, 89, 52, djImgs('womens-bags/white-faux-leather-backpack', 3), ['Water-Resistant Vegan Leather · Laptop Sleeve', '25L Spacious Multi-Pocket Organizer']],
  ['Prada Style Designer Quilted Women\'s Tote Handbag', 'fashion', 'Lavie', 2499, 4999, 4.6, 16200, 2340, 87, 25, djImgs('womens-bags/prada-women-bag', 3), ['Structured Silhouette · Detachable Crossbody Strap', 'Premium Gold Hardware']],
  ['Vero Moda Women Polka Print Flare Midi Dress', 'fashion', 'Vero Moda', 1799, 3599, 4.5, 11840, 1840, 84, 24, djImgs('womens-dresses/dress-pea', 4), ['Breezy Georgette Fabric · Flattering A-Line Fit', 'Machine Washable']],
  ['Calvin Klein Women Classic Stiletto Heel Pumps', 'fashion', 'Calvin Klein', 3999, 7499, 4.5, 8420, 1120, 82, 18, djImgs('womens-shoes/calvin-klein-heel-shoes', 4), ['Cushioned Memory Foam Insole', 'Anti-Slip Outsole · Pointed Toe']],

  // ================= BEAUTY (10 trending beauty & fragrance hits) =================
  ['Calvin Klein CK One Unisex Eau De Toilette (100 ml)', 'beauty', 'Calvin Klein', 3499, 5200, 4.7, 24100, 4190, 94, 45, djImgs('fragrances/calvin-klein-ck-one', 3), ['Iconic Citrus Aromatic Fresh Fragrance', 'Long-Lasting All-Day Projection']],
  ['Dior J\'adore Floral Eau De Parfum (100 ml)', 'beauty', 'Dior', 6499, 9500, 4.8, 19200, 2910, 92, 30, djImgs('fragrances/dior-j\'adore', 3), ['Ylang-Ylang, Damascus Rose & Jasmine Notes', 'Authentic Imported Gift Box']],
  ['Chanel Coco Noir Eau De Parfum Intense (100 ml)', 'beauty', 'Chanel', 7999, 11500, 4.8, 14100, 1840, 90, 22, djImgs('fragrances/chanel-coco-noir-eau-de', 3), ['Oriental Floral Musk Fragrance', 'Signature Matte Black Glass Bottle']],
  ['Gucci Bloom Eau De Parfum For Women (100 ml)', 'beauty', 'Gucci', 5899, 8900, 4.7, 16400, 2210, 88, 25, djImgs('fragrances/gucci-bloom-eau-de', 3), ['Natural Tuberose & Rangoon Creeper', 'Rich White Floral Scent']],
  ['Dolce & Gabbana Dolce Shine Eau De Parfum (75 ml)', 'beauty', 'Dolce & Gabbana', 4499, 6800, 4.6, 11200, 1520, 84, 28, djImgs('fragrances/dolce-shine-eau-de', 3), ['Mango, Jasmine & Sunlit Woods Notes', 'Fresh Daytime Floral Fragrance']],
  ['Olay Ultra Moisture Shea Butter Body Wash (500 ml)', 'beauty', 'Olay', 549, 699, 4.6, 44120, 4810, 87, 64, djImgs('skin-care/olay-ultra-moisture-shea-butter-body-wash', 3), ['Vitamin B3 Complex + Rich Shea Butter', '24-Hour Deep Hydration']],
  ['Vaseline Men Deep Restore Body & Face Lotion (400 ml)', 'beauty', 'Vaseline', 349, 499, 4.5, 29400, 3240, 82, 50, djImgs('skin-care/vaseline-men-body-and-face-lotion', 3), ['Non-Greasy Fast Absorbing Formula', 'Micro-Droplets of Vaseline Jelly']],
  ['Attitude Super Leaves Natural Hand & Body Wash', 'beauty', 'Attitude', 449, 699, 4.5, 16200, 1980, 79, 40, djImgs('skin-care/attitude-super-leaves-hand-soap', 3), ['EWG Verified Plant-Based Ingredients', 'Dermatologically Tested']],
  ['Maybelline Lash Princess Volume Mascara', 'beauty', 'Maybelline', 499, 799, 4.6, 38400, 5120, 91, 60, [DJ + 'beauty/essence-mascara-lash-princess/1.webp', DJ + 'beauty/eyeshadow-palette-with-mirror/1.webp', DJ + 'beauty/red-lipstick/1.webp'], ['Conic Shape Fiber Brush for Dramatic Volume', 'Smudge-Proof & Waterproof Formula']],
  ['Lakme 9to5 Matte Crimson Red Lipstick & Compact Combo', 'beauty', 'Lakme', 449, 750, 4.5, 32900, 4410, 89, 56, [DJ + 'beauty/red-lipstick/1.webp', DJ + 'beauty/powder-canister/1.webp', DJ + 'beauty/eyeshadow-palette-with-mirror/1.webp'], ['Enriched with Vitamin E & Shea Butter', '12-Hour Crease-Free Matte Finish']],

  // ================= HOME (8 trending home decor & kitchenware) =================
  ['Wipro Garnet 9W Smart Wi-Fi LED Bulb (Pack of 2)', 'home', 'Wipro', 999, 1798, 4.6, 28400, 4140, 93, 60, ['/img/prod_bulb.jpg', '/src/assets/images/bulb_pack_view_1796591000808.jpg'], ['16 Million RGB + Tunable White Colors', 'Works with Alexa & Google Assistant · No Hub']],
  ['Solimo Hanging Macrame Cotton Swing Chair', 'home', 'Solimo', 1899, 3999, 4.6, 21200, 2420, 90, 28, djImgs('home-decoration/decoration-swing', 3), ['Heavy-Duty 120kg Load Capacity', 'Handwoven 100% Cotton Cord for Balcony & Living Room']],
  ['Ugaoo Decorative Ceramic Indoor Plant Pot Set', 'home', 'Ugaoo', 499, 999, 4.5, 14920, 1780, 84, 40, djImgs('home-decoration/plant-pot', 4), ['High-Fired Glazed Ceramic with Drainage Hole', 'Ideal for Succulents & Desk Plants']],
  ['Fourwalls Artificial Bonsai Showpiece Indoor Plant', 'home', 'Fourwalls', 549, 1299, 4.4, 11800, 1390, 80, 42, djImgs('home-decoration/house-showpiece-plant', 3), ['Lifelike Foliage · Zero Maintenance', 'Includes Decorative Planter Base']],
  ['Prestige Stainless Steel Tea & Coffee Mug Tree Stand', 'home', 'Prestige', 699, 1299, 4.5, 19400, 2120, 78, 35, djImgs('kitchen-accessories/mug-tree-stand', 2), ['Holds 6 Large Mugs · Anti-Skid Weighted Base', 'Rust-Resistant Matte Finish']],
  ['Cello Matte Black Insulated Stainless Steel Tumbler Set', 'home', 'Cello', 599, 999, 4.5, 22100, 2610, 77, 45, djImgs('kitchen-accessories/black-aluminium-cup', 2), ['Double-Wall Vacuum Insulation', 'BPA-Free Sweatproof Exterior']],
  ['Homesake Modern Ceramic Bedside Table Lamp', 'home', 'Homesake', 899, 1999, 4.4, 19200, 2810, 88, 45, [DJ + 'home-decoration/table-lamp/1.webp', '/src/assets/images/bulb_pack_view_1796591000808.jpg'], ['Warm Ambient Glow Linen Shade', '1.5m Braided Cord with Inline Switch']],
  ['Prestige Induction Friendly Electric Cooktop Stove', 'home', 'Prestige', 2299, 3995, 4.5, 28400, 3190, 86, 25, djImgs('kitchen-accessories/electric-stove', 4), ['2000W Fast Heating · Overheat Protection', 'Preset Indian Cooking Menus']],

  // ================= APPLIANCES (10 bestseller appliances) =================
  ['Samsung 55" Crystal 4K QLED Ultra HD Smart TV', 'appliances', 'Samsung', 46990, 74990, 4.8, 25410, 3680, 99, 14, ['/img/prod_tv.jpg', '/src/assets/images/qled_tv_angle_1796590971320.jpg', '/img/banner1.jpg'], ['Quantum Processor Lite 4K · HDR10+', 'OTS Lite 3D Surround Sound · Tizen Smart OS', 'AirSlim Bezel-Less Design · 3 HDMI Ports']],
  ['Philips Digital Touch Rapid Air Fryer HD9252/90 (4.1L)', 'appliances', 'Philips', 6499, 11995, 4.7, 42410, 5260, 97, 24, ['/img/prod_airfryer.jpg', '/src/assets/images/airfryer_basket_view_1796590958306.jpg'], ['Rapid Air Technology · Up to 90% Less Fat', 'Digital Touch Screen with 7 Cooking Presets']],
  ['LG 7 kg 5 Star Inverter Front Load Washing Machine', 'appliances', 'LG', 28990, 43990, 4.7, 20410, 2140, 95, 11, ['/img/prod_washer.jpg', '/src/assets/images/washer_drum_view_1796590971771.jpg'], ['AI Direct Drive · 6 Motion Drum Wash', 'Hygiene Steam & Allergen Removal · 1200 RPM']],
  ['Samsung 236L 3 Star Frost Free Double Door Fridge', 'appliances', 'Samsung', 24990, 37990, 4.6, 16820, 1590, 93, 10, ['/img/prod_fridge.jpg', '/src/assets/images/fridge_open_door_1796590971620.jpg'], ['Digital Inverter Compressor · 20-Yr Warranty', 'Convertible Freezer & All-Around Cooling']],
  ['Daikin 1.5 Ton 3 Star Inverter Split AC (Copper)', 'appliances', 'Daikin', 36990, 58400, 4.6, 13420, 1340, 91, 9, ['/img/prod_ac.jpg', '/src/assets/images/ac_remote_view_1796590986725.jpg'], ['PM 2.5 Filter · Dew Clean Technology', '100% Copper Condenser · Stabilizer Free']],
  ['Prestige Iris Plus 1.5L Stainless Steel Electric Kettle', 'appliances', 'Prestige', 699, 1345, 4.5, 65100, 6210, 90, 55, ['/img/prod_kettle.jpg', '/src/assets/images/kettle_open_lid_1796590987192.jpg'], ['1500W Rapid Boil · 360° Cordless Base', 'Auto Shut-Off & Concealed Heating Element']],
  ['Philips HL7756/00 750W Mixer Grinder & Counter Blender', 'appliances', 'Philips', 3299, 4995, 4.5, 34200, 3620, 86, 24, djImgs('kitchen-accessories/boxed-blender', 4), ['750W Turbo Motor · Continuous 25-Min Grinding', 'Food-Grade Stainless Steel Jars']],
  ['IFB 23L Convection Microwave Oven (Silver)', 'appliances', 'IFB', 9490, 13990, 4.5, 15200, 1420, 82, 14, djImgs('kitchen-accessories/microwave-oven', 4), ['71 Auto-Cook Menus · Multi-Stage Cooking', 'Steam Clean & Child Safety Lock']],

  // ================= GROCERY / FOOD (8 daily essentials) =================
  ['Amul Creamy Vanilla & Choco Tub Ice Cream Combo (1L)', 'grocery', 'Amul', 299, 420, 4.7, 32100, 4120, 88, 60, djImgs('groceries/ice-cream', 4), ['Made with Real Milk Fat · Zero Vegetable Oil', 'Delivered Cold in Insulated Express Pack']],
  ['Origami Soft 2-Ply Facial Tissue Box (Pack of 4)', 'grocery', 'Origami', 249, 399, 4.6, 28400, 3610, 84, 70, djImgs('groceries/tissue-paper-box', 2), ['100% Virgin Pulp · Ultra Soft & Absorbent', '400 Pulls Total']],
  ['Fortune Sunlite Refined Sunflower Cooking Oil (5 L)', 'grocery', 'Fortune', 685, 840, 4.5, 64200, 8420, 94, 90, [DJ + 'groceries/cooking-oil/1.webp', DJ + 'groceries/rice/1.webp'], ['Light & Healthy · Enriched with Vitamins A & D']],
  ['Nescafe Classic Instant Coffee Glass Jar (200 g)', 'grocery', 'Nescafe', 629, 720, 4.7, 54120, 7120, 91, 76, [DJ + 'groceries/nescafe-coffee/1.webp', DJ + 'groceries/milk/1.webp'], ['100% Pure Roasted Arabica & Robusta Beans']],
  ['Daawat Rozana Gold Basmati Rice Pack (5 kg)', 'grocery', 'Daawat', 449, 650, 4.4, 39200, 5410, 88, 70, [DJ + 'groceries/rice/1.webp', DJ + 'groceries/cooking-oil/1.webp'], ['Aged Long-Grain Daily Basmati Rice']],
  ['Dabur 100% Pure Honey Glass Jar (1 kg)', 'grocery', 'Dabur', 389, 499, 4.5, 44200, 3980, 85, 68, [DJ + 'groceries/honey-jar/1.webp', DJ + 'groceries/juice/1.webp'], ['NMR Tested 100% Pure Natural Honey']],
  ['Fresh Shimla Kashmiri Red Apples (1 kg Pack)', 'grocery', 'FreshKart', 189, 260, 4.5, 31400, 4390, 83, 60, [DJ + 'groceries/apple/1.webp', DJ + 'groceries/water/1.webp'], ['Handpicked Crisp Sweet Orchard Apples']],
  ['Amul Taaza Toned UHT Fresh Milk (1 L Tetra Pack)', 'grocery', 'Amul', 74, 85, 4.6, 52400, 6120, 81, 95, [DJ + 'groceries/milk/1.webp', DJ + 'groceries/nescafe-coffee/1.webp'], ['No Preservatives · Long Shelf Life UHT Pack']],

  // ================= SPORTS (7 fitness & cricket gear) =================
  ['Kore PVC 20 kg Adjustable Hex Dumbbell Home Gym Set', 'sports', 'Kore', 1299, 2999, 4.5, 39100, 4340, 94, 30, ['/img/prod_dumbbell.jpg', '/src/assets/images/dumbbell_plates_view_1796590987324.jpg'], ['20 kg Adjustable Plates + Connector Rod', 'Converts from Dumbbells to Barbell']],
  ['Strauss Anti-Skid 6mm EVA Yoga Mat with Carry Bag', 'sports', 'Strauss', 499, 1299, 4.5, 31400, 3910, 91, 45, ['/img/prod_yogamat.jpg', '/src/assets/images/yogamat_unrolled_view_1796590987943.jpg'], ['6mm High-Density Cushioning · Sweat-Resistant', 'Includes Free Mesh Carry Strap']],
  ['DSC Guard Pro Full-Face Cricket Batting Helmet', 'sports', 'DSC', 1599, 2499, 4.6, 18400, 2120, 89, 28, djImgs('sports-accessories/cricket-helmet', 4), ['High-Impact Polypropylene Shell · Steel Grill', 'Breathable Sweat-Absorbent Padding']],
  ['Rawlings Pro Leather Baseball & Softball Glove', 'sports', 'Rawlings', 1199, 1999, 4.5, 9200, 1140, 82, 24, djImgs('sports-accessories/baseball-glove', 3), ['Padded Palm & Adjustable Wrist Strap', 'Pro Pocket Formation']],
  ['Optimum Nutrition Gold Standard 100% Whey (907g)', 'sports', 'ON', 2899, 3899, 4.8, 41410, 5120, 96, 25, [DJ + 'groceries/protein-powder/1.webp', '/img/prod_dumbbell.jpg'], ['24g Protein & 5.5g BCAAs per Serving', 'Double Rich Chocolate · Informed Choice Certified']],
  ['SG Kashmir Willow Full Size Leather Cricket Bat', 'sports', 'SG', 1899, 2699, 4.5, 16900, 1910, 84, 30, [DJ + 'sports-accessories/cricket-bat/1.webp', DJ + 'sports-accessories/cricket-ball/1.webp', DJ + 'sports-accessories/cricket-helmet/1.webp'], ['Handcrafted Grade-A Kashmir Willow', 'Sarawak Cane Handle for Shock Absorption']],
  ['Yonex Mavis Feather Badminton Shuttlecock (Tube of 6)', 'sports', 'Yonex', 899, 1350, 4.6, 19200, 2240, 86, 34, [DJ + 'sports-accessories/feather-shuttlecock/1.webp', DJ + 'sports-accessories/football/1.webp'], ['Tournament Grade Flight Stability']],

  // ================= TOYS (6 bestselling toys) =================
  ['LEGO Classic Creative Medium Brick Box (484 Pcs)', 'toys', 'LEGO', 2399, 3299, 4.8, 19410, 2940, 95, 22, ['/img/prod_lego.jpg', '/src/assets/images/lego_pieces_view_1796591000750.jpg'], ['484 Colorful Bricks in 35 Colors + Windows & Wheels', 'Iconic Yellow Reusable Storage Box']],
  ['Webby Plush Soft Huggable Teddy Bear (3 Feet)', 'toys', 'Webby', 799, 1999, 4.6, 24400, 3420, 92, 32, ['/img/prod_teddy.jpg', '/src/assets/images/teddy_side_view_1796591002080.jpg'], ['Ultra-Soft Non-Toxic Plush Fur · Washable', 'Perfect Birthday & Valentine Gift']],
  ['Maisto Dodge Charger R/T Die-Cast Scale Car (1:24)', 'toys', 'Maisto', 849, 1299, 4.6, 24100, 3420, 88, 44, djImgs('vehicle/charger-sxt-rwd', 4), ['Opening Doors & Hood · Detailed Engine', 'Heavy-Gauge Die-Cast Metal Body']],
  ['Barbie Fashionistas Blue Polka Dress Doll Playset', 'toys', 'Barbie', 749, 1099, 4.5, 8920, 1120, 81, 28, djImgs('tops/blue-frock', 4), ['Articulated Joints · Collectible Outfit']],
  ['Funskool Kids Wooden Outdoor Garden Swing Set', 'toys', 'Funskool', 1499, 2499, 4.5, 7210, 960, 79, 25, djImgs('home-decoration/decoration-swing', 3), ['Weather-Resistant Ropes & Hardwood Seat']],
  ['Hot Wheels Dodge Hornet GT Metal Scale Collector Car', 'toys', 'Hot Wheels', 699, 1199, 4.6, 15200, 2110, 85, 36, djImgs('vehicle/dodge-hornet-gt-plus', 4), ['Authentic Licensed Body Styling · Free-Rolling Wheels']],

  // ================= BOOKS (8 perennial top sellers) =================
  ['Atomic Habits by James Clear (International Bestseller)', 'books', 'Penguin', 439, 799, 4.8, 94210, 8940, 97, 95, [OL + 'isbn/9780735211292-L.jpg', OL + 'isbn/9780735211292-M.jpg'], ['Tiny Changes, Remarkable Results · Paperback', '100% Original Publisher Print']],
  ['The Psychology of Money by Morgan Housel', 'books', 'Jaico', 289, 399, 4.8, 74400, 7620, 96, 88, [OL + 'isbn/9780857197689-L.jpg', OL + 'isbn/9780857197689-M.jpg'], ['Timeless Lessons on Wealth, Greed & Happiness']],
  ['Rich Dad Poor Dad by Robert T. Kiyosaki', 'books', 'Plata', 269, 599, 4.7, 91200, 6810, 93, 92, [OL + 'isbn/9781612680194-L.jpg', OL + 'isbn/9781612680194-M.jpg'], ['#1 Personal Finance Classic Worldwide']],
  ['Ikigai: The Japanese Secret to a Long & Happy Life', 'books', 'Random House', 319, 550, 4.7, 48200, 4120, 90, 76, [OL + 'isbn/9780143130727-L.jpg', OL + 'isbn/9780143130727-M.jpg'], ['Hardcover Edition · Bestseller Self-Help']],
  ['Deep Work by Cal Newport (Focused Success Rules)', 'books', 'Grand Central', 349, 499, 4.6, 22400, 1940, 85, 54, [OL + 'isbn/9781455586691-L.jpg', OL + 'isbn/9781455586691-M.jpg'], ['Rules for Focused Success in a Distracted World']],
  ['Dopamine Detox by Thibaut Meurisse', 'books', 'Independently', 199, 299, 4.5, 18400, 2310, 82, 66, [OL + 'id/15089568-L.jpg', OL + 'id/15089568-M.jpg'], ['Short Guide to Eliminate Distractions & Focus']],
  ['NCERT Exemplar Problems Science & Maths Class 10', 'books', 'Arihant', 249, 375, 4.5, 14200, 1840, 79, 60, [OL + 'isbn/9788174506368-L.jpg', OL + 'isbn/9788174506368-M.jpg'], ['Updated CBSE Board & JEE/NEET Foundation']],
  ['Sapiens: A Brief History of Humankind', 'books', 'Vintage', 449, 699, 4.8, 34100, 2120, 87, 48, [OL + 'isbn/9780062316097-L.jpg', OL + 'isbn/9780062316097-M.jpg'], ['Yuval Noah Harari International Bestseller']],

  // ================= AUTO (6 car accessories) =================
  ['3M Car Care Wash & SUV Detailing Care Kit (Hornet)', 'auto', '3M', 1299, 1999, 4.6, 19400, 2140, 91, 28, djImgs('vehicle/dodge-hornet-gt-plus', 6), ['pH Neutral Foam Wash + Microfiber + Tyre Dresser']],
  ['ShineXPro Waterproof Sedan Car Body Cover (300T)', 'auto', 'ShineXPro', 1499, 2499, 4.5, 16200, 1840, 88, 35, djImgs('vehicle/300-touring', 6), ['Triple-Stitched UV & Rain Resistant Taffeta']],
  ['3M Heavy-Duty SUV Car Polisher & Wax Kit (Durango)', 'auto', '3M', 999, 1599, 4.5, 14200, 1520, 84, 40, djImgs('vehicle/durango-sxt-rwd', 6), ['High-Gloss Carnauba Liquid Wax']],
  ['AutoFurnish Muscle Sedan Premium 3D Car Floor Mats', 'auto', 'AutoFurnish', 1699, 2999, 4.4, 8420, 920, 80, 34, djImgs('vehicle/charger-sxt-rwd', 6), ['All-Weather Heavy Duty Odorless TPE']],
  ['AutoHub Family MPV / SUV Folding Car Sunshade Set', 'auto', 'AutoHub', 649, 1199, 4.4, 6910, 810, 77, 30, djImgs('vehicle/pacifica-touring', 6), ['Magnetic Snap-On UV Heat Blocker']],
  ['Ambi Pur Car Air Freshener Exotic Shine Starter', 'auto', 'Ambi Pur', 249, 329, 4.4, 28400, 3190, 83, 70, djImgs('fragrances/dolce-shine-eau-de', 3), ['Lasts Up to 60 Days · Adjustable Vent Clip']],

  // ================= FURNITURE (5 home & office pieces) =================
  ['Wakefit King Upholstered Wooden Bed Frame (Colombo)', 'furniture', 'Wakefit', 24999, 38990, 4.7, 31400, 2410, 93, 12, djImgs('furniture/annibale-colombo-bed', 3), ['Sheesham & Engineered Wood · Free Installation', '5-Year Manufacturer Warranty']],
  ['Green Soul Ergonomic Executive Conference Office Chair', 'furniture', 'Green Soul', 15990, 29990, 4.6, 11920, 1480, 90, 14, djImgs('furniture/knoll-saarinen-executive-conference-chair', 3), ['360° Swivel · Heavy-Duty Hydraulic Lift', 'Lumbar & Tilt Lock Ergonomics']],
  ['Solimo Alen 3 Seater Luxury Velvet Sofa', 'furniture', 'Solimo', 21999, 34999, 4.5, 7410, 890, 87, 8, djImgs('furniture/annibale-colombo-sofa', 3), ['High-Density 32kg/m³ Foam Cushions', 'Solid Hardwood Frame · Stain Resistant']],
  ['DeckUp African Cherry Wood Bedside Table Cabinet', 'furniture', 'DeckUp', 3899, 5990, 4.4, 14200, 1120, 82, 18, djImgs('furniture/bedside-table-african-cherry', 3), ['Matte Woodgrain Laminate · Dual Drawers']],
  ['Cera Modern Wooden Bathroom Vanity Cabinet w/ Mirror', 'furniture', 'Cera', 8699, 13999, 4.4, 7420, 640, 78, 15, djImgs('furniture/wooden-bathroom-sink-with-mirror', 3), ['Moisture-Resistant Marine Ply · Ceramic Basin']],

  // ================= TWO WHEELERS & GEAR (6 items) =================
  ['Kawasaki Z800 Superbike Online Booking (Ex-Showroom)', 'twowheel', 'Kawasaki', 799000, 850000, 4.9, 3420, 380, 94, 5, djImgs('motorcycle/kawasaki-z800', 4), ['806cc Liquid-Cooled Inline-4 Engine', 'Dual Channel ABS · Dealer Priority Delivery']],
  ['Bajaj Chetak Classic Urban Electric Scooter', 'twowheel', 'Bajaj', 99998, 108998, 4.7, 6140, 590, 92, 8, djImgs('motorcycle/scooter-motorcycle', 4), ['126 km Certified Range · Metal Body', 'IP67 Waterproof Battery & App Connect']],
  ['Yamaha R15M Sportbike Online Booking (Racing Blue)', 'twowheel', 'Yamaha', 184900, 198000, 4.8, 5840, 540, 90, 6, djImgs('motorcycle/sportbike-motorcycle', 4), ['155cc LC4V VVA Engine · Quick Shifter', 'Traction Control & Dual-Channel ABS']],
  ['MotoGP CI.H1 Track Edition Superbike Booking', 'twowheel', 'Honda', 249000, 275000, 4.7, 2120, 220, 85, 5, djImgs('motorcycle/motogp-ci.h1', 4), ['Track-Tuned Aerodynamics · Slipper Clutch']],
  ['Hero Xtreme 160R 4V Commuter Motorcycle', 'twowheel', 'Hero', 96500, 104000, 4.5, 6100, 610, 81, 10, djImgs('motorcycle/generic-motorcycle', 4), ['4-Valve Oil Cooled Engine · KYB USD Forks']],
  ['Bobo BM4 Aluminum Bike Handlebar Mobile Mount', 'twowheel', 'Bobo', 999, 1999, 4.6, 19400, 1920, 86, 42, djImgs('mobile-accessories/monopod', 2), ['CNC Machined Aluminum · Anti-Vibration Grip']],
];

export function buildSeedProducts(): Product[] {
  return RAW_CATALOG.map((row, idx) => {
    const [name, cat, brand, price, mrp, rating, ratings, sold, trend, stock, images, highlights] = row;
    return {
      id: 'p' + (idx + 1),
      name,
      cat,
      brand,
      price,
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
      desc: `${name} from ${brand}. 100% genuine Flipkart Assured bestseller with express doorstep delivery, 7-day replacement guarantee, and instant shareable purchase support.`,
      highlights: highlights || ['100% Genuine Brand Warranty', '7-Day Easy Replacement Policy', 'Flipkart Assured Quality Checked'],
      deliveryDays: price >= 25000 ? 3 : 2,
    };
  });
}
