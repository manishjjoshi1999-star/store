import React, { useState } from 'react';
import { CheckCircle2, FileText, MapPin, Package, Shield, Truck, Wallet, X } from 'lucide-react';
import { Order, SavedAddress, SavedLocation, StoreConfig, UserProfile } from '../types';
import { formatINR } from '../utils/format';

const TRACK_STEPS: Array<Order['status']> = [
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const OrderSuccessPage: React.FC<{ order: Order | undefined }> = ({ order }) => {
  if (!order) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">⏳</div>
          <h2>Order Submitted!</h2>
          <p style={{ color: '#666' }}>Your payment proof has been uploaded and synced for Admin verification.</p>
          <a href="#/orders" className="btn-primary">View My Orders</a>
        </div>
      </div>
    );
  }
  const isPending = order.status === 'Pending Verification';
  return (
    <div className="page-wrap">
      <div className="box-card" style={{ maxWidth: 740, margin: '12px auto', textAlign: 'center', padding: 28 }}>
        {isPending ? (
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#fff8e1', border: '2px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 26 }}>
            ⏳
          </div>
        ) : (
          <CheckCircle2 size={54} color="#388e3c" style={{ margin: '0 auto 10px' }} />
        )}
        <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>
          {isPending ? 'Payment Proof Submitted · Pending Admin Confirmation' : `Order ${order.status}!`}
        </h1>
        <p style={{ margin: '0 0 18px', color: '#555' }}>
          Order <strong>#{order.id}</strong> ·{' '}
          {isPending
            ? 'Our Admin will verify your payment screenshot shortly to confirm your order.'
            : <>Expected delivery by <strong>{order.expectedDate}</strong></>}
        </p>

        <div style={{ textAlign: 'left', background: '#fafbfd', border: '1px solid #e6e8ec', borderRadius: 8, padding: 16, marginBottom: 18 }}>
          <div className="sum-row"><span>Order Status</span><span className={`st-pill ${order.status}`} data-status={order.status}>{order.status}</span></div>
          <div className="sum-row"><span>Payment Method</span><strong>{order.paymentMethod}</strong></div>
          {order.paymentDetail && <div className="sum-row"><span>Payment Reference</span><span>{order.paymentDetail}</span></div>}
          {order.paymentMeta?.utrNumber && <div className="sum-row"><span>UTR / Txn ID</span><strong>{order.paymentMeta.utrNumber}</strong></div>}
          {order.paymentMeta && order.paymentMeta.codBalanceDue > 0 && (
            <>
              <div className="sum-row"><span>Paid Now (COD Advance)</span><strong style={{ color: '#388e3c' }}>{formatINR(order.paymentMeta.paidNow)}</strong></div>
              <div className="sum-row"><span>Payable on Delivery</span><strong style={{ color: '#e65100' }}>{formatINR(order.paymentMeta.codBalanceDue)}</strong></div>
            </>
          )}
          <div className="sum-row"><span>Delivery Address</span><span>{order.address.name} ({order.address.mobile}), {order.address.line}, {order.address.city} - {order.address.pin}</span></div>
          <div className="sum-row"><span>Total Order Value</span><strong>{formatINR(order.total)}</strong></div>
          {order.paymentProofUrl && (
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #eef0f3', display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src={order.paymentProofUrl} alt="Uploaded Payment Proof" className="proof-preview" style={{ maxWidth: 96, maxHeight: 96 }} />
              <div style={{ fontSize: 12.5, color: '#555' }}>
                <strong>Uploaded Payment Screenshot</strong><br />
                Submitted for Admin verification. Status will automatically turn <strong>Confirmed</strong> once approved.
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <a href={`#/track/${order.id}`} className="btn-primary">Track Verification Status</a>
          <a href="#/orders" className="btn-outline">View All Orders</a>
          <a href="#/" className="btn-cta">Continue Shopping</a>
        </div>
      </div>
    </div>
  );
};

export const OrdersPage: React.FC<{
  orders: Order[];
  storeConfig: StoreConfig;
  isSignedIn: boolean;
  onOpenAuth: () => void;
  onCancelOrder: (order: Order) => Promise<void>;
}> = ({ orders, storeConfig, isSignedIn, onOpenAuth, onCancelOrder }) => {
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);
  const [cancellingId, setCancellingId] = useState('');

  if (!isSignedIn) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">📦</div>
          <h2>Sign In to View Your Orders</h2>
          <p style={{ color: '#666', marginBottom: 16 }}>Access real-time order tracking, invoices, and instant updates.</p>
          <button type="button" className="btn-primary" onClick={onOpenAuth}>Sign In with Google</button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">🛍️</div>
          <h2>No Orders Yet</h2>
          <p style={{ color: '#666', marginBottom: 16 }}>Once you place an order, you can track every step live here.</p>
          <a href="#/" className="btn-primary">Start Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="sec-head" style={{ background: '#fff', borderRadius: 8, border: '1px solid #e6e8ec', marginBottom: 16 }}>
        <div>
          <h1 className="sec-title">My Orders ({orders.length})</h1>
          <p className="sec-sub">Live synced with Admin fulfillment updates</p>
        </div>
      </div>

      {orders.map((o) => (
        <div key={o.id} className="box-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingBottom: 12, borderBottom: '1px solid #f0f2f5', marginBottom: 12 }}>
            <div>
              <strong>Order #{o.id}</strong>
              <div style={{ fontSize: 12.5, color: '#666' }}>
                Payment: {o.paymentMethod} · Expected: {o.expectedDate}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className={`st-pill ${o.status}`} data-status={o.status}>{o.status}</span>
              <strong style={{ fontSize: 16 }}>{formatINR(o.total)}</strong>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10, marginBottom: 12 }}>
            {o.items.map((it) => (
              <div key={it.pid} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={it.snap.img} alt={it.snap.name} className="ord-thumb" referrerPolicy="no-referrer" />
                <div style={{ flex: 1 }}>
                  <a href={`#/p/${it.pid}`} style={{ fontWeight: 600 }}>{it.snap.name}</a>
                  <div style={{ fontSize: 12, color: '#666' }}>Qty: {it.qty} · {formatINR(it.snap.price)}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a href={`#/track/${o.id}`} className="btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Truck size={14} /> Track Order
            </a>
            <button type="button" className="btn-outline btn-sm" onClick={() => setInvoiceOrder(o)} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <FileText size={14} /> View Invoice
            </button>
            {o.status !== 'Delivered' && o.status !== 'Cancelled' && (
              <button
                type="button"
                className="btn-outline btn-sm"
                disabled={cancellingId === o.id}
                style={{ color: '#c62828', borderColor: '#ffcdd2' }}
                onClick={async () => {
                  setCancellingId(o.id);
                  try {
                    await onCancelOrder(o);
                  } finally {
                    setCancellingId('');
                  }
                }}
              >
                {cancellingId === o.id ? 'Cancelling...' : 'Cancel Order'}
              </button>
            )}
          </div>
        </div>
      ))}

      {invoiceOrder && (
        <div className="modal-overlay" onClick={() => setInvoiceOrder(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setInvoiceOrder(null)}>
              <X size={15} style={{ margin: '0 auto' }} />
            </button>
            <h2 style={{ margin: '0 0 4px' }}>{storeConfig.logoText} Tax Invoice</h2>
            <p style={{ margin: '0 0 14px', fontSize: 12.5, color: '#666' }}>Order #{invoiceOrder.id} · Status: {invoiceOrder.status}</p>
            <div style={{ background: '#fafbfd', padding: 12, borderRadius: 6, marginBottom: 14, fontSize: 13 }}>
              <strong>Bill To:</strong> {invoiceOrder.address.name} ({invoiceOrder.address.mobile})<br />
              {invoiceOrder.address.line}, {invoiceOrder.address.city}, {invoiceOrder.address.state} - {invoiceOrder.address.pin}
            </div>
            <table className="adm-tbl" style={{ marginBottom: 14 }}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {invoiceOrder.items.map((it) => (
                  <tr key={it.pid}>
                    <td>{it.snap.name}</td>
                    <td>{it.qty}</td>
                    <td>{formatINR(it.snap.price * it.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="sum-row"><span>Discount</span><span>− {formatINR(invoiceOrder.discount)}</span></div>
            <div className="sum-row"><span>Delivery &amp; Fees</span><span>{formatINR(invoiceOrder.deliveryFee + invoiceOrder.gatewayFee + invoiceOrder.codFee)}</span></div>
            <div className="sum-row sum-total"><span>Total Amount</span><span>{formatINR(invoiceOrder.total)}</span></div>
            <button type="button" className="btn-primary" onClick={() => window.print()}>Print Invoice</button>
          </div>
        </div>
      )}
    </div>
  );
};

export const TrackOrderPage: React.FC<{
  order: Order | undefined;
  onCancelOrder: (order: Order) => Promise<void>;
}> = ({ order, onCancelOrder }) => {
  if (!order) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">📍</div>
          <h2>Order Not Found</h2>
          <a href="#/orders" className="btn-primary">Back to My Orders</a>
        </div>
      </div>
    );
  }
  const activeStepIdx = TRACK_STEPS.indexOf(order.status);

  return (
    <div className="page-wrap">
      <div className="box-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 20 }}>Tracking Order #{order.id}</h1>
            <span style={{ fontSize: 13, color: '#666' }}>Expected Delivery: {order.expectedDate}</span>
          </div>
          <span className={`st-pill ${order.status}`} data-status={order.status}>{order.status}</span>
        </div>

        {order.status === 'Pending Verification' && (
          <div style={{ background: '#fff8e1', border: '1px solid #fbbf24', color: '#92400e', padding: 12, borderRadius: 8, marginBottom: 14, fontSize: 13 }}>
            ⏳ <strong>Pending Admin Payment Verification:</strong> Your payment screenshot{order.paymentMeta?.utrNumber ? ` (UTR: ${order.paymentMeta.utrNumber})` : ''} is being reviewed by Admin. Once approved, your order status will switch to <strong>Confirmed</strong>.
          </div>
        )}

        {order.status !== 'Cancelled' ? (
          <div className="track-5">
            {TRACK_STEPS.map((st, idx) => (
              <div key={st} className={`track-st ${activeStepIdx >= idx ? 'done' : ''}`}>
                <div className="track-dot">{activeStepIdx >= idx ? '✓' : idx + 1}</div>
                <div>{st}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ background: '#ffebee', color: '#c62828', padding: 12, borderRadius: 6, marginBottom: 14, fontWeight: 700 }}>
            This order has been cancelled.
          </div>
        )}

        <h3 style={{ margin: '18px 0 10px', fontSize: 15 }}>Live Shipment Timeline</h3>
        <div style={{ borderLeft: '2px solid #c5d9fc', paddingLeft: 14, display: 'grid', gap: 10 }}>
          {(order.timeline || []).map((ev, idx) => (
            <div key={idx}>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{ev.status}</div>
              <div style={{ fontSize: 12.5, color: '#555' }}>{ev.note}</div>
              <div style={{ fontSize: 11, color: '#878787' }}>{new Date(ev.ts).toLocaleString('en-IN')}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
          <a href="#/orders" className="btn-outline">← All Orders</a>
          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <button type="button" className="btn-danger" onClick={() => onCancelOrder(order)}>Cancel Order</button>
          )}
        </div>
      </div>
    </div>
  );
};

export const AccountPage: React.FC<{
  isSignedIn: boolean;
  isAdmin: boolean;
  profile: UserProfile | null;
  location: SavedLocation;
  ordersCount: number;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onOpenLocation: () => void;
  onSaveProfile: (fields: { name: string; mobile: string }) => Promise<void>;
  onRemoveAddress: (id: string) => Promise<void>;
}> = ({
  isSignedIn,
  isAdmin,
  profile,
  location,
  ordersCount,
  onOpenAuth,
  onSignOut,
  onOpenLocation,
  onSaveProfile,
  onRemoveAddress,
}) => {
  const [name, setName] = useState(profile?.name || '');
  const [mobile, setMobile] = useState(profile?.mobile || '');
  const [saving, setSaving] = useState(false);

  if (!isSignedIn) {
    return (
      <div className="page-wrap">
        <div className="empty-state">
          <div className="empty-ico">👤</div>
          <h2>My Flipkart Account</h2>
          <p style={{ color: '#666', marginBottom: 16 }}>Sign in with Google to sync your Wallet, Saved Addresses, Cart &amp; Orders.</p>
          <button type="button" className="btn-primary" onClick={onOpenAuth}>Sign In with Google</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="two-col">
        <div>
          <div className="box-card">
            <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>Profile Details</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setSaving(true);
                try {
                  await onSaveProfile({ name: name || profile?.name || 'User', mobile });
                } finally {
                  setSaving(false);
                }
              }}
            >
              <div className="form-2col">
                <div className="field">
                  <label>Full Name</label>
                  <input className="inp" value={name || profile?.name || ''} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="field">
                  <label>Mobile Number</label>
                  <input className="inp" value={mobile || profile?.mobile || ''} onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))} />
                </div>
              </div>
              <div className="field">
                <label>Email</label>
                <input className="inp" readOnly value={profile?.email || ''} style={{ background: '#f6f7f9' }} />
              </div>
              <button type="submit" className="btn-primary btn-sm" disabled={saving}>
                {saving ? 'Saving...' : 'Update Profile'}
              </button>
            </form>
          </div>

          <div className="box-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h2 style={{ margin: 0, fontSize: 17 }}>Saved Addresses</h2>
              <button type="button" className="btn-outline btn-sm" onClick={onOpenLocation}>
                <MapPin size={13} style={{ display: 'inline', marginRight: 4 }} /> Change Pincode ({location.pin})
              </button>
            </div>
            {(!profile?.addresses || profile.addresses.length === 0) ? (
              <p style={{ color: '#666', fontSize: 13 }}>No saved addresses yet. Addresses entered during checkout appear here.</p>
            ) : (
              <div style={{ display: 'grid', gap: 8 }}>
                {profile.addresses.map((a: SavedAddress) => (
                  <div key={a.id} style={{ border: '1px solid #e6e8ec', borderRadius: 6, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div style={{ fontSize: 13 }}>
                      <strong>{a.name}</strong> · {a.mobile}<br />
                      {a.line}, {a.city}, {a.state} - <strong>{a.pin}</strong>
                    </div>
                    <button type="button" className="btn-outline btn-sm" onClick={() => onRemoveAddress(a.id)} style={{ color: '#c62828' }}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="box-card sticky-sum">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Wallet size={22} color="#2874f0" />
            <div>
              <div style={{ fontSize: 12, color: '#878787', fontWeight: 700 }}>FLIPKART WALLET</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#388e3c' }}>{formatINR(profile?.wallet || 0)}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <a href="#/orders" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Package size={16} /> My Orders ({ordersCount})
            </a>
            <a href="#/wishlist" className="btn-outline">❤️ My Wishlist ({profile?.wish?.length || 0})</a>
            {isAdmin && (
              <a href="#/admin" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Shield size={16} /> Open Live Admin Panel
              </a>
            )}
            <button type="button" className="btn-outline" onClick={onSignOut} style={{ color: '#c62828' }}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
