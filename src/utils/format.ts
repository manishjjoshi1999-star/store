import QRCode from 'qrcode';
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

export async function generateQrDataUrl(payload: string): Promise<string> {
  return QRCode.toDataURL(payload, {
    width: 240,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#172b4d',
      light: '#ffffff',
    },
  });
}

export async function compressQrCodeImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please upload a valid QR image (PNG, JPG, or WebP).');
  }
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the QR image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid QR image file.'));
    el.src = dataUrl;
  });

  const maxSide = 440;
  let w = img.naturalWidth || 400;
  let h = img.naturalHeight || 400;
  if (w > maxSide || h > maxSide) {
    const ratio = Math.min(maxSide / w, maxSide / h);
    w = Math.max(1, Math.round(w * ratio));
    h = Math.max(1, Math.round(h * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image processing unavailable.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  let out = canvas.toDataURL('image/jpeg', 0.82);
  if (out.length > 85000) {
    out = canvas.toDataURL('image/jpeg', 0.6);
  }
  if (out.length > 105000) {
    throw new Error('QR image is too large. Please upload a smaller square QR screenshot.');
  }
  return out;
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
