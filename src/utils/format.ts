import { Coupon, Product, SavedLocation, StoreConfig } from '../types';

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount || 0).toLocaleString('en-IN');
}

export function discountPct(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function formatCompactCount(n: number): string {
  if (n >= 100000) return (n / 100000).toFixed(1) + 'L';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}

export function expectedDeliveryLabel(daysFromNow: number): string {
  const d = new Date(Date.now() + Math.max(1, daysFromNow) * 86400000);
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function getProductImages(p: Pick<Product, 'img' | 'images'>): string[] {
  const list = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
  if (list.length > 0) return list;
  return p.img ? [p.img] : ['/img/prod_ps5.jpg'];
}

export function computeCartSummary(
  items: Array<{ product: Product; qty: number }>,
  cfg: StoreConfig,
  coupon: Coupon | null,
  paymentMethodFee: number,
  useWallet: boolean,
  walletBalance: number
) {
  const mrpTotal = items.reduce((s, it) => s + Math.max(it.product.mrp, it.product.price) * it.qty, 0);
  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
  const productSavings = Math.max(0, mrpTotal - subtotal);

  let couponDiscount = 0;
  if (coupon && coupon.active && subtotal >= coupon.minOrder) {
    if (coupon.type === 'percent') {
      couponDiscount = Math.min(coupon.maxDiscount || 99999, Math.round((subtotal * coupon.value) / 100));
    } else {
      couponDiscount = Math.min(subtotal, coupon.value);
    }
  }

  const afterDiscount = Math.max(0, subtotal - couponDiscount);
  const deliveryFee = afterDiscount === 0 || afterDiscount >= cfg.freeThreshold ? 0 : cfg.deliveryFee;
  const gatewayFee = Math.round((afterDiscount * (cfg.gatewayFeePct || 0)) / 100);
  const methodFee = Math.max(0, paymentMethodFee || 0);
  const grossPayable = afterDiscount + deliveryFee + gatewayFee + methodFee;
  const walletUsed = useWallet ? Math.min(Math.max(0, walletBalance), grossPayable) : 0;
  const finalTotal = Math.max(0, grossPayable - walletUsed);

  return {
    mrpTotal,
    subtotal,
    productSavings,
    couponDiscount,
    deliveryFee,
    gatewayFee,
    methodFee,
    walletUsed,
    finalTotal,
  };
}

export function generateDeterministicQrMatrix(payload: string, size = 21): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = border || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBotLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBotLeft || r === 6 || c === 6) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash >>> 28) % 2 === 0;
    }
  }
  return grid;
}

export const DEFAULT_LOCATION: SavedLocation = {
  pin: '110045',
  city: 'New Delhi',
  district: 'South West Delhi',
  state: 'Delhi',
  area: 'Dwarka',
  serviceable: true,
  etaDays: 2,
  minutesAvailable: true,
  source: 'default',
};
