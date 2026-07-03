/* =========================================================
   Sad Spending Club — store logic
   Cart lives in localStorage. Checkout is a MOCK by default.

   ╔══════════════════════════════════════════════════════╗
   ║  GOING LIVE — THE ONLY THINGS YOU CHANGE ARE HERE.    ║
   ║  1. Flip CONFIG.mode from 'mock' to 'stripe'.        ║
   ║  2. Paste your Stripe Payment Link per size into     ║
   ║     CONFIG.paymentLinks (keys are "ProductId|Size"). ║
   ║  3. (Optional) set CONFIG.cause to the live cause.   ║
   ║  Nothing else in the site needs to change.           ║
   ╚══════════════════════════════════════════════════════╝
   ========================================================= */

const CONFIG = {
  // 'mock'  -> fake checkout modal + thank-you page (no real charge)
  // 'stripe' -> redirect the buyer to a real Stripe Payment Link
  mode: 'mock',

  // The cause everything currently funds. Swap on your rotation schedule.
  // NOTE: placeholder — confirm/replace before launch.
  cause: {
    name: 'Austin Pets Alive!',
    blurb: 'A no-kill shelter that takes in the animals other shelters can\'t. Real dogs. Real money.',
    donationPct: 20,
  },

  // Stripe Payment Links, one per variant. Only used when mode === 'stripe'.
  // Create these in your Stripe dashboard, then paste the URLs here.
  // Key format:  `${productId}|${size}`
  paymentLinks: {
    // 'emotional-support-tee|S': 'https://buy.stripe.com/xxxxxxxx',
    // 'emotional-support-tee|M': 'https://buy.stripe.com/xxxxxxxx',
    // 'emotional-support-tee|L': 'https://buy.stripe.com/xxxxxxxx',
    // 'emotional-support-tee|XL': 'https://buy.stripe.com/xxxxxxxx',
  },
};

/* ---------------- product catalog ----------------
   Single source of truth for products. Shop + product
   pages read from here so copy stays in one spot.       */
const PRODUCTS = {
  'emotional-support-tee': {
    id: 'emotional-support-tee',
    name: 'Emotional Support T-Shirt',
    price: 25,
    svg: 'shirt',
    blurb: 'A shirt for when your brain had a rough Tuesday.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
};

/* ---------------- cart state ---------------- */
const CART_KEY = 'ssc_cart_v1';

function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
  updateCartCount();
}
function cartCount() {
  return readCart().reduce((n, i) => n + i.qty, 0);
}
function cartSubtotal() {
  return readCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}
function donationAmount(subtotal = cartSubtotal()) {
  return Math.round(subtotal * (CONFIG.cause.donationPct / 100) * 100) / 100;
}

function addToCart(productId, size, qty = 1) {
  const p = PRODUCTS[productId];
  if (!p) return;
  const cart = readCart();
  const key = `${productId}|${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, productId, name: p.name, size, price: p.price, svg: p.svg, qty });
  }
  writeCart(cart);
  openDrawer();
  confettiNudge();
}

function setQty(key, delta) {
  const cart = readCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  const next = item.qty <= 0 ? cart.filter(i => i.key !== key) : cart;
  writeCart(next);
}
function removeItem(key) {
  writeCart(readCart().filter(i => i.key !== key));
}

/* ---------------- money formatting ---------------- */
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');

/* ---------------- cart count badge ---------------- */
function updateCartCount() {
  const n = cartCount();
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = n;
    el.style.display = n > 0 ? 'grid' : 'none';
  });
}

/* ---------------- cart drawer ---------------- */
function openDrawer() {
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-scrim')?.classList.add('open');
}
function closeDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-scrim')?.classList.remove('open');
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const footEl = document.getElementById('cart-foot');
  if (!itemsEl) return;

  const cart = readCart();
  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="empty-cart">
        <span data-svg="cart"></span>
        <p>Your cart is empty.<br>A rare moment of restraint.</p>
      </div>`;
    if (footEl) footEl.style.display = 'none';
    injectSVGs(itemsEl);
    return;
  }

  itemsEl.innerHTML = cart.map(i => `
    <div class="line-item">
      <div class="li-thumb"><span data-svg="${i.svg}"></span></div>
      <div>
        <div class="li-name">${i.name}</div>
        <div class="li-meta">Size ${i.size}</div>
        <div class="qty">
          <button aria-label="decrease" onclick="setQty('${i.key}', -1)">–</button>
          <span>${i.qty}</span>
          <button aria-label="increase" onclick="setQty('${i.key}', 1)">+</button>
          <button class="remove" onclick="removeItem('${i.key}')">remove</button>
        </div>
      </div>
      <div class="li-price">${money(i.price * i.qty)}</div>
    </div>`).join('');

  const sub = cartSubtotal();
  const don = donationAmount(sub);
  if (footEl) {
    footEl.style.display = 'block';
    footEl.innerHTML = `
      <div class="cart-totals"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="cart-totals donation"><span>Goes to ${CONFIG.cause.name} (${CONFIG.cause.donationPct}%)</span><span>${money(don)}</span></div>
      <div class="cart-totals total"><span>Total</span><span>${money(sub)}</span></div>
      <button class="btn green" style="width:100%; justify-content:center; margin-top:12px;" onclick="checkout()">
        Make questionable choices
      </button>
      <p class="tiny muted center" style="margin:.6em 0 0;">You were going to spend it anyway.</p>`;
  }
  injectSVGs(itemsEl);
}

/* =========================================================
   CHECKOUT — the swap point.
   mock   -> open the fake modal
   stripe -> redirect to the matching Stripe Payment Link
   ========================================================= */
function checkout() {
  const cart = readCart();
  if (cart.length === 0) return;

  if (CONFIG.mode === 'stripe') {
    // Payment Links handle one item; for a single-product MVP that's fine.
    // (Multi-item carts would need Stripe Checkout via a small backend.)
    const first = cart[0];
    const link = CONFIG.paymentLinks[`${first.productId}|${first.size}`];
    if (link) { window.location.href = link; return; }
    console.warn('No Stripe Payment Link configured for', first.key, '— falling back to mock.');
  }

  openMockCheckout();
}

/* ---------------- mock checkout modal ---------------- */
function openMockCheckout() {
  const modal = document.getElementById('checkout-modal');
  if (!modal) { // no modal on this page — bounce to home where it lives
    window.location.href = 'index.html#checkout';
    return;
  }
  closeDrawer();
  modal.classList.add('open');
}
function closeMockCheckout() {
  document.getElementById('checkout-modal')?.classList.remove('open');
}

function placeMockOrder(e) {
  if (e) e.preventDefault();
  const sub = cartSubtotal();
  const don = donationAmount(sub);
  const summary = {
    items: readCart(),
    subtotal: sub,
    donation: don,
    cause: CONFIG.cause.name,
    pct: CONFIG.cause.donationPct,
    orderId: 'SSC-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
  };
  sessionStorage.setItem('ssc_last_order', JSON.stringify(summary));
  localStorage.removeItem(CART_KEY);
  window.location.href = 'thanks.html';
}

/* ---------------- a tiny celebratory wobble ---------------- */
function confettiNudge() {
  const badge = document.querySelector('.cart-count');
  if (!badge) return;
  badge.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }],
    { duration: 280, easing: 'ease-out' }
  );
}

/* ---------------- tagline rotator (home hero) ---------------- */
const TAGLINES = [
  'For when you were going to spend money anyway.',
  'Today\'s coping mechanism has a charitable component.',
  'Financial decisions were made.',
  'Bad day. Gooder impact.',
  'Questionable decisions. Meaningful outcomes.',
  'Receipts we can feel okay about.',
];
function startRotator() {
  const el = document.querySelector('[data-rotator]');
  if (!el) return;
  let i = 0;
  el.textContent = TAGLINES[0];
  setInterval(() => {
    i = (i + 1) % TAGLINES.length;
    el.style.opacity = 0;
    setTimeout(() => { el.textContent = TAGLINES[i]; el.style.opacity = 1; }, 250);
  }, 3600);
  el.style.transition = 'opacity .25s ease';
}

/* ---------------- expose cause/config to pages ---------------- */
function hydrateCause() {
  document.querySelectorAll('[data-cause-name]').forEach(el => el.textContent = CONFIG.cause.name);
  document.querySelectorAll('[data-cause-blurb]').forEach(el => el.textContent = CONFIG.cause.blurb);
  document.querySelectorAll('[data-cause-pct]').forEach(el => el.textContent = CONFIG.cause.donationPct + '%');
}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
  startRotator();
  hydrateCause();

  // open checkout if we arrived via a "checkout" deep link
  if (location.hash === '#checkout' && readCart().length) {
    setTimeout(openMockCheckout, 200);
  }
});
