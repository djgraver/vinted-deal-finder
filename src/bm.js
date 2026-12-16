(async()=>{
const MAX=5,PER=96,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const box=document.createElement('div');
box.style.cssText='position:fixed;z-index:2147483647;top:16px;right:16px;width:380px;max-width:92vw;background:#fff;color:#111;border:2px solid #111;border-radius:14px;padding:16px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.3)';
const msg=document.createElement('div');msg.style.marginBottom='8px';box.append(msg);document.body.append(box);
const say=t=>{msg.textContent=t};
function num(v){if(v==null)return null;if(typeof v==='object')v=v.amount;const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n}
function norm(it){return{id:String(it.id),title:it.title||'',brand:it.brand_title||'',size:it.size_title||'',cond:it.status||'',price:num(it.price),cur:(it.price&&it.price.currency_code)||it.currency||'',total:num(it.total_item_price),url:it.url||(location.origin+'/items/'+it.id),likes:it.favourite_count||0,views:it.view_count||0,seller:(it.user&&it.user.login)||''}}
function scrape(){const seen=new Set(),out=[];document.querySelectorAll('a[href*="/items/"]').forEach(a=>{const m=a.href.match(/\/items\/(\d+)/);if(!m||seen.has(m[1]))return;seen.add(m[1]);const t=(a.getAttribute('title')||a.getAttribute('aria-label')||a.textContent||'').trim();out.push({id:m[1],title:t.slice(0,300),url:a.href.split('?')[0],raw:true})});return out}
const p=new URL(location.href).searchParams,q=new URLSearchParams(),multi={};
const map={'catalog[]':'catalog_ids','brand_ids[]':'brand_ids','size_ids[]':'size_ids','status_ids[]':'status_ids','color_ids[]':'color_ids','material_ids[]':'material_ids'};
for(const[k,v]of p){if(map[k])(multi[map[k]]=multi[map[k]]||[]).push(v);else if(['search_text','price_from','price_to','order','currency'].includes(k))q.set(k,v)}
for(const k in multi)q.set(k,multi[k].join(','));
if(!q.get('order'))q.set('order','newest_first');
let items=[],note='';
if(/\/catalog|search_text/.test(location.href)){
try{for(let pg=1;pg<=MAX;pg++){say('Reading page '+pg+' of up to '+MAX+' (slowly, to stay polite)…');q.set('page',pg);q.set('per_page',PER);
const r=await fetch('/api/v2/catalog/items?'+q,{credentials:'include',headers:{accept:'application/json'}});
if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json(),list=j.items||[];items.push(...list.map(norm));
if(list.length<PER)break;await sleep(2500+Math.random()*3000)}}catch(e){note=' (search API refused: '+e.message+', so I read the visible page)'}}
if(!items.length)items=scrape();
const payload=JSON.stringify({source:'vinted-grab',v:1,origin:location.origin,query:p.get('search_text')||document.title,at:Date.now(),items});
say('Grabbed '+items.length+' listings'+note+'. Copy them, then paste into Deal finder.');
const ta=document.createElement('textarea');ta.value=payload;ta.readOnly=true;ta.style.cssText='width:100%;height:70px;font:11px monospace;margin:6px 0';
const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
const b=(t,f)=>{const x=document.createElement('button');x.textContent=t;x.style.cssText='flex:1;padding:10px;border-radius:10px;border:2px solid #111;background:#b8f5d0;color:#111;font-weight:700;cursor:pointer';x.onclick=f;return x};
const copy=b('Copy',async()=>{try{await navigator.clipboard.writeText(payload);copy.textContent='Copied ✓'}catch(e){ta.select();document.execCommand('copy');copy.textContent='Copied ✓'}});
const close=b('Close',()=>box.remove());close.style.background='#fff';
row.append(copy,close);box.append(ta,row);ta.select();
})();
