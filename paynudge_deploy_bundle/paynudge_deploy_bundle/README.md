# PayNudge — Gumroad + Vercel Deploy-Ready Bundle

## 1. Deploy to Vercel (60 Seconds)
1. Unzip this folder and import it into https://vercel.com/new (or push to GitHub and connect).
2. `index.html`, `vercel.json`, and `api/verify-license.js` deploy automatically with zero build step.

## 2. Connect Gumroad ($19/mo Pro)
1. On Gumroad, create a Membership/Subscription product called **PayNudge Pro** at **$19/month**.
2. In the product's **Content** tab, click **Insert -> License key** and copy the **Product ID** shown in that block.
3. Add `GUMROAD_PRODUCT_ID` as an Environment Variable in Vercel (optional — or paste it in the app's **Pro & Billing** panel).
4. Paste your Gumroad product URL (`https://yourname.gumroad.com/l/paynudge-pro`) into **Pro & Billing** (or hardcode `checkoutUrl` in `index.html`).
5. Customers who buy on Gumroad receive an instant license key that unlocks PayNudge Pro via `/api/verify-license`.
