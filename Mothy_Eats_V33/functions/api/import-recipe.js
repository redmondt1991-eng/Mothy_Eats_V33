const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json","Cache-Control":"no-store"};
export async function onRequest({request,env}){
 if(request.method==="OPTIONS")return new Response("",{status:204,headers});
 if(request.method!=="POST")return json({error:"Use POST to import a recipe."},405);
 if(!env.GEMINI_API_KEY)return json({error:"Missing GEMINI_API_KEY. Add it in Cloudflare Pages Settings → Variables and Secrets."},500);
 let p;try{p=await request.json()}catch{return json({error:"Invalid JSON request."},400)}
 let parts=[],pageText="",photoUrl="",structured="";
 if(p.image){if(!/^image\/(jpeg|png|webp|gif)$/.test(p.mimeType||""))return json({error:"Unsupported image type. Use JPEG, PNG, WebP, or GIF."},400);if(String(p.image).length>12000000)return json({error:"Image is too large. Please use a smaller photo."},413);parts.push({inline_data:{mime_type:p.mimeType,data:p.image}})}
 if(p.url){
  let u;try{u=new URL(String(p.url).trim());if(!["http:","https:"].includes(u.protocol))throw Error("URL must use http or https")}catch{return json({error:"That webpage URL is not valid. Paste the full recipe page link beginning with https://"},400)}
  try{
   let resp=await fetch(u.href,{headers:{"User-Agent":"Mozilla/5.0 (compatible; MothyEats/1.0; recipe import)","Accept":"text/html,application/xhtml+xml,*/*"},redirect:"follow"});
   if(!resp.ok)return json({error:`The recipe website returned HTTP ${resp.status}. Try uploading a screenshot of the recipe instead.`},400);
   let html=(await resp.text()).slice(0,350000);
   let metas=html.match(/<meta\b[^>]*>/gi)||[];
   for(let tag of metas){let prop=(tag.match(/(?:property|name)\s*=\s*["']([^"']+)["']/i)||[])[1]||"";let content=(tag.match(/content\s*=\s*["']([^"']+)["']/i)||[])[1]||"";if(/^(og:image|twitter:image)$/i.test(prop)&&content){try{photoUrl=new URL(content,u.href).href;break}catch{}}}
   // Recipe sites often publish Schema.org Recipe JSON-LD even when the visible page is blocked or cluttered.
   let scripts=html.match(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)||[];
   for(let s of scripts){let raw=s.replace(/^<script\b[^>]*>/i,"").replace(/<\/script>$/i,"").trim();try{let data=JSON.parse(raw);let nodes=Array.isArray(data)?data:[data];for(let node of nodes){if(node["@graph"])nodes=nodes.concat(node["@graph"]);if(String(node["@type"]||"").toLowerCase().includes("recipe")){structured=JSON.stringify(node).slice(0,22000);break}}}catch{}if(structured)break}
   pageText=html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<nav[\s\S]*?<\/nav>|<footer[\s\S]*?<\/footer>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/\s+/g," ").slice(0,30000);
   if(!pageText.trim()&&!structured)throw Error("No recipe content found");
  }catch(e){return json({error:"Could not retrieve recipe content from that website. Some sites block automated access. Try a direct recipe page URL or upload a screenshot/photo."},400)}
 }
 if(!p.image&&!pageText&&!structured)return json({error:"Provide a recipe URL or image."},400);
 parts.push({text:`Extract a home-cooking recipe from the attached image, webpage text, and/or structured recipe data. Prefer structured Recipe data when present; use webpage text/image to fill gaps. Ignore ads, commentary, and unrelated content. Keep ingredients and instructions faithful to the source. Return ONLY JSON: {"recipe":{"name":"","desc":"","time":30,"category":"Balanced","method":"Quick","cost":5,"ingredients":["amount — ingredient — aisle"],"steps":["instruction"]}}. If values are missing, make practical estimates but do not invent unusual ingredients. cost is estimated cost per person in USD.\nStructured recipe data: ${structured||"none found"}\nWebpage text: ${pageText||"No webpage text; read the image."}`});
 try{
  let model=env.GEMINI_MODEL||"gemini-3.5-flash-lite";
  let response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts}],generationConfig:{responseMimeType:"application/json",temperature:.2}})});
  let d=await response.json();if(!response.ok)return json({error:d.error?.message||"Gemini recipe extraction failed."},502);
  let raw=(d.candidates?.[0]?.content?.parts||[]).map(x=>x.text||"").join("").trim();let out=JSON.parse(raw);
  if(!out.recipe?.name||!Array.isArray(out.recipe.ingredients)||!Array.isArray(out.recipe.steps))return json({error:"AI could not extract a usable recipe. Try a clearer photo or direct recipe link."},502);
  if(photoUrl)out.recipe.photoUrl=photoUrl;return json(out);
 }catch{return json({error:"Could not extract recipe. Check that the Gemini backend is connected in Settings, then try again."},502)}
}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers})}
