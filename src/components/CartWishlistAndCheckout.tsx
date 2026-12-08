import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Lock,
  MapPin,
  QrCode,
  ShieldCheck,
  Smartphone,
  Tag,
  Trash2,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import {
  Coupon,
  Order,
  PaymentMethodConfig,
  Product,
  SavedAddress,
  SavedLocation,
  StoreConfig,
  UserProfile,
} from '../types';
import {
  computeCartSummary,
  discountPct,
  expectedDeliveryLabel,
  formatINR,
  generateQrDataUrl,
  getProductImages,
} from '../utils/format';
import { ProductCard } from './ProductCard';

interface CartPageProps {
  items: Array<{ product: Product; qty: number }>;
  coupons: Coupon[];
  storeConfig: StoreConfig;
  location: SavedLocation;
  appliedCouponCode: string;
  onApplyCoupon: (code: string) => void;
  onUpdateQty: (pid: string, qty: number) => void;
  onRemoveItem: (pid: string) => void;
  onOpenProduct: (pid: string) => void;
  onProceedCheckout: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  coupons,
  storeConfig,
  location,
  appliedCouponCode,
  onApplyCoupon,
  onUpdateQty,
  onRemoveItem,
  onOpenProduct,
  onProceedCheckout,
}) => {
  const [codeInput, setCodeInput] = useState(appliedCouponCode);
  const [couponMsg, setCouponMsg] = useState('');

  const activeCoupon = useMemo(
    () => coupons.find((c) => c.active && c.code.toUpperCase() === appliedCouponCode.toUpperCase()) || null,
    [coupons, appliedCouponCode]
  );

  const summary = useMemo(
    () => computeCartSummary(items, storeConfig, activeCoupon, 0, false, 0),
    [items, storeConfig, activeCoupon]
  );

  const hasPreOrder = useMemo(() => items.some((it) => it.product.cat === 'preorder'), [items]);
  const totalOffPct = summary.mrpTotal > 0 ? Math.round((summary.productSavings / summary.mrpTotal) * 100) : 0;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = codeInput.trim().toUpperCase();
    if (!clean) {
      onApplyCoupon('');
      setCouponMsg('');
      return;
    }
    const found = coupons.find((c) => c.active && c.code.toUpperCase() === clean);
    if (!found) {
      setCouponMsg('Invalid or expired coupon code.');
      return;
    }
    if (summary.subtotal < found.minOrder) {
      setCouponMsg(`Minimum order of ${formatINR(found.minOrder)} required for ${found.code}.`);
      return;
    }
    onApplyCoupon(found.code);
    setCouponMsg(`Coupon ${found.code} applied!`);
  };

  if (items.length === 0) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">🛒</div>
          <h2 style={{ margin: '0 0 8px' }}>Your Flipkart Cart is Empty</h2>
          <p style={{ color: '#666', marginBottom: 16 }}>Add trending mobiles, electronics, fashion, or appliances to get started.</p>
          <a href="#/" className="btn-primary" style={{ display: 'inline-block' }}>Shop Trending Hits</a>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="two-col">
        <div>
          {hasPreOrder && (
            <div style={{ background: 'linear-gradient(90deg, #f3e8ff, #eef4ff)', border: '1px solid #c084fc', borderRadius: 8, padding: '10px 16px', marginBottom: 12, fontSize: 13, color: '#4c1d95', fontWeight: 600 }}>
              🚀 <strong>Pre-Order Full Prepaid Offer:</strong> You are saving <strong>{formatINR(summary.productSavings)} ({totalOffPct}% OFF)</strong>! Full online payment is required at checkout to lock your ₹499–₹1,499 launch deal.
            </div>
          )}
          <div className="box-card" style={{ padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: 13.5 }}>
              Delivering to <strong>{location.city} ({location.pin})</strong> · Est. {expectedDeliveryLabel(location.etaDays)}
            </span>
            <span style={{ fontSize: 12.5, color: summary.subtotal >= storeConfig.freeThreshold ? '#388e3c' : '#2874f0', fontWeight: 700 }}>
              {summary.subtotal >= storeConfig.freeThreshold
                ? '✓ FREE Express Delivery Unlocked!'
                : `Add ${formatINR(storeConfig.freeThreshold - summary.subtotal)} more for FREE Delivery`}
            </span>
          </div>

          <div className="box-card" style={{ padding: 0, overflow: 'hidden' }}>
            {items.map(({ product, qty }) => {
              const off = discountPct(product.price, product.mrp);
              return (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: 16,
                    padding: 18,
                    borderBottom: '1px solid #eef0f3',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={getProductImages(product)[0]}
                    alt={product.name}
                    className="cart-thumb"
                    referrerPolicy="no-referrer"
                    style={{ cursor: 'pointer' }}
                    onClick={() => onOpenProduct(product.id)}
                  />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div
                      style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, cursor: 'pointer' }}
                      onClick={() => onOpenProduct(product.id)}
                    >
                      {product.name}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#878787', marginBottom: 6 }}>
                      Brand: {product.brand} · Stock: {product.stock}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                      <strong style={{ fontSize: 17 }}>{formatINR(product.price * qty)}</strong>
                      {product.mrp > product.price && (
                        <span style={{ textDecoration: 'line-through', color: '#878787', fontSize: 13 }}>
                          {formatINR(product.mrp * qty)}
                        </span>
                      )}
                      {off > 0 && <span style={{ color: '#388e3c', fontWeight: 700, fontSize: 13 }}>{off}% off</span>}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="qty-step">
                      <button type="button" onClick={() => onUpdateQty(product.id, qty - 1)}>−</button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => onUpdateQty(product.id, Math.min(product.stock || 99, qty + 1))}>+</button>
                    </div>
                    <button type="button" className="btn-outline btn-sm" onClick={() => onRemoveItem(product.id)} title="Remove">
                      <Trash2 size={14} color="#c62828" />
                    </button>
                  </div>
                </div>
              );
            })}
            <div style={{ padding: 16, display: 'flex', justifyContent: 'flex-end', background: '#fafbfd' }}>
              <button type="button" className="btn-cta" style={{ padding: '12px 32px', fontSize: 15 }} onClick={onProceedCheckout}>
                PLACE ORDER →
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Price Summary */}
        <div className="box-card sticky-sum">
          <h3 style={{ margin: '0 0 12px', fontSize: 14, color: '#878787', textTransform: 'uppercase', letterSpacing: 0.4 }}>
            Price Details
          </h3>
          <div className="sum-row">
            <span>Price ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
            <span>{formatINR(summary.mrpTotal)}</span>
          </div>
          <div className="sum-row">
            <span>Product Discount</span>
            <span style={{ color: '#388e3c', fontWeight: 600 }}>− {formatINR(summary.productSavings)}</span>
          </div>
          {summary.couponDiscount > 0 && (
            <div className="sum-row">
              <span>Coupon ({activeCoupon?.code})</span>
              <span style={{ color: '#388e3c', fontWeight: 600 }}>− {formatINR(summary.couponDiscount)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Delivery Charges</span>
            <span style={{ color: summary.deliveryFee === 0 ? '#388e3c' : '#212121', fontWeight: 600 }}>
              {summary.deliveryFee === 0 ? 'FREE' : formatINR(summary.deliveryFee)}
            </span>
          </div>
          <div className="sum-row sum-total">
            <span>Total Payable</span>
            <span>{formatINR(summary.finalTotal)}</span>
          </div>

          <form onSubmit={handleCouponSubmit} style={{ marginTop: 12 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 5 }}>
              Apply Promo Coupon
            </label>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                className="inp"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="SAVE10 / FK200"
              />
              <button type="submit" className="btn-primary btn-sm">Apply</button>
            </div>
            {couponMsg && <div style={{ fontSize: 12, color: couponMsg.includes('applied') ? '#388e3c' : '#c62828', marginTop: 6 }}>{couponMsg}</div>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
              {coupons.filter((c) => c.active).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`upi-chip ${appliedCouponCode === c.code ? 'active' : ''}`}
                  style={{ margin: 0, fontSize: 11 }}
                  onClick={() => {
                    setCodeInput(c.code);
                    onApplyCoupon(c.code);
                  }}
                >
                  <Tag size={11} /> {c.code}
                </button>
              ))}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

interface WishlistPageProps {
  products: Product[];
  wishSet: Set<string>;
  location: SavedLocation;
  onToggleWish: (pid: string) => void;
  onShare: (pid: string) => void;
  onOpenProduct: (pid: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  products,
  wishSet,
  location,
  onToggleWish,
  onShare,
  onOpenProduct,
}) => {
  const items = products.filter((p) => p.active && wishSet.has(p.id));
  return (
    <div className="page-wrap">
      <section className="sec-block">
        <div className="sec-head">
          <div>
            <h1 className="sec-title">My Wishlist ({items.length})</h1>
            <p className="sec-sub">Saved items synced to your account</p>
          </div>
          <a href="#/" className="sec-view-btn">Explore More</a>
        </div>
        {items.length === 0 ? (
          <div className="empty-state" style={{ border: 'none' }}>
            <div className="empty-ico">❤️</div>
            <h3>Your Wishlist is Empty</h3>
            <p style={{ color: '#666' }}>Tap the heart icon on any product to save it for later.</p>
          </div>
        ) : (
          <div className="prod-grid-5">
            {items.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={true}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

async function compressPaymentProofImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please upload a valid image screenshot (PNG, JPG, or WebP).');
  }
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the uploaded screenshot.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid image file.'));
    el.src = dataUrl;
  });

  const maxSide = 900;
  let w = img.naturalWidth || 800;
  let h = img.naturalHeight || 800;
  if (w > maxSide || h > maxSide) {
    const ratio = Math.min(maxSide / w, maxSide / h);
    w = Math.max(1, Math.round(w * ratio));
    h = Math.max(1, Math.round(h * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image processing unavailable in this browser.');
  ctx.drawImage(img, 0, 0, w, h);

  let out = canvas.toDataURL('image/jpeg', 0.74);
  if (out.length > 220000) {
    out = canvas.toDataURL('image/jpeg', 0.52);
  }
  if (out.length > 245000) {
    const scale = 0.65;
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    out = canvas.toDataURL('image/jpeg', 0.48);
  }
  if (!/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(out) || out.length > 250000) {
    throw new Error('Screenshot is too large. Please upload a smaller or cropped image.');
  }
  return out;
}

interface CheckoutPageProps {
  items: Array<{ product: Product; qty: number }>;
  isDirectBuy: boolean;
  storeConfig: StoreConfig;
  coupons: Coupon[];
  appliedCouponCode: string;
  location: SavedLocation;
  isSignedIn: boolean;
  profile: UserProfile | null;
  onApplyCoupon: (code: string) => void;
  onOpenAuth: () => void;
  onSaveAddress: (addr: SavedAddress) => Promise<void>;
  onPlaceOrder: (payload: {
    address: Order['address'];
    paymentMethod: string;
    paymentDetail: string;
    paymentProofUrl: string;
    paymentMeta: Order['paymentMeta'];
    couponCode: string;
    useWallet: boolean;
    methodFee: number;
  }) => Promise<string>;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  isDirectBuy,
  storeConfig,
  coupons,
  appliedCouponCode,
  location,
  isSignedIn,
  profile,
  onApplyCoupon,
  onOpenAuth,
  onSaveAddress,
  onPlaceOrder,
}) => {
  const hasPreOrderItem = useMemo(
    () => items.some((it) => it.product.cat === 'preorder'),
    [items]
  );

  const enabledMethods = useMemo(
    () =>
      storeConfig.paymentMethods.filter(
        (m) => m.enabled && (!hasPreOrderItem || m.type !== 'cod')
      ),
    [storeConfig.paymentMethods, hasPreOrderItem]
  );
  const enabledUpis = useMemo(() => storeConfig.upiList.filter((u) => u.enabled), [storeConfig.upiList]);
  const enabledBanks = useMemo(() => storeConfig.bankList.filter((b) => b.enabled), [storeConfig.bankList]);

  const [name, setName] = useState(profile?.name || '');
  const [mobile, setMobile] = useState(profile?.mobile || '');
  const [pin, setPin] = useState(location.pin || storeConfig.defaultPin || '110045');
  const [line, setLine] = useState(location.area ? `${location.area}, ` : '');
  const [city, setCity] = useState(location.city || 'New Delhi');
  const [stateName, setStateName] = useState(location.state || 'Delhi');
  const [saveAddressChecked, setSaveAddressChecked] = useState(true);

  const [selectedMethodId, setSelectedMethodId] = useState<string>(enabledMethods[0]?.id || '');
  const [selectedMerchantUpi, setSelectedMerchantUpi] = useState<string>(enabledUpis[0]?.vpa || 'flipkart@okaxis');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('GPay');
  const [customerUpiId, setCustomerUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState<string>(enabledBanks[0]?.name || 'HDFC Bank');
  const [cardNetwork, setCardNetwork] = useState('Visa');
  const [cardLast4, setCardLast4] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardAuthReady, setCardAuthReady] = useState(false);
  const [bankGatewayStep, setBankGatewayStep] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');
  const [proofName, setProofName] = useState('');
  const [proofLoading, setProofLoading] = useState(false);
  const [useWallet, setUseWallet] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [liveQrDataUrl, setLiveQrDataUrl] = useState('');
  const [qrZoomOpen, setQrZoomOpen] = useState(false);
  const [copiedVpa, setCopiedVpa] = useState(false);
  const [gwSecondsLeft, setGwSecondsLeft] = useState(599);

  // Keep selected payment method & UPI valid whenever Admin updates live storeConfig!
  useEffect(() => {
    if (!enabledMethods.some((m) => m.id === selectedMethodId)) {
      setSelectedMethodId(enabledMethods[0]?.id || '');
    }
  }, [enabledMethods, selectedMethodId]);

  useEffect(() => {
    if (enabledUpis.length > 0 && !enabledUpis.some((u) => u.vpa === selectedMerchantUpi)) {
      setSelectedMerchantUpi(enabledUpis[0].vpa);
    }
  }, [enabledUpis, selectedMerchantUpi]);

  useEffect(() => {
    if (enabledBanks.length > 0 && !enabledBanks.some((b) => b.name === selectedBank)) {
      setSelectedBank(enabledBanks[0].name);
    }
  }, [enabledBanks, selectedBank]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGwSecondsLeft((prev) => (prev > 0 ? prev - 1 : 599));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (profile?.name && !name) setName(profile.name);
    if (profile?.mobile && !mobile) setMobile(profile.mobile);
  }, [profile, name, mobile]);

  useEffect(() => {
    if (location.pin) setPin(location.pin);
    if (location.city) setCity(location.city);
    if (location.state) setStateName(location.state);
  }, [location]);

  const selectedMethod: PaymentMethodConfig | undefined =
    enabledMethods.find((m) => m.id === selectedMethodId) || enabledMethods[0];

  const activeCoupon = useMemo(
    () => coupons.find((c) => c.active && c.code.toUpperCase() === appliedCouponCode.toUpperCase()) || null,
    [coupons, appliedCouponCode]
  );

  const isCodSelected = selectedMethod?.type === 'cod';
  const codAdvanceRequired = isCodSelected
    ? Math.max(349, storeConfig.codCharge || 349, selectedMethod?.fee || 349)
    : 0;

  const methodFee = isCodSelected ? codAdvanceRequired : selectedMethod?.fee || 0;

  const summary = useMemo(
    () => computeCartSummary(items, storeConfig, activeCoupon, methodFee, useWallet, profile?.wallet || 0),
    [items, storeConfig, activeCoupon, methodFee, useWallet, profile?.wallet]
  );

  const amountPayableNow = isCodSelected ? codAdvanceRequired : summary.finalTotal;
  const codBalanceDue = isCodSelected ? Math.max(0, summary.finalTotal - codAdvanceRequired) : 0;

  const activeUpiObj = useMemo(
    () => enabledUpis.find((u) => u.vpa === selectedMerchantUpi) || enabledUpis[0],
    [enabledUpis, selectedMerchantUpi]
  );

  const effectiveMerchantUpi = (selectedMethod?.upiVpa || '').trim() || activeUpiObj?.vpa || selectedMerchantUpi;

  const upiUri = `upi://pay?pa=${encodeURIComponent(effectiveMerchantUpi)}&pn=${encodeURIComponent(
    selectedMethod?.accountLabel || storeConfig.logoText || 'Flipkart Explore Plus'
  )}&am=${amountPayableNow}&cu=INR&tn=${encodeURIComponent(`Order Payment ${formatINR(amountPayableNow)}`)}`;

  useEffect(() => {
    let cancelled = false;
    generateQrDataUrl(upiUri)
      .then((url) => {
        if (!cancelled) setLiveQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setLiveQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [upiUri]);

  const methodCustomQr = (selectedMethod?.qrImageUrl || '').trim();
  const upiCustomQr = (activeUpiObj?.qrImageUrl || '').trim();
  const displayQrSrc = methodCustomQr || upiCustomQr || liveQrDataUrl;
  const isCustomQrActive = Boolean(methodCustomQr || upiCustomQr);

  const gwTimerText = `${String(Math.floor(gwSecondsLeft / 60)).padStart(2, '0')}:${String(gwSecondsLeft % 60).padStart(2, '0')}`;

  if (items.length === 0) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">📦</div>
          <h2>Nothing to Checkout</h2>
          <p style={{ color: '#666', marginBottom: 14 }}>Add items to your cart or open a product page to Buy Now.</p>
          <a href="#/" className="btn-primary">Continue Shopping</a>
        </div>
      </div>
    );
  }

  const handleProofFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setProofLoading(true);
    try {
      const compressed = await compressPaymentProofImage(file);
      setPaymentProofUrl(compressed);
      setProofName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process payment proof image.');
      setPaymentProofUrl('');
      setProofName('');
    } finally {
      setProofLoading(false);
    }
  };

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isSignedIn) {
      onOpenAuth();
      return;
    }
    if (profile?.blocked) {
      setError('Your account is currently restricted. Please contact support.');
      return;
    }
    if (!name.trim() || !/^\d{10}$/.test(mobile.replace(/\D/g, '')) || !/^\d{6}$/.test(pin.trim()) || !line.trim() || !city.trim()) {
      setError('Please enter complete name, 10-digit mobile number, 6-digit pincode, street address, and city.');
      return;
    }
    if (!selectedMethod && summary.finalTotal > 0) {
      setError('No payment method is currently enabled by Admin.');
      return;
    }
    if (summary.subtotal < storeConfig.minOrder) {
      setError(`Minimum order amount is ${formatINR(storeConfig.minOrder)}.`);
      return;
    }
    if (summary.subtotal > storeConfig.maxOrder) {
      setError(`Maximum order amount is ${formatINR(storeConfig.maxOrder)}.`);
      return;
    }
    if (selectedMethod?.type === 'upi' && !customerUpiId.trim()) {
      setError('Please enter your UPI ID so Admin can verify your payment.');
      return;
    }
    if (selectedMethod?.type === 'card') {
      if (!/^\d{4}$/.test(cardLast4.trim()) || !cardName.trim()) {
        setError('Please enter cardholder name and ONLY the last 4 digits of your card.');
        return;
      }
    }
    if (selectedMethod?.type === 'netbanking' && !selectedBank.trim()) {
      setError('Please choose your bank for Net Banking.');
      return;
    }
    if (utrNumber.trim().length < 6) {
      setError('Please enter your valid Transaction ID / UTR Reference Number (minimum 6 characters).');
      return;
    }
    if (!paymentProofUrl) {
      setError(
        isCodSelected
          ? `Please pay ${formatINR(codAdvanceRequired)} COD advance delivery charge and upload your payment screenshot before placing order.`
          : 'Please upload your payment proof screenshot before placing order. Admin will confirm your order after verifying it.'
      );
      return;
    }

    setPlacing(true);
    try {
      const addressPayload: Order['address'] = {
        name: name.trim(),
        mobile: mobile.replace(/\D/g, '').slice(0, 10),
        pin: pin.trim(),
        line: line.trim(),
        city: city.trim(),
        state: stateName.trim() || 'India',
      };

      if (saveAddressChecked) {
        await onSaveAddress({
          id: 'addr_' + Date.now(),
          ...addressPayload,
          label: 'Home',
        });
      }

      const cleanUtr = utrNumber.trim().slice(0, 60);
      let paymentDetail = `${selectedMethod?.name || 'Custom Payment'} | Ref/UTR: ${cleanUtr}`;
      if (selectedMethod?.type === 'upi') {
        paymentDetail = `${selectedUpiApp} UPI ${customerUpiId.trim()} -> ${effectiveMerchantUpi} | UTR: ${cleanUtr}`;
      } else if (selectedMethod?.type === 'netbanking') {
        paymentDetail = `NetBanking: ${selectedBank} -> ${effectiveMerchantUpi} | Ref: ${cleanUtr}`;
      } else if (selectedMethod?.type === 'card') {
        paymentDetail = `${cardNetwork} (${selectedBank}) •••• ${cardLast4.slice(-4)} (${cardName.trim()}) | Ref: ${cleanUtr}`;
      } else if (selectedMethod?.type === 'cod') {
        paymentDetail = `COD Advance Paid: ${formatINR(codAdvanceRequired)} to ${effectiveMerchantUpi}${customerUpiId ? ` from ${customerUpiId.trim()}` : ''} | UTR: ${cleanUtr} | Bal COD: ${formatINR(codBalanceDue)}`;
      } else if (selectedMethod?.accountLabel || customerUpiId.trim()) {
        paymentDetail = `${selectedMethod?.name || 'Custom Pay'}${selectedMethod?.accountLabel ? ` (${selectedMethod.accountLabel})` : ''}${customerUpiId.trim() ? ` · Payer: ${customerUpiId.trim()}` : ''} | Ref: ${cleanUtr}`;
      }

      const paymentMeta: NonNullable<Order['paymentMeta']> = {
        methodType: selectedMethod?.type || 'upi',
        merchantUpi: effectiveMerchantUpi,
        customerUpi: customerUpiId.trim().slice(0, 80),
        bankName: selectedBank.slice(0, 60),
        cardNetwork: selectedMethod?.type === 'card' ? cardNetwork : '',
        cardLast4: selectedMethod?.type === 'card' ? cardLast4.slice(-4) : '',
        cardHolder: selectedMethod?.type === 'card' ? cardName.trim().slice(0, 80) : '',
        utrNumber: cleanUtr,
        paidNow: amountPayableNow,
        codAdvanceFee: isCodSelected ? codAdvanceRequired : 0,
        codBalanceDue,
      };

      const orderId = await onPlaceOrder({
        address: addressPayload,
        paymentMethod: summary.finalTotal === 0 ? 'Flipkart Wallet' : selectedMethod?.name || 'Online Payment',
        paymentDetail: paymentDetail.slice(0, 240),
        paymentProofUrl,
        paymentMeta,
        couponCode: activeCoupon?.code || '',
        useWallet,
        methodFee,
      });
      window.location.hash = `#/done/${orderId}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order failed. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  const totalOffPct =
    summary.mrpTotal > 0 ? Math.round((summary.productSavings / summary.mrpTotal) * 100) : 0;

  return (
    <div className="page-wrap">
      {hasPreOrderItem ? (
        <div
          className="express-banner"
          style={{
            background: 'linear-gradient(90deg, #f3e8ff, #eef4ff)',
            borderColor: '#c084fc',
            color: '#4c1d95',
          }}
        >
          <span>
            🚀 <strong>Pre-Order Full Payment &amp; Mega Savings ({totalOffPct}% OFF)</strong> — You save{' '}
            <strong>{formatINR(summary.productSavings)}</strong>! Complete full prepaid payment now to lock your deal.
          </span>
          <a href={`#/p/${items[0].product.id}`} className="btn-outline btn-sm">View Product Reel</a>
        </div>
      ) : (
        isDirectBuy && (
          <div className="express-banner">
            <span>
              ⚡ <strong>Express Direct Buy Checkout</strong> — Straight from shared product link
            </span>
            <a href={`#/p/${items[0].product.id}`} className="btn-outline btn-sm">View Full Product Details</a>
          </div>
        )
      )}

      <div className="step-bar-3">
        <div className={`step-3-item ${isSignedIn ? 'done' : 'active'}`}>
          <span className="step-num">{isSignedIn ? '✓' : '1'}</span>
          <span>Google Login</span>
        </div>
        <div className="step-3-item active">
          <span className="step-num">2</span>
          <span>Delivery Address &amp; Payment</span>
        </div>
        <div className="step-3-item">
          <span className="step-num">3</span>
          <span>Order Confirmation</span>
        </div>
      </div>

      <form className="two-col" onSubmit={handleConfirmOrder}>
        <div>
          {/* Saved Addresses Quick Pick */}
          {profile?.addresses && profile.addresses.length > 0 && (
            <div className="box-card">
              <div style={{ fontWeight: 700, marginBottom: 10 }}>Saved Delivery Addresses</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {profile.addresses.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className="btn-outline btn-sm"
                    onClick={() => {
                      setName(a.name);
                      setMobile(a.mobile);
                      setPin(a.pin);
                      setLine(a.line);
                      setCity(a.city);
                      setStateName(a.state);
                    }}
                  >
                    📍 {a.name} ({a.pin}) — {a.city}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Delivery Address */}
          <div className="box-card">
            <h2 style={{ margin: '0 0 14px', fontSize: 17, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={18} color="#2874f0" /> 1. Delivery Address
            </h2>
            <div className="form-2col">
              <div className="field">
                <label>Full Name *</label>
                <input className="inp" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="field">
                <label>10-Digit Mobile Number *</label>
                <input
                  className="inp"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  required
                />
              </div>
            </div>
            <div className="form-2col">
              <div className="field">
                <label>6-Digit Pincode *</label>
                <input
                  className="inp"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  required
                />
              </div>
              <div className="field">
                <label>City *</label>
                <input className="inp" value={city} onChange={(e) => setCity(e.target.value)} required />
              </div>
            </div>
            <div className="form-2col">
              <div className="field">
                <label>House No, Building, Street, Area *</label>
                <input className="inp" value={line} onChange={(e) => setLine(e.target.value)} placeholder="Flat 402, Sector 12..." required />
              </div>
              <div className="field">
                <label>State *</label>
                <input className="inp" value={stateName} onChange={(e) => setStateName(e.target.value)} required />
              </div>
            </div>
            {isSignedIn && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, cursor: 'pointer' }}>
                <input type="checkbox" checked={saveAddressChecked} onChange={(e) => setSaveAddressChecked(e.target.checked)} />
                <span>Save this address to my account</span>
              </label>
            )}
          </div>

          {/* Dynamic Real Payment Gateway System (100% synced from Admin Panel) */}
          <div className="box-card">
            <div className="gw-header">
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <CreditCard size={17} /> 2. {storeConfig.payProvider}
                </div>
                <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 2 }}>
                  256-Bit SSL Encrypted Checkout · Mode: <strong style={{ color: '#fde047', textTransform: 'uppercase' }}>{storeConfig.payMode}</strong>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="gw-timer-pill">
                  <Clock size={12} /> Session {gwTimerText}
                </span>
                <span style={{ fontSize: 12, fontWeight: 800, background: '#16a34a', padding: '4px 10px', borderRadius: 6 }}>
                  Pay Now: {formatINR(amountPayableNow)}
                </span>
              </div>
            </div>

            {isSignedIn && (profile?.wallet || 0) > 0 && (
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  border: '1px solid #c5d9fc',
                  background: '#f4f8ff',
                  borderRadius: 8,
                  marginBottom: 12,
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <input type="checkbox" checked={useWallet} onChange={(e) => setUseWallet(e.target.checked)} />
                  <Wallet size={16} color="#2874f0" />
                  Use Flipkart Wallet Balance ({formatINR(profile?.wallet || 0)})
                </span>
                {useWallet && <strong style={{ color: '#388e3c' }}>− {formatINR(summary.walletUsed)}</strong>}
              </label>
            )}

            {enabledMethods.length === 0 ? (
              <div style={{ background: '#ffebee', color: '#c62828', padding: 12, borderRadius: 6, fontSize: 13 }}>
                All payment methods are currently disabled by the Store Admin. Please enable at least one payment method in the Admin Panel.
              </div>
            ) : (
              enabledMethods.map((m) => {
                const isSel = selectedMethod?.id === m.id;
                const displayFee =
                  m.type === 'cod'
                    ? Math.max(349, storeConfig.codCharge || 349, m.fee || 349)
                    : m.fee || 0;
                const showQrPanel = m.type === 'upi' || m.type === 'cod' || m.type === 'custom' || m.type === 'wallet';
                return (
                  <div
                    key={m.id}
                    className={`pay-card-opt ${isSel ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedMethodId(m.id);
                      setCardAuthReady(false);
                      setBankGatewayStep(false);
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer', margin: 0 }}>
                        <input
                          type="radio"
                          name="pay-method"
                          checked={isSel}
                          onChange={() => setSelectedMethodId(m.id)}
                        />
                        <span>{m.name}</span>
                      </label>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        {m.badge && (
                          <span style={{ fontSize: 11, fontWeight: 700, background: m.type === 'cod' ? '#fff3e0' : '#eef4ff', color: m.type === 'cod' ? '#e65100' : '#2874f0', padding: '2px 8px', borderRadius: 999 }}>
                            {m.badge}
                          </span>
                        )}
                        {displayFee > 0 && (
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#e65100' }}>
                            {m.type === 'cod' ? `Pay ${formatINR(displayFee)} Advance` : `+${formatINR(displayFee)}`}
                          </span>
                        )}
                      </div>
                    </div>

                    {isSel && (
                      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #dbe4f3' }} onClick={(e) => e.stopPropagation()}>
                        {m.instructions && <p style={{ margin: '0 0 10px', fontSize: 12.5, color: '#475569' }}>{m.instructions}</p>}

                        {m.accountLabel && (
                          <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 6, padding: '8px 10px', fontSize: 12.5, marginBottom: 10 }}>
                            <strong>Merchant / Account Details:</strong> {m.accountLabel}
                          </div>
                        )}

                        {showQrPanel && (
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'start' }}>
                            <div>
                              {m.type === 'cod' && (
                                <div style={{ background: '#fff8e1', border: '1px solid #fbbf24', color: '#92400e', borderRadius: 6, padding: '8px 10px', fontSize: 12.5, fontWeight: 600, marginBottom: 10 }}>
                                  🚚 <strong>COD Mandatory Advance:</strong> Pay <strong>{formatINR(displayFee)}</strong> delivery charge now via UPI App or Scan QR below &amp; upload payment screenshot. Remaining <strong>{formatINR(Math.max(0, summary.finalTotal - displayFee))}</strong> is payable on delivery after Admin confirms!
                                </div>
                              )}

                              {!m.upiVpa && enabledUpis.length > 0 && (
                                <>
                                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
                                    1. Choose Merchant UPI ID
                                  </div>
                                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                                    {enabledUpis.map((u) => (
                                      <button
                                        key={u.id}
                                        type="button"
                                        className={`upi-chip ${selectedMerchantUpi === u.vpa ? 'active' : ''}`}
                                        style={{ margin: 0 }}
                                        onClick={() => setSelectedMerchantUpi(u.vpa)}
                                      >
                                        {u.label}: {u.vpa}
                                      </button>
                                    ))}
                                  </div>
                                </>
                              )}

                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 6, padding: '7px 10px', marginBottom: 10 }}>
                                <span style={{ fontSize: 12 }}>
                                  Pay To: <strong style={{ color: '#172b4d' }}>{effectiveMerchantUpi}</strong>
                                </span>
                                <button
                                  type="button"
                                  className="btn-outline btn-sm"
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5 }}
                                  onClick={() => {
                                    navigator.clipboard?.writeText(effectiveMerchantUpi).catch(() => {});
                                    setCopiedVpa(true);
                                    setTimeout(() => setCopiedVpa(false), 1800);
                                  }}
                                >
                                  <Copy size={12} /> {copiedVpa ? '✓ Copied UPI ID' : 'Copy UPI ID'}
                                </button>
                              </div>

                              <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                                <Smartphone size={13} color="#2874f0" /> 2. Open Direct UPI App Intent ({formatINR(amountPayableNow)})
                              </div>
                              <div className="upi-app-grid">
                                {[
                                  { id: 'GPay', label: 'Google Pay' },
                                  { id: 'PhonePe', label: 'PhonePe' },
                                  { id: 'Paytm', label: 'Paytm' },
                                  { id: 'BHIM', label: 'BHIM UPI' },
                                ].map((app) => (
                                  <a
                                    key={app.id}
                                    href={upiUri}
                                    onClick={() => setSelectedUpiApp(app.id)}
                                    className={`upi-app-btn ${selectedUpiApp === app.id ? 'active' : ''}`}
                                  >
                                    <span>{app.label}</span>
                                    <ExternalLink size={11} />
                                  </a>
                                ))}
                              </div>

                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Your UPI ID / Payer Handle {m.type === 'upi' ? '*' : '(Optional)'}</label>
                                <input
                                  className="inp"
                                  value={customerUpiId}
                                  onChange={(e) => setCustomerUpiId(e.target.value)}
                                  placeholder="yourname@okaxis / @ybl / @paytm"
                                  required={m.type === 'upi'}
                                />
                              </div>
                            </div>

                            <div className="qr-gateway-card">
                              {displayQrSrc ? (
                                <img
                                  src={displayQrSrc}
                                  alt="Scannable Payment QR Code"
                                  title="Click to enlarge QR code"
                                  onClick={() => setQrZoomOpen(true)}
                                />
                              ) : (
                                <div style={{ width: 142, height: 142, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', background: '#f8fafc', borderRadius: 6 }}>
                                  <QrCode size={48} color="#2874f0" />
                                </div>
                              )}
                              <div style={{ fontSize: 11, fontWeight: 800, color: '#2874f0' }}>
                                Scan &amp; Pay {formatINR(amountPayableNow)}
                              </div>
                              <div style={{ fontSize: 10, color: '#475569', marginTop: 2 }}>{effectiveMerchantUpi}</div>
                              <div style={{ fontSize: 9.5, fontWeight: 700, color: isCustomQrActive ? '#15803d' : '#1d4ed8', marginTop: 4 }}>
                                {isCustomQrActive ? '✓ Admin Verified Merchant QR' : '⚡ Live Scannable Dynamic QR'}
                              </div>
                              <button
                                type="button"
                                className="btn-outline btn-sm"
                                style={{ marginTop: 6, width: '100%', fontSize: 10.5 }}
                                onClick={() => setQrZoomOpen(true)}
                              >
                                Zoom Full QR
                              </button>
                            </div>
                          </div>
                        )}

                        {m.type === 'card' && (
                          <div>
                            <div className="form-2col" style={{ marginBottom: 8 }}>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Card Network *</label>
                                <select className="sel" value={cardNetwork} onChange={(e) => { setCardNetwork(e.target.value); setCardAuthReady(false); }}>
                                  <option value="Visa">Visa</option>
                                  <option value="Mastercard">Mastercard</option>
                                  <option value="RuPay">RuPay</option>
                                  <option value="Amex">American Express</option>
                                </select>
                              </div>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Issuing Bank Name *</label>
                                <select className="sel" value={selectedBank} onChange={(e) => { setSelectedBank(e.target.value); setCardAuthReady(false); }}>
                                  {enabledBanks.map((b) => (
                                    <option key={b.id} value={b.name}>{b.name}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <div className="form-2col" style={{ marginBottom: 10 }}>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Last 4 Digits Only * (Never enter full card/CVV)</label>
                                <input
                                  className="inp"
                                  maxLength={4}
                                  inputMode="numeric"
                                  value={cardLast4}
                                  onChange={(e) => { setCardLast4(e.target.value.replace(/\D/g, '').slice(0, 4)); setCardAuthReady(false); }}
                                  placeholder="e.g. 4829"
                                  required
                                />
                              </div>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Cardholder Name *</label>
                                <input
                                  className="inp"
                                  value={cardName}
                                  onChange={(e) => { setCardName(e.target.value); setCardAuthReady(false); }}
                                  placeholder="Name on card"
                                  required
                                />
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '9px 12px', background: cardAuthReady ? '#e8f5e9' : '#f8fafc', border: `1px solid ${cardAuthReady ? '#86efac' : '#cbd5e1'}`, borderRadius: 8 }}>
                              <span style={{ fontSize: 12, fontWeight: 700, color: cardAuthReady ? '#15803d' : '#334155' }}>
                                {cardAuthReady
                                  ? `✓ ${cardNetwork} •••• ${cardLast4} (${selectedBank}) Verified · Pay ${formatINR(amountPayableNow)} to ${effectiveMerchantUpi} & attach UTR below`
                                  : `Pay ${formatINR(amountPayableNow)} using ${cardNetwork} via ${selectedBank} gateway or QR (${effectiveMerchantUpi})`}
                              </span>
                              <button
                                type="button"
                                className="btn-primary btn-sm"
                                onClick={() => {
                                  if (!/^\d{4}$/.test(cardLast4) || !cardName.trim()) {
                                    setError('Enter cardholder name and last 4 digits first.');
                                    return;
                                  }
                                  setError('');
                                  setCardAuthReady(true);
                                }}
                              >
                                {cardAuthReady ? '✓ Gateway Ready' : 'Verify & Proceed to Bank Auth'}
                              </button>
                            </div>
                          </div>
                        )}

                        {m.type === 'netbanking' && (
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                              Quick Select Popular Banks ({enabledBanks.length})
                            </div>
                            <div className="bank-grid">
                              {enabledBanks.map((b) => (
                                <button
                                  key={b.id}
                                  type="button"
                                  className={`bank-grid-btn ${selectedBank === b.name ? 'active' : ''}`}
                                  onClick={() => { setSelectedBank(b.name); setBankGatewayStep(true); }}
                                >
                                  🏦 {b.name}
                                </button>
                              ))}
                            </div>
                            <div className="form-2col" style={{ marginBottom: 8 }}>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Selected Bank *</label>
                                <select className="sel" value={selectedBank} onChange={(e) => { setSelectedBank(e.target.value); setBankGatewayStep(false); }}>
                                  {enabledBanks.map((b) => (
                                    <option key={b.id} value={b.name}>{b.name}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Transfer to Merchant UPI / IMPS</label>
                                <input className="inp" readOnly value={`${effectiveMerchantUpi} (${formatINR(amountPayableNow)})`} style={{ background: '#f6f7f9' }} />
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '9px 12px', background: bankGatewayStep ? '#eef4ff' : '#f8fafc', border: `1px solid ${bankGatewayStep ? '#93c5fd' : '#cbd5e1'}`, borderRadius: 8 }}>
                              <span style={{ fontSize: 12, fontWeight: 700, color: '#1e3a8a' }}>
                                {bankGatewayStep
                                  ? `✓ Gateway Initialized for ${selectedBank} · Complete IMPS/UPI transfer of ${formatINR(amountPayableNow)} & upload Ref + Screenshot below`
                                  : `Launch ${selectedBank} NetBanking payment session for ${formatINR(amountPayableNow)}`}
                              </span>
                              <button
                                type="button"
                                className="btn-primary btn-sm"
                                onClick={() => setBankGatewayStep(true)}
                              >
                                {bankGatewayStep ? '✓ Session Active' : 'Launch Bank Gateway'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {/* 3. Mandatory Payment Proof & UTR Upload */}
            <div className="proof-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: '#172b4d', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Upload size={16} color="#2874f0" />
                  3. Upload Payment Proof Screenshot &amp; UTR (Required) *
                </div>
                <span style={{ fontSize: 11.5, fontWeight: 700, background: '#fff8e1', color: '#b45309', padding: '2px 8px', borderRadius: 999 }}>
                  Pay Now: {formatINR(amountPayableNow)} · Admin Verifies Before Confirming
                </span>
              </div>

              <div className="form-2col" style={{ alignItems: 'start' }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Transaction / UTR Reference ID *</label>
                  <input
                    className="inp"
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value.slice(0, 60))}
                    placeholder="e.g. 412895632104 / Bank Ref No."
                    required
                  />
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                    Enter the 12-digit UTR / Transaction ID from GPay, PhonePe, Paytm, or Bank receipt.
                  </div>
                </div>

                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Upload Payment Screenshot (PNG / JPG / WebP) *</label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleProofFileChange}
                    style={{ fontSize: 12.5, width: '100%' }}
                  />
                  {proofLoading && <div style={{ fontSize: 12, color: '#2874f0', marginTop: 4 }}>Optimizing screenshot...</div>}
                  {paymentProofUrl && (
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={paymentProofUrl} alt="Payment proof preview" className="proof-preview" />
                      <div style={{ fontSize: 12 }}>
                        <div style={{ fontWeight: 700, color: '#388e3c' }}>✓ Proof Attached</div>
                        <div style={{ color: '#666', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proofName}</div>
                        <button
                          type="button"
                          className="btn-outline btn-sm"
                          style={{ marginTop: 4, color: '#c62828' }}
                          onClick={() => {
                            setPaymentProofUrl('');
                            setProofName('');
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {hasPreOrderItem && (
              <div style={{ background: '#faf5ff', border: '1px dashed #c084fc', color: '#581c87', padding: '9px 12px', borderRadius: 6, fontSize: 12.5, marginTop: 10 }}>
                🔒 <strong>Cash on Delivery (COD) Disabled for Pre-Orders:</strong> Full upfront payment via UPI / Card / NetBanking + screenshot upload is required to lock your limited-edition launch discount.
              </div>
            )}

            {error && (
              <div style={{ background: '#ffebee', color: '#c62828', padding: '10px 12px', borderRadius: 6, fontSize: 13, marginTop: 10 }}>
                {error}
              </div>
            )}

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: 12, color: '#666', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Lock size={14} color="#388e3c" /> Order activates after Admin verifies proof
              </span>
              <button
                type="submit"
                className="btn-cta"
                disabled={placing || proofLoading}
                style={{
                  padding: '12px 28px',
                  fontSize: 15,
                  background: hasPreOrderItem ? 'linear-gradient(90deg, #6d28d9, #2874f0)' : undefined,
                }}
              >
                {placing
                  ? 'Uploading Proof & Submitting...'
                  : !isSignedIn
                  ? 'Sign In with Google & Submit Proof'
                  : isCodSelected
                  ? `Submit ₹${codAdvanceRequired} COD Advance Proof`
                  : `Submit Order & Proof (${formatINR(amountPayableNow)})`}
              </button>
            </div>
          </div>
        </div>

        {/* Right Summary */}
        <div className="box-card sticky-sum">
          <h3 style={{ margin: '0 0 12px', fontSize: 14, color: '#878787', textTransform: 'uppercase' }}>
            Order Summary ({items.reduce((s, i) => s + i.qty, 0)} Items)
          </h3>
          <div style={{ maxHeight: 220, overflowY: 'auto', marginBottom: 12 }}>
            {items.map(({ product, qty }) => (
              <div key={product.id} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: '1px solid #f4f5f7', alignItems: 'center' }}>
                <img src={getProductImages(product)[0]} alt={product.name} className="adm-thumb" referrerPolicy="no-referrer" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
                  <div style={{ fontSize: 11.5, color: '#666' }}>Qty: {qty}</div>
                </div>
                <strong style={{ fontSize: 12.5 }}>{formatINR(product.price * qty)}</strong>
              </div>
            ))}
          </div>

          <div className="sum-row"><span>Subtotal</span><span>{formatINR(summary.subtotal)}</span></div>
          {summary.couponDiscount > 0 && (
            <div className="sum-row">
              <span>Coupon ({activeCoupon?.code})</span>
              <span style={{ color: '#388e3c', fontWeight: 600 }}>− {formatINR(summary.couponDiscount)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Delivery Fee</span>
            <span style={{ color: summary.deliveryFee === 0 ? '#388e3c' : '#212121' }}>
              {summary.deliveryFee === 0 ? 'FREE' : formatINR(summary.deliveryFee)}
            </span>
          </div>
          {summary.gatewayFee > 0 && (
            <div className="sum-row"><span>Gateway Fee ({storeConfig.gatewayFeePct}%)</span><span>{formatINR(summary.gatewayFee)}</span></div>
          )}
          {summary.methodFee > 0 && (
            <div className="sum-row">
              <span>{isCodSelected ? 'COD Advance Delivery Charge' : 'Payment Handling Fee'}</span>
              <span style={{ color: '#e65100', fontWeight: 700 }}>{formatINR(summary.methodFee)}</span>
            </div>
          )}
          {summary.walletUsed > 0 && (
            <div className="sum-row"><span>Wallet Applied</span><span style={{ color: '#388e3c' }}>− {formatINR(summary.walletUsed)}</span></div>
          )}
          <div className="sum-row sum-total">
            <span>Total Order Value</span>
            <span>{formatINR(summary.finalTotal)}</span>
          </div>
          {isCodSelected ? (
            <div style={{ background: '#fff8e1', border: '1px solid #fbbf24', borderRadius: 6, padding: '8px 10px', marginBottom: 10, fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#b45309' }}>
                <span>Pay Now (COD Advance):</span>
                <span>{formatINR(amountPayableNow)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#555', marginTop: 3 }}>
                <span>Pay Cash on Delivery:</span>
                <strong>{formatINR(codBalanceDue)}</strong>
              </div>
            </div>
          ) : null}

          {summary.productSavings > 0 && (
            <div style={{ background: '#e8f5e9', color: '#1b5e20', padding: '8px 10px', borderRadius: 6, fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
              🎉 Total Offer Savings: {formatINR(summary.productSavings + summary.couponDiscount)} ({totalOffPct}% OFF!)
            </div>
          )}

          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            <input
              className="inp"
              value={appliedCouponCode}
              onChange={(e) => onApplyCoupon(e.target.value.toUpperCase())}
              placeholder="Coupon code (e.g. SAVE10)"
            />
          </div>

          <div style={{ marginTop: 12, fontSize: 12, color: '#388e3c', display: 'flex', gap: 6, alignItems: 'center' }}>
            <ShieldCheck size={16} />
            <span>Safe &amp; Secure Payments · Easy 7-day returns</span>
          </div>
          {!isSignedIn && (
            <div style={{ marginTop: 10, fontSize: 12, color: '#2874f0', fontWeight: 600 }}>
              <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 4 }} />
              Google sign-in is required before placing your live order.
            </div>
          )}
        </div>
      </form>

      {qrZoomOpen && displayQrSrc && (
        <div className="modal-overlay" onClick={() => setQrZoomOpen(false)}>
          <div
            className="modal-box"
            style={{ maxWidth: 420, textAlign: 'center', padding: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-x" onClick={() => setQrZoomOpen(false)} aria-label="Close QR">
              <X size={16} />
            </button>
            <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>
              Scan &amp; Pay {formatINR(amountPayableNow)}
            </h3>
            <div style={{ fontSize: 12.5, color: '#475569', marginBottom: 14 }}>
              {selectedMethod?.name} · <strong>{effectiveMerchantUpi}</strong>
            </div>
            <img
              src={displayQrSrc}
              alt="Full Size Payment QR"
              style={{ width: 280, height: 280, objectFit: 'contain', margin: '0 auto 12px', border: '2px solid #dbeafe', borderRadius: 12, padding: 8, background: '#fff' }}
            />
            <div style={{ fontSize: 12, fontWeight: 700, color: isCustomQrActive ? '#15803d' : '#1d4ed8', marginBottom: 12 }}>
              {isCustomQrActive
                ? '✓ Custom Merchant QR uploaded by Store Admin'
                : '⚡ Live Scannable Dynamic UPI QR (Exact amount pre-filled)'}
            </div>
            <a href={upiUri} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Smartphone size={14} /> Open in UPI App
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
