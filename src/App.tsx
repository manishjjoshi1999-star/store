import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  testConnection,
} from './firebase';
import {
  ActivityLog,
  AdminRecord,
  Banner,
  Category,
  Coupon,
  Order,
  Product,
  Review,
  SavedAddress,
  SavedLocation,
  StoreConfig,
  UserProfile,
} from './types';
import {
  buildSeedProducts,
  DEFAULT_STORE_CONFIG,
  SEED_BANNERS,
  SEED_CATEGORIES,
  SEED_COUPONS,
} from './data/seedCatalog';
import {
  adminToggleReviewApproval,
  adminUpdateUser,
  clearLogsFromCloud,
  deleteBannerFromCloud,
  deleteCategoryFromCloud,
  deleteCouponFromCloud,
  deleteProductFromCloud,
  deleteReviewFromCloud,
  ensureUserProfile,
  placeOrderInFirestore,
  saveBannerToCloud,
  saveCategoryToCloud,
  saveCouponToCloud,
  saveProductToCloud,
  saveStoreConfigToCloud,
  seedCatalogToFirestore,
  setAdminPrivilege,
  submitReviewToFirestore,
  subscribePublicCatalog,
  subscribeUserPrivateData,
  syncPreOrderCatalogToFirestore,
  updateOrderStatusInFirestore,
  updateUserProfileFields,
} from './services/firestoreService';
import {
  computeCartSummary,
  DEFAULT_LOCATION,
  expectedDeliveryLabel,
  getProductImages,
} from './utils/format';
import { autoDetectIpLocation } from './services/locationService';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LocationModal } from './components/LocationModal';
import { ProductDetailPage } from './components/ProductDetailPage';
import {
  AuthModal,
  CatalogPage,
  Footer,
  Header,
  HomePage,
  ShareBuyModal,
} from './components/HeaderFooterModals';
import { CartPage, CheckoutPage, WishlistPage } from './components/CartWishlistAndCheckout';
import {
  AccountPage,
  OrdersPage,
  OrderSuccessPage,
  TrackOrderPage,
} from './components/OrdersAndAccountPages';
import { AdminPanel } from './components/AdminPanel';

interface ToastMsg {
  id: number;
  text: string;
  type: 'ok' | 'err';
}

function loadJsonLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const seedProducts = useMemo(() => buildSeedProducts(), []);
  const preOrderSyncedRef = useRef(false);

  // Cloud Public Data
  const [cloudProducts, setCloudProducts] = useState<Product[]>([]);
  const [cloudCategories, setCloudCategories] = useState<Category[]>([]);
  const [cloudBanners, setCloudBanners] = useState<Banner[]>([]);
  const [cloudCoupons, setCloudCoupons] = useState<Coupon[]>([]);
  const [cloudConfig, setCloudConfig] = useState<StoreConfig | null>(null);
  const [cloudReviews, setCloudReviews] = useState<Review[]>([]);

  // Auth & Private Data
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminReviews, setAdminReviews] = useState<Review[]>([]);
  const [adminLogs, setAdminLogs] = useState<ActivityLog[]>([]);
  const [adminList, setAdminList] = useState<AdminRecord[]>([]);

  // Client UI / Guest state
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [searchQuery, setSearchQuery] = useState('');
  const [guestCart, setGuestCart] = useState<Record<string, number>>(() => loadJsonLS('fk_cart_v2', {}));
  const [guestWish, setGuestWish] = useState<string[]>(() => loadJsonLS('fk_wish_v2', ['p1', 'p17', 'p35', 'p53']));
  const [location, setLocation] = useState<SavedLocation>(() => loadJsonLS('fk_loc_v2', DEFAULT_LOCATION));
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [directBuyState, setDirectBuyState] = useState<{ pid: string; qty: number } | null>(null);

  // Modals & Toasts
  const [locModalOpen, setLocModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [sharePid, setSharePid] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const showToast = useCallback((text: string, type: 'ok' | 'err' = 'ok') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // Hash Navigation
  useEffect(() => {
    const onHash = () => {
      setHash(window.location.hash || '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Test Firestore Connection & Subscribe to Public Live Catalog
  useEffect(() => {
    testConnection();
    const unsub = subscribePublicCatalog({
      onProducts: setCloudProducts,
      onCategories: setCloudCategories,
      onBanners: setCloudBanners,
      onCoupons: setCloudCoupons,
      onStoreConfig: setCloudConfig,
      onReviews: setCloudReviews,
    });
    return () => unsub();
  }, []);

  // Auto-detect city & pincode for first-time visitors without a saved location
  useEffect(() => {
    if (localStorage.getItem('fk_loc_v2')) return;
    let cancelled = false;
    autoDetectIpLocation().then((detected) => {
      if (cancelled || !detected) return;
      if (localStorage.getItem('fk_loc_v2')) return;
      setLocation(detected);
      localStorage.setItem('fk_loc_v2', JSON.stringify(detected));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Auth Listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setFirebaseUser(u);
      if (u) {
        const isBoot = u.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() && u.emailVerified;
        let adminDocExists = false;
        if (!isBoot && u.emailVerified) {
          try {
            const snap = await getDoc(doc(db, 'admins', u.uid));
            adminDocExists = snap.exists();
          } catch {
            adminDocExists = false;
          }
        }
        setIsAdmin(Boolean(isBoot || adminDocExists));
        try {
          await ensureUserProfile({
            uid: u.uid,
            displayName: u.displayName,
            email: u.email,
          });
        } catch {
          // handled by ErrorBoundary/logs
        }
      } else {
        setIsAdmin(false);
        setProfile(null);
        setOrders([]);
        setAdminUsers([]);
        setAdminReviews([]);
        setAdminLogs([]);
        setAdminList([]);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Private Data Subscription (only when authReady && firebaseUser)
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    const unsub = subscribeUserPrivateData(firebaseUser.uid, isAdmin, {
      onProfile: (p) => {
        setProfile(p);
        if (p?.savedLocation?.pin) {
          setLocation(p.savedLocation);
          localStorage.setItem('fk_loc_v2', JSON.stringify(p.savedLocation));
        }
      },
      onOrders: (ords) => {
        setOrders([...ords].sort((a, b) => (b.id > a.id ? 1 : -1)));
      },
      onAdminUsers: isAdmin ? setAdminUsers : undefined,
      onAdminReviews: isAdmin ? setAdminReviews : undefined,
      onAdminLogs: isAdmin ? setAdminLogs : undefined,
      onAdminList: isAdmin ? setAdminList : undefined,
    });
    return () => unsub();
  }, [authReady, firebaseUser, isAdmin]);

  // Effective Live Catalog (uses Firestore live docs once seeded, or falls back smoothly before first seed)
  const storeConfig: StoreConfig = useMemo(() => {
    if (!cloudConfig) return DEFAULT_STORE_CONFIG;
    const codCharge = Math.max(349, cloudConfig.codCharge || 349);
    const paymentMethods = (cloudConfig.paymentMethods || DEFAULT_STORE_CONFIG.paymentMethods).map((m) =>
      m.type === 'cod'
        ? {
            ...m,
            fee: Math.max(349, m.fee || 349, codCharge),
            badge: m.badge === 'Pay at Doorstep' ? '₹349 Advance Delivery Charge' : m.badge,
          }
        : m
    );
    const tagline =
      !cloudConfig.tagline || cloudConfig.tagline === 'Explore Plus ✦'
        ? DEFAULT_STORE_CONFIG.tagline
        : cloudConfig.tagline;
    const siteTitle =
      !cloudConfig.siteTitle || cloudConfig.siteTitle.startsWith('Flipkart — Online Shopping')
        ? DEFAULT_STORE_CONFIG.siteTitle
        : cloudConfig.siteTitle;
    return { ...DEFAULT_STORE_CONFIG, ...cloudConfig, tagline, siteTitle, codCharge, paymentMethods };
  }, [cloudConfig]);

  useEffect(() => {
    if (storeConfig.siteTitle) document.title = storeConfig.siteTitle;
  }, [storeConfig.siteTitle]);

  const isSeeded = Boolean(cloudConfig?.seeded);
  const hasLatestCatalogInCloud = useMemo(() => {
    const po1 = cloudProducts.find((p) => p.id === 'po1');
    const po85 = cloudProducts.find((p) => p.id === 'po85');
    const p166 = cloudProducts.find((p) => p.id === 'p166');
    return Boolean(
      po1 &&
        Array.isArray(po1.images) &&
        po1.images.length === 1 &&
        po1.images[0] === '/src/assets/images/preorder_3d_smartwatch_1796686801396.jpg' &&
        po85 &&
        Array.isArray(po85.images) &&
        po85.images.length === 1 &&
        po85.images[0] === '/src/assets/images/game_forza_horizon5_box_1796691595351.jpg' &&
        p166 &&
        Array.isArray(p166.images) &&
        p166.images.length === 4
    );
  }, [cloudProducts]);

  // Auto-sync clean, strictly name-matched product catalog once when Admin opens an older seeded Firestore
  useEffect(() => {
    if (!authReady || !isAdmin || !isSeeded || preOrderSyncedRef.current) return;
    if (cloudProducts.length === 0) return;
    if (hasLatestCatalogInCloud) {
      preOrderSyncedRef.current = true;
      return;
    }
    preOrderSyncedRef.current = true;
    seedCatalogToFirestore(true).catch(() => {});
  }, [authReady, isAdmin, isSeeded, cloudProducts.length, hasLatestCatalogInCloud]);

  const products: Product[] = useMemo(() => {
    if (isSeeded || cloudProducts.length > 0) {
      if (isSeeded && hasLatestCatalogInCloud) {
        return cloudProducts;
      }
      // Show latest 251-item catalog seamlessly alongside any custom cloud products until Admin sync finishes
      const seedIds = new Set(seedProducts.map((sp) => sp.id));
      const customCloud = cloudProducts.filter((cp) => !seedIds.has(cp.id));
      return [...seedProducts, ...customCloud];
    }
    return seedProducts;
  }, [isSeeded, hasLatestCatalogInCloud, cloudProducts, seedProducts]);

  const categories: Category[] = useMemo(() => {
    if (isSeeded || cloudCategories.length > 0) {
      const merged = [...cloudCategories];
      for (const defCat of SEED_CATEGORIES) {
        if (!merged.some((c) => c.id === defCat.id)) {
          merged.push(defCat);
        }
      }
      return merged.sort((a, b) => a.order - b.order);
    }
    return SEED_CATEGORIES;
  }, [isSeeded, cloudCategories]);

  const banners: Banner[] = useMemo(() => {
    if (isSeeded || cloudBanners.length > 0) {
      const hasGameBanner = cloudBanners.some((b) => b.id === 'b0');
      const gameBanner = SEED_BANNERS.find((b) => b.id === 'b0');
      return !hasGameBanner && gameBanner ? [gameBanner, ...cloudBanners] : cloudBanners;
    }
    return SEED_BANNERS;
  }, [isSeeded, cloudBanners]);

  const coupons: Coupon[] = useMemo(() => {
    if (isSeeded || cloudCoupons.length > 0) return cloudCoupons;
    return SEED_COUPONS;
  }, [isSeeded, cloudCoupons]);

  const cloudProductMap = useMemo(() => new Map(cloudProducts.map((p) => [p.id, p])), [cloudProducts]);

  // Effective Cart & Wishlist
  const cartMap: Record<string, number> = useMemo(
    () => (firebaseUser && profile ? profile.cart || {} : guestCart),
    [firebaseUser, profile, guestCart]
  );
  const wishArr: string[] = useMemo(
    () => (firebaseUser && profile ? profile.wish || [] : guestWish),
    [firebaseUser, profile, guestWish]
  );
  const wishSet = useMemo(() => new Set(wishArr), [wishArr]);

  const cartItems = useMemo(() => {
    const out: Array<{ product: Product; qty: number }> = [];
    for (const [pid, qty] of Object.entries(cartMap)) {
      const p = products.find((item) => item.id === pid);
      if (p && qty > 0) out.push({ product: p, qty });
    }
    return out;
  }, [cartMap, products]);

  const cartCount = useMemo(() => Object.values(cartMap).reduce((s, q) => s + q, 0), [cartMap]);

  // Direct Shareable Buy Link (#/buy/:pid?qty=...&coupon=...)
  useEffect(() => {
    if (hash.startsWith('#/buy/')) {
      const rest = hash.slice(6);
      const [pidPart, qsPart] = rest.split('?');
      const params = new URLSearchParams(qsPart || '');
      const qty = Math.max(1, Math.min(10, Number(params.get('qty') || 1)));
      const cp = (params.get('coupon') || '').toUpperCase();
      setDirectBuyState({ pid: pidPart, qty });
      if (cp) setAppliedCoupon(cp);
    }
  }, [hash]);

  // Actions
  const handleGoogleLogin = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setAuthModalOpen(false);
      showToast('Signed in with Google!', 'ok');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    showToast('Signed out', 'ok');
    if (hash.startsWith('#/admin')) window.location.hash = '#/';
  };

  const handleSelectLocation = async (loc: SavedLocation) => {
    setLocation(loc);
    localStorage.setItem('fk_loc_v2', JSON.stringify(loc));
    showToast(`Delivery location updated: ${loc.city} (${loc.pin})`, 'ok');
    if (firebaseUser) {
      await updateUserProfileFields(firebaseUser.uid, {
        savedLocation: loc,
        defaultPin: loc.pin,
      });
    }
  };

  const persistCart = async (next: Record<string, number>) => {
    setGuestCart(next);
    localStorage.setItem('fk_cart_v2', JSON.stringify(next));
    if (firebaseUser) {
      await updateUserProfileFields(firebaseUser.uid, { cart: next });
    }
  };

  const handleAddToCart = async (pid: string, qty = 1) => {
    const next = { ...cartMap, [pid]: (cartMap[pid] || 0) + qty };
    await persistCart(next);
    showToast('Added to cart!', 'ok');
  };

  const handleUpdateCartQty = async (pid: string, qty: number) => {
    const next = { ...cartMap };
    if (qty <= 0) delete next[pid];
    else next[pid] = qty;
    await persistCart(next);
  };

  const handleRemoveCartItem = async (pid: string) => {
    const next = { ...cartMap };
    delete next[pid];
    await persistCart(next);
    showToast('Removed from cart', 'ok');
  };

  const handleToggleWish = async (pid: string) => {
    const next = wishSet.has(pid) ? wishArr.filter((id) => id !== pid) : [...wishArr, pid];
    setGuestWish(next);
    localStorage.setItem('fk_wish_v2', JSON.stringify(next));
    showToast(wishSet.has(pid) ? 'Removed from Wishlist' : 'Saved to Wishlist', 'ok');
    if (firebaseUser) {
      await updateUserProfileFields(firebaseUser.uid, { wish: next });
    }
  };

  const handleBuyNow = (pid: string, qty: number) => {
    setDirectBuyState({ pid, qty });
    window.location.hash = `#/buy/${pid}?qty=${qty}`;
  };

  const handlePlaceOrder = async (payload: {
    address: Order['address'];
    paymentMethod: string;
    paymentDetail: string;
    paymentProofUrl: string;
    paymentMeta: Order['paymentMeta'];
    couponCode: string;
    useWallet: boolean;
    methodFee: number;
  }): Promise<string> => {
    if (!firebaseUser) throw new Error('Please sign in first.');
    const activeItems =
      hash.startsWith('#/buy/') && directBuyState
        ? (() => {
            const p = products.find((x) => x.id === directBuyState.pid);
            return p ? [{ product: p, qty: directBuyState.qty }] : [];
          })()
        : cartItems;

    if (activeItems.length === 0) throw new Error('Your checkout bag is empty.');

    const cp = coupons.find((c) => c.active && c.code.toUpperCase() === payload.couponCode.toUpperCase()) || null;
    const summary = computeCartSummary(
      activeItems,
      storeConfig,
      cp,
      payload.methodFee,
      payload.useWallet,
      profile?.wallet || 0
    );

    const orderId = 'OD' + Date.now().toString().slice(-8);
    const expectedDate = expectedDeliveryLabel(location.etaDays);

    await placeOrderInFirestore(
      {
        id: orderId,
        userId: firebaseUser.uid,
        userEmail: firebaseUser.email || '',
        expectedDate,
        status: 'Pending Verification',
        paymentMethod: payload.paymentMethod,
        paymentDetail: payload.paymentDetail,
        paymentProofUrl: payload.paymentProofUrl,
        paymentMeta: payload.paymentMeta,
        couponCode: payload.couponCode,
        discount: summary.couponDiscount,
        deliveryFee: summary.deliveryFee,
        gatewayFee: summary.gatewayFee,
        codFee: payload.methodFee,
        walletUsed: summary.walletUsed,
        total: summary.finalTotal,
        address: payload.address,
        timeline: [
          {
            status: 'Pending Verification',
            ts: new Date().toISOString(),
            note: `Payment proof uploaded via ${payload.paymentMethod} (UTR: ${payload.paymentMeta?.utrNumber || 'N/A'}). Awaiting Admin verification.`,
          },
        ],
        items: activeItems.map(({ product, qty }) => ({
          pid: product.id,
          qty,
          snap: {
            name: product.name,
            cat: product.cat,
            brand: product.brand,
            price: product.price,
            mrp: product.mrp,
            img: getProductImages(product)[0],
          },
        })),
      },
      profile?.wallet || 0,
      cloudProductMap
    );

    setDirectBuyState(null);
    setAppliedCoupon('');
    setGuestCart({});
    localStorage.setItem('fk_cart_v2', '{}');
    showToast(`Order #${orderId} submitted for Admin verification!`, 'ok');
    return orderId;
  };

  // Route Parsing
  const renderMainContent = () => {
    if (storeConfig.maintenance && !isAdmin && !hash.startsWith('#/admin')) {
      return (
        <div className="page-wrap">
          <div className="empty-state" style={{ maxWidth: 560, margin: '40px auto' }}>
            <div className="empty-ico">🛠️</div>
            <h2>Scheduled Store Maintenance</h2>
            <p style={{ color: '#666', marginBottom: 18 }}>
              We are updating our catalog and payment systems. Please check back shortly!
            </p>
            <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
              Refresh Store
            </button>
          </div>
        </div>
      );
    }

    if (hash.startsWith('#/admin')) {
      return (
        <AdminPanel
          isSignedIn={Boolean(firebaseUser)}
          isAdmin={isAdmin}
          userEmail={firebaseUser?.email || undefined}
          products={products}
          categories={categories}
          banners={banners}
          coupons={coupons}
          storeConfig={storeConfig}
          orders={orders}
          users={adminUsers}
          reviews={adminReviews}
          logs={adminLogs}
          adminList={adminList}
          onOpenAuth={() => setAuthModalOpen(true)}
          onSeedCatalog={seedCatalogToFirestore}
          onSyncPreOrders={syncPreOrderCatalogToFirestore}
          onSaveProduct={saveProductToCloud}
          onDeleteProduct={deleteProductFromCloud}
          onSaveStoreConfig={saveStoreConfigToCloud}
          onSaveCategory={saveCategoryToCloud}
          onDeleteCategory={deleteCategoryFromCloud}
          onSaveBanner={saveBannerToCloud}
          onDeleteBanner={deleteBannerFromCloud}
          onSaveCoupon={saveCouponToCloud}
          onDeleteCoupon={deleteCouponFromCloud}
          onUpdateOrderStatus={updateOrderStatusInFirestore}
          onAdminUpdateUser={adminUpdateUser}
          onSetAdminPrivilege={setAdminPrivilege}
          onToggleReviewApproval={adminToggleReviewApproval}
          onDeleteReview={deleteReviewFromCloud}
          onClearLogs={() => clearLogsFromCloud(adminLogs)}
          onToast={showToast}
        />
      );
    }

    if (hash.startsWith('#/p/')) {
      const pid = hash.slice(4).split('?')[0];
      const prod = products.find((p) => p.id === pid);
      if (!prod) {
        return (
          <div className="page-wrap">
            <div className="empty-state">
              <div className="empty-ico">📦</div>
              <h2>Product Not Found</h2>
              <a href="#/" className="btn-primary">Back to Home</a>
            </div>
          </div>
        );
      }
      return (
        <ProductDetailPage
          product={prod}
          allProducts={products}
          reviews={cloudReviews}
          coupons={coupons}
          storeConfig={storeConfig}
          location={location}
          wished={wishSet.has(prod.id)}
          isSignedIn={Boolean(firebaseUser)}
          userName={profile?.name || firebaseUser?.displayName || undefined}
          onSelectLocation={handleSelectLocation}
          onOpenLocationModal={() => setLocModalOpen(true)}
          onToggleWish={handleToggleWish}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onShare={(id) => setSharePid(id)}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
          onSubmitReview={async (id, rating, text) => {
            if (!firebaseUser) return;
            await submitReviewToFirestore({
              id: 'rev_' + Date.now(),
              pid: id,
              userId: firebaseUser.uid,
              userName: profile?.name || firebaseUser.displayName || 'Verified Buyer',
              rating,
              text,
              date: new Date().toLocaleDateString('en-IN'),
              approved: false,
            });
          }}
          onOpenAuth={() => setAuthModalOpen(true)}
        />
      );
    }

    if (hash.startsWith('#/buy/') || hash === '#/checkout') {
      const isDirect = hash.startsWith('#/buy/');
      const checkoutItems =
        isDirect && directBuyState
          ? (() => {
              const p = products.find((x) => x.id === directBuyState.pid);
              return p ? [{ product: p, qty: directBuyState.qty }] : [];
            })()
          : cartItems;

      return (
        <CheckoutPage
          items={checkoutItems}
          isDirectBuy={isDirect}
          storeConfig={storeConfig}
          coupons={coupons}
          appliedCouponCode={appliedCoupon}
          location={location}
          isSignedIn={Boolean(firebaseUser)}
          profile={profile}
          onApplyCoupon={setAppliedCoupon}
          onOpenAuth={() => setAuthModalOpen(true)}
          onSaveAddress={async (addr: SavedAddress) => {
            if (!firebaseUser || !profile) return;
            const prev = profile.addresses || [];
            const exists = prev.some((a) => a.pin === addr.pin && a.line === addr.line);
            if (!exists) {
              await updateUserProfileFields(firebaseUser.uid, {
                addresses: [addr, ...prev].slice(0, 6),
              });
            }
          }}
          onPlaceOrder={handlePlaceOrder}
        />
      );
    }

    if (hash === '#/cart') {
      return (
        <CartPage
          items={cartItems}
          coupons={coupons}
          storeConfig={storeConfig}
          location={location}
          appliedCouponCode={appliedCoupon}
          onApplyCoupon={setAppliedCoupon}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
          onProceedCheckout={() => {
            setDirectBuyState(null);
            window.location.hash = '#/checkout';
          }}
        />
      );
    }

    if (hash === '#/wishlist') {
      return (
        <WishlistPage
          products={products}
          wishSet={wishSet}
          location={location}
          onToggleWish={handleToggleWish}
          onShare={(id) => setSharePid(id)}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
        />
      );
    }

    if (hash.startsWith('#/done/')) {
      const oid = hash.slice(7);
      return <OrderSuccessPage order={orders.find((o) => o.id === oid)} />;
    }

    if (hash === '#/orders') {
      return (
        <OrdersPage
          orders={orders}
          storeConfig={storeConfig}
          isSignedIn={Boolean(firebaseUser)}
          onOpenAuth={() => setAuthModalOpen(true)}
          onCancelOrder={async (o) => {
            await updateOrderStatusInFirestore(o, 'Cancelled', 'Cancelled by customer');
            showToast(`Order #${o.id} cancelled`, 'ok');
          }}
        />
      );
    }

    if (hash.startsWith('#/track/')) {
      const oid = hash.slice(8);
      return (
        <TrackOrderPage
          order={orders.find((o) => o.id === oid)}
          onCancelOrder={async (o) => {
            await updateOrderStatusInFirestore(o, 'Cancelled', 'Cancelled by customer');
            showToast(`Order #${o.id} cancelled`, 'ok');
          }}
        />
      );
    }

    if (hash === '#/account') {
      return (
        <AccountPage
          isSignedIn={Boolean(firebaseUser)}
          isAdmin={isAdmin}
          profile={profile}
          location={location}
          ordersCount={orders.length}
          onOpenAuth={() => setAuthModalOpen(true)}
          onSignOut={handleSignOut}
          onOpenLocation={() => setLocModalOpen(true)}
          onSaveProfile={async (fields) => {
            if (!firebaseUser) return;
            await updateUserProfileFields(firebaseUser.uid, fields);
            showToast('Profile updated!', 'ok');
          }}
          onRemoveAddress={async (id) => {
            if (!firebaseUser || !profile) return;
            const next = (profile.addresses || []).filter((a) => a.id !== id);
            await updateUserProfileFields(firebaseUser.uid, { addresses: next });
            showToast('Address removed', 'ok');
          }}
        />
      );
    }

    if (hash === '#/trending') {
      return (
        <CatalogPage
          mode="trending"
          categories={categories}
          products={products}
          wishSet={wishSet}
          location={location}
          onToggleWish={handleToggleWish}
          onShare={(id) => setSharePid(id)}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
        />
      );
    }

    if (hash.startsWith('#/c/')) {
      const catId = hash.slice(4).split('?')[0];
      return (
        <CatalogPage
          mode="category"
          categoryId={catId}
          categories={categories}
          products={products}
          wishSet={wishSet}
          location={location}
          onToggleWish={handleToggleWish}
          onShare={(id) => setSharePid(id)}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
        />
      );
    }

    if (hash.startsWith('#/search')) {
      const qs = new URLSearchParams(hash.split('?')[1] || '');
      const q = qs.get('q') || searchQuery;
      return (
        <CatalogPage
          mode="search"
          searchQuery={q}
          categories={categories}
          products={products}
          wishSet={wishSet}
          location={location}
          onToggleWish={handleToggleWish}
          onShare={(id) => setSharePid(id)}
          onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
        />
      );
    }

    return (
      <HomePage
        storeConfig={storeConfig}
        banners={banners}
        categories={categories}
        products={products}
        wishSet={wishSet}
        location={location}
        onToggleWish={handleToggleWish}
        onShare={(id) => setSharePid(id)}
        onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
      />
    );
  };

  return (
    <ErrorBoundary>
      <Header
        storeConfig={storeConfig}
        categories={categories}
        products={products}
        location={location}
        activeRoute={hash}
        searchQuery={searchQuery}
        cartCount={cartCount}
        isSignedIn={Boolean(firebaseUser)}
        isAdmin={isAdmin}
        userName={profile?.name || firebaseUser?.displayName || undefined}
        userEmail={firebaseUser?.email || undefined}
        profile={profile}
        onSearchChange={setSearchQuery}
        onSearchSubmit={(q) => {
          window.location.hash = `#/search?q=${encodeURIComponent(q.trim())}`;
        }}
        onOpenLocation={() => setLocModalOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        onOpenProduct={(id) => (window.location.hash = `#/p/${id}`)}
      />

      {renderMainContent()}

      <Footer storeConfig={storeConfig} isAdmin={isAdmin} />

      <LocationModal
        open={locModalOpen}
        currentLocation={location}
        savedAddresses={profile?.addresses || []}
        onClose={() => setLocModalOpen(false)}
        onSelectLocation={handleSelectLocation}
      />

      <ShareBuyModal
        product={products.find((p) => p.id === sharePid) || null}
        coupons={coupons}
        onClose={() => setSharePid(null)}
        onToast={showToast}
      />

      <AuthModal
        open={authModalOpen}
        loading={authLoading}
        error={authError}
        onClose={() => setAuthModalOpen(false)}
        onGoogleLogin={handleGoogleLogin}
      />

      <div className="toast-root">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ErrorBoundary>
  );
}
