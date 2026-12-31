# Mothy Eats V11 — AI Meal Estimator

This package includes the V10 AI meal-planning and budget improvements, plus manual recipe saving and a simplified Settings page.

## Features
- Gemini-generated meal ideas and recipe cards.
- Generated recipes remain in the meal plan as drafts until you choose **Add to cookbook**.
- Budget-aware meal planning and estimated meal costs.
- AI connection check.
- Recipe, meal-plan, grocery list, import/export backup features from the prior app.
- No Jewel-Osco product pricing, AZ Labs pricing panel, or live grocery-price lookup UI.

## Cloudflare Pages setup
- Upload/deploy the app files with `index.html` at the published root.
- Use the included `functions/` folder for the Pages API functions.
- Set `GEMINI_API_KEY` as a Cloudflare Pages secret/environment variable for Functions.
- AI endpoint: `/api/meal-plan`
- AI status endpoint: `/api/ai-status`

## Cost estimates
Meal costs are AI-generated estimates, not live retailer prices or guaranteed checkout totals. They can vary with servings, ingredient brands, package sizes, and local availability.

Cloudflare Pages settings for this package: Repository root directory blank; Build command blank; Build output directory blank or `.`. The app files are at the repository root, so do not set the output directory to the ZIP/folder name.

V12 changes: removed the live grocery price search. Recipe detail and weekly plan now show itemized approximate purchase prices using whole standard packages/items (for example, garlic is estimated as a whole bulb, not three cloves). These are rough local estimate rules, not live retailer prices; unusual ingredients use a generic estimate.
