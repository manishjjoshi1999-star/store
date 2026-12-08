import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  ActivityLog,
  AdminRecord,
  Banner,
  Category,
  Coupon,
  Order,
  Product,
  Review,
  StoreConfig,
  UserProfile,
} from '../types';
import {
  buildSeedProducts,
  DEFAULT_STORE_CONFIG,
  getPreOrderSeedProducts,
  SEED_BANNERS,
  SEED_CATEGORIES,
  SEED_COUPONS,
} from '../data/seedCatalog';

export function subscribePublicCatalog(callbacks: {
  onProducts: (items: Product[]) => void;
  onCategories: (items: Category[]) => void;
  onBanners: (items: Banner[]) => void;
  onCoupons: (items: Coupon[]) => void;
  onStoreConfig: (cfg: StoreConfig | null) => void;
  onReviews: (items: Review[]) => void;
}): () => void {
  const unsubs: (() => void)[] = [];

  unsubs.push(
    onSnapshot(
      query(collection(db, 'products'), limit(500)),
      (snap) => {
        const items = snap.docs.map((d) => d.data() as Product);
        callbacks.onProducts(items);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'products')
    )
  );

  unsubs.push(
    onSnapshot(
      query(collection(db, 'categories'), orderBy('order', 'asc'), limit(50)),
      (snap) => {
        callbacks.onCategories(snap.docs.map((d) => d.data() as Category));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'categories')
    )
  );

  unsubs.push(
    onSnapshot(
      query(collection(db, 'banners'), orderBy('order', 'asc'), limit(30)),
      (snap) => {
        callbacks.onBanners(snap.docs.map((d) => d.data() as Banner));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'banners')
    )
  );

  unsubs.push(
    onSnapshot(
      query(collection(db, 'coupons'), limit(50)),
      (snap) => {
        callbacks.onCoupons(snap.docs.map((d) => d.data() as Coupon));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'coupons')
    )
  );

  unsubs.push(
    onSnapshot(
      doc(db, 'storeConfig', 'main'),
      (snap) => {
        callbacks.onStoreConfig(snap.exists() ? (snap.data() as StoreConfig) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, 'storeConfig/main')
    )
  );

  unsubs.push(
    onSnapshot(
      query(collection(db, 'reviews'), where('approved', '==', true), limit(150)),
      (snap) => {
        callbacks.onReviews(snap.docs.map((d) => d.data() as Review));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'reviews')
    )
  );

  return () => unsubs.forEach((u) => u());
}

export async function ensureUserProfile(firebaseUser: {
  uid: string;
  displayName: string | null;
  email: string | null;
}): Promise<void> {
  const ref = doc(db, 'users', firebaseUser.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: firebaseUser.uid,
        name: (firebaseUser.displayName || 'Flipkart User').slice(0, 100),
        email: (firebaseUser.email || '').slice(0, 160),
        mobile: '',
        role: 'user',
        wallet: 500,
        defaultPin: '110045',
        addresses: [],
        cart: {},
        wish: ['p1', 'p17', 'p35', 'p53'],
        blocked: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
  }
}

export function subscribeUserPrivateData(
  uid: string,
  isAdmin: boolean,
  callbacks: {
    onProfile: (profile: UserProfile | null) => void;
    onOrders: (orders: Order[]) => void;
    onAdminUsers?: (users: UserProfile[]) => void;
    onAdminReviews?: (reviews: Review[]) => void;
    onAdminLogs?: (logs: ActivityLog[]) => void;
    onAdminList?: (admins: AdminRecord[]) => void;
  }
): () => void {
  const unsubs: (() => void)[] = [];

  unsubs.push(
    onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        callbacks.onProfile(snap.exists() ? (snap.data() as UserProfile) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`)
    )
  );

  const ordersQuery = isAdmin
    ? query(collection(db, 'orders'), limit(200))
    : query(collection(db, 'orders'), where('userId', '==', uid), limit(100));

  unsubs.push(
    onSnapshot(
      ordersQuery,
      (snap) => {
        callbacks.onOrders(snap.docs.map((d) => d.data() as Order));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    )
  );

  if (isAdmin) {
    if (callbacks.onAdminUsers) {
      unsubs.push(
        onSnapshot(
          query(collection(db, 'users'), limit(200)),
          (snap) => callbacks.onAdminUsers?.(snap.docs.map((d) => d.data() as UserProfile)),
          (err) => handleFirestoreError(err, OperationType.LIST, 'users')
        )
      );
    }
    if (callbacks.onAdminReviews) {
      unsubs.push(
        onSnapshot(
          query(collection(db, 'reviews'), limit(200)),
          (snap) => callbacks.onAdminReviews?.(snap.docs.map((d) => d.data() as Review)),
          (err) => handleFirestoreError(err, OperationType.LIST, 'reviews')
        )
      );
    }
    if (callbacks.onAdminLogs) {
      unsubs.push(
        onSnapshot(
          query(collection(db, 'logs'), orderBy('ts', 'desc'), limit(150)),
          (snap) => callbacks.onAdminLogs?.(snap.docs.map((d) => d.data() as ActivityLog)),
          (err) => handleFirestoreError(err, OperationType.LIST, 'logs')
        )
      );
    }
    if (callbacks.onAdminList) {
      unsubs.push(
        onSnapshot(
          query(collection(db, 'admins'), limit(50)),
          (snap) => callbacks.onAdminList?.(snap.docs.map((d) => d.data() as AdminRecord)),
          (err) => handleFirestoreError(err, OperationType.LIST, 'admins')
        )
      );
    }
  }

  return () => unsubs.forEach((u) => u());
}

export async function seedCatalogToFirestore(force = false): Promise<number> {
  const cfgRef = doc(db, 'storeConfig', 'main');
  try {
    const existingCfg = await getDoc(cfgRef);
    if (existingCfg.exists() && existingCfg.data()?.seeded === true && !force) {
      return 0;
    }

    const products = buildSeedProducts();
    const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];

    for (const p of products) {
      ops.push({
        ref: doc(db, 'products', p.id),
        data: { ...p, updatedAt: serverTimestamp() },
      });
    }
    for (const c of SEED_CATEGORIES) {
      ops.push({ ref: doc(db, 'categories', c.id), data: { ...c } });
    }
    for (const b of SEED_BANNERS) {
      ops.push({ ref: doc(db, 'banners', b.id), data: { ...b } });
    }
    for (const cp of SEED_COUPONS) {
      ops.push({ ref: doc(db, 'coupons', cp.id), data: { ...cp } });
    }
    ops.push({
      ref: cfgRef,
      data: {
        ...(existingCfg.exists() ? existingCfg.data() : DEFAULT_STORE_CONFIG),
        seeded: true,
        updatedAt: serverTimestamp(),
      },
    });

    for (let i = 0; i < ops.length; i += 350) {
      const batch = writeBatch(db);
      const chunk = ops.slice(i, i + 350);
      for (const op of chunk) {
        batch.set(op.ref, op.data);
      }
      await batch.commit();
    }
    await writeActivityLog('SEED_CATALOG', `Published ${products.length} products & store config to live Firestore`);
    return products.length;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'storeConfig/main');
  }
}

export async function syncPreOrderCatalogToFirestore(): Promise<number> {
  const cfgRef = doc(db, 'storeConfig', 'main');
  try {
    const existingCfg = await getDoc(cfgRef);
    const preOrderCat = SEED_CATEGORIES.find((c) => c.id === 'preorder');
    const preOrderProducts = getPreOrderSeedProducts();

    const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
    if (preOrderCat) {
      ops.push({ ref: doc(db, 'categories', preOrderCat.id), data: { ...preOrderCat } });
    }
    for (const p of preOrderProducts) {
      ops.push({ ref: doc(db, 'products', p.id), data: { ...p, updatedAt: serverTimestamp() } });
    }
    if (existingCfg.exists()) {
      const data = existingCfg.data() as StoreConfig;
      ops.push({
        ref: cfgRef,
        data: {
          ...data,
          homeSections: {
            ...DEFAULT_STORE_CONFIG.homeSections,
            ...(data.homeSections || {}),
            preOrders: data.homeSections?.preOrders ?? true,
          },
          updatedAt: serverTimestamp(),
        },
      });
    }
    for (let i = 0; i < ops.length; i += 350) {
      const batch = writeBatch(db);
      for (const op of ops.slice(i, i + 350)) {
        batch.set(op.ref, op.data);
      }
      await batch.commit();
    }
    await writeActivityLog('SYNC_PREORDER', `Published ${preOrderProducts.length} Pre-Order 3D drops (₹499–₹1,499)`);
    return preOrderProducts.length;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'products/po1');
  }
}

export async function writeActivityLog(action: string, detail: string): Promise<void> {
  const id = 'lg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  const actor = (auth.currentUser?.email || auth.currentUser?.uid || 'Admin').slice(0, 160);
  try {
    await setDoc(doc(db, 'logs', id), {
      id,
      ts: serverTimestamp(),
      actor,
      action: action.slice(0, 80),
      detail: detail.slice(0, 300),
    });
  } catch {
    // Non-critical if user is non-admin
  }
}

export async function saveProductToCloud(product: Product): Promise<void> {
  const cleanImages = (product.images || []).map((u) => u.trim()).filter(Boolean).slice(0, 10);
  const primaryImg = cleanImages[0] || product.img.trim();
  const payload = {
    id: product.id,
    name: product.name.trim().slice(0, 200),
    cat: product.cat.trim().slice(0, 64),
    brand: product.brand.trim().slice(0, 80) || 'Flipkart',
    price: Math.max(0, Number(product.price) || 0),
    mrp: Math.max(0, Number(product.mrp) || 0),
    rating: Math.min(5, Math.max(0, Number(product.rating) || 4.5)),
    ratings: Math.max(0, Number(product.ratings) || 0),
    sold: Math.max(0, Number(product.sold) || 0),
    trend: Math.min(100, Math.max(0, Number(product.trend) || 85)),
    img: primaryImg.slice(0, 500),
    images: (cleanImages.length ? cleanImages : [primaryImg]).map((u) => u.slice(0, 500)),
    viral: Boolean(product.viral),
    stock: Math.max(0, Number(product.stock) || 0),
    active: Boolean(product.active),
    desc: (product.desc || '').slice(0, 2000),
    highlights: (product.highlights || []).slice(0, 10),
    deliveryDays: Math.min(30, Math.max(0, Number(product.deliveryDays) || 2)),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'products', product.id), payload);
    await writeActivityLog('ADMIN_PROD_SAVE', `Saved ${payload.name} (₹${payload.price})`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `products/${product.id}`);
  }
}

export async function deleteProductFromCloud(pid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', pid));
    await writeActivityLog('ADMIN_PROD_DEL', `Deleted product ${pid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `products/${pid}`);
  }
}

export async function saveStoreConfigToCloud(config: StoreConfig): Promise<void> {
  const payload = {
    ...config,
    paymentMethods: config.paymentMethods.slice(0, 20),
    upiList: config.upiList.slice(0, 20),
    bankList: config.bankList.slice(0, 30),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'storeConfig', 'main'), payload);
    await writeActivityLog('ADMIN_CONFIG', `Updated store & payment settings (${config.paymentMethods.length} methods)`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'storeConfig/main');
  }
}

export async function saveCategoryToCloud(cat: Category): Promise<void> {
  try {
    await setDoc(doc(db, 'categories', cat.id), cat);
    await writeActivityLog('ADMIN_CAT', `Saved category ${cat.label}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `categories/${cat.id}`);
  }
}

export async function deleteCategoryFromCloud(cid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'categories', cid));
    await writeActivityLog('ADMIN_CAT_DEL', `Deleted category ${cid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `categories/${cid}`);
  }
}

export async function saveBannerToCloud(banner: Banner): Promise<void> {
  try {
    await setDoc(doc(db, 'banners', banner.id), banner);
    await writeActivityLog('ADMIN_BANNER', `Saved banner ${banner.headline}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `banners/${banner.id}`);
  }
}

export async function deleteBannerFromCloud(bid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'banners', bid));
    await writeActivityLog('ADMIN_BANNER_DEL', `Deleted banner ${bid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `banners/${bid}`);
  }
}

export async function saveCouponToCloud(coupon: Coupon): Promise<void> {
  try {
    await setDoc(doc(db, 'coupons', coupon.id), coupon);
    await writeActivityLog('ADMIN_COUPON', `Saved coupon ${coupon.code}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `coupons/${coupon.id}`);
  }
}

export async function deleteCouponFromCloud(cpid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'coupons', cpid));
    await writeActivityLog('ADMIN_COUPON_DEL', `Deleted coupon ${cpid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `coupons/${cpid}`);
  }
}

export async function updateUserProfileFields(
  uid: string,
  fields: Partial<Pick<UserProfile, 'name' | 'mobile' | 'defaultPin' | 'savedLocation' | 'addresses' | 'cart' | 'wish'>>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...fields,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function adminUpdateUser(
  uid: string,
  fields: Partial<Pick<UserProfile, 'wallet' | 'blocked' | 'role' | 'name'>>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...fields,
      updatedAt: serverTimestamp(),
    });
    await writeActivityLog('ADMIN_USER_UPDATE', `Updated user ${uid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function setAdminPrivilege(uid: string, email: string, grant: boolean): Promise<void> {
  try {
    if (grant) {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email,
        grantedBy: auth.currentUser?.email || 'Admin',
        createdAt: serverTimestamp(),
      });
    } else {
      await deleteDoc(doc(db, 'admins', uid));
    }
    await adminUpdateUser(uid, { role: grant ? 'admin' : 'user' });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `admins/${uid}`);
  }
}

export async function placeOrderInFirestore(
  orderDraft: Omit<Order, 'createdAt' | 'updatedAt'>,
  currentWallet: number,
  productDocsInCloud: Map<string, Product>
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required to place order.');
  if (!orderDraft.paymentProofUrl || !orderDraft.paymentProofUrl.startsWith('data:image/')) {
    throw new Error('Payment proof screenshot is required before placing order.');
  }

  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, 'orders', orderDraft.id);
    batch.set(orderRef, {
      ...orderDraft,
      userId: uid,
      userEmail: auth.currentUser?.email || '',
      status: 'Pending Verification',
      paymentDetail: (orderDraft.paymentDetail || '').slice(0, 240),
      paymentProofUrl: orderDraft.paymentProofUrl.slice(0, 250000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    for (const item of orderDraft.items) {
      const cloudProd = productDocsInCloud.get(item.pid);
      if (cloudProd && cloudProd.stock >= item.qty) {
        batch.update(doc(db, 'products', item.pid), {
          stock: Math.max(0, cloudProd.stock - item.qty),
          sold: cloudProd.sold + item.qty,
          updatedAt: serverTimestamp(),
        });
      }
    }

    const nextWallet = Math.max(0, currentWallet - (orderDraft.walletUsed || 0));
    batch.update(doc(db, 'users', uid), {
      wallet: nextWallet,
      cart: {},
      updatedAt: serverTimestamp(),
    });

    await batch.commit();

    // Save customer's verified mobile & name to profile separately (rules split wallet updates from profile updates)
    try {
      await updateUserProfileFields(uid, {
        mobile: orderDraft.address.mobile.slice(0, 15),
        name: orderDraft.address.name.slice(0, 100),
      });
    } catch {
      // Non-critical if profile update skips
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `orders/${orderDraft.id}`);
  }
}

export async function updateOrderStatusInFirestore(
  order: Order,
  nextStatus: Order['status'],
  note: string
): Promise<void> {
  const nextTimeline = [
    ...(order.timeline || []).slice(-18),
    { status: nextStatus, ts: new Date().toISOString(), note },
  ];
  try {
    await updateDoc(doc(db, 'orders', order.id), {
      status: nextStatus,
      timeline: nextTimeline,
      updatedAt: serverTimestamp(),
    });
    await writeActivityLog('ORDER_STATUS', `Order #${order.id} -> ${nextStatus}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
  }
}

export async function submitReviewToFirestore(review: Omit<Review, 'createdAt'>): Promise<void> {
  try {
    await setDoc(doc(db, 'reviews', review.id), {
      ...review,
      approved: false,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `reviews/${review.id}`);
  }
}

export async function adminToggleReviewApproval(rid: string, approved: boolean): Promise<void> {
  try {
    await updateDoc(doc(db, 'reviews', rid), { approved });
    await writeActivityLog('ADMIN_REVIEW', `${approved ? 'Approved' : 'Unapproved'} review ${rid}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reviews/${rid}`);
  }
}

export async function deleteReviewFromCloud(rid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reviews', rid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `reviews/${rid}`);
  }
}

export async function clearLogsFromCloud(logs: ActivityLog[]): Promise<void> {
  try {
    const batch = writeBatch(db);
    logs.slice(0, 300).forEach((l) => batch.delete(doc(db, 'logs', l.id)));
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, 'logs');
  }
}
