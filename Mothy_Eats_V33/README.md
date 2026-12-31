# Mothy Eats V10 AI + Budget upgrade — Cloudflare Pages + Gemini AI

Mothy Eats V10 AI + Budget upgrade preserves the cookbook, custom recipes, meal planner, grocery list, local browser storage, PWA install files, export/import backup, and optional  grocery price search from v8.1.

## What changed
- Replaced Netlify Functions with Cloudflare Pages Functions in `functions/api/`.
- AI meal planner uses Google's Gemini Developer API (default model `gemini-3.5-flash-lite`) instead of OpenAI API.
- Frontend AI endpoints now use `/api/meal-plan` and `/api/ai-status`.
-  price lookup is ported to `/api/jewel-prices`; this is optional and requires a separate AZLabs key.
- `_routes.json` routes only `/api/*` requests through Functions so ordinary static/PWA assets stay static.

## Deploy from GitHub to Cloudflare Pages
1. Extract this ZIP. Upload/commit the files and folders **inside the ZIP** to the repository root. The `index.html` must be at the repository root (not inside an extra nested folder).
2. In Cloudflare, go to Workers & Pages → Create application → Pages → Import an existing Git repository.
3. Choose your GitHub repo and production branch `main`.
4. Build command: `exit 0`
5. Build output directory: `.` (repository root)
6. Deploy.

Official guide: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Configure Gemini API (free tier availability subject to Google quotas/region/policy)
1. Create a key in Google AI Studio: https://aistudio.google.com/apikey
2. In Cloudflare dashboard open your Pages project → Settings → Variables and Secrets (or Settings → Functions → Environment variables, UI wording may vary).
3. Add `GEMINI_API_KEY` as a secret and paste your key there. Never put it in app.js, index.html, GitHub, or the ZIP.
4. Optional: add `GEMINI_MODEL` with `gemini-3.5-flash-lite` if you want to explicitly set the default model.
5. Save, then trigger a new deployment so the Functions use the new secret.
6. Open the app → Settings → AI meal planner connection → Check AI connection.

Google AI Studio / Gemini API: https://ai.google.dev/gemini-api/docs

## Optional live  pricing
This feature is not included in the free Gemini tier and is not required for meal planning. If you have an AZLabs grocery API key, add it as Cloudflare secret `Meal cost estimates are approximate and based on AI estimation, not live store pricing.

## Privacy and limitations
- Gemini API key remains server-side as a Cloudflare secret.
- Recipe, grocery list, plan, and app settings are still saved in localStorage on the device/browser. Export your backup before changing browsers/devices.
- Gemini creates a plan by selecting recipe IDs from the recipes already in your cookbook. It does not invent new recipe cards or claim live inventory/price data.
- Free Gemini API quotas are limited and may vary by model, region, and Google's current terms. Cloudflare Pages Functions free plan has request quotas; see Cloudflare's current pricing/limits.
- Static app can work without AI backend; AI planning requires the deployed function and a valid Gemini API key.
\n
V13 adds Jewel-Osco to the shopping store selector and a Settings list of available kitchen appliances/tools (slow cooker, rice cooker, air fryer, Instant Pot, oven, stovetop, microwave, blender, food processor, toaster oven, grill, Dutch oven). Saved selections are included in the AI meal-plan request.

V14 adds Mariano’s and Costco to the grocery store selector (alongside Jewel-Osco). Existing kitchen tool preferences and itemized package-cost estimates are retained.


## V32 Fix
Corrected an over-escaped URL validation regular expression in app.js that caused a JavaScript syntax error and prevented the Recipe, Grocery List, and Settings tab handlers from loading. Updated service-worker cache version.
