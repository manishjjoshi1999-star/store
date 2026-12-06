import React, { useState } from 'react';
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
  const off = discountPct(product.price, product.mrp);
  const activeImg = imgs[imgIdx] || imgs[0];

  const handleMouseEnter = () => {
    if (imgs.length > 1) {
      setImgIdx(1);
    }
  };
  const handleMouseLeave = () => {
    setImgIdx(0);
  };

  return (
    <div className="p-card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {rank !== undefined && <span className="p-rank">#{rank}</span>}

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
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.fb) {
              target.dataset.fb = '1';
              target.src = '/img/prod_ps5.jpg';
            }
          }}
        />
        {imgs.length > 1 && <span className="p-img-count">{imgs.length} Photos</span>}
      </div>

      {/* Multi-image interactive dots */}
      <div className="p-img-dots">
        {imgs.length > 1 &&
          imgs.slice(0, 6).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`View image ${idx + 1}`}
              className={`p-img-dot ${idx === imgIdx ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setImgIdx(idx);
              }}
              onMouseEnter={() => setImgIdx(idx)}
            />
          ))}
      </div>

      <div className="p-name" title={product.name} onClick={() => onOpen(product.id)}>
        {product.name}
      </div>

      <div className="p-rate-row">
        <span className="p-rate-chip">{product.rating.toFixed(1)} ★</span>
        <span className="p-rate-cnt">({formatCompactCount(product.ratings)})</span>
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
        {location.minutesAvailable && product.price < 20000 ? (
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
