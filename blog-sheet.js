/* ==========================================================
   BLOG UIT GOOGLE SHEET
   Verhalen komen uit de Google Sheet "Blog Nordic Power Hageland (website)",
   tabblad "Blog". Alleen rijen met een vinkje in kolom "Online" worden getoond.
   Zolang BLOG_CSV leeg is, doet dit script niets (de site blijft zoals ze is).
   ========================================================== */
const BLOG_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRN50ocA8g4Gjf-nIYQQwGMxb1a7XZinshBefNE4MH7AIAo22VHQ5zuqK7WRaHoMqB_Y1aLA1eV7je8/pub?gid=0&single=true&output=csv"; /* link "Publiceren op internet" (CSV) van tabblad Blog */

const MAANDEN = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];

function csvParse(t){const rows=[];let row=[],f="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++;}else q=false;}else f+=c;}
    else if(c=='"')q=true;else if(c==','){row.push(f);f="";}
    else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;row.push(f);rows.push(row);row=[];f="";}
    else f+=c;}
  if(f!==""||row.length){row.push(f);rows.push(row);}return rows;}

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function isAan(v){return /^(true|waar|ja|x|1|online)$/i.test(String(v).trim());}
function datumISO(v){v=String(v).trim();let m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+"-"+m[2].padStart(2,"0")+"-"+m[3].padStart(2,"0");
  m=v.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);if(m)return m[3]+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0");return "";}
function datumNL(iso){if(!iso)return "";const [j,m,d]=iso.split("-");return (+d)+" "+MAANDEN[+m-1]+" "+j;}
function slug(p){return (p.datum+"-"+p.titel).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80);}
function fotoURL(v){v=String(v||"").trim();if(!v)return "";
  const m=v.match(/\/d\/([\w-]{20,})/)||v.match(/[?&]id=([\w-]{20,})/);
  if(m)return "https://drive.google.com/thumbnail?id="+m[1]+"&sz=w1600";
  return /^https:\/\//.test(v)?v:"";}

async function laadVerhalen(){
  if(!BLOG_CSV)return null;
  const r=await fetch(BLOG_CSV+(BLOG_CSV.includes("?")?"&":"?")+"t="+Date.now());if(!r.ok)throw new Error("sheet");
  const rows=csvParse(await r.text());const kop=rows.shift().map(k=>k.trim().toLowerCase());
  const k=naam=>kop.findIndex(x=>x.startsWith(naam));
  const ix={online:k("online"),datum:k("datum"),titel:k("titel"),schrijver:k("schrijver"),cat:k("categorie"),foto:k("foto"),intro:k("korte intro"),verhaal:k("verhaal")};
  const g=(r,n)=>ix[n]>=0?(r[ix[n]]||"").trim():"";
  return rows.filter(r=>isAan(g(r,"online"))&&g(r,"titel")&&g(r,"verhaal")).map(r=>{
    const p={datum:datumISO(g(r,"datum")),titel:g(r,"titel"),schrijver:g(r,"schrijver"),cat:g(r,"cat")||"Verhaal",foto:fotoURL(g(r,"foto")),intro:g(r,"intro"),verhaal:g(r,"verhaal")};
    if(!p.intro){const t=p.verhaal.replace(/\s+/g," ");p.intro=t.length>180?t.slice(0,t.lastIndexOf(" ",175))+"…":t;}
    p.slug=slug(p);return p;}).sort((a,b)=>b.datum.localeCompare(a.datum));}

function alineas(t){return t.split(/\n\s*\n/).map(a=>"<p>"+esc(a.trim()).replace(/\n/g,"<br>")+"</p>").join("");}

/* Blogpagina: kaartjes vooraan toevoegen */
async function toonKaartjes(){
  const doel=document.querySelector(".cards");if(!doel)return;
  let lijst;try{lijst=await laadVerhalen();}catch(e){return;}if(!lijst||!lijst.length)return;
  const html=lijst.map(p=>`<a class="post-card" href="verhaal.html?v=${encodeURIComponent(p.slug)}"><img src="${esc(p.foto||"groep-sneeuw.jpg")}" alt="${esc(p.titel)}" loading="lazy" onerror="this.src='groep-sneeuw.jpg'"><div>
<span class="muted" style="font-size:14px">${esc(datumNL(p.datum))} · ${esc(p.cat)}</span><h3>${esc(p.titel)}</h3><p class="muted">${esc(p.intro)}</p></div></a>`).join("");
  doel.insertAdjacentHTML("afterbegin",html);
  /* Nieuwste verhaal altijd eerst, ook tussen sheet-verhalen en vaste artikels */
  const dag=el=>{const m=el.querySelector("span.muted")?.textContent.match(/(\d{1,2}) ([a-z]+) (\d{4})/);return m?+m[3]*10000+(MAANDEN.indexOf(m[2])+1)*100+ +m[1]:0;};
  [...doel.children].sort((x,y)=>dag(y)-dag(x)).forEach(el=>doel.appendChild(el));}

/* Verhaalpagina: één verhaal tonen */
async function toonVerhaal(){
  const el=document.getElementById("verhaal");if(!el)return;
  const v=new URLSearchParams(location.search).get("v");
  let lijst;try{lijst=await laadVerhalen();}catch(e){lijst=null;}
  const p=lijst&&lijst.find(x=>x.slug===v);
  if(!p){el.innerHTML='<h1 style="font-size:clamp(28px,3.2vw,38px)">Verhaal niet gevonden</h1><p>Dit verhaal staat (nog) niet online.</p><p><a href="blog.html">← Alle artikels</a></p>';return;}
  document.title=p.titel+" — Nordic Power Hageland";
  el.innerHTML=`<p class="eyebrow">${esc(p.cat)}</p><h1 style="font-size:clamp(28px,3.2vw,38px)">${esc(p.titel)}</h1>
<p class="muted">${esc(datumNL(p.datum))}${p.schrijver?" · "+esc(p.schrijver):""}</p>
${p.foto?`<img class="cover" src="${esc(p.foto)}" alt="${esc(p.titel)}" onerror="this.remove()">`:""}
${alineas(p.verhaal)}
<div class="callout"><p>Ook een verhaal van onderweg? Leden kunnen zelf een verhaal insturen.</p><a class="btn small" href="blog-schrijven.html">Schrijf een verhaal (leden) →</a></div>
<p><a href="blog.html">← Alle artikels</a></p>`;}

toonKaartjes();toonVerhaal();
