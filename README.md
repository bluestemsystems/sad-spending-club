# Sad Spending Club

A static storefront that intercepts impulse spending and redirects a cut to charity.
**You Spend. We Donate.**

## Run it locally

It's plain static files — just open `index.html` in a browser, or serve the folder:

```bash
cd ~/sad-spending-club
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | Home: hero, price comparison, current cause, shop CTA |
| `shop.html` | Product grid |
| `product.html` | Emotional Support T-Shirt page (size picker, add to cart) |
| `about.html` | About |
| `thanks.html` | Order confirmation (reads the last order) |
| `styles.css` | All styling + the brand palette as CSS variables |
| `svg.js` | Hand-drawn inline SVG illustration library |
| `app.js` | Cart (localStorage), checkout, config — **the swap point** |

The cart drawer + checkout modal markup is repeated on each page (no build step / no
framework on purpose). If you change one, update the others.

## Checkout is a MOCK right now

Buying opens a fake checkout modal and lands on a thank-you page. **No real charge.**
This was deliberate so the whole site is clickable before any payment setup.

## Going live (the only thing that changes)

Everything lives in the `CONFIG` block at the top of `app.js`:

1. **Make Stripe Payment Links.** In your Stripe dashboard, create one Payment Link
   per shirt size (S/M/L/XL) for $25.
2. **Paste them into `CONFIG.paymentLinks`**, keyed `productId|Size`, e.g.
   `'emotional-support-tee|M': 'https://buy.stripe.com/...'`.
3. **Flip `CONFIG.mode`** from `'mock'` to `'stripe'`.
4. **Confirm the cause** in `CONFIG.cause` (name / blurb / donation %).
   > ⚠️ The current cause (`Austin Pets Alive!`) is a **placeholder** — confirm or
   > replace before launch.

That's it. The "Make questionable choices" button now sends buyers to real Stripe.

### Note on Payment Links vs. carts
Stripe Payment Links handle **one item at a time**, which is fine for a single-product
MVP. If you later want true multi-item carts, you'll move from Payment Links to **Stripe
Checkout Sessions**, which needs a tiny backend (a Cloudflare Worker is a great fit).

### Fulfillment (Printful)
Stripe takes the money; it does **not** tell Printful to print + ship. Two paths:
- **Manual** (fine to start): you get the Stripe order, punch it into Printful by hand.
- **Automated**: a small Cloudflare Worker listens for the Stripe `checkout.session.completed`
  webhook and calls the Printful API to create the order. This is net-new backend work
  either way — the storefront above doesn't change.

## Tweaking the brand
- **Colors:** the `:root` variables at the top of `styles.css`.
- **Voice / taglines:** `TAGLINES` array and inline copy in the HTML.
- **Illustrations:** `svg.js` — each drawing is one inline SVG, intentionally wobbly.
- **Product / price / cause split:** `PRODUCTS` and `CONFIG` in `app.js`.
