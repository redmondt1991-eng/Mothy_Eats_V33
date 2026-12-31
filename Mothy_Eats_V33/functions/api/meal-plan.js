const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store"
};

export async function onRequest({ request, env }) {
  if (request.method === "OPTIONS") return new Response("", { status: 204, headers: cors });
  if (request.method === "GET") return json({ endpoint: "Mothy Eats AI meal planner", ready: !!env.GEMINI_API_KEY, accepts: "POST", message: "Send meal preferences to generate a budget-conscious meal plan and new recipe cards." });
  if (request.method !== "POST") return json({ error: "Use POST to generate a meal plan." }, 405);
  const key = env.GEMINI_API_KEY;
  if (!key) return json({ error: "Missing GEMINI_API_KEY. Add it in Cloudflare Pages Settings → Variables and Secrets." }, 500);
  let p;
  try { p = await request.json(); } catch { return json({ error: "Invalid JSON request body." }, 400); }
  const dinners = Math.max(1, Math.min(14, Number(p.dinners) || 5));
  const people = Math.max(1, Math.min(20, Number(p.people) || 2));
  const budget = Math.max(1, Number(p.budget) || 100);
  const existing = Array.isArray(p.recipes) ? p.recipes.slice(0,100).map(r=>({name:r.name,category:r.category,method:r.method,costPerPerson:r.costPerPerson})) : [];
  const prompt = `You are Mothy Eats, a practical home-cooking meal planner. Generate a plan of exactly ${dinners} distinct dinner recipe cards for ${people} people.
Budget is a HARD target: total estimated ingredient cost for all ${dinners} dinners should be at or below $${budget.toFixed(2)} for the household. Estimate cost per person for each recipe and make the sum costPerPerson × ${people} across meals fit the budget. If a strict target is difficult, still make the lowest-cost practical plan and clearly note it.
Selected store: ${p.store || "Any store"}.
IMPORTANT STORE-SPECIFIC TAILORING: Make ingredient choices, package sizes/format assumptions, recipe style, substitutions, and estimated ingredient costs sensible for the selected retailer. For Jewel-Osco or Mariano’s, use typical mainstream supermarket products and reasonable budget-conscious grocery estimates. For Trader Joe’s, favor ingredients and convenient/prepared components commonly associated with Trader Joe’s (such as its sauces, frozen items, seasonings, and value-oriented specialty products) where they genuinely fit the recipe, while keeping the recipes practical and not relying on obscure or guaranteed-exclusive items. For Costco, account for bulk/package sizes and reuse ingredients across meals so buying larger quantities makes sense. For Aldi, favor value-oriented basics. For Target, Walmart, Kroger, Whole Foods, or Any store, tailor choices to a typical assortment and price level for that retailer/store type.
All costs and store availability are estimates based on general knowledge, NOT live store prices, inventory, promotions, or a verified shopping list. Clearly label the plan and per-recipe costs as ESTIMATES, and state that actual prices and availability may differ. Do not claim to have checked store pricing or inventory.
Diet/eating style: ${p.diet || "Balanced"}. Cooking style: ${p.cookingStyle || "Any"}.
Avoid: ${p.avoid || "none"}. Prefer/use up: ${p.prefer || "none"}. Additional notes: ${p.notes || "none"}.
Generate NEW recipes, not just selections from the saved cookbook. You may use the cookbook below as inspiration but do not copy its recipe names. Each recipe must have a complete ingredient list and practical numbered cooking steps.
Return ONLY valid JSON with this shape:
{"recipes":[{"name":"Recipe title","desc":"Short description","time":30,"category":"Balanced","method":"Quick","cost":4.5,"day":"Dinner 1","ingredients":["1 lb — chicken — Meat","1 cup — rice — Pantry"],"steps":["Step one","Step two"]}],"estimatedHouseholdTotal":45.00,"budgetNote":"Short note on budget assumptions"}
Use numeric cost as estimated cost PER PERSON, in USD. Ingredients should use amount — ingredient — aisle format. Include safe cooking temperatures when relevant. No markdown fences.
Existing cookbook (context only): ${JSON.stringify(existing)}`;
  try {
    const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.65 } })
    });
    const data = await response.json();
    if (!response.ok) return json({ error: data.error?.message || `Gemini API returned HTTP ${response.status}` }, 502);
    const text = (data.candidates?.[0]?.content?.parts || []).map(x => x.text || "").join("").trim();
    let result; try { result = JSON.parse(text.replace(/^```(?:json)?\\s*/i, "").replace(/\\s*```$/, "")); } catch { return json({ error: "Gemini returned invalid JSON. Please try again." }, 502); }
    const generated = (result.recipes || []).slice(0, dinners).filter(r => r && r.name && Array.isArray(r.ingredients) && Array.isArray(r.steps)).map((r,i)=>({
      id: "ai-"+Date.now().toString(36)+"-"+i+"-"+Math.random().toString(36).slice(2,6),
      name: String(r.name).slice(0,120), desc: String(r.desc||"AI-generated dinner recipe").slice(0,300),
      time: Math.max(5,Math.min(600,Number(r.time)||30)), category: String(r.category||p.diet||"Balanced"),
      method: String(r.method||"Quick"), cost: Math.max(0.5,Math.min(100,Number(r.cost)||5)),
      day: String(r.day||`Dinner ${i+1}`), ingredients:r.ingredients.slice(0,40).map(x=>String(x).slice(0,180)),
      steps:r.steps.slice(0,20).map(x=>String(x).slice(0,500))
    }));
    if (generated.length < dinners) return json({ error: `AI generated ${generated.length} complete recipes, but ${dinners} were requested. Try again.` }, 502);
    const householdEstimate = generated.reduce((sum,r)=>sum+r.cost*people,0);
    return json({ recipes: generated, meals: generated.map(r=>({id:r.id,day:r.day})), estimatedHouseholdTotal: Number(householdEstimate.toFixed(2)), budget: budget, withinBudget: householdEstimate<=budget, budgetNote: String(result.budgetNote||"Store-tailored ingredient costs are estimates only—not live store prices or inventory. Actual prices and availability may differ.") + " Store-specific costs and ingredient choices are estimates, not live retailer data." });
  } catch (e) { return json({ error: "Could not reach Gemini API from Cloudflare backend." }, 502); }
}
function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: cors }); }
