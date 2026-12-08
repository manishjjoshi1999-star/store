export interface Product {
  id: string;
  name: string;
  cat: string;
  brand: string;
  price: number;
  mrp: number;
  rating: number;
  ratings: number;
  sold: number;
  trend: number;
  img: string;
  images: string[];
  viral: boolean;
  stock: number;
  active: boolean;
  desc: string;
  highlights?: string[];
  deliveryDays?: number;
  updatedAt?: unknown;
}

export interface Category {
  id: string;
  label: string;
  route: string;
  icon: string;
  order: number;
  active: boolean;
}

export interface Banner {
  id: string;
  headline: string;
  sub: string;
  img: string;
  link: string;
  active: boolean;
  order: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
  maxDiscount: number;
  active: boolean;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  type: 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod' | 'custom';
  enabled: boolean;
  badge: string;
  instructions: string;
  fee: number;
  qrImageUrl?: string;
  upiVpa?: string;
  accountLabel?: string;
}

export interface UpiConfig {
  id: string;
  vpa: string;
  label: string;
  enabled: boolean;
  qrImageUrl?: string;
}

export interface BankConfig {
  id: string;
  name: string;
  enabled: boolean;
}

export interface HomeSectionsConfig {
  banners: boolean;
  wishlistBand: boolean;
  preOrders?: boolean;
  viral: boolean;
  deals: boolean;
  trending: boolean;
  bestSellers: boolean;
  categoryTiles: boolean;
}

export interface StoreConfig {
  logoText: string;
  tagline: string;
  siteTitle: string;
  siteDesc: string;
  defaultPin: string;
  freeThreshold: number;
  deliveryFee: number;
  payProvider: string;
  payMode: 'test' | 'live';
  gatewayFeePct: number;
  codCharge: number;
  minOrder: number;
  maxOrder: number;
  paymentMethods: PaymentMethodConfig[];
  upiList: UpiConfig[];
  bankList: BankConfig[];
  maintenance: boolean;
  homeSections: HomeSectionsConfig;
  seeded: boolean;
  updatedAt?: unknown;
}

export interface Review {
  id: string;
  pid: string;
  userId: string;
  userName: string;
  rating: number;
  text: string;
  date: string;
  approved: boolean;
  createdAt?: unknown;
}

export interface SavedLocation {
  pin: string;
  city: string;
  state: string;
  district: string;
  area: string;
  serviceable: boolean;
  etaDays: number;
  minutesAvailable: boolean;
  source?: 'pincode' | 'gps' | 'search' | 'default';
}

export interface SavedAddress {
  id: string;
  name: string;
  mobile: string;
  pin: string;
  line: string;
  city: string;
  state: string;
  label?: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  mobile?: string;
  role: 'user' | 'admin';
  wallet: number;
  defaultPin?: string;
  savedLocation?: SavedLocation;
  addresses?: SavedAddress[];
  cart?: Record<string, number>;
  wish?: string[];
  blocked: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderTimelineEvent {
  status: string;
  ts: string;
  note: string;
}

export interface OrderItem {
  pid: string;
  qty: number;
  snap: {
    name: string;
    cat: string;
    brand: string;
    price: number;
    mrp: number;
    img: string;
  };
}

export interface OrderPaymentMeta {
  methodType: string;
  merchantUpi?: string;
  customerUpi?: string;
  bankName?: string;
  cardNetwork?: string;
  cardLast4?: string;
  cardHolder?: string;
  utrNumber?: string;
  paidNow: number;
  codAdvanceFee: number;
  codBalanceDue: number;
}

export interface Order {
  id: string;
  userId: string;
  userEmail?: string;
  createdAt: unknown;
  updatedAt?: unknown;
  expectedDate: string;
  status:
    | 'Pending Verification'
    | 'Confirmed'
    | 'Packed'
    | 'Shipped'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';
  paymentMethod: string;
  paymentDetail?: string;
  paymentProofUrl?: string;
  paymentMeta?: OrderPaymentMeta;
  couponCode?: string;
  discount: number;
  deliveryFee: number;
  gatewayFee: number;
  codFee: number;
  walletUsed: number;
  total: number;
  address: {
    name: string;
    mobile: string;
    pin: string;
    line: string;
    city: string;
    state: string;
  };
  timeline: OrderTimelineEvent[];
  items: OrderItem[];
}

export interface ActivityLog {
  id: string;
  ts: unknown;
  actor: string;
  action: string;
  detail: string;
}

export interface AdminRecord {
  uid: string;
  email: string;
  grantedBy?: string;
  createdAt?: unknown;
}
