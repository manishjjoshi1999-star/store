import React, { useEffect, useState } from 'react';
import { Heart, Share2, Zap } from 'lucide-react';
import { Product, SavedLocation } from '../types';
import { discountPct, formatCompactCount, formatINR, getProductImages } from '../utils/format';

interface ProductCardProps {
  product: Product;
  rank?: number;
  wished: boolean;
  location: SavedLocation;
  onToggleWish: (pid: string) => void;
  onShare: (pid: string) => void;
  onOpen: (pid: string) => void;
}

const STUDIO_DOT_LABELS = ['Studio Front', '3D Perspective', 'HD Detail Zoom'];

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  rank,
  wished,
  location,
  onToggleWish,
  onShare,
  onOpen,
}) => {
  const imgs = getProductImages(product);
  const [imgIdx, setImgIdx] = useState(0);
  const [studioIdx, setStudioIdx] = useState(0);
  const off = discountPct(product.price, product.mrp);
  const activeImg = imgs[imgIdx] || imgs[0];

  useEffect(() => {
    setImgIdx(0);
    setStudioIdx(0);
  }, [product.id]);

  const handleMouseEnter = () => {
    if (imgs.length > 1) {
      setImgIdx(1);
    } else {
      setStudioIdx(1);
    }
  };
  const handleMouseLeave = () => {
    setImgIdx(0);
    setStudioIdx(0);
  };

  const isPreOrder = product.cat === 'preorder';
  const dotCount = imgs.length > 1 ? Math.min(7, imgs.length) : 3;

  return (
    <div className="p-card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {isPreOrder ? (
        <span className="p-preorder-badge">PRE-ORDER</span>
      ) : (
        rank !== undefined && <span className="p-rank">#{rank}</span>
      )}

      <button
        type="button"
        className={`p-wish ${wished ? 'active' : ''}`}
        title={wished ? 'Remove from Wishlist' : 'Add to Wishlist'}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWish(product.id);
        }}
      >
        <Heart size={15} fill={wished ? '#e53935' : 'none'} />
      </button>

      <button
        type="button"
        className="p-share"
        title="Share Direct Buy Link"
        onClick={(e) => {
          e.stopPropagation();
          onShare(product.id);
        }}
      >
        <Share2 size={14} />
      </button>

      <div className="p-img-box" onClick={() => onOpen(product.id)}>
        <img
          src={activeImg}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={imgs.length === 1 && studioIdx > 0 ? `card-studio-${studioIdx}` : undefined}
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.fbPrimary && activeImg !== imgs[0]) {
              target.dataset.fbPrimary = '1';
              target.src = imgs[0];
              return;
            }
            if (!target.dataset.fb) {
              target.dataset.fb = '1';
              target.src = '/img/prod_ps5.jpg';
            }
          }}
        />
        <span className="p-img-count">{imgs.length > 1 ? `${imgs.length} Photos` : '7 Studio Views'}</span>
        <span className="p-3d-chip">3D · ▶ Video</span>
      </div>

      {/* Multi-angle interactive dots (strictly this product's own image(s)) */}
      <div className="p-img-dots">
        {Array.from({ length: dotCount }).map((_, idx) => {
          const isActive = imgs.length > 1 ? idx === imgIdx : idx === studioIdx;
          return (
            <button
              key={idx}
              type="button"
              aria-label={imgs.length > 1 ? `View photo ${idx + 1}` : STUDIO_DOT_LABELS[idx]}
              title={imgs.length > 1 ? `Photo ${idx + 1}` : STUDIO_DOT_LABELS[idx]}
              className={`p-img-dot ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                if (imgs.length > 1) setImgIdx(idx);
                else setStudioIdx(idx);
              }}
              onMouseEnter={() => {
                if (imgs.length > 1) setImgIdx(idx);
                else setStudioIdx(idx);
              }}
            />
          );
        })}
      </div>

      <div className="p-name" title={product.name} onClick={() => onOpen(product.id)}>
        {product.name}
      </div>

      <div className="p-rate-row">
        <span className="p-rate-chip">{product.rating.toFixed(1)} ★</span>
        <span className="p-rate-cnt">({formatCompactCount(product.ratings)})</span>
        {product.mrp > product.price && (
          <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 700, color: '#388e3c', background: '#e8f5e9', padding: '1px 6px', borderRadius: 4 }}>
            Save {formatINR(product.mrp - product.price)}
          </span>
        )}
      </div>

      <div className="p-price-row">
        <span className="p-price">{formatINR(product.price)}</span>
        {product.mrp > product.price && <span className="p-mrp">{formatINR(product.mrp)}</span>}
        {off > 0 && <span className="p-off">{off}% off</span>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, gap: 6 }}>
        <span className="p-sold" style={{ marginTop: 0 }}>
          {product.sold >= 1000 ? `${(product.sold / 1000).toFixed(1)}k+ sold` : `${product.sold} sold`}
        </span>
        {isPreOrder ? (
          <span style={{ fontSize: 10.5, fontWeight: 700, color: '#6d28d9' }}>Full Prepaid Deal</span>
        ) : location.minutesAvailable && product.price < 20000 ? (
          <span style={{ fontSize: 11, fontWeight: 700, color: '#2874f0', display: 'inline-flex', alignItems: 'center', gap: 2 }}>
            <Zap size={11} /> Express
          </span>
        ) : (
          <span style={{ fontSize: 11, color: '#666' }}>{location.etaDays}d delivery</span>
        )}
      </div>
    </div>
  );
};
