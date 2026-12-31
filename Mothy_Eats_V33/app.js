const $=id=>document.getElementById(id), uid=()=>Math.random().toString(36).slice(2,10);
const starter=[
["Lemon Garlic Chicken & Rice","Bright one-pan chicken with fluffy rice.",30,"Balanced","Quick",5.5,["1 lb — chicken breast — Meat","1 cup — rice — Pantry","1 — lemon — Produce","3 cloves — garlic — Produce","2 cups — chicken broth — Pantry","1 tbsp — olive oil — Pantry"],["Season chicken with salt, pepper, and garlic.","Brown chicken in oil; add rice and broth.","Cover and simmer until rice is tender and chicken is cooked.","Finish with lemon juice and serve."]],
["Air Fryer Salmon Bowls","Salmon, rice, cucumber and a tangy sauce.",25,"Pescatarian","Air fryer",7.5,["1 lb — salmon — Seafood","2 cups — cooked rice — Pantry","1 — cucumber — Produce","1 — avocado — Produce","2 tbsp — soy sauce — Pantry","1 tbsp — mayo — Dairy"],["Cut salmon into cubes and season.","Air fry at 400°F for 7–10 minutes, until cooked.","Serve over rice with cucumber and avocado.","Mix soy sauce and mayo for a quick drizzle."]],
["Turkey Taco Skillet","Easy taco-seasoned turkey with beans and peppers.",25,"High protein","Quick",5,["1 lb — ground turkey — Meat","1 — bell pepper — Produce","1 can — black beans — Pantry","1 cup — corn — Frozen","1 packet — taco seasoning — Pantry","1 cup — shredded cheese — Dairy"],["Brown turkey in a skillet.","Add pepper, beans, corn and seasoning.","Simmer 8 minutes; top with cheese.","Serve with tortillas or rice if desired."]],
["Creamy Chickpea Spinach Curry","Cozy vegetarian curry with pantry staples.",25,"Vegetarian","Quick",4.5,["2 cans — chickpeas — Pantry","1 can — coconut milk — Pantry","4 cups — spinach — Produce","1 — onion — Produce","2 tbsp — curry paste — Pantry","2 cups — rice — Pantry"],["Cook onion until soft.","Stir in curry paste, chickpeas and coconut milk.","Simmer 12 minutes; fold in spinach.","Serve over rice."]],
["Slow Cooker Salsa Chicken","Tender shredded chicken for bowls or tacos.",240,"High protein","Slow cooker",5,["2 lb — chicken thighs — Meat","1 jar — salsa — Pantry","1 can — black beans — Pantry","1 — lime — Produce","1 tsp — cumin — Pantry"],["Add chicken, salsa, beans and cumin to slow cooker.","Cook on low 5–6 hours or high 3–4 hours until chicken is done.","Shred chicken and squeeze lime over it.","Serve in bowls, tacos or lettuce wraps."]],
["Veggie Fried Rice","Fast flexible dinner using leftover rice.",20,"Vegetarian","Quick",3.5,["3 cups — cooked rice — Pantry","2 cups — mixed vegetables — Frozen","2 — eggs — Dairy","3 tbsp — soy sauce — Pantry","2 — green onions — Produce"],["Scramble eggs in a hot skillet; set aside.","Stir-fry vegetables, then add rice.","Season with soy sauce and return eggs to pan.","Top with green onions."]],
["Keto Beef & Broccoli","Savory skillet dinner, low in carbs.",25,"Keto","Quick",7,["1 lb — beef strips — Meat","1 lb — broccoli — Produce","3 tbsp — soy sauce — Pantry","2 cloves — garlic — Produce","1 tbsp — sesame oil — Pantry"],["Sear beef in sesame oil; remove from pan.","Cook broccoli with a splash of water until crisp-tender.","Add garlic, soy sauce and beef; toss to coat.","Serve as-is or with cauliflower rice."]],
["Air Fryer Crispy Tofu","Crispy tofu with vegetables and rice.",25,"Vegan","Air fryer",4.5,["1 block — firm tofu — Produce","1 tbsp — cornstarch — Pantry","2 cups — rice — Pantry","1 — broccoli — Produce","2 tbsp — soy sauce — Pantry"],["Press tofu and cube it.","Toss with soy sauce and cornstarch.","Air fry at 390°F for 12–15 minutes, shaking once.","Serve with rice and steamed broccoli."]],
["Pesto Pasta with Chicken","Pasta, chicken and greens in basil pesto.",25,"Balanced","Quick",6,["12 oz — pasta — Pantry","1 lb — chicken — Meat","1 jar — pesto — Pantry","2 cups — spinach — Produce","1/4 cup — parmesan — Dairy"],["Boil pasta; reserve a little pasta water.","Cook chicken in a skillet until done.","Toss pasta with chicken, pesto and spinach.","Loosen with pasta water and finish with parmesan."]],
["Black Bean Stuffed Sweet Potatoes","Filling plant-based dinner with lime crema.",35,"Vegetarian","Comfort food",4,["4 — sweet potatoes — Produce","1 can — black beans — Pantry","1 cup — corn — Frozen","1 — lime — Produce","1/2 cup — sour cream — Dairy"],["Bake sweet potatoes at 400°F until tender, about 30–40 minutes.","Warm beans and corn with seasoning.","Split potatoes and fill with bean mixture.","Add lime juice and a spoon of sour cream."]],
["Greek Tuna Chickpea Salad","No-cook dinner salad with lemon dressing.",15,"Pescatarian","Quick",5,["2 cans — tuna — Seafood","1 can — chickpeas — Pantry","1 — cucumber — Produce","1 pint — cherry tomatoes — Produce","1/2 cup — feta — Dairy","1 — lemon — Produce"],["Drain tuna and chickpeas.","Chop cucumber and tomatoes.","Combine everything with feta.","Dress with lemon, olive oil, salt and pepper."]]
];
let recipes=JSON.parse(localStorage.getItem("me_recipes")||"null")||starter.map((r,i)=>({id:"s"+i,name:r[0],desc:r[1],time:r[2],category:r[3],method:r[4],cost:r[5],ingredients:r[6],steps:r[7],starter:true}));
let groceries=JSON.parse(localStorage.getItem("me_groceries")||"[]"), plan=JSON.parse(localStorage.getItem("me_plan")||"[]"), settings=JSON.parse(localStorage.getItem("me_settings")||"{}");
function save(){localStorage.setItem("me_recipes",JSON.stringify(recipes));localStorage.setItem("me_groceries",JSON.stringify(groceries));localStorage.setItem("me_plan",JSON.stringify(plan));localStorage.setItem("me_settings",JSON.stringify(settings))}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2300)}
function showTab(t){document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id===t));document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===t));if(t==="recipes")renderRecipes();if(t==="groceries")renderGroceries()}
document.querySelectorAll(".tab").forEach(b=>{
 b.addEventListener("click",ev=>{ev.preventDefault();showTab(b.dataset.tab)});
});

function recipeCard(r){return `<article class="recipe-card">${r.photo?`<img class="recipe-photo" src="${esc(r.photo)}" alt="${esc(r.name)}" loading="lazy">`:""}<h3>${esc(r.name)}</h3><p>${esc(r.desc||"Home-cooked favorite")}</p><div class="meta"><span class="pill">${r.time} min</span><span class="pill">${esc(r.category)}</span><span class="pill">$${Number(r.cost).toFixed(2)}/person est.</span></div><div class="actions"><button class="secondary" onclick="detail('${r.id}')">View recipe</button><button class="primary" onclick="addToPlan('${r.id}')">Add to plan</button><button class="danger" onclick="deleteRecipe('${r.id}')">Delete</button></div></article>`}
window.deleteRecipe=id=>{let r=getRecipe(id);if(!r)return;if(!confirm(`Delete "${r.name}" from your cookbook? This cannot be undone.`))return;recipes=recipes.filter(x=>x.id!==id);plan=plan.filter(x=>x.recipeId!==id&&x.id!==id);save();renderRecipes();if(selectedRecipe?.id===id&&$("recipeDetail").open)$("recipeDetail").close();toast("Recipe deleted from cookbook")};
function renderRecipes(){let q=$("recipeSearch").value.toLowerCase(),f=$("recipeFilter").value;$("recipeCards").innerHTML=recipes.filter(r=>!r.aiDraft&&(r.name+" "+r.desc+" "+r.ingredients.join(" ")).toLowerCase().includes(q)&&(f==="All"||r.method.includes(f)||r.category===f)).map(recipeCard).join("")||"<p>No recipes match. Try another search.</p>"}
$("recipeSearch").oninput=renderRecipes;$("recipeFilter").onchange=renderRecipes;
let selectedRecipe=null;
window.detail=id=>{selectedRecipe=getRecipe(id);$("detailTitle").textContent=selectedRecipe.name;$("detailEdit").textContent=selectedRecipe.aiDraft?"Add to cookbook":"Edit recipe";$("detailBody").innerHTML=`${selectedRecipe.photo?`<img class="recipe-photo" src="${esc(selectedRecipe.photo)}" alt="${esc(selectedRecipe.name)}">`:""}<p>${esc(selectedRecipe.desc)}</p><p><b>${selectedRecipe.time} min · $${selectedRecipe.cost}/person estimated</b></p><h3>Ingredients</h3><ul>${selectedRecipe.ingredients.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>Estimated purchase cost by ingredient</h3><p><small>Estimates price a whole standard package/item, not just the amount used in the recipe.</small></p><ul>${recipePurchaseBreakdown(selectedRecipe).map(x=>`<li>${esc(x.qty)} ${esc(x.name)} — buy ${esc(x.pack)}: <b>$${x.price.toFixed(2)}</b></li>`).join("")}</ul><p><b>Estimated purchase total: $${recipePurchaseTotal(selectedRecipe).toFixed(2)}</b></p><h3>Steps</h3><ol>${selectedRecipe.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`;$("recipeDetail").showModal()};
$("closeDetail").onclick=()=>$("recipeDetail").close();
$("detailAdd").onclick=()=>{addIngredients(selectedRecipe);$("recipeDetail").close();showTab("groceries")};
$("detailEdit").onclick=()=>{if(selectedRecipe?.aiDraft){saveAiRecipe(selectedRecipe.id);$("recipeDetail").close();return}let r=selectedRecipe;fillForm(r);$("recipeDetail").close();$("recipeDialog").showModal()};
$("detailPlan").onclick=()=>{addToPlan(selectedRecipe.id);$("recipeDetail").close();showTab("planner")};
$("detailDelete").onclick=()=>{let id=selectedRecipe.id;$("recipeDetail").close();deleteRecipe(id)};
let recipePhotoData="";
function fillForm(r){recipePhotoData=r?.photo||"";$("rPhoto").value="";$("recipePhotoPreview").innerHTML=recipePhotoData?`<img class="recipe-photo" src="${esc(recipePhotoData)}" alt="Recipe photo preview">`:"";$("editId").value=r?.id||"";$("dialogTitle").textContent=r?"Edit recipe":"Add a recipe";$("rName").value=r?.name||"";$("rDesc").value=r?.desc||"";$("rTime").value=r?.time||30;$("rCategory").value=r?.category||"Balanced";$("rMethod").value=r?.method||"Any";$("rCost").value=r?.cost||5;$("rIngredients").value=(r?.ingredients||[]).join("\n");$("rSteps").value=(r?.steps||[]).join("\n")}
$("importRecipe").onclick=()=>$("importDialog").showModal();$("closeImport").onclick=()=>$("importDialog").close();$("cancelImport").onclick=()=>$("importDialog").close();
$("importForm").onsubmit=async e=>{e.preventDefault();let url=$("importUrl").value.trim(),file=$("importPhoto").files[0];
if(url&&!/^https?:\/\//i.test(url))url="https://"+url;
if(url){try{let parsed=new URL(url);if(!["http:","https:"].includes(parsed.protocol)||!parsed.hostname.includes("."))throw new Error();url=parsed.href}catch{toast("Please paste a valid website link, such as https://example.com/recipe");return}}
if(!url&&!file){toast("Add a webpage link or recipe photo");return}let payload={url};if(file){if(!file.type.startsWith("image/")){toast("Please select an image");return}payload.image=await new Promise((resolve,reject)=>{let rd=new FileReader();rd.onload=()=>resolve(String(rd.result).split(",")[1]);rd.onerror=reject;rd.readAsDataURL(file)});payload.mimeType=file.type}let btn=$("runImport");btn.disabled=true;btn.textContent="Reading recipe…";try{let res=await fetch("/api/import-recipe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}),data=await res.json();if(!res.ok)throw Error(data.error||"Recipe import failed");let r=data.recipe||data;if(r.photoUrl)r.photo=r.photoUrl;if(!r.name||!Array.isArray(r.ingredients))throw Error("Could not identify a complete recipe");fillForm(null);$("rName").value=r.name;$("rDesc").value=r.desc||"Imported recipe";$("rTime").value=Number(r.time)||30;$("rCategory").value=[...$("rCategory").options].some(o=>o.value===r.category)?r.category:"Balanced";$("rMethod").value=[...$("rMethod").options].some(o=>o.value===r.method)?r.method:"Quick";$("rCost").value=Number(r.cost)||5;$("rIngredients").value=r.ingredients.join("\n");$("rSteps").value=(r.steps||[]).join("\n");$("importDialog").close();$("recipeDialog").showModal();toast("Recipe extracted—review it and save") }catch(err){toast(err?.message==="The string did not match the expected pattern."?"Could not process that link. Try copying the direct recipe page URL, or upload a screenshot.":(err.message||"Import failed"))}finally{btn.disabled=false;btn.textContent="Extract recipe"}};
$("addRecipe").onclick=()=>{fillForm(null);$("recipeDialog").showModal()};$("closeDialog").onclick=()=>$("recipeDialog").close();$("cancelRecipe").onclick=()=>$("recipeDialog").close();
$("rPhoto").onchange=async()=>{let file=$("rPhoto").files[0];if(!file)return;if(!file.type.startsWith("image/")){toast("Choose an image file");return}if(file.size>5*1024*1024){toast("Please choose a photo under 5 MB");$("rPhoto").value="";return}recipePhotoData=await new Promise((resolve,reject)=>{let rd=new FileReader();rd.onload=()=>resolve(String(rd.result));rd.onerror=reject;rd.readAsDataURL(file)});$("recipePhotoPreview").innerHTML=`<img class="recipe-photo" src="${recipePhotoData}" alt="Recipe photo preview">`};
$("recipeForm").onsubmit=e=>{e.preventDefault();let id=$("editId").value||uid(),r={id,photo:recipePhotoData,name:$("rName").value.trim(),desc:$("rDesc").value.trim(),time:+$("rTime").value,category:$("rCategory").value,method:$("rMethod").value,cost:+$("rCost").value,ingredients:$("rIngredients").value.split("\n").map(x=>x.trim()).filter(Boolean),steps:$("rSteps").value.split("\n").map(x=>x.trim()).filter(Boolean)};let i=recipes.findIndex(x=>x.id===id);if(i>=0)recipes[i]=r;else recipes.unshift(r);save();$("recipeDialog").close();renderRecipes();toast("Recipe saved")};
function addIngredients(r){r.ingredients.forEach(line=>{let parts=line.split("—").map(x=>x.trim()),name=(parts[1]||parts[0]).toLowerCase(),existing=groceries.find(g=>g.name.toLowerCase()===name);if(existing){existing.qty=existing.qty+" + "+(parts[0]||"");existing.sources=[...(existing.sources||[]),r.name]}else groceries.push({id:uid(),qty:parts[0]||"",name:parts[1]||parts[0],aisle:parts[2]||"Other",checked:false,sources:[r.name]})});save();renderGroceries();toast("Ingredients added")}
function addToPlan(id){let r=recipes.find(x=>x.id===id);if(!plan.some(x=>x.id===id))plan.push({id,day:"Dinner "+(plan.length+1)});save();renderPlan();toast("Added to meal plan")}
function getRecipe(id){return recipes.find(x=>x.id===id)}

function purchaseEstimate(line){
 const parts=String(line).split("—").map(x=>x.trim());
 const qty=parts[0]||"as needed",name=(parts[1]||parts[0]||line).toLowerCase();
 let price=3.49,pack="one standard package/item";
 const rules=[
  [/garlic/,1.29,"1 whole bulb"],[/onion/,1.49,"1 lb bag or 1 large onion"],[/lemon|lime/,0.79,"1 whole piece"],[/egg/,3.99,"1 dozen"],[/milk/,3.49,"1 gallon"],[/butter/,4.49,"1 lb package"],[/cheese|cheddar|mozzarella|parmesan/,4.49,"8 oz package"],[/chicken/,8.99,"1 lb package"],[/beef|ground beef|steak/,7.99,"1 lb package"],[/pork/,6.99,"1 lb package"],[/salmon|fish|shrimp|tuna/,9.99,"1 lb or standard package"],[/rice/,3.49,"1 lb bag"],[/pasta|spaghetti/,1.79,"1 lb box"],[/flour/,3.49,"5 lb bag"],[/sugar/,3.49,"4 lb bag"],[/oil/,5.99,"standard bottle"],[/tomato|tomatoes/,2.49,"1 can or 1 lb fresh"],[/beans/,1.49,"1 can"],[/broth|stock/,2.49,"1 carton"],[/bread|bun|tortilla/,3.49,"1 package"],[/potato/,3.99,"3 lb bag"],[/carrot/,2.49,"1 lb bag"],[/spinach|lettuce|kale/,3.49,"1 bag/bunch"],[/pepper|paprika|cumin|oregano|seasoning|spice/,3.49,"1 spice jar"],[/yogurt|sour cream/,3.49,"1 tub"],[/cream/,3.49,"1 carton"],[/mushroom/,3.49,"8 oz package"],[/apple|banana|orange/,2.99,"1 lb or 3-4 pieces"]
 ];
 for(const [rx,pr,pk] of rules){if(rx.test(name)){price=pr;pack=pk;break}}
 return {qty,name:(parts[1]||parts[0]||line),pack,price};
}
function recipePurchaseBreakdown(r){
 return (r.ingredients||[]).map(purchaseEstimate);
}
function recipePurchaseTotal(r){
 return recipePurchaseBreakdown(r).reduce((sum,x)=>sum+x.price,0);
}
function renderPlan(){
 const icons=["🍲","🍝","🥗","🍛","🍗","🥘","🍜"];
 $("planCards").innerHTML=plan.length?plan.map((p,i)=>{let r=getRecipe(p.id);return r?`<article class="meal-card"><div class="meal-card-top"><span class="meal-day">${esc(p.day||"Dinner "+(i+1))}</span><span class="meal-number">MEAL ${String(i+1).padStart(2,"0")}</span></div><div class="meal-visual">${icons[i%icons.length]}</div><div class="meal-card-content"><h3>${esc(r.name)}</h3><p>${esc(r.desc||"A tasty dinner planned for your week.")}</p><div class="meal-meta"><span>⏱ ${r.time} min</span><span>🛒 $${recipePurchaseTotal(r).toFixed(2)} shop est.</span><span>👥 ${+$('people').value||2} servings</span></div><div class="meal-card-actions"><button class="meal-recipe-btn" onclick="detail('${r.id}')">View recipe <span>→</span></button><button class="meal-remove-btn" aria-label="Remove from meal plan" onclick="removePlan('${r.id}')">×</button></div></div></article>`:""}).join(""):`<div class="meal-empty"><span>🗓️</span><h3>Your week is waiting</h3><p>Create a meal plan to see your dinners organized here.</p></div>`;
 let total=plan.reduce((s,p)=>s+recipePurchaseTotal(getRecipe(p.id)),0);let count=plan.length;
 $("planSummary").classList.toggle("hidden",!count);
 $("planSummary").innerHTML=count?`<div class="meal-summary-top"><div><small>YOUR WEEK AT A GLANCE</small><b>${count} ${count===1?"dinner":"dinners"} planned</b></div><div class="meal-total"><small>Estimated shopping</small><strong>$${total.toFixed(2)}</strong></div></div><p class="meal-summary-note">Whole-package ingredient estimates · Not live store prices</p><div class="actions"><button class="primary" onclick="planGroceries()">🛒 Build grocery list</button><button class="secondary" onclick="clearPlan()">Clear plan</button></div>`:""
}
window.saveAiRecipe=id=>{let r=getRecipe(id);if(!r)return;r.aiDraft=false;save();renderRecipes();renderPlan();toast("AI recipe added to cookbook")};
window.removePlan=id=>{plan=plan.filter(x=>x.id!==id);save();renderPlan()};window.clearPlan=()=>{plan=[];save();renderPlan()};window.planGroceries=()=>{plan.forEach(p=>{let r=getRecipe(p.id);if(r)addIngredients(r)});showTab("groceries")};
function matchesDiet(r,d){if(d==="Balanced")return true;if(d==="Vegetarian")return ["Vegetarian","Vegan"].includes(r.category);if(d==="Vegan")return r.category==="Vegan";if(d==="Keto")return r.category==="Keto";if(d==="Pescatarian")return ["Pescatarian","Vegetarian","Vegan"].includes(r.category);if(d==="High protein")return ["High protein","Keto","Pescatarian"].includes(r.category);return true}
function localPlan(){let n=+$("nights").value,b=+$("budget").value,p=+$("people").value,d=$("diet").value,st=$("style").value,avoid=$("avoid").value.toLowerCase().split(",").map(x=>x.trim()).filter(Boolean),prefer=$("prefer").value.toLowerCase();let candidates=recipes.filter(r=>matchesDiet(r,d)&&(st==="Any"||r.method===st.replace(" (under 30 min)","")||(st.startsWith("Quick")&&r.time<=30))&&!avoid.some(a=>(r.name+" "+r.ingredients.join(" ")).toLowerCase().includes(a)));if(!candidates.length)candidates=recipes.filter(r=>matchesDiet(r,d));candidates.sort((a,b)=>((prefer&&((a.name+" "+a.ingredients.join(" ")).toLowerCase().includes(prefer)?-2:0))+a.cost)-( (prefer&&((b.name+" "+b.ingredients.join(" ")).toLowerCase().includes(prefer)?-2:0))+b.cost));let chosen=[],cost=0;for(let r of candidates){if(chosen.length>=n)break;if(chosen.some(x=>x.id===r.id))continue;let next=cost+r.cost*p;if(next<=b||chosen.length===0){chosen.push(r);cost=next}}if(chosen.length<n){for(let r of candidates){if(chosen.length>=n)break;if(!chosen.some(x=>x.id===r.id)){chosen.push(r);cost+=r.cost*p}}}plan=chosen.map((r,i)=>({id:r.id,day:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]+" dinner"}));save();renderPlan()}
let aiAvailable=null;
async function autoTestAI(){
 try{const url=(settings.apiUrl||"/api/meal-plan").trim();const base=url.replace(/\/meal-plan\/?$/ ,"");const response=await fetch(base+"/ai-status",{method:"GET",cache:"no-store"});if(!response.ok)throw new Error("AI status HTTP "+response.status);const result=await response.json();aiAvailable=!!result.connected;return aiAvailable}catch(e){aiAvailable=false;return false}
}
async function generatePlan(action){
 const mode=$("plannerMode")?.value||"ai";
 if(mode==="ai"){
  await autoTestAI();
  try{await callAI();return}catch(e){if(action==="shuffle")recipes.sort(()=>Math.random()-.5);localPlan();toast("AI unavailable · Plan created with local planner");return}
 }
 if(action==="shuffle")recipes.sort(()=>Math.random()-.5);
 localPlan();toast(action==="shuffle"?"Another plan created · Local planner":"Meal plan created · Local planner");
}
$("makePlan").onclick=()=>generatePlan("create");
$("shuffle").onclick=()=>generatePlan("shuffle");
autoTestAI();
async function callAI(){let payload={people:+$("people").value,dinners:+$("nights").value,budget:+$("budget").value,store:$("store").value,diet:$("diet").value,cookingStyle:$("style").value,avoid:$("avoid").value,prefer:$("prefer").value,notes:$("notes").value,kitchenTools:settings.kitchenTools||[],recipes:recipes.map(r=>({id:r.id,name:r.name,description:r.desc,category:r.category,method:r.method,costPerPerson:r.cost,ingredients:r.ingredients,steps:r.steps}))};let res=await fetch(settings.apiUrl||"/api/meal-plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});let data;try{data=await res.json()}catch{data={error:"Backend returned a non-JSON response"}}if(!res.ok)throw Error(data.error||"HTTP "+res.status);if(Array.isArray(data.recipes)&&data.recipes.length){for(const x of data.recipes){let r={id:x.id||uid(),name:x.name,desc:x.desc||x.description||"AI-created recipe",time:+x.time||30,category:x.category||"Balanced",method:x.method||"Quick",cost:+x.cost||5,aiDraft:true,ingredients:Array.isArray(x.ingredients)?x.ingredients:[],steps:Array.isArray(x.steps)?x.steps:[]};if(!recipes.some(q=>q.id===r.id))recipes.unshift(r)}}let ids=data.meals||data.plan||data.recipes?.map(r=>({id:r.id,day:r.day}))||[];plan=ids.map((x,i)=>({id:typeof x==="string"?x:x.recipeId||x.id,day:x.day||"Dinner "+(i+1)})).filter(x=>recipes.some(r=>r.id===x.id));if(!plan.length)throw Error("AI returned no usable meals");save();renderPlan();toast("Meal plan created · Gemini AI")}
function inferAisle(item){
 const n=String(item.name||"").toLowerCase();
 const groups=[
  ["Produce",/garlic|onion|lemon|lime|tomato|potato|carrot|spinach|lettuce|kale|pepper|apple|banana|orange|avocado|broccoli|celery|cucumber|mushroom|fresh/],
  ["Meat & Seafood",/chicken|beef|pork|turkey|sausage|bacon|salmon|fish|shrimp|meat/],
  ["Dairy & Eggs",/milk|butter|cheese|cheddar|mozzarella|parmesan|egg|yogurt|cream|sour cream/],
  ["Bakery",/bread|bun|roll|bagel|tortilla|pita/],
  ["Frozen",/frozen|ice cream/],
  ["Canned & Dry Goods",/rice|pasta|spaghetti|flour|sugar|beans|broth|stock|canned|tomato sauce|oats|cereal/],
  ["Condiments & Spices",/oil|vinegar|sauce|ketchup|mustard|mayonnaise|salt|pepper|paprika|cumin|oregano|spice|seasoning/],
  ["Snacks & Beverages",/snack|chips|coffee|tea|juice|soda|water/]
 ];
 for(const [aisle,rx] of groups)if(rx.test(n))return aisle;
 return item.aisle&&item.aisle!=="Other"?item.aisle:"Other";
}
let aisleSortEnabled=true;
function renderGroceries(){
 let checked=groceries.filter(x=>x.checked).length;
 let list=groceries.map(g=>({...g,aisle:inferAisle(g)}));
 if(aisleSortEnabled)list.sort((a,b)=>a.aisle.localeCompare(b.aisle)||a.name.localeCompare(b.name));
 const aisleIcons={"Fresh Produce":"🥬","Produce":"🥬","Meat & Seafood":"🥩","Dairy & Eggs":"🥚","Bakery":"🥖","Frozen":"🧊","Canned & Dry Goods":"🥫","Condiments & Spices":"🧂","Herbs & Spices":"🌿","Oils & Vinegars":"🫒","Flours & Sugars":"🍯","Pasta, Grains & Legumes":"🍝","Pantry":"🛒","Other":"🛍️"};
 const groups={};
 list.forEach(g=>(groups[g.aisle]??=[]).push(g));
 $("groceryItems").innerHTML=list.length?Object.entries(groups).map(([aisle,items])=>`<section class="grocery-aisle"><div class="grocery-aisle-head"><span class="grocery-aisle-icon">${aisleIcons[aisle]||"🛒"}</span><h3>${esc(aisle)}</h3><span class="aisle-count">${items.length}</span></div><div class="grocery-aisle-items">${items.map(g=>`<div class="grocery-row ${g.checked?"checked":""}"><div class="grocery-item-icon">${aisleIcons[aisle]||"🛍️"}</div><div class="itemname"><strong>${esc(g.name)}</strong><span class="grocery-qty">${esc(g.qty)}</span><small>${esc(g.sources?.join(", ")||"Added manually")}</small></div><input class="grocery-check" type="checkbox" ${g.checked?"checked":""} aria-label="Mark ${esc(g.name)} complete" onchange="checkItem('${g.id}',this.checked)"><button class="grocery-delete" aria-label="Remove ${esc(g.name)}" onclick="deleteItem('${g.id}')">×</button></div>`).join("")}</div></section>`).join(""):"<div class='grocery-empty'><span>🛒</span><h3>Your grocery list is empty</h3><p>Add ingredients from a recipe or meal plan to get started.</p></div>";
 $("groceryFooter").innerHTML=`<span class="grocery-progress">${checked} / ${groceries.length} checked</span><span>${groceries.length-checked} left to shop</span>`;
 const b=$("sortAisles");if(b)b.textContent=aisleSortEnabled?"Aisle sort ✓":"Sort by aisle";
}
window.checkItem=(id,v)=>{let g=groceries.find(x=>x.id===id);if(g)g.checked=v;save();renderGroceries()};window.deleteItem=id=>{groceries=groceries.filter(x=>x.id!==id);save();renderGroceries()};$("clearChecked").onclick=()=>{groceries=groceries.filter(x=>!x.checked);save();renderGroceries();toast("Checked items cleared")};$("sortAisles").onclick=()=>{aisleSortEnabled=!aisleSortEnabled;renderGroceries()};
$("shareList").onclick=async()=>{let text=groceries.map(g=>`${g.checked?"✓":"□"} ${g.qty} ${g.name} (${g.aisle})`).join("\n");if(navigator.share){try{await navigator.share({title:"Mothy Eats grocery list",text})}catch(e){}}else{await navigator.clipboard.writeText(text);toast("List copied")}};
$("saveSettings").onclick=()=>{settings.apiUrl=$("apiUrl").value.trim()||"/api/meal-plan";save();$("connectionStatus").textContent=settings.apiUrl?"Backend URL saved. Test the connection to confirm it responds.":"Not connected. Local meal planner is ready.";toast("Settings saved")};$("testAI").onclick=async()=>{try{await callAI();$("connectionStatus").textContent="Backend responded and returned a usable meal plan.";toast("Connection works")}catch(e){$("connectionStatus").textContent="Could not use backend: "+e.message;toast("Connection test failed")}};
$("exportData").onclick=()=>{let blob=new Blob([JSON.stringify({recipes,groceries,plan,settings},null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mothy-eats-backup.json";a.click();URL.revokeObjectURL(a.href)};
$("importData").onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());if(d.recipes)recipes=d.recipes;if(d.groceries)groceries=d.groceries;if(d.plan)plan=d.plan;if(d.settings)settings=d.settings;save();renderRecipes();renderGroceries();renderPlan();toast("Backup imported")}catch(err){toast("Could not import backup")}};
$("resetData").onclick=()=>{if(confirm("Reset recipes, meal plan, grocery list, and settings on this device?")){localStorage.clear();location.reload()}};
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
if(settings.apiUrl&&settings.apiUrl.includes("/.netlify/functions/"))settings.apiUrl="/api/meal-plan";$("apiUrl").value=settings.apiUrl||"/api/meal-plan";if(settings.apiUrl)$("connectionStatus").textContent="Backend URL saved.";
renderRecipes();renderGroceries();renderPlan();
let deferredInstall;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").classList.remove("hidden")});$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();deferredInstall=null}};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));


async function checkMothyAiStatus(){
  const badge=document.getElementById("aiStatus"), detail=document.getElementById("aiStatusDetail"), btn=document.getElementById("checkAiStatus");
  if(!badge||!detail)return;
  badge.className="ai-status-badge unknown";badge.textContent="Checking…";detail.textContent="Checking Cloudflare backend and Gemini API key…";
  if(btn)btn.disabled=true;
  try{
    const url=(document.getElementById("apiUrl")?.value||"/api/meal-plan").trim();
    const base=url.replace(/\/meal-plan\/?$/,"");
    const response=await fetch(base+"/ai-status",{method:"GET",cache:"no-store"});
    if(!response.ok)throw new Error("Status endpoint returned HTTP "+response.status);
    const result=await response.json();
    badge.className="ai-status-badge "+(result.connected?"connected":"disconnected");
    badge.textContent=result.connected?"AI Connected":"AI Not Connected";
    detail.textContent=result.status||"No status detail returned.";
  }catch(e){
    badge.className="ai-status-badge disconnected";badge.textContent="AI Not Connected";
    detail.textContent="Could not contact the AI status endpoint. Confirm the Cloudflare Pages Functions are deployed and GEMINI_API_KEY is configured.";
  }finally{if(btn)btn.disabled=false;}
}
document.addEventListener("DOMContentLoaded",()=>{
  const b=document.getElementById("checkAiStatus");
  if(b)b.addEventListener("click",checkMothyAiStatus);
  checkMothyAiStatus();
});



document.addEventListener("DOMContentLoaded",()=>{
 const saved=settings.kitchenTools||[];
 document.querySelectorAll(".kitchen-tool").forEach(c=>c.checked=saved.includes(c.value));
 const status=document.getElementById("kitchenToolsStatus");
 if(status)status.textContent=saved.length?("Saved tools: "+saved.join(", ")):"No kitchen tools saved yet.";
 const saveBtn=document.getElementById("saveKitchenTools");
 if(saveBtn)saveBtn.addEventListener("click",()=>{
  settings.kitchenTools=[...document.querySelectorAll(".kitchen-tool:checked")].map(c=>c.value);
  save();
  if(status)status.textContent=settings.kitchenTools.length?("Saved tools: "+settings.kitchenTools.join(", ")):"No kitchen tools selected.";
  toast("Kitchen tools saved. AI meal plans will use these preferences.");
 });
});

document.addEventListener("DOMContentLoaded",()=>{
 const updateBtn=document.getElementById("updateApp"),status=document.getElementById("updateStatus");
 if(updateBtn)updateBtn.addEventListener("click",async()=>{
  updateBtn.disabled=true;if(status)status.textContent="Checking for the latest version…";
  try{
   if("serviceWorker" in navigator){
    const regs=await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map(r=>r.update()));
    await Promise.all(regs.map(r=>r.unregister()));
   }
   if("caches" in window){const keys=await caches.keys();await Promise.all(keys.map(k=>caches.delete(k)));}
   if(status)status.textContent="App files refreshed. Reloading the latest version…";
   const u=new URL(location.href);u.searchParams.set("apprefresh",Date.now().toString());location.replace(u.toString());
  }catch(e){if(status)status.textContent="Refresh failed. Close the app, open the website in Safari, and try again.";}
  finally{updateBtn.disabled=false;}
 });
});
