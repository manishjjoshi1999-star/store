import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Play,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Tag,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { Coupon, Product, Review, SavedLocation, StoreConfig } from '../types';
import {
  discountPct,
  expectedDeliveryLabel,
  formatCompactCount,
  formatINR,
  getProductImages,
} from '../utils/format';
import { lookupPincode } from '../services/locationService';
import { ProductCard } from './ProductCard';
import { ProductVideoReel } from './ProductVideoReel';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  reviews: Review[];
  coupons: Coupon[];
  storeConfig: StoreConfig;
  location: SavedLocation;
  wished: boolean;
  isSignedIn: boolean;
  userName?: string;
  onSelectLocation: (loc: SavedLocation) => void;
  onOpenLocationModal: () => void;
  onToggleWish: (pid: string) => void;
  onAddToCart: (pid: string, qty: number) => void;
  onBuyNow: (pid: string, qty: number) => void;
  onShare: (pid: string) => void;
  onOpenProduct: (pid: string) => void;
  onSubmitReview: (pid: string, rating: number, text: string) => Promise<void>;
  onOpenAuth: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  reviews,
  coupons,
  storeConfig,
  location,
  wished,
  isSignedIn,
  onSelectLocation,
  onOpenLocationModal,
  onToggleWish,
  onAddToCart,
  onBuyNow,
  onShare,
  onOpenProduct,
  onSubmitReview,
  onOpenAuth,
}) => {
  const rawImages = getProductImages(product);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [quickPin, setQuickPin] = useState(location.pin);
  const [pinMsg, setPinMsg] = useState('');
  const [checkingPin, setCheckingPin] = useState(false);

  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [submittingRev, setSubmittingRev] = useState(false);
  const [revStatusMsg, setRevStatusMsg] = useState('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [mediaMode, setMediaMode] = useState<'photo' | 'video'>('photo');
  const [zoom2x, setZoom2x] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setMediaMode('photo');
    setZoom2x(false);
    setTilt({ rx: 0, ry: 0 });
    setQty(1);
  }, [product.id]);

  const isPreOrder = product.cat === 'preorder';
  const isGamingPreOrder =
    isPreOrder &&
    (product.price === 1899 || (product.highlights?.[0] || '').includes('Trending Games'));
  const off = discountPct(product.price, product.mrp);
  const savingsAmt = Math.max(0, product.mrp - product.price);

  const studioSlides = [
    { url: rawImages[0], label: 'Studio Front', stageClass: '', transform: 'scale(1)' },
    {
      url: rawImages[1 % rawImages.length],
      label: '3/4 3D Angle',
      stageClass: 'mode-angle3d',
      transform: 'perspective(900px) rotateY(-11deg) rotateX(4deg) scale(1.04)',
    },
    {
      url: rawImages[2 % rawImages.length],
      label: 'HD Close-Up',
      stageClass: 'mode-closeup',
      transform: 'scale(1.24)',
    },
    {
      url: rawImages[3 % rawImages.length],
      label: 'Side Profile',
      stageClass: 'mode-profile',
      transform: 'perspective(900px) rotateY(10deg) rotateX(-2deg) scale(1.03)',
    },
    {
      url: rawImages[4 % rawImages.length],
      label: 'Box & Seal',
      stageClass: 'mode-assured',
      transform: 'scale(0.98)',
    },
    {
      url: rawImages[5 % rawImages.length],
      label: 'Warm Studio',
      stageClass: 'mode-warm',
      transform: 'scale(1.05)',
    },
    {
      url: rawImages[6 % rawImages.length],
      label: 'Mega Offer',
      stageClass: 'mode-offer',
      transform: 'scale(1.03)',
    },
  ];
  const activeSlide = studioSlides[selectedIdx] || studioSlides[0];
  const activeImg = activeSlide.url;
  const etaDays = Math.max(1, (product.deliveryDays || 2) + (location.etaDays > 2 ? 1 : 0));
  const prodReviews = reviews.filter((r) => r.pid === product.id);
  const related = allProducts
    .filter((p) => p.active && p.cat === product.cat && p.id !== product.id)
    .sort((a, b) => b.trend - a.trend)
    .slice(0, 5);

  const handleQuickPinCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinMsg('');
    setCheckingPin(true);
    try {
      const next = await lookupPincode(quickPin);
      onSelectLocation(next);
      setPinMsg(`Deliverable to ${next.area}, ${next.city} (${next.pin}) by ${expectedDeliveryLabel(next.etaDays)}`);
    } catch (err) {
      setPinMsg(err instanceof Error ? err.message : 'Invalid pincode');
    } finally {
      setCheckingPin(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      onOpenAuth();
      return;
    }
    if (revText.trim().length < 3) return;
    setSubmittingRev(true);
    setRevStatusMsg('');
    try {
      await onSubmitReview(product.id, revRating, revText.trim());
      setRevText('');
      setRevStatusMsg('Review submitted! It will appear publicly once approved by Admin.');
    } catch (err) {
      setRevStatusMsg(err instanceof Error ? err.message : 'Could not submit review right now.');
    } finally {
      setSubmittingRev(false);
    }
  };

  return (
    <div className="page-wrap">
      {/* Breadcrumb */}
      <div style={{ fontSize: 12.5, color: '#666', marginBottom: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <a href="#/" style={{ color: '#2874f0' }}>Home</a>
        <span>›</span>
        <a href={`#/c/${product.cat}`} style={{ color: '#2874f0', textTransform: 'capitalize' }}>{product.cat}</a>
        <span>›</span>
        <span>{product.brand}</span>
        <span>›</span>
        <span style={{ color: '#212121', fontWeight: 600 }}>{product.name}</span>
      </div>

      {/* 3-Column PDP */}
      <div className="pdp-3col">
        {/* Col 1: Sticky Multi-Image Gallery with Interactive 3D Stage & Video Reel */}
        <div className="pdp-gal">
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <button
              type="button"
              className={`sort-btn ${mediaMode === 'photo' ? 'active' : ''}`}
              onClick={() => setMediaMode('photo')}
              style={{ flex: 1, border: '1px solid #d5d9e0' }}
            >
              3D Studio Photos ({studioSlides.length})
            </button>
            <button
              type="button"
              className={`sort-btn ${mediaMode === 'video' ? 'active' : ''}`}
              onClick={() => setMediaMode('video')}
              style={{ flex: 1, border: '1px solid #d5d9e0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}
            >
              <Play size={13} fill={mediaMode === 'video' ? '#2874f0' : 'none'} /> Product Video Reel
            </button>
          </div>

          <div
            className={`pdp-stage ${mediaMode === 'photo' ? activeSlide.stageClass : ''}`}
            style={mediaMode === 'video' ? { padding: 0, cursor: 'default' } : undefined}
            onClick={() => {
              if (mediaMode === 'photo') {
                setZoom2x(false);
                setLightboxOpen(true);
              }
            }}
            onMouseMove={(e) => {
              if (mediaMode !== 'photo') return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: Number((-y * 14).toFixed(2)), ry: Number((x * 16).toFixed(2)) });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            {mediaMode === 'video' ? (
              <ProductVideoReel product={product} images={rawImages} />
            ) : (
              <>
                {isPreOrder && (
                  <span className="p-preorder-badge" style={{ top: 12, left: 12 }}>
                    {isGamingPreOrder ? 'GAMING PRE-ORDER · ₹1,899' : 'PRE-ORDER LAUNCH'}
                  </span>
                )}
                <span
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    background: 'rgba(255,255,255,0.94)',
                    border: '1px solid #d5dff2',
                    color: '#2874f0',
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: '3px 9px',
                    borderRadius: 999,
                    zIndex: 3,
                  }}
                >
                  {activeSlide.label} · HD Studio
                </span>
                {activeSlide.stageClass === 'mode-assured' && (
                  <span className="pdp-assured-pill">
                    <ShieldCheck size={13} /> FLIPKART ASSURED · SEALED BOX
                  </span>
                )}
                {activeSlide.stageClass === 'mode-offer' && off > 0 && (
                  <span
                    className="pdp-assured-pill"
                    style={{ background: '#ffe500', borderColor: '#facc15', color: '#172b4d' }}
                  >
                    SAVE {off}% TODAY · {formatINR(product.price)}
                  </span>
                )}
                <img
                  src={activeImg}
                  alt={`${product.name} ${activeSlide.label}`}
                  referrerPolicy="no-referrer"
                  style={{
                    transform:
                      tilt.rx === 0 && tilt.ry === 0
                        ? activeSlide.transform
                        : `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.06)`,
                    transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.35s ease' : 'transform 0.08s ease-out',
                    filter: 'contrast(1.04) saturate(1.06) drop-shadow(0 14px 22px rgba(15, 23, 42, 0.18))',
                  }}
                  onError={(e) => {
                    const t = e.currentTarget;
                    if (!t.dataset.fbPrimary && activeImg !== rawImages[0]) {
                      t.dataset.fbPrimary = '1';
                      t.src = rawImages[0];
                      return;
                    }
                    if (!t.dataset.fb) {
                      t.dataset.fb = '1';
                      t.src = '/img/prod_ps5.jpg';
                    }
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    background: 'rgba(23,43,77,0.8)',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  {selectedIdx + 1} / {studioSlides.length} Full-Size · Click to Zoom
                </span>
              </>
            )}
          </div>

          <div className="pdp-thumbs">
            {studioSlides.map((slide, idx) => (
              <button
                key={idx}
                type="button"
                className={`pdp-thumb ${mediaMode === 'photo' && idx === selectedIdx ? 'active' : ''}`}
                onClick={() => {
                  setMediaMode('photo');
                  setSelectedIdx(idx);
                }}
                title={slide.label}
              >
                <img
                  src={slide.url}
                  alt={`${product.name} ${slide.label}`}
                  referrerPolicy="no-referrer"
                  style={{ transform: idx === 2 ? 'scale(1.18)' : idx === 1 ? 'rotate(-5deg)' : undefined }}
                />
                <span className="pdp-thumb-lbl">{slide.label}</span>
              </button>
            ))}
            <button
              type="button"
              className={`pdp-thumb ${mediaMode === 'video' ? 'active' : ''}`}
              onClick={() => setMediaMode('video')}
              style={{ background: '#0f172a', color: '#fff', flexDirection: 'column', gap: 2, fontSize: 10, fontWeight: 700 }}
              title="Watch Product Video"
            >
              <Play size={16} fill="#38bdf8" color="#38bdf8" />
              <span>Video Reel</span>
            </button>
          </div>

          <div className="pdp-btns">
            <button
              type="button"
              className="btn-primary"
              disabled={product.stock <= 0}
              onClick={() => onAddToCart(product.id, qty)}
              style={{ background: '#ff9f00', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '12px 14px' }}
            >
              <ShoppingCart size={16} />
              ADD TO CART
            </button>
            <button
              type="button"
              className="btn-cta"
              disabled={product.stock <= 0}
              onClick={() => onBuyNow(product.id, qty)}
              style={{
                background: isPreOrder ? 'linear-gradient(90deg, #6d28d9, #2874f0)' : undefined,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '12px 14px',
              }}
            >
              <Zap size={16} />
              {isPreOrder ? 'PRE-ORDER · PAY FULL' : 'BUY NOW'}
            </button>
          </div>
        </div>

        {/* Col 2: Product Details, Delivery Location Check, Highlights & Reviews */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: '#878787', textTransform: 'uppercase' }}>
              {product.brand}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn-outline btn-sm" onClick={() => onToggleWish(product.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Heart size={14} color={wished ? '#e53935' : '#666'} fill={wished ? '#e53935' : 'none'} />
                {wished ? 'Saved' : 'Wishlist'}
              </button>
              <button type="button" className="btn-outline btn-sm" onClick={() => onShare(product.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Share2 size={14} color="#2874f0" />
                Share Link
              </button>
            </div>
          </div>

          <h1 style={{ margin: '6px 0 10px', fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
            <span className="p-rate-chip" style={{ fontSize: 13 }}>{product.rating.toFixed(1)} ★</span>
            <span style={{ color: '#666', fontSize: 13, fontWeight: 600 }}>
              {product.ratings.toLocaleString('en-IN')} Ratings &amp; {formatCompactCount(product.sold)}+ Bought
            </span>
            <span style={{ background: '#eef4ff', color: '#2874f0', fontSize: 11.5, fontWeight: 700, padding: '2px 8px', borderRadius: 4 }}>
              Flipkart Assured ✦
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: '#212121' }}>{formatINR(product.price)}</span>
            {product.mrp > product.price && (
              <span style={{ fontSize: 16, color: '#878787', textDecoration: 'line-through' }}>{formatINR(product.mrp)}</span>
            )}
            {off > 0 && <span style={{ fontSize: 16, fontWeight: 700, color: '#388e3c' }}>{off}% off</span>}
          </div>

          {isPreOrder ? (
            <div style={{ background: 'linear-gradient(90deg, #f3e8ff, #eef4ff)', border: '1px solid #c084fc', borderRadius: 8, padding: '10px 14px', marginBottom: 12, fontSize: 13, color: '#4c1d95', fontWeight: 600 }}>
              {isGamingPreOrder ? (
                <>
                  🎮 <strong>Trending Game Pre-Order @ ₹1,899:</strong> You save{' '}
                  <strong>{formatINR(savingsAmt)} ({off}% OFF)</strong>! Full prepaid launch reservation (PS5 / Xbox / PC edition + Bonus DLC) — COD disabled.
                </>
              ) : (
                <>
                  🚀 <strong>Pre-Order Super-Saver Deal:</strong> You save{' '}
                  <strong>{formatINR(savingsAmt)} ({off}% OFF)</strong>! Full online payment required at checkout to lock this launch price (COD unavailable).
                </>
              )}
            </div>
          ) : (
            savingsAmt > 0 && (
              <div style={{ background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 8, padding: '8px 14px', marginBottom: 12, fontSize: 13, color: '#1b5e20', fontWeight: 700 }}>
                🎉 Mega Offer Active: Save {formatINR(savingsAmt)} ({off}% OFF MRP) today!
              </div>
            )
          )}

          {/* Available Offers */}
          <div className="offer-card">
            <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>Available Bank &amp; Coupon Offers</div>
            {coupons.filter((c) => c.active).slice(0, 4).map((c) => (
              <div key={c.id} className="offer-item">
                <Tag size={14} color="#388e3c" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Use code <strong>{c.code}</strong> to get{' '}
                  {c.type === 'percent' ? `${c.value}% off (up to ${formatINR(c.maxDiscount)})` : `${formatINR(c.value)} flat off`} on orders above {formatINR(c.minOrder)}
                </span>
              </div>
            ))}
            <div className="offer-item">
              <Tag size={14} color="#2874f0" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {product.price >= storeConfig.freeThreshold
                  ? 'Free Express Delivery unlocked on this item'
                  : `Free delivery on orders above ${formatINR(storeConfig.freeThreshold)}`}
              </span>
            </div>
          </div>

          {/* Live Delivery Location Checker */}
          <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14, marginBottom: 16, background: '#fafbfd' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={16} color="#2874f0" />
                Deliver to: {location.city} — {location.pin}
              </span>
              <button type="button" onClick={onOpenLocationModal} style={{ background: 'none', border: 'none', color: '#2874f0', fontWeight: 700, fontSize: 12.5 }}>
                Detect GPS / Search City
              </button>
            </div>
            <form onSubmit={handleQuickPinCheck} style={{ display: 'flex', gap: 8, maxWidth: 340 }}>
              <input
                className="inp"
                value={quickPin}
                onChange={(e) => setQuickPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit pincode"
                maxLength={6}
                style={{ padding: '7px 10px' }}
              />
              <button type="submit" className="btn-outline btn-sm" disabled={checkingPin || quickPin.length !== 6}>
                {checkingPin ? '...' : 'Check'}
              </button>
            </form>
            <div style={{ marginTop: 8, fontSize: 13, color: location.serviceable ? '#388e3c' : '#c62828', fontWeight: 600 }}>
              {pinMsg || (
                location.serviceable ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Truck size={15} />
                    Delivery by <strong>{expectedDeliveryLabel(etaDays)}</strong>
                    {location.minutesAvailable && product.price < 20000 ? ' · ⚡ Express Hub Eligible' : ''}
                  </span>
                ) : (
                  'Currently not serviceable at this pincode.'
                )
              )}
            </div>
          </div>

          {/* Highlights & Description */}
          {product.highlights && product.highlights.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700 }}>Highlights</h3>
              <ul style={{ margin: 0, paddingLeft: 18, color: '#333', lineHeight: 1.75 }}>
                {product.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700 }}>Product Description</h3>
            <p style={{ margin: 0, color: '#444', lineHeight: 1.65 }}>{product.desc}</p>
          </div>

          {/* Customer Reviews */}
          <div style={{ borderTop: '1px solid #eef0f3', paddingTop: 16 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700 }}>
              Verified Customer Reviews ({prodReviews.length})
            </h3>
            {prodReviews.length === 0 ? (
              <p style={{ color: '#757575', fontSize: 13 }}>No approved reviews yet. Be the first to review this product!</p>
            ) : (
              <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
                {prodReviews.map((r) => (
                  <div key={r.id} style={{ border: '1px solid #eef0f3', borderRadius: 6, padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span className="p-rate-chip">{r.rating} ★</span>
                      <strong style={{ fontSize: 13 }}>{r.userName}</strong>
                      <span style={{ fontSize: 12, color: '#878787', marginLeft: 'auto' }}>{r.date}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: '#333' }}>{r.text}</p>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} style={{ background: '#fafbfd', border: '1px solid #e6e8ec', borderRadius: 8, padding: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>Write a Review</div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRevRating(star)}
                    style={{
                      border: '1px solid #d5d9e0',
                      borderRadius: 6,
                      padding: '4px 10px',
                      background: revRating >= star ? '#fff8e1' : '#fff',
                      color: revRating >= star ? '#f59e0b' : '#878787',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                      fontWeight: 700,
                    }}
                  >
                    <Star size={13} fill={revRating >= star ? '#f59e0b' : 'none'} /> {star}
                  </button>
                ))}
              </div>
              <textarea
                className="txt"
                rows={2}
                value={revText}
                onChange={(e) => setRevText(e.target.value)}
                placeholder={isSignedIn ? 'Share your experience with quality, delivery, and value...' : 'Sign in with Google to submit a verified review'}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 10 }}>
                <button type="submit" className="btn-primary btn-sm" disabled={submittingRev}>
                  {submittingRev ? 'Submitting...' : isSignedIn ? 'Post Review' : 'Sign In to Review'}
                </button>
                {revStatusMsg && <span style={{ fontSize: 12, color: '#388e3c', fontWeight: 600 }}>{revStatusMsg}</span>}
              </div>
            </form>
          </div>
        </div>

        {/* Col 3: Sticky Buy Box */}
        <div className="pdp-buybox">
          <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{formatINR(product.price)}</div>
          <div style={{ fontSize: 12.5, color: product.stock > 5 ? '#388e3c' : product.stock > 0 ? '#e65100' : '#c62828', fontWeight: 700, marginBottom: 12 }}>
            {product.stock > 5 ? `In Stock (${product.stock} units available)` : product.stock > 0 ? `Hurry! Only ${product.stock} left` : 'Out of Stock'}
          </div>

          <div style={{ fontSize: 13, marginBottom: 12, lineHeight: 1.5 }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              <CheckCircle2 size={15} color="#388e3c" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                FREE delivery by <strong>{expectedDeliveryLabel(etaDays)}</strong> to {location.pin}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <ShieldCheck size={15} color="#2874f0" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>7-Day Brand Replacement &amp; Safe Payments</span>
            </div>
          </div>

          <div className="field">
            <label>Quantity</label>
            <div className="qty-step">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}>+</button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
            <button
              type="button"
              className="btn-primary"
              disabled={product.stock <= 0}
              onClick={() => onAddToCart(product.id, qty)}
              style={{ background: '#ff9f00', padding: 11 }}
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="btn-cta"
              disabled={product.stock <= 0}
              onClick={() => onBuyNow(product.id, qty)}
              style={{
                padding: 11,
                background: isPreOrder ? 'linear-gradient(90deg, #6d28d9, #2874f0)' : undefined,
              }}
            >
              {isPreOrder ? 'Pay Full & Pre-Order' : 'Buy Now'} · {formatINR(product.price * qty)}
            </button>
            <button type="button" className="btn-outline" onClick={() => onShare(product.id)}>
              Share Direct Buy Link
            </button>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {related.length > 0 && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Similar Trending Products</h2>
              <p className="sec-sub">More top picks in {product.cat}</p>
            </div>
          </div>
          <div className="prod-grid-5">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                wished={false}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* Full-Size High-Res Lightbox Modal for Multi-Image Zoom */}
      {lightboxOpen && (
        <div className="modal-overlay" onClick={() => setLightboxOpen(false)}>
          <div className="modal-box" style={{ maxWidth: 960, width: '96vw', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setLightboxOpen(false)}>
              <X size={15} style={{ margin: '0 auto' }} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10, paddingRight: 32 }}>
              <strong style={{ fontSize: 15 }}>{product.name}</strong>
              <span style={{ fontSize: 11.5, background: '#eef4ff', color: '#2874f0', padding: '2px 8px', borderRadius: 999, fontWeight: 700 }}>
                {activeSlide.label} ({selectedIdx + 1}/{studioSlides.length})
              </span>
              <button
                type="button"
                className="btn-outline btn-sm"
                onClick={() => setZoom2x((z) => !z)}
              >
                {zoom2x ? 'Reset 1x View' : '🔍 Zoom 1.75x Full Size'}
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, overflow: 'auto', maxHeight: '68vh', background: '#fafbfd', borderRadius: 8, padding: 12, border: '1px solid #e6e8ec' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedIdx((i) => (i - 1 + studioSlides.length) % studioSlides.length)}
              >
                <ChevronLeft size={18} />
              </button>
              <img
                src={activeImg}
                alt={product.name}
                onClick={() => setZoom2x((z) => !z)}
                referrerPolicy="no-referrer"
                style={{
                  maxHeight: zoom2x ? 'none' : '62vh',
                  maxWidth: zoom2x ? 'none' : '82%',
                  width: zoom2x ? '145%' : 'auto',
                  objectFit: 'contain',
                  margin: '0 auto',
                  cursor: zoom2x ? 'zoom-out' : 'zoom-in',
                  transition: 'transform 0.2s ease',
                }}
              />
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedIdx((i) => (i + 1) % studioSlides.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              {studioSlides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`pdp-thumb ${idx === selectedIdx ? 'active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <img src={slide.url} alt={`${product.name} ${slide.label}`} referrerPolicy="no-referrer" />
                  <span className="pdp-thumb-lbl">{slide.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
