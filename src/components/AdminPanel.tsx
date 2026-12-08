import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CreditCard,
  Plus,
  QrCode,
  RefreshCw,
  Save,
  Shield,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ActivityLog,
  AdminRecord,
  Banner,
  Category,
  Coupon,
  Order,
  PaymentMethodConfig,
  Product,
  Review,
  StoreConfig,
  UserProfile,
} from '../types';
import { BOOTSTRAPPED_ADMIN_EMAIL } from '../firebase';
import { compressQrCodeImage, formatINR, getProductImages } from '../utils/format';

type AdminTab =
  | 'dashboard'
  | 'products'
  | 'payments'
  | 'orders'
  | 'categories'
  | 'banners'
  | 'coupons'
  | 'users'
  | 'reviews'
  | 'settings'
  | 'logs';

interface AdminPanelProps {
  isSignedIn: boolean;
  isAdmin: boolean;
  userEmail?: string;
  products: Product[];
  categories: Category[];
  banners: Banner[];
  coupons: Coupon[];
  storeConfig: StoreConfig;
  orders: Order[];
  users: UserProfile[];
  reviews: Review[];
  logs: ActivityLog[];
  adminList: AdminRecord[];
  onOpenAuth: () => void;
  onSeedCatalog: (force?: boolean) => Promise<number>;
  onSyncPreOrders: () => Promise<number>;
  onSaveProduct: (p: Product) => Promise<void>;
  onDeleteProduct: (pid: string) => Promise<void>;
  onSaveStoreConfig: (cfg: StoreConfig) => Promise<void>;
  onSaveCategory: (c: Category) => Promise<void>;
  onDeleteCategory: (cid: string) => Promise<void>;
  onSaveBanner: (b: Banner) => Promise<void>;
  onDeleteBanner: (bid: string) => Promise<void>;
  onSaveCoupon: (cp: Coupon) => Promise<void>;
  onDeleteCoupon: (cpid: string) => Promise<void>;
  onUpdateOrderStatus: (order: Order, status: Order['status'], note: string) => Promise<void>;
  onAdminUpdateUser: (uid: string, fields: Partial<Pick<UserProfile, 'wallet' | 'blocked' | 'role' | 'name'>>) => Promise<void>;
  onSetAdminPrivilege: (uid: string, email: string, grant: boolean) => Promise<void>;
  onToggleReviewApproval: (rid: string, approved: boolean) => Promise<void>;
  onDeleteReview: (rid: string) => Promise<void>;
  onClearLogs: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isSignedIn,
  isAdmin,
  userEmail,
  products,
  categories,
  banners,
  coupons,
  storeConfig,
  orders,
  users,
  reviews,
  logs,
  adminList,
  onOpenAuth,
  onSeedCatalog,
  onSyncPreOrders,
  onSaveProduct,
  onDeleteProduct,
  onSaveStoreConfig,
  onSaveCategory,
  onDeleteCategory,
  onSaveBanner,
  onDeleteBanner,
  onSaveCoupon,
  onDeleteCoupon,
  onUpdateOrderStatus,
  onAdminUpdateUser,
  onSetAdminPrivilege,
  onToggleReviewApproval,
  onDeleteReview,
  onClearLogs,
  onToast,
}) => {
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [seeding, setSeeding] = useState(false);

  // Products filters & editor
  const [prodSearch, setProdSearch] = useState('');
  const [prodCat, setProdCat] = useState('ALL');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newImgUrl, setNewImgUrl] = useState('');
  const [savingProd, setSavingProd] = useState(false);

  // Draft StoreConfig for live Payments & Store Settings
  const [cfgDraft, setCfgDraft] = useState<StoreConfig>(storeConfig);
  const [savingCfg, setSavingCfg] = useState(false);

  // New Payment Method inputs
  const [pmName, setPmName] = useState('');
  const [pmType, setPmType] = useState<PaymentMethodConfig['type']>('custom');
  const [pmBadge, setPmBadge] = useState('');
  const [pmFee, setPmFee] = useState('0');
  const [pmInstr, setPmInstr] = useState('');
  const [pmUpiVpa, setPmUpiVpa] = useState('');
  const [pmAccountLabel, setPmAccountLabel] = useState('');
  const [pmQrUrl, setPmQrUrl] = useState('');

  // New UPI & Bank inputs
  const [newUpiVpa, setNewUpiVpa] = useState('');
  const [newUpiLabel, setNewUpiLabel] = useState('');
  const [newUpiQr, setNewUpiQr] = useState('');
  const [newBankName, setNewBankName] = useState('');

  // Order filter & proof modal
  const [ordStatusFilter, setOrdStatusFilter] = useState('ALL');
  const [inspectingOrder, setInspectingOrder] = useState<Order | null>(null);

  // New Category / Banner / Coupon drafts
  const [catLabel, setCatLabel] = useState('');
  const [catIdInput, setCatIdInput] = useState('');
  const [banHeadline, setBanHeadline] = useState('');
  const [banSub, setBanSub] = useState('');
  const [banImg, setBanImg] = useState('/img/banner1.jpg');
  const [banLink, setBanLink] = useState('#/trending');
  const [cpCode, setCpCode] = useState('');
  const [cpType, setCpType] = useState<'percent' | 'flat'>('flat');
  const [cpValue, setCpValue] = useState('250');
  const [cpMin, setCpMin] = useState('999');

  useEffect(() => {
    setCfgDraft(storeConfig);
  }, [storeConfig]);

  // Auto-seed catalog once on first admin login if not yet seeded in Firestore
  useEffect(() => {
    if (isAdmin && !storeConfig.seeded && !seeding) {
      setSeeding(true);
      onSeedCatalog(false)
        .then((count) => {
          if (count > 0) onToast(`Published ${count} live products & payment config to Cloud!`, 'ok');
        })
        .catch(() => {})
        .finally(() => setSeeding(false));
    }
  }, [isAdmin, storeConfig.seeded, seeding, onSeedCatalog, onToast]);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (prodCat !== 'ALL' && p.cat !== prodCat) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
    });
  }, [products, prodSearch, prodCat]);

  const pendingOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'Pending Verification').length,
    [orders]
  );

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + (o.total || 0), 0),
    [orders]
  );

  if (!isSignedIn || !isAdmin) {
    return (
      <div className="page-wrap">
        <div className="empty-state" style={{ maxWidth: 520, margin: '28px auto' }}>
          <div className="empty-ico">🛍️</div>
          <h2 style={{ margin: '0 0 8px' }}>Page Not Found</h2>
          <p style={{ color: '#666', marginBottom: 18 }}>
            The page you are looking for is unavailable or moved.
          </p>
          <a href="#/" className="btn-primary">Continue Shopping</a>
        </div>
      </div>
    );
  }

  const handleSaveConfig = async (nextCfg: StoreConfig) => {
    setSavingCfg(true);
    try {
      await onSaveStoreConfig(nextCfg);
      onToast('Live store & payment settings published to ALL users!', 'ok');
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'Failed to save config', 'err');
    } finally {
      setSavingCfg(false);
    }
  };

  const openNewProductModal = () => {
    setEditingProduct({
      id: 'p_' + Date.now(),
      name: '',
      cat: 'mobiles',
      brand: '',
      price: 999,
      mrp: 1999,
      rating: 4.6,
      ratings: 120,
      sold: 25,
      trend: 92,
      img: '/img/prod_earbuds.jpg',
      images: ['/img/prod_earbuds.jpg', '/src/assets/images/earbuds_open_case_1796590958240.jpg'],
      viral: true,
      stock: 50,
      active: true,
      desc: '',
      highlights: ['100% Genuine Brand Warranty', 'Express Delivery Across India'],
      deliveryDays: 2,
    });
    setNewImgUrl('');
  };

  const handleSaveEditedProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (!editingProduct.name.trim() || !editingProduct.brand.trim()) {
      onToast('Product name and brand are required.', 'err');
      return;
    }
    const cleanImgs = (editingProduct.images || []).map((u) => u.trim()).filter(Boolean);
    if (cleanImgs.length === 0) {
      onToast('Please add at least one valid product image URL.', 'err');
      return;
    }
    setSavingProd(true);
    try {
      await onSaveProduct({
        ...editingProduct,
        img: cleanImgs[0],
        images: cleanImgs,
      });
      setEditingProduct(null);
      onToast('Product published live to all users!', 'ok');
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'Failed to save product', 'err');
    } finally {
      setSavingProd(false);
    }
  };

  return (
    <div className="page-wrap">
      {/* Top Cloud Status Strip */}
      <div className="express-banner" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge-mode live">LIVE CLOUD SYNC ACTIVE</span>
          <span style={{ fontSize: 13 }}>
            Logged in as Admin: <strong>{userEmail}</strong> · Any change here updates all customer sessions in real time.
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-outline btn-sm"
            disabled={seeding}
            onClick={async () => {
              setSeeding(true);
              try {
                const count = await onSyncPreOrders();
                onToast(`Published ${count} Pre-Order 3D & Gaming drops (₹499–₹1,899) to Cloud!`, 'ok');
              } finally {
                setSeeding(false);
              }
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, borderColor: '#c4b5fd', color: '#6d28d9' }}
          >
            <RefreshCw size={13} /> {seeding ? 'Syncing...' : 'Sync Pre-Orders & Gaming (₹499–₹1,899)'}
          </button>
          <button
            type="button"
            className="btn-outline btn-sm"
            disabled={seeding}
            onClick={async () => {
              setSeeding(true);
              try {
                const count = await onSeedCatalog(true);
                onToast(`Synced ${count} catalog products & defaults to Firestore!`, 'ok');
              } finally {
                setSeeding(false);
              }
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <RefreshCw size={13} /> {seeding ? 'Syncing...' : 'Sync / Reset Seed Catalog'}
          </button>
          <a href="#/" className="btn-primary btn-sm">View Live Storefront</a>
        </div>
      </div>

      <div className="admin-shell">
        <aside className="admin-side">
          <div className="admin-side-hd">
            <div style={{ fontWeight: 800, fontSize: 15 }}>Admin Control</div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1' }}>100% Live Cloud Database</div>
          </div>
          <div className="admin-side-tabs">
            {(
              [
                ['dashboard', 'Dashboard', ''],
                ['products', 'Products & Images', String(products.length)],
                ['payments', 'Payment System', String(storeConfig.paymentMethods.filter((m) => m.enabled).length)],
                ['orders', 'Orders & Proof Verify', pendingOrdersCount > 0 ? `${pendingOrdersCount} NEW` : String(orders.length)],
                ['categories', 'Categories', String(categories.length)],
                ['banners', 'Banners & Home', String(banners.length)],
                ['coupons', 'Promo Coupons', String(coupons.length)],
                ['users', 'Users & Admins', String(users.length)],
                ['reviews', 'Reviews', String(reviews.length)],
                ['settings', 'Store, SEO & Maint.', storeConfig.maintenance ? 'ON' : 'LIVE'],
                ['logs', 'Activity Logs', String(logs.length)],
              ] as Array<[AdminTab, string, string]>
            ).map(([k, lbl, badge]) => (
              <button
                key={k}
                type="button"
                className={`admin-tab-btn ${tab === k ? 'active' : ''}`}
                onClick={() => setTab(k)}
              >
                <span>{lbl}</span>
                {badge && (
                  <span style={{ fontSize: 11, background: k === 'orders' && pendingOrdersCount > 0 ? '#fff3e0' : '#eef4ff', color: k === 'orders' && pendingOrdersCount > 0 ? '#e65100' : '#2874f0', padding: '1px 7px', borderRadius: 999, fontWeight: 700 }}>
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        <main className="admin-pane">
          {/* ================= DASHBOARD ================= */}
          {tab === 'dashboard' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Live Store Overview</h2>
              <div className="stat-4">
                <div className="stat-card">
                  <div className="stat-lbl">Gross Revenue</div>
                  <div className="stat-val" style={{ color: '#388e3c' }}>{formatINR(totalRevenue)}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-lbl">Total Orders</div>
                  <div className="stat-val">{orders.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-lbl">Live Products</div>
                  <div className="stat-val">{products.filter((p) => p.active).length} / {products.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-lbl">Registered Users</div>
                  <div className="stat-val">{users.length}</div>
                </div>
              </div>

              <div className="form-2col">
                <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <strong>Active Payment Gateways</strong>
                    <button type="button" className="btn-outline btn-sm" onClick={() => setTab('payments')}>Manage Payments</button>
                  </div>
                  <div style={{ fontSize: 13, color: '#555', marginBottom: 8 }}>
                    Provider: <strong>{storeConfig.payProvider}</strong> · Mode: <span className={`badge-mode ${storeConfig.payMode}`}>{storeConfig.payMode}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {storeConfig.paymentMethods.filter((m) => m.enabled).map((m) => (
                      <span key={m.id} className="upi-chip" style={{ margin: 0 }}>{m.name}</span>
                    ))}
                  </div>
                </div>

                <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <strong>Quick Actions</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button type="button" className="btn-primary btn-sm" onClick={() => { setTab('products'); openNewProductModal(); }}>+ Add Product</button>
                    <button type="button" className="btn-outline btn-sm" onClick={() => setTab('payments')}>Configure UPI / COD / Gateways</button>
                    <button
                      type="button"
                      className="btn-outline btn-sm"
                      style={pendingOrdersCount > 0 ? { borderColor: '#f59e0b', color: '#b45309', background: '#fff8e1', fontWeight: 700 } : undefined}
                      onClick={() => {
                        setTab('orders');
                        if (pendingOrdersCount > 0) setOrdStatusFilter('Pending Verification');
                      }}
                    >
                      Verify Orders ({pendingOrdersCount} Pending / {orders.length} Total)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= PRODUCTS & MULTI-IMAGES ================= */}
          {tab === 'products' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>Products &amp; Multi-Image Catalog ({filteredProducts.length})</h2>
                <button type="button" className="btn-primary" onClick={openNewProductModal} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Plus size={16} /> Add New Product
                </button>
              </div>

              <div className="form-2col" style={{ marginBottom: 14 }}>
                <input
                  className="inp"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  placeholder="Filter by product name, brand, or ID..."
                />
                <select className="sel" value={prodCat} onChange={(e) => setProdCat(e.target.value)}>
                  <option value="ALL">All Categories</option>
                  {categories.filter((c) => c.id !== 'for-you').map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Photos</th>
                      <th>Price (₹)</th>
                      <th>MRP (₹)</th>
                      <th>Stock</th>
                      <th>Active / Viral</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.slice(0, 120).map((p) => {
                      const imgs = getProductImages(p);
                      return (
                        <tr key={p.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, maxWidth: 260 }}>
                              <img src={imgs[0]} alt={p.name} className="adm-thumb" referrerPolicy="no-referrer" />
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                                <div style={{ fontSize: 11, color: '#666' }}>{p.brand} · {p.cat}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span style={{ fontWeight: 700, color: '#2874f0' }}>{imgs.length} imgs</span>
                          </td>
                          <td>
                            <input
                              className="adm-inp"
                              type="number"
                              style={{ width: 82 }}
                              defaultValue={p.price}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (!Number.isNaN(val) && val !== p.price) {
                                  onSaveProduct({ ...p, price: val }).then(() => onToast(`Updated price of ${p.name}`, 'ok'));
                                }
                              }}
                            />
                          </td>
                          <td>
                            <input
                              className="adm-inp"
                              type="number"
                              style={{ width: 82 }}
                              defaultValue={p.mrp}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (!Number.isNaN(val) && val !== p.mrp) {
                                  onSaveProduct({ ...p, mrp: val }).then(() => onToast(`Updated MRP of ${p.name}`, 'ok'));
                                }
                              }}
                            />
                          </td>
                          <td>
                            <input
                              className="adm-inp"
                              type="number"
                              style={{ width: 64 }}
                              defaultValue={p.stock}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (!Number.isNaN(val) && val !== p.stock) {
                                  onSaveProduct({ ...p, stock: val }).then(() => onToast(`Updated stock of ${p.name}`, 'ok'));
                                }
                              }}
                            />
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5 }}>
                                <input
                                  type="checkbox"
                                  checked={p.active}
                                  onChange={(e) => onSaveProduct({ ...p, active: e.target.checked })}
                                />
                                Live
                              </label>
                              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5 }}>
                                <input
                                  type="checkbox"
                                  checked={p.viral}
                                  onChange={(e) => onSaveProduct({ ...p, viral: e.target.checked })}
                                />
                                Viral
                              </label>
                            </div>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button type="button" className="btn-outline btn-sm" onClick={() => { setEditingProduct({ ...p, images: imgs }); setNewImgUrl(''); }}>
                                Edit / Images
                              </button>
                              <button
                                type="button"
                                className="btn-outline btn-sm"
                                style={{ color: '#c62828' }}
                                onClick={() => onDeleteProduct(p.id).then(() => onToast('Product removed live', 'ok'))}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= FULL PAYMENT SYSTEM CONTROL ================= */}
          {tab === 'payments' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <CreditCard size={20} color="#2874f0" /> Full Payment System Control
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: 12.5, color: '#666' }}>
                    Add, edit, toggle, or remove checkout payment methods, merchant UPI handles, banks, and fees for all users.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-cta"
                  disabled={savingCfg}
                  onClick={() => handleSaveConfig(cfgDraft)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <Save size={15} /> {savingCfg ? 'Publishing...' : 'Publish Payment Changes Live'}
                </button>
              </div>

              {/* Gateway & Fee Rules */}
              <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14, marginBottom: 16, background: '#fafbfd' }}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Gateway, Fees &amp; Order Limits</div>
                <div className="form-2col">
                  <div className="field">
                    <label>Payment Gateway Provider Name</label>
                    <input className="inp" value={cfgDraft.payProvider} onChange={(e) => setCfgDraft({ ...cfgDraft, payProvider: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Environment Mode</label>
                    <select className="sel" value={cfgDraft.payMode} onChange={(e) => setCfgDraft({ ...cfgDraft, payMode: e.target.value as 'test' | 'live' })}>
                      <option value="live">LIVE (Production Checkout)</option>
                      <option value="test">TEST (Sandbox Checkout)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Gateway Fee (%)</label>
                    <input className="inp" type="number" step="0.1" value={cfgDraft.gatewayFeePct} onChange={(e) => setCfgDraft({ ...cfgDraft, gatewayFeePct: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="field">
                    <label>COD Advance Delivery Charge (₹ — min ₹349 enforced)</label>
                    <input className="inp" type="number" min={349} value={cfgDraft.codCharge} onChange={(e) => setCfgDraft({ ...cfgDraft, codCharge: Math.max(349, Number(e.target.value) || 349) })} />
                  </div>
                  <div className="field">
                    <label>Free Delivery Above (₹)</label>
                    <input className="inp" type="number" value={cfgDraft.freeThreshold} onChange={(e) => setCfgDraft({ ...cfgDraft, freeThreshold: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="field">
                    <label>Standard Delivery Fee (₹)</label>
                    <input className="inp" type="number" value={cfgDraft.deliveryFee} onChange={(e) => setCfgDraft({ ...cfgDraft, deliveryFee: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="field">
                    <label>Minimum Order Amount (₹)</label>
                    <input className="inp" type="number" value={cfgDraft.minOrder} onChange={(e) => setCfgDraft({ ...cfgDraft, minOrder: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="field">
                    <label>Maximum Order Amount (₹)</label>
                    <input className="inp" type="number" value={cfgDraft.maxOrder} onChange={(e) => setCfgDraft({ ...cfgDraft, maxOrder: Number(e.target.value) || 1 })} />
                  </div>
                </div>
              </div>

              {/* Payment Methods CRUD */}
              <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700 }}>
                    Checkout Payment Methods ({cfgDraft.paymentMethods.length})
                  </div>
                  <span style={{ fontSize: 11.5, color: '#64748b' }}>
                    Upload a custom QR image per method or leave blank for auto-generated live scannable UPI QR.
                  </span>
                </div>
                <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
                  {cfgDraft.paymentMethods.map((m, idx) => (
                    <div key={m.id} style={{ border: '1px solid #d8e2f3', borderRadius: 8, padding: 12, background: m.enabled ? '#fff' : '#f8f9fb' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.85fr 1fr 0.55fr auto auto', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                        <input
                          className="adm-inp"
                          value={m.name}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, name: e.target.value };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                          placeholder="Method Name"
                        />
                        <select
                          className="adm-inp"
                          value={m.type}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, type: e.target.value as PaymentMethodConfig['type'] };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                        >
                          <option value="upi">UPI</option>
                          <option value="card">Card</option>
                          <option value="netbanking">Net Banking</option>
                          <option value="cod">COD</option>
                          <option value="wallet">Wallet</option>
                          <option value="custom">Custom</option>
                        </select>
                        <input
                          className="adm-inp"
                          value={m.badge}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, badge: e.target.value };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                          placeholder="Badge (e.g. Instant)"
                        />
                        <input
                          className="adm-inp"
                          type="number"
                          value={m.fee}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, fee: Number(e.target.value) || 0 };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                          title="Extra Fee (₹)"
                        />
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700 }}>
                          <input
                            type="checkbox"
                            checked={m.enabled}
                            onChange={(e) => {
                              const next = [...cfgDraft.paymentMethods];
                              next[idx] = { ...m, enabled: e.target.checked };
                              setCfgDraft({ ...cfgDraft, paymentMethods: next });
                            }}
                          />
                          Active
                        </label>
                        <div style={{ display: 'inline-flex', gap: 4 }}>
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            disabled={idx === 0}
                            title="Move Up"
                            onClick={() => {
                              if (idx === 0) return;
                              const next = [...cfgDraft.paymentMethods];
                              [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                              setCfgDraft({ ...cfgDraft, paymentMethods: next });
                            }}
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            disabled={idx === cfgDraft.paymentMethods.length - 1}
                            title="Move Down"
                            onClick={() => {
                              if (idx === cfgDraft.paymentMethods.length - 1) return;
                              const next = [...cfgDraft.paymentMethods];
                              [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                              setCfgDraft({ ...cfgDraft, paymentMethods: next });
                            }}
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            style={{ color: '#c62828' }}
                            title="Delete Payment Method"
                            onClick={() => {
                              const next = cfgDraft.paymentMethods.filter((item) => item.id !== m.id);
                              setCfgDraft({ ...cfgDraft, paymentMethods: next });
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <div className="form-2col" style={{ marginBottom: 8 }}>
                        <input
                          className="adm-inp"
                          value={m.upiVpa || ''}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, upiVpa: e.target.value };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                          placeholder="Dedicated Method UPI VPA (optional, e.g. phonepe@ybl)"
                        />
                        <input
                          className="adm-inp"
                          value={m.accountLabel || ''}
                          onChange={(e) => {
                            const next = [...cfgDraft.paymentMethods];
                            next[idx] = { ...m, accountLabel: e.target.value };
                            setCfgDraft({ ...cfgDraft, paymentMethods: next });
                          }}
                          placeholder="Merchant / Account / IMPS Details (optional)"
                        />
                      </div>

                      <input
                        className="adm-inp"
                        style={{ width: '100%', marginBottom: 8 }}
                        value={m.instructions}
                        onChange={(e) => {
                          const next = [...cfgDraft.paymentMethods];
                          next[idx] = { ...m, instructions: e.target.value };
                          setCfgDraft({ ...cfgDraft, paymentMethods: next });
                        }}
                        placeholder="Customer instructions shown at checkout..."
                      />

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '8px 10px', background: '#f8fafc', borderRadius: 6, border: '1px dashed #cbd5e1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          {m.qrImageUrl ? (
                            <img src={m.qrImageUrl} alt={`${m.name} QR`} style={{ width: 44, height: 44, objectFit: 'contain', borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff' }} />
                          ) : (
                            <div style={{ width: 44, height: 44, borderRadius: 6, border: '1px solid #e2e8f0', background: '#eef4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2874f0' }}>
                              <QrCode size={22} />
                            </div>
                          )}
                          <div style={{ fontSize: 11.5 }}>
                            <div style={{ fontWeight: 700, color: m.qrImageUrl ? '#15803d' : '#1d4ed8' }}>
                              {m.qrImageUrl ? '✓ Custom Method QR Active' : '⚡ Auto Dynamic UPI QR Active'}
                            </div>
                            <div style={{ color: '#64748b' }}>
                              Upload custom QR image or paste QR URL for {m.name}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <input
                            className="adm-inp"
                            style={{ width: 190 }}
                            value={m.qrImageUrl?.startsWith('data:') ? '' : m.qrImageUrl || ''}
                            onChange={(e) => {
                              const next = [...cfgDraft.paymentMethods];
                              next[idx] = { ...m, qrImageUrl: e.target.value.trim() };
                              setCfgDraft({ ...cfgDraft, paymentMethods: next });
                            }}
                            placeholder="Paste QR URL (optional)"
                          />
                          <label className="btn-outline btn-sm" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4, margin: 0 }}>
                            <Upload size={12} /> Upload QR
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              style={{ display: 'none' }}
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (!file) return;
                                try {
                                  const dataUrl = await compressQrCodeImage(file);
                                  const next = [...cfgDraft.paymentMethods];
                                  next[idx] = { ...m, qrImageUrl: dataUrl };
                                  setCfgDraft({ ...cfgDraft, paymentMethods: next });
                                  onToast(`QR attached for ${m.name}. Click "Publish Payment Changes Live" to push to checkout.`, 'ok');
                                } catch (err) {
                                  onToast(err instanceof Error ? err.message : 'Failed to process QR image', 'err');
                                }
                              }}
                            />
                          </label>
                          {m.qrImageUrl && (
                            <button
                              type="button"
                              className="btn-outline btn-sm"
                              style={{ color: '#c62828' }}
                              onClick={() => {
                                const next = [...cfgDraft.paymentMethods];
                                next[idx] = { ...m, qrImageUrl: '' };
                                setCfgDraft({ ...cfgDraft, paymentMethods: next });
                              }}
                            >
                              Clear QR
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add New Payment Method */}
                <div style={{ background: '#f4f8ff', border: '1px dashed #93c5fd', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>+ Add New Payment Method</div>
                  <div className="form-2col" style={{ marginBottom: 8 }}>
                    <input className="inp" value={pmName} onChange={(e) => setPmName(e.target.value)} placeholder="e.g. PhonePe Direct / Paytm Wallet / Binance Pay / IMPS" />
                    <select className="sel" value={pmType} onChange={(e) => setPmType(e.target.value as PaymentMethodConfig['type'])}>
                      <option value="custom">Custom Payment Method (QR + Ref)</option>
                      <option value="upi">UPI Gateway</option>
                      <option value="wallet">Wallet Pay</option>
                      <option value="card">Card Gateway</option>
                      <option value="netbanking">Net Banking</option>
                      <option value="cod">Cash on Delivery</option>
                    </select>
                    <input className="inp" value={pmBadge} onChange={(e) => setPmBadge(e.target.value)} placeholder="Badge e.g. 0% Fee / Instant" />
                    <input className="inp" type="number" value={pmFee} onChange={(e) => setPmFee(e.target.value)} placeholder="Handling Fee (₹)" />
                    <input className="inp" value={pmUpiVpa} onChange={(e) => setPmUpiVpa(e.target.value)} placeholder="Dedicated UPI VPA (optional)" />
                    <input className="inp" value={pmAccountLabel} onChange={(e) => setPmAccountLabel(e.target.value)} placeholder="Account / Merchant Info (optional)" />
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
                    <label className="btn-outline btn-sm" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, margin: 0 }}>
                      <Upload size={13} /> {pmQrUrl ? 'Change QR Image' : 'Upload Custom QR (Optional)'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (!file) return;
                          try {
                            const dataUrl = await compressQrCodeImage(file);
                            setPmQrUrl(dataUrl);
                            onToast('Custom QR image ready for new payment method.', 'ok');
                          } catch (err) {
                            onToast(err instanceof Error ? err.message : 'Failed to process QR image', 'err');
                          }
                        }}
                      />
                    </label>
                    {pmQrUrl && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <img src={pmQrUrl} alt="New method QR preview" style={{ width: 34, height: 34, objectFit: 'contain', borderRadius: 4, border: '1px solid #cbd5e1', background: '#fff' }} />
                        <button type="button" className="btn-outline btn-sm" style={{ color: '#c62828' }} onClick={() => setPmQrUrl('')}>
                          Remove QR
                        </button>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input className="inp" value={pmInstr} onChange={(e) => setPmInstr(e.target.value)} placeholder="Checkout instructions for customer..." />
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ whiteSpace: 'nowrap' }}
                      onClick={() => {
                        if (!pmName.trim()) return;
                        const nextCfg: StoreConfig = {
                          ...cfgDraft,
                          paymentMethods: [
                            ...cfgDraft.paymentMethods,
                            {
                              id: 'pm-' + Date.now(),
                              name: pmName.trim(),
                              type: pmType,
                              enabled: true,
                              badge: pmBadge.trim() || 'Enabled',
                              instructions: pmInstr.trim() || 'Complete payment securely via gateway & upload proof screenshot.',
                              fee: Number(pmFee) || 0,
                              ...(pmUpiVpa.trim() ? { upiVpa: pmUpiVpa.trim() } : {}),
                              ...(pmAccountLabel.trim() ? { accountLabel: pmAccountLabel.trim() } : {}),
                              ...(pmQrUrl ? { qrImageUrl: pmQrUrl } : {}),
                            },
                          ],
                        };
                        setCfgDraft(nextCfg);
                        setPmName('');
                        setPmBadge('');
                        setPmFee('0');
                        setPmInstr('');
                        setPmUpiVpa('');
                        setPmAccountLabel('');
                        setPmQrUrl('');
                        handleSaveConfig(nextCfg);
                      }}
                    >
                      Add &amp; Publish
                    </button>
                  </div>
                </div>
              </div>

              {/* Merchant UPI Handles & Net Banking Banks */}
              <div className="form-2col">
                <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14 }}>
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Merchant UPI IDs &amp; Custom QRs ({cfgDraft.upiList.length})</div>
                  <div style={{ display: 'grid', gap: 8, marginBottom: 10 }}>
                    {cfgDraft.upiList.map((u, idx) => (
                      <div key={u.id} style={{ padding: '8px 10px', border: '1px solid #e2e8f0', borderRadius: 8, background: u.enabled ? '#fff' : '#f8f9fb' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr auto auto', gap: 6, alignItems: 'center', marginBottom: 6 }}>
                          <input
                            className="adm-inp"
                            value={u.vpa}
                            onChange={(e) => {
                              const next = [...cfgDraft.upiList];
                              next[idx] = { ...u, vpa: e.target.value };
                              setCfgDraft({ ...cfgDraft, upiList: next });
                            }}
                            placeholder="merchant@okaxis"
                          />
                          <input
                            className="adm-inp"
                            value={u.label}
                            onChange={(e) => {
                              const next = [...cfgDraft.upiList];
                              next[idx] = { ...u, label: e.target.value };
                              setCfgDraft({ ...cfgDraft, upiList: next });
                            }}
                            placeholder="Label (e.g. GPay)"
                          />
                          <input
                            type="checkbox"
                            checked={u.enabled}
                            title="Enable/Disable UPI"
                            onChange={(e) => {
                              const next = [...cfgDraft.upiList];
                              next[idx] = { ...u, enabled: e.target.checked };
                              setCfgDraft({ ...cfgDraft, upiList: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            style={{ color: '#c62828' }}
                            title="Delete UPI"
                            onClick={() => setCfgDraft({ ...cfgDraft, upiList: cfgDraft.upiList.filter((x) => x.id !== u.id) })}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            {u.qrImageUrl ? (
                              <img src={u.qrImageUrl} alt={u.label} style={{ width: 32, height: 32, objectFit: 'contain', borderRadius: 4, border: '1px solid #cbd5e1', background: '#fff' }} />
                            ) : (
                              <QrCode size={22} color="#2874f0" />
                            )}
                            <span style={{ fontSize: 11, fontWeight: 700, color: u.qrImageUrl ? '#15803d' : '#64748b' }}>
                              {u.qrImageUrl ? 'Custom QR Saved' : 'Auto Live Scannable QR'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                            <label className="btn-outline btn-sm" style={{ cursor: 'pointer', margin: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <Upload size={11} /> {u.qrImageUrl ? 'Change QR' : 'Upload QR'}
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                style={{ display: 'none' }}
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  if (!file) return;
                                  try {
                                    const dataUrl = await compressQrCodeImage(file);
                                    const next = [...cfgDraft.upiList];
                                    next[idx] = { ...u, qrImageUrl: dataUrl };
                                    setCfgDraft({ ...cfgDraft, upiList: next });
                                    onToast(`Custom QR ready for ${u.vpa}. Click "Publish Payment Changes Live" to save.`, 'ok');
                                  } catch (err) {
                                    onToast(err instanceof Error ? err.message : 'QR upload failed', 'err');
                                  }
                                }}
                              />
                            </label>
                            {u.qrImageUrl && (
                              <button
                                type="button"
                                className="btn-outline btn-sm"
                                style={{ color: '#c62828' }}
                                onClick={() => {
                                  const next = [...cfgDraft.upiList];
                                  next[idx] = { ...u, qrImageUrl: '' };
                                  setCfgDraft({ ...cfgDraft, upiList: next });
                                }}
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 6 }}>
                    <input className="inp" value={newUpiVpa} onChange={(e) => setNewUpiVpa(e.target.value)} placeholder="store@okaxis" />
                    <input className="inp" value={newUpiLabel} onChange={(e) => setNewUpiLabel(e.target.value)} placeholder="Label (e.g. HDFC UPI)" />
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <label className="btn-outline btn-sm" style={{ cursor: 'pointer', margin: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Upload size={12} /> {newUpiQr ? 'Change QR' : 'Attach Custom QR'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          style={{ display: 'none' }}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (!file) return;
                            try {
                              const dataUrl = await compressQrCodeImage(file);
                              setNewUpiQr(dataUrl);
                            } catch (err) {
                              onToast(err instanceof Error ? err.message : 'QR upload failed', 'err');
                            }
                          }}
                        />
                      </label>
                      {newUpiQr && (
                        <img src={newUpiQr} alt="New UPI QR" style={{ width: 28, height: 28, objectFit: 'contain', borderRadius: 4, border: '1px solid #cbd5e1' }} />
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() => {
                        if (!newUpiVpa.includes('@')) {
                          onToast('Please enter a valid UPI ID containing @ (e.g. store@okaxis).', 'err');
                          return;
                        }
                        const nextCfg: StoreConfig = {
                          ...cfgDraft,
                          upiList: [
                            ...cfgDraft.upiList,
                            {
                              id: 'upi-' + Date.now(),
                              vpa: newUpiVpa.trim(),
                              label: newUpiLabel.trim() || 'Merchant UPI',
                              enabled: true,
                              ...(newUpiQr ? { qrImageUrl: newUpiQr } : {}),
                            },
                          ],
                        };
                        setCfgDraft(nextCfg);
                        setNewUpiVpa('');
                        setNewUpiLabel('');
                        setNewUpiQr('');
                        handleSaveConfig(nextCfg);
                      }}
                    >
                      + Add UPI &amp; Publish
                    </button>
                  </div>
                </div>

                <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14 }}>
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Net Banking Banks ({cfgDraft.bankList.length})</div>
                  <div style={{ display: 'grid', gap: 6, marginBottom: 10 }}>
                    {cfgDraft.bankList.map((b, idx) => (
                      <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'space-between', padding: '6px 8px', border: '1px solid #f0f2f5', borderRadius: 6 }}>
                        <input
                          className="adm-inp"
                          style={{ flex: 1 }}
                          value={b.name}
                          onChange={(e) => {
                            const next = [...cfgDraft.bankList];
                            next[idx] = { ...b, name: e.target.value };
                            setCfgDraft({ ...cfgDraft, bankList: next });
                          }}
                        />
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <input
                            type="checkbox"
                            checked={b.enabled}
                            onChange={(e) => {
                              const next = [...cfgDraft.bankList];
                              next[idx] = { ...b, enabled: e.target.checked };
                              setCfgDraft({ ...cfgDraft, bankList: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            style={{ color: '#c62828' }}
                            onClick={() => setCfgDraft({ ...cfgDraft, bankList: cfgDraft.bankList.filter((x) => x.id !== b.id) })}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input className="inp" value={newBankName} onChange={(e) => setNewBankName(e.target.value)} placeholder="e.g. Punjab National Bank" />
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() => {
                        if (!newBankName.trim()) return;
                        const nextCfg: StoreConfig = {
                          ...cfgDraft,
                          bankList: [...cfgDraft.bankList, { id: 'bk-' + Date.now(), name: newBankName.trim(), enabled: true }],
                        };
                        setCfgDraft(nextCfg);
                        setNewBankName('');
                        handleSaveConfig(nextCfg);
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= ORDERS & VERIFICATION ================= */}
          {tab === 'orders' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20 }}>Orders, Customer Details &amp; Payment Verification ({orders.length})</h2>
                  {pendingOrdersCount > 0 && (
                    <div style={{ fontSize: 12.5, color: '#b45309', fontWeight: 700, marginTop: 2 }}>
                      ⏳ {pendingOrdersCount} order(s) waiting for payment screenshot verification &amp; Admin confirmation.
                    </div>
                  )}
                </div>
                <select className="sel" style={{ width: 220 }} value={ordStatusFilter} onChange={(e) => setOrdStatusFilter(e.target.value)}>
                  <option value="ALL">All Statuses ({orders.length})</option>
                  <option value="Pending Verification">Pending Verification ({pendingOrdersCount})</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Packed">Packed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead>
                    <tr>
                      <th>Order &amp; Status</th>
                      <th>Customer Contact &amp; Address</th>
                      <th>Payment Details (UPI / Bank / Card / UTR)</th>
                      <th>Proof Screenshot</th>
                      <th>Items &amp; Total</th>
                      <th>Admin Confirm / Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders
                      .filter((o) => ordStatusFilter === 'ALL' || o.status === ordStatusFilter)
                      .map((o) => {
                        const pm = o.paymentMeta;
                        return (
                          <tr key={o.id}>
                            <td>
                              <strong>#{o.id}</strong>
                              <div style={{ marginTop: 4 }}>
                                <span className={`st-pill ${o.status}`} data-status={o.status}>{o.status}</span>
                              </div>
                            </td>
                            <td style={{ minWidth: 195 }}>
                              <div style={{ fontWeight: 700 }}>{o.address.name}</div>
                              <div style={{ fontSize: 12, fontWeight: 700, color: '#1d4ed8' }}>📱 {o.address.mobile}</div>
                              {o.userEmail && <div style={{ fontSize: 11, color: '#475569' }}>✉️ {o.userEmail}</div>}
                              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
                                {o.address.line}, {o.address.city}, {o.address.state} - <strong>{o.address.pin}</strong>
                              </div>
                            </td>
                            <td style={{ minWidth: 210, fontSize: 11.5 }}>
                              <div style={{ fontWeight: 700, color: '#172b4d' }}>{o.paymentMethod}</div>
                              {pm?.utrNumber && <div>UTR / Ref: <strong>{pm.utrNumber}</strong></div>}
                              {pm?.customerUpi && <div>User UPI: <strong>{pm.customerUpi}</strong></div>}
                              {pm?.merchantUpi && <div style={{ color: '#64748b' }}>Paid To: {pm.merchantUpi}</div>}
                              {pm?.bankName && <div>Bank: <strong>{pm.bankName}</strong></div>}
                              {pm?.cardLast4 && (
                                <div>Card: <strong>{pm.cardNetwork} •••• {pm.cardLast4}</strong> ({pm.cardHolder})</div>
                              )}
                              {pm && (
                                <div style={{ marginTop: 3, color: '#15803d', fontWeight: 700 }}>
                                  Paid Now: {formatINR(pm.paidNow)}
                                  {pm.codBalanceDue > 0 && (
                                    <span style={{ color: '#c2410c', display: 'block' }}>
                                      COD Due: {formatINR(pm.codBalanceDue)}
                                    </span>
                                  )}
                                </div>
                              )}
                              {!pm && o.paymentDetail && <div style={{ color: '#555' }}>{o.paymentDetail}</div>}
                            </td>
                            <td>
                              {o.paymentProofUrl ? (
                                <button
                                  type="button"
                                  onClick={() => setInspectingOrder(o)}
                                  style={{ background: 'none', border: '1px solid #cbd5e1', borderRadius: 6, padding: 3, cursor: 'pointer' }}
                                  title="Click to inspect proof screenshot & full details"
                                >
                                  <img
                                    src={o.paymentProofUrl}
                                    alt={`Proof ${o.id}`}
                                    style={{ width: 54, height: 54, objectFit: 'cover', borderRadius: 4, display: 'block' }}
                                  />
                                  <span style={{ fontSize: 10, color: '#2874f0', fontWeight: 700 }}>View Proof</span>
                                </button>
                              ) : (
                                <span style={{ fontSize: 11, color: '#94a3b8' }}>No proof</span>
                              )}
                            </td>
                            <td>
                              <div style={{ fontSize: 12 }}>{o.items.map((it) => `${it.qty}x ${it.snap.name}`).join(', ')}</div>
                              <strong style={{ fontSize: 13.5, display: 'inline-block', marginTop: 4 }}>{formatINR(o.total)}</strong>
                            </td>
                            <td>
                              <div style={{ display: 'grid', gap: 6 }}>
                                {o.status === 'Pending Verification' && (
                                  <button
                                    type="button"
                                    className="btn-primary btn-sm"
                                    style={{ background: '#16a34a', borderColor: '#16a34a', whiteSpace: 'nowrap' }}
                                    onClick={() =>
                                      onUpdateOrderStatus(
                                        o,
                                        'Confirmed',
                                        `Payment proof verified & Order Confirmed by Admin (UTR: ${o.paymentMeta?.utrNumber || 'Verified'})`
                                      ).then(() => onToast(`Order #${o.id} Confirmed!`, 'ok'))
                                    }
                                  >
                                    ✓ Confirm Order
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="btn-outline btn-sm"
                                  onClick={() => setInspectingOrder(o)}
                                >
                                  Full Details
                                </button>
                                <select
                                  className="adm-inp"
                                  value={o.status}
                                  onChange={(e) => {
                                    const next = e.target.value as Order['status'];
                                    onUpdateOrderStatus(o, next, `Status updated to ${next} by Admin`).then(() =>
                                      onToast(`Order #${o.id} updated to ${next}`, 'ok')
                                    );
                                  }}
                                >
                                  <option value="Pending Verification">Pending Verification</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Packed">Packed</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Out for Delivery">Out for Delivery</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= CATEGORIES ================= */}
          {tab === 'categories' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Categories ({categories.length})</h2>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                <input className="inp" style={{ maxWidth: 160 }} value={catIdInput} onChange={(e) => setCatIdInput(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))} placeholder="slug (e.g. gaming)" />
                <input className="inp" style={{ maxWidth: 220 }} value={catLabel} onChange={(e) => setCatLabel(e.target.value)} placeholder="Display Label (e.g. Gaming)" />
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    if (!catIdInput || !catLabel.trim()) return;
                    onSaveCategory({
                      id: catIdInput,
                      label: catLabel.trim(),
                      route: `#/c/${catIdInput}`,
                      icon: '<circle cx="12" cy="12" r="9"/>',
                      order: categories.length,
                      active: true,
                    }).then(() => {
                      setCatIdInput('');
                      setCatLabel('');
                      onToast('Category added live!', 'ok');
                    });
                  }}
                >
                  Add Category
                </button>
              </div>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>ID</th><th>Label</th><th>Route</th><th>Order</th><th>Active</th><th>Delete</th></tr></thead>
                  <tbody>
                    {categories.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td><strong>{c.label}</strong></td>
                        <td>{c.route}</td>
                        <td>{c.order}</td>
                        <td>
                          <input type="checkbox" checked={c.active} onChange={(e) => onSaveCategory({ ...c, active: e.target.checked })} />
                        </td>
                        <td>
                          {c.id !== 'for-you' && (
                            <button type="button" className="btn-outline btn-sm" style={{ color: '#c62828' }} onClick={() => onDeleteCategory(c.id)}>
                              <Trash2 size={13} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= BANNERS & HOME SECTIONS ================= */}
          {tab === 'banners' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Hero Banners &amp; Home Sections</h2>
              <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 14, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>Visible Home Page Sections (Toggle Live)</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                  {(
                    [
                      ['banners', 'Hero Banners'],
                      ['wishlistBand', 'Wishlist Band'],
                      ['preOrders', 'Pre-Order Launch Drops'],
                      ['viral', 'Viral Market Hits'],
                      ['deals', 'Steal Deals'],
                      ['trending', 'Trending Across India'],
                      ['bestSellers', 'Bestsellers'],
                      ['categoryTiles', 'Category Tiles'],
                    ] as const
                  ).map(([key, lbl]) => (
                    <label key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                      <input
                        type="checkbox"
                        checked={cfgDraft.homeSections[key] !== false}
                        onChange={(e) => {
                          const next: StoreConfig = {
                            ...cfgDraft,
                            homeSections: { ...cfgDraft.homeSections, [key]: e.target.checked },
                          };
                          setCfgDraft(next);
                          handleSaveConfig(next);
                        }}
                      />
                      {lbl}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-2col" style={{ marginBottom: 12 }}>
                <input className="inp" value={banHeadline} onChange={(e) => setBanHeadline(e.target.value)} placeholder="Banner Headline" />
                <input className="inp" value={banSub} onChange={(e) => setBanSub(e.target.value)} placeholder="Banner Subtitle" />
                <input className="inp" value={banImg} onChange={(e) => setBanImg(e.target.value)} placeholder="Image URL (/img/banner1.jpg)" />
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="inp" value={banLink} onChange={(e) => setBanLink(e.target.value)} placeholder="#/c/mobiles" />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      if (!banHeadline.trim()) return;
                      onSaveBanner({
                        id: 'b_' + Date.now(),
                        headline: banHeadline.trim(),
                        sub: banSub.trim(),
                        img: banImg.trim() || '/img/banner1.jpg',
                        link: banLink.trim() || '#/trending',
                        active: true,
                        order: banners.length,
                      }).then(() => {
                        setBanHeadline('');
                        setBanSub('');
                        onToast('Banner published live!', 'ok');
                      });
                    }}
                  >
                    Add Banner
                  </button>
                </div>
              </div>

              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>Preview</th><th>Headline</th><th>Link</th><th>Active</th><th>Delete</th></tr></thead>
                  <tbody>
                    {banners.map((b) => (
                      <tr key={b.id}>
                        <td><img src={b.img} alt={b.headline} style={{ width: 90, height: 42, objectFit: 'cover', borderRadius: 4 }} /></td>
                        <td><strong>{b.headline}</strong><div style={{ fontSize: 11.5, color: '#666' }}>{b.sub}</div></td>
                        <td>{b.link}</td>
                        <td><input type="checkbox" checked={b.active} onChange={(e) => onSaveBanner({ ...b, active: e.target.checked })} /></td>
                        <td><button type="button" className="btn-outline btn-sm" style={{ color: '#c62828' }} onClick={() => onDeleteBanner(b.id)}><Trash2 size={13} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= COUPONS ================= */}
          {tab === 'coupons' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Promo Coupons ({coupons.length})</h2>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                <input className="inp" style={{ maxWidth: 160 }} value={cpCode} onChange={(e) => setCpCode(e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, ''))} placeholder="CODE (SAVE20)" />
                <select className="sel" style={{ maxWidth: 130 }} value={cpType} onChange={(e) => setCpType(e.target.value as 'percent' | 'flat')}>
                  <option value="flat">Flat ₹ Off</option>
                  <option value="percent">% Off</option>
                </select>
                <input className="inp" style={{ maxWidth: 120 }} type="number" value={cpValue} onChange={(e) => setCpValue(e.target.value)} placeholder="Value" />
                <input className="inp" style={{ maxWidth: 130 }} type="number" value={cpMin} onChange={(e) => setCpMin(e.target.value)} placeholder="Min Order ₹" />
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    if (cpCode.length < 2) return;
                    onSaveCoupon({
                      id: 'cp_' + Date.now(),
                      code: cpCode,
                      type: cpType,
                      value: Number(cpValue) || 100,
                      minOrder: Number(cpMin) || 0,
                      maxDiscount: 2000,
                      active: true,
                    }).then(() => {
                      setCpCode('');
                      onToast('Coupon created live!', 'ok');
                    });
                  }}
                >
                  Create Coupon
                </button>
              </div>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>Code</th><th>Discount</th><th>Min Order</th><th>Active</th><th>Delete</th></tr></thead>
                  <tbody>
                    {coupons.map((cp) => (
                      <tr key={cp.id}>
                        <td><strong>{cp.code}</strong></td>
                        <td>{cp.type === 'percent' ? `${cp.value}% (Max ₹${cp.maxDiscount})` : formatINR(cp.value)}</td>
                        <td>{formatINR(cp.minOrder)}</td>
                        <td><input type="checkbox" checked={cp.active} onChange={(e) => onSaveCoupon({ ...cp, active: e.target.checked })} /></td>
                        <td><button type="button" className="btn-outline btn-sm" style={{ color: '#c62828' }} onClick={() => onDeleteCoupon(cp.id)}><Trash2 size={13} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= USERS & ADMINS ================= */}
          {tab === 'users' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Users, Contact Details, Wallets &amp; Admin Privileges ({users.length})</h2>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>Name, Email &amp; Mobile</th><th>Saved Address / Pin</th><th>Wallet (₹)</th><th>Status</th><th>Admin Role</th></tr></thead>
                  <tbody>
                    {users.map((u) => {
                      const isEntryAdmin = u.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() || adminList.some((a) => a.uid === u.uid);
                      const latestOrd = orders.find((o) => o.userId === u.uid);
                      const phoneDisplay = u.mobile || latestOrd?.address?.mobile || u.addresses?.[0]?.mobile || '—';
                      const addrSummary = u.addresses?.[0]
                        ? `${u.addresses[0].line}, ${u.addresses[0].city} - ${u.addresses[0].pin}`
                        : latestOrd
                        ? `${latestOrd.address.line}, ${latestOrd.address.city} - ${latestOrd.address.pin}`
                        : u.defaultPin || '—';
                      return (
                        <tr key={u.uid}>
                          <td>
                            <strong>{u.name}</strong>
                            <div style={{ fontSize: 11.5, color: '#666' }}>{u.email}</div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#1d4ed8' }}>📱 {phoneDisplay}</div>
                          </td>
                          <td style={{ fontSize: 11.5, color: '#475569', maxWidth: 220 }}>{addrSummary}</td>
                          <td>
                            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                              <strong>{formatINR(u.wallet)}</strong>
                              <button type="button" className="btn-outline btn-sm" onClick={() => onAdminUpdateUser(u.uid, { wallet: u.wallet + 500 })}>+₹500</button>
                            </div>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn-outline btn-sm"
                              style={{ color: u.blocked ? '#388e3c' : '#c62828' }}
                              onClick={() => onAdminUpdateUser(u.uid, { blocked: !u.blocked })}
                            >
                              {u.blocked ? 'Unblock' : 'Block'}
                            </button>
                          </td>
                          <td>
                            {u.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() ? (
                              <span className="badge-mode live">Primary Owner</span>
                            ) : (
                              <button
                                type="button"
                                className="btn-outline btn-sm"
                                onClick={() => onSetAdminPrivilege(u.uid, u.email, !isEntryAdmin)}
                              >
                                {isEntryAdmin ? 'Revoke Admin' : 'Make Admin'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= REVIEWS ================= */}
          {tab === 'reviews' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Customer Reviews Moderation ({reviews.length})</h2>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>Product</th><th>Reviewer</th><th>Rating &amp; Text</th><th>Approved</th><th>Delete</th></tr></thead>
                  <tbody>
                    {reviews.map((r) => (
                      <tr key={r.id}>
                        <td>{r.pid}</td>
                        <td><strong>{r.userName}</strong><div style={{ fontSize: 11, color: '#666' }}>{r.date}</div></td>
                        <td><span className="p-rate-chip">{r.rating}★</span> {r.text}</td>
                        <td>
                          <button type="button" className="btn-outline btn-sm" onClick={() => onToggleReviewApproval(r.id, !r.approved)}>
                            {r.approved ? <Check size={14} color="#388e3c" /> : 'Approve'}
                          </button>
                        </td>
                        <td>
                          <button type="button" className="btn-outline btn-sm" style={{ color: '#c62828' }} onClick={() => onDeleteReview(r.id)}>
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= STORE SETTINGS & MAINTENANCE ================= */}
          {tab === 'settings' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Store Branding, SEO &amp; Maintenance</h2>
              <div className="form-2col">
                <div className="field">
                  <label>Brand Logo Text</label>
                  <input className="inp" value={cfgDraft.logoText} onChange={(e) => setCfgDraft({ ...cfgDraft, logoText: e.target.value })} />
                </div>
                <div className="field">
                  <label>Tagline</label>
                  <input className="inp" value={cfgDraft.tagline} onChange={(e) => setCfgDraft({ ...cfgDraft, tagline: e.target.value })} />
                </div>
                <div className="field">
                  <label>Site Title (Browser Tab)</label>
                  <input className="inp" value={cfgDraft.siteTitle} onChange={(e) => setCfgDraft({ ...cfgDraft, siteTitle: e.target.value })} />
                </div>
                <div className="field">
                  <label>Default Store Pincode</label>
                  <input className="inp" value={cfgDraft.defaultPin} maxLength={6} onChange={(e) => setCfgDraft({ ...cfgDraft, defaultPin: e.target.value.replace(/\D/g, '').slice(0, 6) })} />
                </div>
              </div>
              <div className="field">
                <label>SEO Meta Description</label>
                <textarea className="txt" rows={2} value={cfgDraft.siteDesc} onChange={(e) => setCfgDraft({ ...cfgDraft, siteDesc: e.target.value })} />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, fontWeight: 700, color: cfgDraft.maintenance ? '#c62828' : '#212121' }}>
                <input type="checkbox" checked={cfgDraft.maintenance} onChange={(e) => setCfgDraft({ ...cfgDraft, maintenance: e.target.checked })} />
                Enable Storefront Maintenance Mode (Blocks non-admin visitors with maintenance screen)
              </label>
              <button type="button" className="btn-primary" disabled={savingCfg} onClick={() => handleSaveConfig(cfgDraft)}>
                {savingCfg ? 'Publishing...' : 'Save & Publish Store Settings'}
              </button>
            </div>
          )}

          {/* ================= LOGS ================= */}
          {tab === 'logs' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>Live Audit Logs ({logs.length})</h2>
                <button type="button" className="btn-outline btn-sm" onClick={onClearLogs}>Clear Logs</button>
              </div>
              <div className="tbl-wrap">
                <table className="adm-tbl">
                  <thead><tr><th>Action</th><th>Actor</th><th>Detail</th></tr></thead>
                  <tbody>
                    {logs.map((l) => (
                      <tr key={l.id}>
                        <td><strong>{l.action}</strong></td>
                        <td>{l.actor}</td>
                        <td>{l.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product & Multi-Image Modal */}
      {editingProduct && (
        <div className="modal-overlay" onClick={() => setEditingProduct(null)}>
          <div className="modal-box" style={{ maxWidth: 740 }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setEditingProduct(null)}>
              <X size={15} style={{ margin: '0 auto' }} />
            </button>
            <h2 style={{ margin: '0 0 12px', fontSize: 19 }}>
              {products.some((p) => p.id === editingProduct.id) ? 'Edit Product & Multi-Images' : 'Add New Live Product'}
            </h2>
            <form onSubmit={handleSaveEditedProduct}>
              <div className="form-2col">
                <div className="field">
                  <label>Product Title *</label>
                  <input className="inp" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} required />
                </div>
                <div className="field">
                  <label>Brand *</label>
                  <input className="inp" value={editingProduct.brand} onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })} required />
                </div>
                <div className="field">
                  <label>Category</label>
                  <select className="sel" value={editingProduct.cat} onChange={(e) => setEditingProduct({ ...editingProduct, cat: e.target.value })}>
                    {categories.filter((c) => c.id !== 'for-you').map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Selling Price (₹)</label>
                  <input className="inp" type="number" value={editingProduct.price} onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) || 0 })} required />
                </div>
                <div className="field">
                  <label>MRP (₹)</label>
                  <input className="inp" type="number" value={editingProduct.mrp} onChange={(e) => setEditingProduct({ ...editingProduct, mrp: Number(e.target.value) || 0 })} required />
                </div>
                <div className="field">
                  <label>Stock Quantity</label>
                  <input className="inp" type="number" value={editingProduct.stock} onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) || 0 })} required />
                </div>
              </div>

              {/* Multi-Image Manager */}
              <div style={{ border: '1px solid #e6e8ec', borderRadius: 8, padding: 12, marginBottom: 12, background: '#fafbfd' }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                  Product Photos ({editingProduct.images.length}) — First photo is the primary thumbnail
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                  {editingProduct.images.map((url, idx) => (
                    <div key={idx} style={{ border: '1px solid #d5d9e0', borderRadius: 6, padding: 6, background: '#fff', width: 92, textAlign: 'center', position: 'relative' }}>
                      <img src={url} alt={`Photo ${idx + 1}`} referrerPolicy="no-referrer" style={{ width: 68, height: 68, objectFit: 'contain', margin: '0 auto 4px' }} />
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
                        {idx > 0 && (
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            style={{ padding: '2px 5px', fontSize: 10 }}
                            onClick={() => {
                              const next = [url, ...editingProduct.images.filter((_, i) => i !== idx)];
                              setEditingProduct({ ...editingProduct, img: next[0], images: next });
                            }}
                          >
                            Main
                          </button>
                        )}
                        {editingProduct.images.length > 1 && (
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            style={{ padding: '2px 5px', fontSize: 10, color: '#c62828' }}
                            onClick={() => {
                              const next = editingProduct.images.filter((_, i) => i !== idx);
                              setEditingProduct({ ...editingProduct, img: next[0], images: next });
                            }}
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="inp"
                    value={newImgUrl}
                    onChange={(e) => setNewImgUrl(e.target.value)}
                    placeholder="Paste image URL (https://... or /img/...)"
                  />
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ whiteSpace: 'nowrap' }}
                    onClick={() => {
                      const clean = newImgUrl.trim();
                      if (!clean) return;
                      const next = [...editingProduct.images, clean];
                      setEditingProduct({ ...editingProduct, img: next[0], images: next });
                      setNewImgUrl('');
                    }}
                  >
                    + Add Photo
                  </button>
                </div>
              </div>

              <div className="field">
                <label>Description</label>
                <textarea className="txt" rows={2} value={editingProduct.desc} onChange={(e) => setEditingProduct({ ...editingProduct, desc: e.target.value })} />
              </div>

              <div className="field">
                <label>Highlights (one bullet per line)</label>
                <textarea
                  className="txt"
                  rows={3}
                  value={(editingProduct.highlights || []).join('\n')}
                  onChange={(e) => setEditingProduct({ ...editingProduct, highlights: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) })}
                />
              </div>

              <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                  <input type="checkbox" checked={editingProduct.active} onChange={(e) => setEditingProduct({ ...editingProduct, active: e.target.checked })} />
                  Published Live
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                  <input type="checkbox" checked={editingProduct.viral} onChange={(e) => setEditingProduct({ ...editingProduct, viral: e.target.checked })} />
                  Feature in Viral Hits
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn-outline" onClick={() => setEditingProduct(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={savingProd}>
                  {savingProd ? 'Publishing Live...' : 'Save & Publish Live'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Payment Proof & Full Customer Verification Modal */}
      {inspectingOrder && (
        <div className="modal-overlay" onClick={() => setInspectingOrder(null)}>
          <div className="modal-box" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setInspectingOrder(null)}>
              <X size={15} style={{ margin: '0 auto' }} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 19 }}>Order #{inspectingOrder.id} — Payment &amp; User Details</h2>
              <span className={`st-pill ${inspectingOrder.status}`} data-status={inspectingOrder.status}>
                {inspectingOrder.status}
              </span>
            </div>

            <div className="form-2col" style={{ gap: 18, alignItems: 'start' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>Uploaded Payment Proof Screenshot</div>
                {inspectingOrder.paymentProofUrl ? (
                  <img
                    src={inspectingOrder.paymentProofUrl}
                    alt={`Payment proof for ${inspectingOrder.id}`}
                    style={{ maxWidth: '100%', maxHeight: 380, objectFit: 'contain', borderRadius: 6, margin: '0 auto', border: '1px solid #cbd5e1', background: '#fff' }}
                  />
                ) : (
                  <div style={{ padding: 40, color: '#94a3b8' }}>No payment screenshot uploaded.</div>
                )}
                {inspectingOrder.paymentMeta?.utrNumber && (
                  <div style={{ marginTop: 10, padding: '6px 10px', background: '#eef4ff', borderRadius: 6, fontSize: 13 }}>
                    UTR / Txn Reference: <strong>{inspectingOrder.paymentMeta.utrNumber}</strong>
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#2874f0', marginBottom: 6 }}>Customer Contact &amp; Delivery Address</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6 }}>
                    <div><strong>Name:</strong> {inspectingOrder.address.name}</div>
                    <div><strong>Mobile:</strong> <span style={{ color: '#1d4ed8', fontWeight: 700 }}>{inspectingOrder.address.mobile}</span></div>
                    <div><strong>Email:</strong> {inspectingOrder.userEmail || 'N/A'}</div>
                    <div><strong>Address:</strong> {inspectingOrder.address.line}, {inspectingOrder.address.city}, {inspectingOrder.address.state} — {inspectingOrder.address.pin}</div>
                  </div>
                </div>

                <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#2874f0', marginBottom: 6 }}>Payment Verification Details</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6 }}>
                    <div><strong>Method:</strong> {inspectingOrder.paymentMethod}</div>
                    {inspectingOrder.paymentMeta?.customerUpi && <div><strong>Customer UPI ID:</strong> {inspectingOrder.paymentMeta.customerUpi}</div>}
                    {inspectingOrder.paymentMeta?.merchantUpi && <div><strong>Merchant UPI Paid To:</strong> {inspectingOrder.paymentMeta.merchantUpi}</div>}
                    {inspectingOrder.paymentMeta?.bankName && <div><strong>Bank:</strong> {inspectingOrder.paymentMeta.bankName}</div>}
                    {inspectingOrder.paymentMeta?.cardLast4 && (
                      <div>
                        <strong>Card (Masked):</strong> {inspectingOrder.paymentMeta.cardNetwork} •••• {inspectingOrder.paymentMeta.cardLast4} ({inspectingOrder.paymentMeta.cardHolder})
                      </div>
                    )}
                    <div><strong>Paid Now:</strong> <span style={{ color: '#15803d', fontWeight: 700 }}>{formatINR(inspectingOrder.paymentMeta?.paidNow ?? inspectingOrder.total)}</span></div>
                    {inspectingOrder.paymentMeta && inspectingOrder.paymentMeta.codBalanceDue > 0 && (
                      <div><strong>Balance Payable at COD:</strong> <span style={{ color: '#c2410c', fontWeight: 700 }}>{formatINR(inspectingOrder.paymentMeta.codBalanceDue)}</span></div>
                    )}
                    <div><strong>Total Order Value:</strong> <strong>{formatINR(inspectingOrder.total)}</strong></div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {inspectingOrder.status === 'Pending Verification' && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ background: '#16a34a', borderColor: '#16a34a', flex: 1 }}
                      onClick={() => {
                        onUpdateOrderStatus(
                          inspectingOrder,
                          'Confirmed',
                          `Payment proof verified & Order Confirmed by Admin (UTR: ${inspectingOrder.paymentMeta?.utrNumber || 'Verified'})`
                        ).then(() => {
                          onToast(`Order #${inspectingOrder.id} Confirmed!`, 'ok');
                          setInspectingOrder(null);
                        });
                      }}
                    >
                      ✅ Approve Proof &amp; Confirm Order
                    </button>
                  )}
                  {inspectingOrder.status !== 'Cancelled' && inspectingOrder.status !== 'Delivered' && (
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => {
                        onUpdateOrderStatus(
                          inspectingOrder,
                          'Cancelled',
                          'Payment proof rejected / Order cancelled by Admin'
                        ).then(() => {
                          onToast(`Order #${inspectingOrder.id} Cancelled`, 'ok');
                          setInspectingOrder(null);
                        });
                      }}
                    >
                      ❌ Reject / Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
