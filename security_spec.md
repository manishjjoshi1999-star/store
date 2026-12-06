# Flipkart Live Store — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Product Integrity**: Every product in `/products/{productId}` must have a valid alphanumeric/hyphen ID (`^[a-zA-Z0-9_\-]+$`), positive `price >= 0`, `mrp >= 0`, `stock >= 0`, bounded `images` list (`1 <= size <= 10`), and server-verified `updatedAt == request.time`. Only admins can create, delete, or edit product metadata/pricing/images; verified signed-in buyers may only decrement `stock` and increment `sold` when placing an order.
2. **Dynamic Store & Payment Config**: `/storeConfig/{configId}` holds public storefront settings and admin-managed payment methods (`paymentMethods <= 20`, `upiList <= 20`, `bankList <= 30`). Only verified admins can write to `/storeConfig/{configId}`.
3. **PII Isolation (`/users/{userId}`)**: User profiles contain email, mobile, and delivery addresses. Only the owning user (`request.auth.uid == userId`) or a verified admin can read or list `/users`. On creation, users cannot self-assign `role: 'admin'` or inflate `wallet > 500`. On update, users cannot modify `role`, `blocked`, or increase `wallet`.
4. **Order Isolation & Terminal Locking (`/orders/{orderId}`)**: Only the authenticated owner (`userId == request.auth.uid`) or a verified admin can read or list an order. Orders must start with `status == 'Confirmed'` and `createdAt == request.time`. Once an order reaches `Delivered` or `Cancelled`, non-admin users cannot mutate it.
5. **Review Moderation (`/reviews/{reviewId}`)**: Public `list` queries are strictly constrained to `resource.data.approved == true` unless the caller is the author or an admin. New reviews created by users must start with `approved == false`.
6. **Admin RBAC (`/admins/{uid}` & `/logs/{logId}`)**: Bootstrapped admin email `manishjjoshi1999@gmail.com` (`email_verified == true`) or `/admins/$(request.auth.uid)` grants admin rights. Only admins can read/write `/admins` and `/logs`.

## 2. Dirty Dozen Attack Payloads (All MUST fail with PERMISSION_DENIED)
1. **Unauthenticated Product Creation**: Anonymous client attempts `setDoc('/products/p999', { ... })` -> DENIED (`isAdmin()` fails).
2. **Customer Price Tampering**: Signed-in non-admin customer attempts `updateDoc('/products/p1', { price: 1 })` -> DENIED (`affectedKeys` only allows `stock`, `sold`, `updatedAt` for non-admin).
3. **Negative Stock Manipulation**: Customer attempts `updateDoc('/products/p1', { stock: -5, sold: 999 })` -> DENIED (`stock >= 0`).
4. **Self-Assigned Admin Role**: New user attempts `setDoc('/users/' + uid, { ..., role: 'admin', wallet: 999999 })` -> DENIED (`role == 'user' && wallet == 500`).
5. **Wallet Self-Credit**: Signed-in user attempts `updateDoc('/users/' + uid, { wallet: 50000 })` -> DENIED (`incoming().wallet <= existing().wallet`).
6. **Cross-User PII Read**: User A attempts `getDoc('/users/' + userB)` or `getDocs('/users')` -> DENIED (`isOwner` and `isAdmin` both false).
7. **Shadow Field Injection on Order**: User attempts `setDoc('/orders/FK1', { ..., isPaidOverride: true })` -> DENIED (`keys().hasOnly(...)` rejects ghost field).
8. **Order Hijacking (Identity Spoofing)**: User A attempts `setDoc('/orders/FK2', { userId: userB, ... })` -> DENIED (`incoming().userId == request.auth.uid`).
9. **Terminal State Unlocking**: Customer attempts `updateDoc('/orders/FK_DELIVERED', { status: 'Confirmed' })` on an already `Delivered` order -> DENIED (terminal state lock).
10. **Auto-Approved Review Injection**: Customer attempts `setDoc('/reviews/r99', { ..., approved: true })` -> DENIED (`approved == false` enforced on create).
11. **ID Poisoning (1KB ID)**: Attacker attempts `setDoc('/products/' + 'a'.repeat(500), ...)` -> DENIED (`isValidId` caps ID at 128 chars).
12. **Unverified Email Spoof**: User with `email: 'manishjjoshi1999@gmail.com'` and `email_verified: false` attempts admin write -> DENIED (`email_verified == true` required).
