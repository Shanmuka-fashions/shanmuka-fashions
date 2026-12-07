# Shanmuka Fashions

Official e-commerce storefront, real-time Supabase inventory engine, and Atelier POS/Admin portal for **Shanmuka Fashions** (Narasaraopeta, Andhra Pradesh 522601).

Live Production URL: https://shanmuka-fashions.vercel.app

## Vercel Deployment

1. Import `.env` (see `.env.example` for required keys) under **Vercel Project Settings → Environment Variables**.
2. Build configuration is defined in `vercel.json` (`node scripts/build_vercel_env.js` generates `scripts/sf_env.js` at build time).
3. Add your deployed Vercel domain to **Supabase → Authentication → URL Configuration → Redirect URLs** for Google OAuth.

