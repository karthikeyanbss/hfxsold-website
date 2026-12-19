# Karthikeyan Baskaran · REALTOR® — website

Angular 20 static site with a Three.js 3D hero, Stripe Payment Links for booking, and a contact form.
No server needed, so it can be hosted for free.

| Page | Route | What it does |
|---|---|---|
| About | `/` | 3D animated skyline hero, bio, professional links (LinkedIn, NSAR, …) |
| Services | `/services` | Hire a Realtor / buying advice / selling advice cards → Stripe checkout |
| Contact | `/contact` | Form → Formspree (free) or falls back to the visitor's email app |
| Thank you | `/thank-you` | Where Stripe sends customers after paying |

## 1. Personalise
Everything you need to change is in **`src/app/site.config.ts`** (search for `TODO`):
bio, location, phone, email, LinkedIn / NSAR / Realtor.com URLs, prices and Stripe links.
To use a real photo, put `photo.jpg` in `public/` and swap the initials in `src/app/pages/home.ts`.

## 2. Run locally (VS Code)
1. Install Node.js LTS from https://nodejs.org (or `winget install OpenJS.NodeJS.LTS`).
2. Open this folder in VS Code → *Terminal → New Terminal*:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:4200

## 3. Connect Stripe payments (no code)
1. Stripe Dashboard → **Product catalogue** → create one product per service (set the price).
2. **Payment Links** → *New* → choose the product.
   - *After payment* → **Don't show confirmation page** → redirect to `https://YOUR-SITE/thank-you`
   - Optionally add a custom field like "Preferred date/time".
3. Copy the link (`https://buy.stripe.com/...`) into that service's `stripeLink` in `site.config.ts`.
4. Use **Test mode** links first (`buy.stripe.com/test_...`, card `4242 4242 4242 4242`), then switch to live links.

Keep the `price` text on the site matching the Stripe price.

## 4. Contact form (free)
Create a form at https://formspree.io, copy its endpoint (`https://formspree.io/f/xxxx`)
into `contact.formEndpoint`. Until then, the form opens the visitor's email app.

## 5. Free hosting
**Netlify (easiest, gives `your-name.netlify.app`)**
- Push this folder to a GitHub repo → netlify.com → *Add new site → Import from Git* → pick the repo.
  Build settings are read from `netlify.toml`. Or run `npm run build` and drag
  `dist/kb-realty/browser` onto https://app.netlify.com/drop.

**GitHub Pages (`username.github.io/repo`)**
- Push to a GitHub repo on branch `main` → *Settings → Pages → Source: GitHub Actions*.
  The workflow in `.github/workflows/deploy-pages.yml` builds and publishes it.

**Other free options:** Cloudflare Pages, Vercel, Firebase Hosting — build command `npm run build`,
output folder `dist/kb-realty/browser`, and set an SPA fallback to `index.html`.
