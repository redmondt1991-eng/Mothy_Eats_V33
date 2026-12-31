MOTHY EATS V10 AI + BUDGET UPGRADE — CLOUDFLARE PAGES PACKAGE

IMPORTANT: Deploy this as a CLOUDFLARE PAGES project, not a Worker.
Your existing mothy-eats-v9 project currently serves the default Worker “Hello world” because it is the wrong project type for this website package.

PACKAGE CONTENTS
- Static app at the ZIP root (index.html, app.js, styles.css, icons, manifest, service worker)
- Cloudflare Pages Functions in functions/api/ for Gemini meal planning and optional  price lookup

DEPLOY (Git integration is required for the Pages Functions)
1. Extract this ZIP. Commit/upload the files and folders inside it to the root of a GitHub repository. Make sure index.html is at the repository root.
2. In Cloudflare Dashboard → Workers & Pages → Create application.
3. Choose Pages / Connect to Git (not Workers, not Hello World). Select the repository and main branch.
4. Build command: exit 0
5. Build output directory: .
6. Deploy.
7. Open the new Pages project’s production URL.

GEMINI KEY
1. Create a key at https://aistudio.google.com/apikey
2. In the NEW PAGES project → Settings → Variables and Secrets, add a Production secret named GEMINI_API_KEY with your key.
3. Save and redeploy. In Mothy Eats Settings, use Check AI connection.
Never put the API key in frontend files or GitHub.

OPTIONAL PRICE LOOKUP
Meal cost estimates are approximate and based on AI estimation, not live store pricing.

NOTES
- Gemini generates new recipe cards, saves them to the cookbook, and uses budget targets for estimated meal costs.
- Recipe and planner data are stored locally in the browser. Use Export Backup before switching devices or clearing browser data.
- Cloudflare Pages Functions require a Git-based deployment; a simple static drag-and-drop upload will not deploy the functions.
\n
V14 adds Mariano’s and Costco to the grocery store selector (alongside Jewel-Osco). Existing kitchen tool preferences and itemized package-cost estimates are retained.
