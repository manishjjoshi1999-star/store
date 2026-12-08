import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Copy,
  LogOut,
  MapPin,
  MoreVertical,
  Search,
  Shield,
  ShoppingCart,
  User,
  X,
  Zap,
} from 'lucide-react';
import { Banner, Category, Coupon, Product, SavedLocation, StoreConfig, UserProfile } from '../types';
import { discountPct, formatINR, getProductImages } from '../utils/format';
import { ProductCard } from './ProductCard';

interface HeaderProps {
  storeConfig: StoreConfig;
  categories: Category[];
  products: Product[];
  location: SavedLocation;
  activeRoute: string;
  searchQuery: string;
  cartCount: number;
  isSignedIn: boolean;
  isAdmin: boolean;
  userEmail?: string;
  userName?: string;
  profile: UserProfile | null;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onOpenLocation: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onOpenProduct: (pid: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  storeConfig,
  categories,
  products,
  location,
  activeRoute,
  searchQuery,
  cartCount,
  isSignedIn,
  isAdmin,
  userName,
  userEmail,
  profile,
  onSearchChange,
  onSearchSubmit,
  onOpenLocation,
  onOpenAuth,
  onSignOut,
  onOpenProduct,
}) => {
  const [suggestOpen, setSuggestOpen] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.active &&
          (p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.cat.toLowerCase().includes(q))
      )
      .slice(0, 7);
  }, [products, searchQuery]);

  const activeCats = useMemo(
    () => categories.filter((c) => c.active).sort((a, b) => a.order - b.order),
    [categories]
  );

  return (
    <header className="fk-hdr">
      <div className="hdr-inner">
        {/* ROW 1 */}
        <div className="hdr-r1">
          <a href="#/" className="logo fk-logo-pill" aria-label="Flipkart Explore Plus + Mega Offer Deals Home">
            <span className="fk-logo-row">
              <span className="fk-logo-plane" aria-hidden="true">✈</span>
              <span className="fk-logo-text">{storeConfig.logoText || 'Flipkart'}</span>
            </span>
            <span className="fk-tagline">{storeConfig.tagline || 'Explore Plus + Mega Offer Deals ✦'}</span>
          </a>

          <button type="button" className="hdr-loc" onClick={onOpenLocation}>
            <MapPin size={15} color="#2874f0" />
            <span>
              Deliver to <strong>{location.pin}</strong> · {location.city}
            </span>
            <span className="hdr-loc-link">Change</span>
          </button>
        </div>

        {/* ROW 2 */}
        <div className="hdr-r2">
          <form
            className="hdr-search-wrap"
            onSubmit={(e) => {
              e.preventDefault();
              setSuggestOpen(false);
              onSearchSubmit(searchQuery);
            }}
          >
            <div className="hdr-search">
              <Search size={18} color="#2874f0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSuggestOpen(true)}
                onBlur={() => setTimeout(() => setSuggestOpen(false), 180)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSuggestOpen(true);
                }}
                placeholder="Search for GTA 6, GTA 5, iPhone 16, Kurtis, Smart TVs, Sneakers & Mega Deals"
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  style={{ background: 'none', border: 'none', color: '#878787', padding: 2 }}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {suggestOpen && suggestions.length > 0 && (
              <div className="hdr-suggest open">
                {suggestions.map((item) => (
                  <div
                    key={item.id}
                    className="suggest-row"
                    onMouseDown={() => {
                      setSuggestOpen(false);
                      onOpenProduct(item.id);
                    }}
                  >
                    <img src={getProductImages(item)[0]} alt={item.name} referrerPolicy="no-referrer" />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#878787', textTransform: 'capitalize' }}>
                        {item.brand} · {item.cat}
                      </div>
                    </div>
                    <strong style={{ color: '#212121', fontSize: 13 }}>{formatINR(item.price)}</strong>
                  </div>
                ))}
              </div>
            )}
          </form>

          <div className="hdr-right-acts">
            <div className="hdr-dd">
              <button
                type="button"
                className="hdr-act-btn"
                onClick={() => {
                  if (!isSignedIn) onOpenAuth();
                  else window.location.hash = '#/account';
                }}
              >
                <User size={18} />
                <span>{isSignedIn ? (userName || profile?.name || 'Account').split(' ')[0] : 'Login'}</span>
                <ChevronDown size={14} />
              </button>

              <div className="hdr-dd-menu">
                <div className="dd-blue-head">
                  <span>{isSignedIn ? userEmail || 'Signed In' : 'New customer?'}</span>
                  {!isSignedIn && (
                    <button
                      type="button"
                      onClick={onOpenAuth}
                      style={{ background: '#fff', color: '#2874f0', border: 'none', borderRadius: 4, padding: '2px 8px', fontWeight: 700, fontSize: 11.5 }}
                    >
                      Sign In
                    </button>
                  )}
                </div>
                {profile && (
                  <a href="#/account" className="dd-link">
                    <span>Flipkart Wallet</span>
                    <strong style={{ color: '#388e3c' }}>{formatINR(profile.wallet)}</strong>
                  </a>
                )}
                <a href="#/account" className="dd-link"><span>My Profile</span></a>
                <a href="#/orders" className="dd-link"><span>My Orders</span></a>
                <a href="#/wishlist" className="dd-link"><span>Wishlist</span></a>
                {isAdmin && (
                  <a href="#/admin" className="dd-link">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#2874f0', fontWeight: 700 }}>
                      <Shield size={14} /> Admin Console
                    </span>
                    <span style={{ fontSize: 10, background: '#e8f5e9', color: '#388e3c', padding: '1px 6px', borderRadius: 999, fontWeight: 700 }}>LIVE</span>
                  </a>
                )}
                {isSignedIn && (
                  <button type="button" className="dd-link" onClick={onSignOut} style={{ color: '#c62828' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <LogOut size={14} /> Logout
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="hdr-dd">
              <button type="button" className="hdr-act-btn">
                <MoreVertical size={18} />
                <span>More</span>
              </button>
              <div className="hdr-dd-menu">
                <a href="#/trending" className="dd-link"><span>Trending Hits</span></a>
                <a href="#/orders" className="dd-link"><span>Track Order</span></a>
                <button type="button" className="dd-link" onClick={onOpenLocation}><span>Delivery Pincode ({location.pin})</span></button>
                {isAdmin && (
                  <a href="#/admin" className="dd-link" style={{ fontWeight: 700, color: '#2874f0' }}><span>Admin &amp; Payment Control</span></a>
                )}
              </div>
            </div>

            <a href="#/cart" className="hdr-act-btn">
              <ShoppingCart size={18} />
              <span>Cart</span>
              {cartCount > 0 && <span className="cart-cnt">{cartCount}</span>}
            </a>
          </div>
        </div>

        {/* ROW 3: Dynamic Category Rail */}
        <nav className="cat-rail" aria-label="Categories">
          {activeCats.map((cat) => {
            const isActive =
              (cat.route === '#/' && (activeRoute === '' || activeRoute === '#/')) ||
              (cat.route !== '#/' && activeRoute.startsWith(cat.route));
            return (
              <a
                key={cat.id}
                href={cat.route}
                className={`cat-tab ${isActive ? 'active' : ''}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dangerouslySetInnerHTML={{ __html: cat.icon }}
                />
                <span>{cat.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

interface HomePageProps {
  storeConfig: StoreConfig;
  banners: Banner[];
  categories: Category[];
  products: Product[];
  wishSet: Set<string>;
  location: SavedLocation;
  onToggleWish: (pid: string) => void;
  onShare: (pid: string) => void;
  onOpenProduct: (pid: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  storeConfig,
  banners,
  categories,
  products,
  wishSet,
  location,
  onToggleWish,
  onShare,
  onOpenProduct,
}) => {
  const [bannerOffset, setBannerOffset] = useState(0);
  const [preAudFilter, setPreAudFilter] = useState<'ALL' | 'Trending Games' | 'Tech' | 'For Men' | 'For Women' | 'For Kids' | 'Daily Home'>('ALL');

  const activeBanners = useMemo(
    () => banners.filter((b) => b.active).sort((a, b) => a.order - b.order),
    [banners]
  );

  const activeProducts = useMemo(() => products.filter((p) => p.active), [products]);

  const gamingPreOrders = useMemo(
    () =>
      activeProducts
        .filter(
          (p) =>
            p.cat === 'preorder' &&
            (p.price === 1899 || (p.highlights?.[0] || '').includes('Trending Games'))
        )
        .sort((a, b) => b.trend - a.trend),
    [activeProducts]
  );

  const preOrderTop = useMemo(
    () =>
      activeProducts
        .filter((p) => {
          if (p.cat !== 'preorder') return false;
          if (preAudFilter === 'ALL') return true;
          const tag = (p.highlights?.[0] || '') + ' ' + p.name;
          if (preAudFilter === 'Tech') return tag.includes('Tech & Gadgets');
          return tag.includes(preAudFilter);
        })
        .sort((a, b) => b.trend - a.trend)
        .slice(0, 20),
    [activeProducts, preAudFilter]
  );

  const viralTop = useMemo(
    () =>
      activeProducts
        .filter((p) => p.viral)
        .sort((a, b) => b.trend - a.trend)
        .slice(0, 10),
    [activeProducts]
  );

  const dealsTop = useMemo(
    () =>
      [...activeProducts]
        .sort((a, b) => discountPct(b.price, b.mrp) - discountPct(a.price, a.mrp))
        .slice(0, 10),
    [activeProducts]
  );

  const trendingTop = useMemo(
    () => [...activeProducts].sort((a, b) => b.trend - a.trend).slice(0, 20),
    [activeProducts]
  );

  const bestSellers = useMemo(
    () => [...activeProducts].sort((a, b) => b.sold - a.sold).slice(0, 10),
    [activeProducts]
  );

  const wishPick = useMemo(() => {
    const wishedProds = activeProducts.filter((p) => wishSet.has(p.id)).slice(0, 4);
    if (wishedProds.length >= 4) return wishedProds;
    const filler = activeProducts.filter((p) => !wishSet.has(p.id)).slice(0, 4 - wishedProds.length);
    return [...wishedProds, ...filler];
  }, [activeProducts, wishSet]);

  const visibleBanners = useMemo(() => {
    if (activeBanners.length === 0) return [];
    return [0, 1, 2].map((i) => activeBanners[(bannerOffset + i) % activeBanners.length]);
  }, [activeBanners, bannerOffset]);

  const hs = storeConfig.homeSections;

  return (
    <div className="page-wrap">
      {/* Live Cloud Sync + Delivery Banner */}
      <div className="express-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ background: '#2874f0', color: '#fff', fontSize: 11, fontWeight: 800, padding: '3px 9px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Zap size={12} /> LIVE STORE
          </span>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: '#172b4d' }}>
            Delivering to <strong>{location.area || location.city}, {location.state} ({location.pin})</strong> in{' '}
            <span style={{ color: '#388e3c' }}>{location.etaDays} day(s)</span>
            {location.minutesAvailable && ' · Flipkart Minutes Hub Active'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a href="#/trending" className="btn-outline btn-sm">Explore {activeProducts.length} Live Products</a>
        </div>
      </div>

      {/* HERO BANNERS */}
      {hs.banners && visibleBanners.length > 0 && (
        <>
          <div className="hero-grid">
            {visibleBanners.map((b, i) => (
              <div
                key={`${b.id}-${i}`}
                className="hero-card"
                onClick={() => {
                  window.location.hash = b.link || '#/trending';
                }}
              >
                <img src={b.img} alt={b.headline} />
                <div className="hero-overlay">
                  <h2 className="hero-headline">{b.headline}</h2>
                  <p className="hero-sub">{b.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-dots">
            {activeBanners.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                className={`hero-dot ${bannerOffset % activeBanners.length === idx ? 'active' : ''}`}
                onClick={() => setBannerOffset(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* WISHLIST / TOP DEALS BAND */}
      {hs.wishlistBand && wishPick.length > 0 && (
        <section className="wish-band">
          <div className="wish-watermark">SAVED PICKS</div>
          <h2>From Your Wishlist &amp; Trending Drops</h2>
          <div className="wish-grid">
            {wishPick.map((p) => {
              const off = discountPct(p.price, p.mrp);
              return (
                <div key={p.id} className="wish-card" onClick={() => onOpenProduct(p.id)}>
                  <div className="wish-card-img">
                    <img src={getProductImages(p)[0]} alt={p.name} referrerPolicy="no-referrer" />
                  </div>
                  <div className="wish-card-foot">
                    <span className="wish-card-name">{p.name}</span>
                    <span className="wish-card-off">{off > 0 ? `${off}% Off` : formatINR(p.price)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TRENDING AAA GAMES PRE-ORDER @ ₹1,899 (GTA 6, GTA 5 & COLLECTOR EDITIONS) */}
      {(hs.preOrders ?? true) && gamingPreOrders.length > 0 && (
        <section className="sec-block">
          <div className="sec-head" style={{ background: 'linear-gradient(90deg, #0f172a 0%, #1e3a8a 60%, #4c1d95 100%)', color: '#fff' }}>
            <div>
              <h2 className="sec-title" style={{ color: '#fff' }}>🎮 Trending AAA Games Pre-Order @ ₹1,899 Only</h2>
              <p className="sec-sub" style={{ color: '#dbeafe' }}>
                GTA VI, GTA V, Red Dead 2, Cyberpunk 2077, Black Myth: Wukong, Elden Ring, God of War Ragnarök, Black Ops 6 &amp; Forza Horizon 5 · PS5 / Xbox / PC
              </p>
            </div>
            <a href="#/c/gaming" className="sec-view-btn" style={{ background: '#ffe500', color: '#172b4d', fontWeight: 800 }}>
              View All Games ({gamingPreOrders.length})
            </a>
          </div>
          <div className="prod-grid-5">
            {gamingPreOrders.slice(0, 10).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* PRE-ORDER LAUNCH DROPS (₹499 - ₹1,499 + GAMES ₹1,899) */}
      {(hs.preOrders ?? true) && activeProducts.some((p) => p.cat === 'preorder') && (
        <section className="sec-block">
          <div className="sec-head preorder-sec-head">
            <div>
              <h2 className="sec-title">🚀 Mega Pre-Order Launch Drops (₹499 – ₹1,899)</h2>
              <p className="sec-sub">GTA 6 &amp; AAA Games (₹1,899) + Men, Women &amp; Kids Viral Drops (₹499–₹1,499) · 6–7 Full-Size Photos &amp; Video Reels</p>
            </div>
            <a href="#/c/preorder" className="sec-view-btn" style={{ background: 'linear-gradient(90deg, #6d28d9, #2874f0)' }}>
              View All {activeProducts.filter((p) => p.cat === 'preorder').length} Pre-Orders
            </a>
          </div>
          <div className="audience-bar">
            {(
              [
                ['ALL', 'All Pre-Order Drops'],
                ['Trending Games', '🎮 Trending Games @ ₹1,899'],
                ['For Men', '👔 Men Daily Use'],
                ['For Women', '👜 Women & Beauty'],
                ['For Kids', '🧸 Kids Study & Play'],
                ['Daily Home', '🏠 Home & Kitchen'],
                ['Tech', '🎧 Viral Tech'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                className={`aud-chip ${preAudFilter === k ? 'active' : ''}`}
                onClick={() => setPreAudFilter(k)}
              >
                {lbl}
              </button>
            ))}
          </div>
          <div className="prod-grid-5">
            {preOrderTop.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* VIRAL PICKS */}
      {hs.viral && viralTop.length > 0 && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Viral &amp; High-Demand Market Hits</h2>
              <p className="sec-sub">Most searched &amp; top-rated products right now</p>
            </div>
            <a href="#/trending" className="sec-view-btn">View All</a>
          </div>
          <div className="prod-grid-5">
            {viralTop.map((p, idx) => (
              <ProductCard
                key={p.id}
                product={p}
                rank={idx + 1}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* BIGGEST DISCOUNTS */}
      {hs.deals && dealsTop.length > 0 && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Top Steal Deals &amp; Price Drops</h2>
              <p className="sec-sub">Highest discounts synced live</p>
            </div>
            <a href="#/c/electronics" className="sec-view-btn">Shop Deals</a>
          </div>
          <div className="prod-grid-5">
            {dealsTop.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* TRENDING NOW */}
      {hs.trending && trendingTop.length > 0 && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Trending Across India</h2>
              <p className="sec-sub">Mobiles, Sneakers, Appliances, Beauty &amp; More</p>
            </div>
            <a href="#/trending" className="sec-view-btn">Explore All</a>
          </div>
          <div className="prod-grid-5">
            {trendingTop.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* BESTSELLERS */}
      {hs.bestSellers && bestSellers.length > 0 && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Flipkart All-Time Bestsellers</h2>
              <p className="sec-sub">Customer favorites with thousands of verified orders</p>
            </div>
          </div>
          <div className="prod-grid-5">
            {bestSellers.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={wishSet.has(p.id)}
                location={location}
                onToggleWish={onToggleWish}
                onShare={onShare}
                onOpen={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* CATEGORY TILES */}
      {hs.categoryTiles && (
        <section className="sec-block">
          <div className="sec-head">
            <div>
              <h2 className="sec-title">Shop by Category</h2>
              <p className="sec-sub">Browse all {categories.filter((c) => c.active && c.id !== 'for-you').length} live departments</p>
            </div>
          </div>
          <div className="cat-tile-grid">
            {categories
              .filter((c) => c.active && c.id !== 'for-you')
              .sort((a, b) => a.order - b.order)
              .map((cat) => (
                <a key={cat.id} href={cat.route} className="cat-tile">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dangerouslySetInnerHTML={{ __html: cat.icon }}
                  />
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{cat.label}</span>
                  <span style={{ fontSize: 11.5, color: '#666' }}>
                    {activeProducts.filter((p) => p.cat === cat.id).length} items
                  </span>
                </a>
              ))}
          </div>
        </section>
      )}
    </div>
  );
};

interface CatalogPageProps {
  mode: 'category' | 'trending' | 'search';
  categoryId?: string;
  searchQuery?: string;
  categories: Category[];
  products: Product[];
  wishSet: Set<string>;
  location: SavedLocation;
  onToggleWish: (pid: string) => void;
  onShare: (pid: string) => void;
  onOpenProduct: (pid: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  mode,
  categoryId,
  searchQuery = '',
  categories,
  products,
  wishSet,
  location,
  onToggleWish,
  onShare,
  onOpenProduct,
}) => {
  const [sortBy, setSortBy] = useState<'trend' | 'price_asc' | 'price_desc' | 'discount' | 'rating'>('trend');
  const [brandFilter, setBrandFilter] = useState<string>('ALL');
  const [minRating, setMinRating] = useState<number>(0);
  const [audFilter, setAudFilter] = useState<'ALL' | 'Trending Games' | 'Tech' | 'For Men' | 'For Women' | 'For Kids' | 'Daily Home'>('ALL');

  const baseList = useMemo(() => {
    const active = products.filter((p) => p.active);
    if (mode === 'category' && categoryId) {
      if (categoryId === 'gaming') {
        return active.filter(
          (p) =>
            p.cat === 'gaming' ||
            (p.highlights?.[0] || '').includes('Trending Games') ||
            /gta|playstation|ps5|cyberpunk|wukong|red dead|spider-man|elden|fc 25|forza|hogwarts|black ops|ragnarök|gaming mouse/i.test(
              p.name
            )
        );
      }
      return active.filter((p) => p.cat === categoryId);
    }
    if (mode === 'search' && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return active.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
      );
    }
    return active;
  }, [mode, categoryId, searchQuery, products]);

  const brands = useMemo(
    () => Array.from(new Set(baseList.map((p) => p.brand))).sort(),
    [baseList]
  );

  const filtered = useMemo(() => {
    const list = baseList.filter((p) => {
      if (brandFilter !== 'ALL' && p.brand !== brandFilter) return false;
      if (p.rating < minRating) return false;
      if (categoryId === 'preorder' && audFilter !== 'ALL') {
        const tag = (p.highlights?.[0] || '') + ' ' + p.name;
        if (audFilter === 'Tech') return tag.includes('Tech & Gadgets');
        if (!tag.includes(audFilter)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return discountPct(b.price, b.mrp) - discountPct(a.price, a.mrp);
      return b.trend - a.trend;
    });
  }, [baseList, brandFilter, minRating, sortBy, categoryId, audFilter]);

  const catLabel =
    categoryId === 'preorder'
      ? 'Pre-Order Launch Drops (₹499 – ₹1,899)'
      : categoryId === 'gaming'
      ? 'Trending Games Pre-Order (₹1,899) & Consoles'
      : categories.find((c) => c.id === categoryId)?.label || categoryId || 'Products';
  const title =
    mode === 'trending'
      ? 'Trending Market Hits'
      : mode === 'search'
      ? `Search Results for "${searchQuery}"`
      : catLabel;

  return (
    <div className="page-wrap">
      <div className="cat-layout">
        <aside className="filter-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Filters</h3>
            {(brandFilter !== 'ALL' || minRating > 0) && (
              <button
                type="button"
                onClick={() => {
                  setBrandFilter('ALL');
                  setMinRating(0);
                }}
                style={{ background: 'none', border: 'none', color: '#2874f0', fontSize: 12, fontWeight: 700 }}
              >
                CLEAR ALL
              </button>
            )}
          </div>

          <div className="field">
            <label>Brand</label>
            <select className="sel" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
              <option value="ALL">All Brands ({brands.length})</option>
              {brands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label>Customer Rating</label>
            <div style={{ display: 'grid', gap: 6 }}>
              {[4.5, 4, 3, 0].map((r) => (
                <label key={r} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 500, cursor: 'pointer', marginBottom: 0 }}>
                  <input
                    type="radio"
                    name="rating-filter"
                    checked={minRating === r}
                    onChange={() => setMinRating(r)}
                  />
                  <span>{r === 0 ? 'All Ratings' : `${r}★ & above`}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="sort-strip">
            <div>
              <h1 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>{title}</h1>
              <span style={{ fontSize: 12.5, color: '#878787' }}>Showing {filtered.length} products</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(
                [
                  ['trend', 'Popularity'],
                  ['price_asc', 'Price -- Low to High'],
                  ['price_desc', 'Price -- High to Low'],
                  ['discount', 'Best Discount'],
                  ['rating', 'Top Rated'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`sort-btn ${sortBy === k ? 'active' : ''}`}
                  onClick={() => setSortBy(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {categoryId === 'preorder' && (
            <div className="audience-bar" style={{ borderRadius: 8, marginBottom: 12, border: '1px solid #e6e8ec' }}>
              {(
                [
                  ['ALL', 'All Pre-Orders'],
                  ['Trending Games', '🎮 Trending Games @ ₹1,899'],
                  ['For Men', '👔 Men Daily Use'],
                  ['For Women', '👜 Women & Beauty'],
                  ['For Kids', '🧸 Kids Study & Play'],
                  ['Daily Home', '🏠 Home & Kitchen'],
                  ['Tech', '🎧 Viral Tech'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`aud-chip ${audFilter === k ? 'active' : ''}`}
                  onClick={() => setAudFilter(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-ico">🔍</div>
              <h3>No products matched your filters</h3>
              <p style={{ color: '#666' }}>Try clearing brand/rating filters or searching another keyword.</p>
              <a href="#/" className="btn-primary" style={{ display: 'inline-block', marginTop: 8 }}>Back to Store</a>
            </div>
          ) : (
            <div className="prod-grid-5">
              {filtered.map((p, idx) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  rank={mode === 'trending' ? idx + 1 : undefined}
                  wished={wishSet.has(p.id)}
                  location={location}
                  onToggleWish={onToggleWish}
                  onShare={onShare}
                  onOpen={onOpenProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const Footer: React.FC<{ storeConfig: StoreConfig; isAdmin: boolean }> = ({ storeConfig, isAdmin }) => {
  const enabledMethods = storeConfig.paymentMethods.filter((m) => m.enabled);
  return (
    <footer className="fk-footer">
      <div className="ftr-inner">
        <div className="ftr-cols">
          <div>
            <h4 className="ftr-h">ABOUT</h4>
            <a href="#/" className="ftr-link">Contact Us</a>
            <a href="#/trending" className="ftr-link">Trending Drops</a>
            <a href="#/orders" className="ftr-link">Track Your Order</a>
            {isAdmin && <a href="#/admin" className="ftr-link">Admin &amp; Seller Console</a>}
          </div>
          <div>
            <h4 className="ftr-h">TOP CATEGORIES</h4>
            <a href="#/c/mobiles" className="ftr-link">Mobiles &amp; 5G Phones</a>
            <a href="#/c/electronics" className="ftr-link">Laptops &amp; Electronics</a>
            <a href="#/c/fashion" className="ftr-link">Sneakers &amp; Fashion</a>
            <a href="#/c/appliances" className="ftr-link">TVs &amp; Appliances</a>
          </div>
          <div>
            <h4 className="ftr-h">CONSUMER POLICY</h4>
            <a href="#/orders" className="ftr-link">7-Day Replacement</a>
            <a href="#/checkout" className="ftr-link">Safe Checkout &amp; UPI</a>
            <a href="#/account" className="ftr-link">Flipkart Wallet</a>
            <a href="#/wishlist" className="ftr-link">Saved Wishlist</a>
          </div>
          <div>
            <h4 className="ftr-h">HELP</h4>
            <a href="#/orders" className="ftr-link">Payments</a>
            <a href="#/orders" className="ftr-link">Shipping &amp; Pincode Delivery</a>
            <a href="#/orders" className="ftr-link">Cancellation &amp; Returns</a>
          </div>
          <div>
            <h4 className="ftr-h">Mail Us:</h4>
            <div className="ftr-addr">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia &amp; Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103, Karnataka, India
            </div>
          </div>
          <div>
            <h4 className="ftr-h">Registered Office:</h4>
            <div className="ftr-addr">
              Flipkart Internet Private Limited,<br />
              CIN: U51109KA2012PTC066107<br />
              Pay Gateway: {storeConfig.payProvider} ({storeConfig.payMode.toUpperCase()})
            </div>
          </div>
        </div>

        <div className="ftr-bottom">
          <div className="ftr-bot-links">
            {isAdmin && <a href="#/admin" className="ftr-bot-link">⚙️ Live Admin Console</a>}
            <a href="#/c/gaming" className="ftr-bot-link">🎮 AAA Games Pre-Order</a>
            <a href="#/trending" className="ftr-bot-link">⚡ Mega Offer Deals</a>
            <span style={{ color: '#999' }}>© 2007–2026 {storeConfig.logoText || 'Flipkart'} Explore Plus + Mega Offer Deals</span>
          </div>
          <div className="ftr-pay-badges">
            {enabledMethods.map((m) => (
              <span key={m.id} className="pay-badge">{m.name.split('(')[0].trim()}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export const ShareBuyModal: React.FC<{
  product: Product | null;
  coupons: Coupon[];
  onClose: () => void;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
}> = ({ product, coupons, onClose, onToast }) => {
  const [qty, setQty] = useState(1);
  const [couponCode, setCouponCode] = useState('');

  if (!product) return null;

  const base = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const params = new URLSearchParams();
  if (qty > 1) params.set('qty', String(qty));
  if (couponCode) params.set('coupon', couponCode);
  const qs = params.toString();
  const shareUrl = `${base}#/buy/${product.id}${qs ? `?${qs}` : ''}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(`Buy ${product.name} at ${formatINR(product.price)} on Flipkart: ${shareUrl}`)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      onToast('Direct Buy Link copied!', 'ok');
    } catch {
      onToast('Select and copy the link manually.', 'err');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>
          <X size={15} style={{ margin: '0 auto' }} />
        </button>
        <h2 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700 }}>Share Direct Buy Link</h2>
        <p style={{ margin: '0 0 14px', fontSize: 13, color: '#666' }}>
          Anyone opening this link goes straight to checkout for <strong>{product.name}</strong>.
        </p>
        <div className="form-2col" style={{ marginBottom: 12 }}>
          <div className="field">
            <label>Quantity</label>
            <input
              className="inp"
              type="number"
              min={1}
              max={10}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
            />
          </div>
          <div className="field">
            <label>Pre-apply Coupon</label>
            <select className="sel" value={couponCode} onChange={(e) => setCouponCode(e.target.value)}>
              <option value="">None</option>
              {coupons.filter((c) => c.active).map((c) => (
                <option key={c.id} value={c.code}>{c.code}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="share-link-row" style={{ marginBottom: 14 }}>
          <input className="inp" readOnly value={shareUrl} onFocus={(e) => e.target.select()} />
          <button type="button" className="btn-primary" onClick={handleCopy} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
            <Copy size={14} /> Copy
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a href={waHref} target="_blank" rel="noreferrer" className="wa-share-btn">
            Share on WhatsApp
          </a>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              onClose();
              window.location.hash = `#/buy/${product.id}${qs ? `?${qs}` : ''}`;
            }}
          >
            Test Direct Checkout Link
          </button>
        </div>
      </div>
    </div>
  );
};

export const AuthModal: React.FC<{
  open: boolean;
  loading: boolean;
  error: string;
  onClose: () => void;
  onGoogleLogin: () => void;
}> = ({ open, loading, error, onClose, onGoogleLogin }) => {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box auth-2pane" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>
          <X size={15} style={{ margin: '0 auto' }} />
        </button>
        <div className="auth-blue">
          <div>
            <h2>Login</h2>
            <p>Get instant access to your Orders, Wishlist, Saved Addresses, Flipkart Wallet &amp; Live Cloud Sync.</p>
          </div>
          <div style={{ fontSize: 12, color: '#dbeafe' }}>
            Faster checkout, instant order tracking &amp; exclusive Flipkart Assured deals.
          </div>
        </div>
        <div className="auth-right">
          <h3 style={{ margin: '0 0 8px', fontSize: 18 }}>Sign in with Google</h3>
          <p style={{ margin: '0 0 18px', fontSize: 13, color: '#666', lineHeight: 1.5 }}>
            Your cart, wishlist, delivery pincode, and order history sync across all your devices in real time.
          </p>
          {error && (
            <div style={{ background: '#ffebee', color: '#c62828', padding: '8px 12px', borderRadius: 6, fontSize: 12.5, marginBottom: 14 }}>
              {error}
            </div>
          )}
          <button
            type="button"
            className="btn-primary"
            disabled={loading}
            onClick={onGoogleLogin}
            style={{ width: '100%', padding: '12px 16px', fontSize: 14.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
          >
            <span>🔐</span>
            <span>{loading ? 'Connecting Google Account...' : 'Continue with Google'}</span>
          </button>
          <p style={{ margin: '14px 0 0', fontSize: 11.5, color: '#878787' }}>
            By continuing, you agree to Flipkart&apos;s Terms of Use and Privacy Policy. New accounts receive ₹500 Welcome Wallet credit!
          </p>
        </div>
      </div>
    </div>
  );
};
