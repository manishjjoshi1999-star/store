import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, CreditCard, Lock, MapPin, ShieldCheck, Tag, Trash2, Wallet } from 'lucide-react';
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
  generateDeterministicQrMatrix,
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
  const enabledMethods = useMemo(
    () => storeConfig.paymentMethods.filter((m) => m.enabled),
    [storeConfig.paymentMethods]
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
  const [customerUpiId, setCustomerUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState<string>(enabledBanks[0]?.name || '');
  const [cardLast4, setCardLast4] = useState('');
  const [cardName, setCardName] = useState('');
  const [useWallet, setUseWallet] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  // Keep selected payment method valid whenever Admin updates live storeConfig!
  useEffect(() => {
    if (!enabledMethods.some((m) => m.id === selectedMethodId)) {
      setSelectedMethodId(enabledMethods[0]?.id || '');
    }
  }, [enabledMethods, selectedMethodId]);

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

  const methodFee =
    selectedMethod?.type === 'cod'
      ? Math.max(selectedMethod.fee || 0, storeConfig.codCharge || 0)
      : selectedMethod?.fee || 0;

  const summary = useMemo(
    () => computeCartSummary(items, storeConfig, activeCoupon, methodFee, useWallet, profile?.wallet || 0),
    [items, storeConfig, activeCoupon, methodFee, useWallet, profile?.wallet]
  );

  const upiUri = `upi://pay?pa=${encodeURIComponent(selectedMerchantUpi)}&pn=${encodeURIComponent(
    storeConfig.logoText || 'Flipkart'
  )}&am=${summary.finalTotal}&cu=INR`;

  const qrMatrix = useMemo(() => generateDeterministicQrMatrix(upiUri, 21), [upiUri]);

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

      let paymentDetail = selectedMethod?.instructions || '';
      if (selectedMethod?.type === 'upi') {
        paymentDetail = customerUpiId
          ? `Paid to ${selectedMerchantUpi} via ${customerUpiId}`
          : `UPI QR / VPA ${selectedMerchantUpi}`;
      } else if (selectedMethod?.type === 'netbanking') {
        paymentDetail = selectedBank || 'Net Banking';
      } else if (selectedMethod?.type === 'card') {
        paymentDetail = cardLast4 ? `Card ending •••• ${cardLast4.slice(-4)}` : 'Card Payment';
      }

      const orderId = await onPlaceOrder({
        address: addressPayload,
        paymentMethod: summary.finalTotal === 0 ? 'Flipkart Wallet' : selectedMethod?.name || 'Online Payment',
        paymentDetail,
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

  return (
    <div className="page-wrap">
      {isDirectBuy && (
        <div className="express-banner">
          <span>
            ⚡ <strong>Express Direct Buy Checkout</strong> — Straight from shared product link
          </span>
          <a href={`#/p/${items[0].product.id}`} className="btn-outline btn-sm">View Full Product Details</a>
        </div>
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

          {/* Dynamic Payment System (100% synced from Admin Panel) */}
          <div className="box-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CreditCard size={18} color="#2874f0" /> 2. Payment Options
              </h2>
              <span className={`badge-mode ${storeConfig.payMode}`}>
                {storeConfig.payProvider} · {storeConfig.payMode}
              </span>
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
                const displayFee = m.type === 'cod' ? Math.max(m.fee || 0, storeConfig.codCharge || 0) : m.fee || 0;
                return (
                  <div
                    key={m.id}
                    className={`pay-card-opt ${isSel ? 'selected' : ''}`}
                    onClick={() => setSelectedMethodId(m.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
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
                          <span style={{ fontSize: 11, fontWeight: 700, background: '#eef4ff', color: '#2874f0', padding: '2px 8px', borderRadius: 999 }}>
                            {m.badge}
                          </span>
                        )}
                        {displayFee > 0 && (
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#e65100' }}>+{formatINR(displayFee)}</span>
                        )}
                      </div>
                    </div>

                    {isSel && (
                      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #e6e8ec' }} onClick={(e) => e.stopPropagation()}>
                        {m.instructions && <p style={{ margin: '0 0 10px', fontSize: 12.5, color: '#555' }}>{m.instructions}</p>}

                        {m.type === 'upi' && (
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'center' }}>
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 4 }}>
                                Select Merchant UPI Handle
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
                              <div className="field" style={{ marginBottom: 0 }}>
                                <label>Your UPI ID (Optional — or scan QR)</label>
                                <input
                                  className="inp"
                                  value={customerUpiId}
                                  onChange={(e) => setCustomerUpiId(e.target.value)}
                                  placeholder="yourname@okaxis / @ybl / @paytm"
                                />
                              </div>
                            </div>
                            <div style={{ textAlign: 'center', background: '#fff', border: '1px solid #d5d9e0', borderRadius: 8, padding: 10 }}>
                              <svg width="108" height="108" viewBox="0 0 21 21" style={{ margin: '0 auto 6px', shapeRendering: 'crispEdges' }}>
                                <rect width="21" height="21" fill="#ffffff" />
                                {qrMatrix.map((row, r) =>
                                  row.map((on, c) =>
                                    on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#172b4d" /> : null
                                  )
                                )}
                              </svg>
                              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#2874f0' }}>Scan &amp; Pay {formatINR(summary.finalTotal)}</div>
                              <div style={{ fontSize: 10, color: '#666' }}>{selectedMerchantUpi}</div>
                            </div>
                          </div>
                        )}

                        {m.type === 'card' && (
                          <div className="form-2col">
                            <div className="field" style={{ marginBottom: 0 }}>
                              <label>Last 4 Digits / Card Reference</label>
                              <input
                                className="inp"
                                maxLength={16}
                                value={cardLast4}
                                onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ''))}
                                placeholder="4111 •••• •••• 1111"
                              />
                            </div>
                            <div className="field" style={{ marginBottom: 0 }}>
                              <label>Cardholder Name</label>
                              <input
                                className="inp"
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value)}
                                placeholder="Name on card"
                              />
                            </div>
                          </div>
                        )}

                        {m.type === 'netbanking' && (
                          <div className="field" style={{ marginBottom: 0, maxWidth: 320 }}>
                            <label>Choose Bank</label>
                            <select className="sel" value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)}>
                              {enabledBanks.map((b) => (
                                <option key={b.id} value={b.name}>{b.name}</option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {error && (
              <div style={{ background: '#ffebee', color: '#c62828', padding: '10px 12px', borderRadius: 6, fontSize: 13, marginTop: 10 }}>
                {error}
              </div>
            )}

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: 12, color: '#666', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Lock size={14} color="#388e3c" /> 256-Bit Encrypted Checkout
              </span>
              <button type="submit" className="btn-cta" disabled={placing} style={{ padding: '12px 28px', fontSize: 15 }}>
                {placing
                  ? 'Confirming Order...'
                  : !isSignedIn
                  ? 'Sign In with Google & Place Order'
                  : `Confirm Order · ${formatINR(summary.finalTotal)}`}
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
                <img src={getProductImages(product)[0]} alt={product.name} className="adm-thumb" />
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
            <div className="sum-row"><span>Payment Handling Fee</span><span>{formatINR(summary.methodFee)}</span></div>
          )}
          {summary.walletUsed > 0 && (
            <div className="sum-row"><span>Wallet Applied</span><span style={{ color: '#388e3c' }}>− {formatINR(summary.walletUsed)}</span></div>
          )}
          <div className="sum-row sum-total">
            <span>Net Payable</span>
            <span>{formatINR(summary.finalTotal)}</span>
          </div>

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
    </div>
  );
};
