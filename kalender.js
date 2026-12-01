/* ==========================================================
   KALENDER
   De kalender wordt automatisch geladen uit de Google Sheet
   "Kalender Nordic Power Hageland (website)". Pas daar de data,
   gemeente of vertrekplaats aan; de website volgt vanzelf.
   Lukt het laden niet, dan toont de site de lijst hieronder.
   ========================================================== */
const SHEET_CSV = ""; /* link "Publiceren op internet" (CSV) */

const ZONDAGSTAPPEN = [
  { datum: "2026-11-29", titel: "Stap langs de Gete", plaats: "Zoutleeuw", km: "7–11", tempo: "Goed tempo" },
  { datum: "2026-12-06", titel: "Heuvels en holle wegen", plaats: "Hoegaarden", km: "7–11", tempo: "Goed tempo" },
  { datum: "2026-12-13", titel: "Techniekstap: de volledige beweging", plaats: "Tienen", km: "7–11", tempo: "Met techniekstops", noot: "Extra tijd voor afzet en armzwaai." },
  { datum: "2026-12-20", titel: "Winterstap door de vallei", plaats: "Landen", km: "7–11", tempo: "Goed tempo" },
  { datum: "2026-12-27", titel: "Laatste stap van het jaar", plaats: "Linter", km: "7–11", tempo: "Goed tempo", noot: "Achteraf warme chocomelk." },
  { datum: "2027-01-03", titel: "Nieuwjaarsstap", plaats: "Tienen", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-01-10", titel: "Boomgaarden en veldwegen", plaats: "Glabbeek", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-01-17", titel: "Stap met extra aandacht voor houding", plaats: "Kortenaken", km: "7–11", tempo: "Met techniekstops" },
  { datum: "2027-01-24", titel: "Bos en beek", plaats: "Geetbets", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-01-31", titel: "Veldwegenstap", plaats: "Zoutleeuw", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-02-07", titel: "Tussen de akkers van Haspengouw", plaats: "Hannuit", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-02-14", titel: "Stap voor twee", plaats: "Tienen", km: "7–11", tempo: "Goed tempo", noot: "Breng gerust iemand mee." },
  { datum: "2027-02-21", titel: "Heuvelstap met uitzicht", plaats: "Hoegaarden", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-02-28", titel: "Techniekstap: hellingen en afdalingen", plaats: "Gingelom", km: "7–11", tempo: "Met techniekstops" },
  { datum: "2027-03-07", titel: "Voorjaarsstap door de bloesems", plaats: "Glabbeek", km: "7–11", tempo: "Goed tempo" },
  { datum: "2027-03-14", titel: "Opfrisles nordic walking", plaats: "", km: "", tempo: "Techniek", noot: "Opfrisles voor de groep Nordic Power Hageland." },
];

const OPEN_ACTIVITEITEN = [
  { datum: "2027-03-22", titel: "Nordic Walking Compleet — les 1", plaats: "Oud-Heverlee", uur: "18.00–19.30 u", noot: "Inschrijven geldt voor de volledige reeks van 4 lessen." },
  { datum: "2027-03-23", titel: "Nordic Walking Compleet — les 2", plaats: "Oud-Heverlee", uur: "18.00–19.30 u" },
  { datum: "2027-03-25", titel: "Nordic Walking Compleet — les 3", plaats: "Oud-Heverlee", uur: "18.00–19.30 u" },
  { datum: "2027-03-26", titel: "Nordic Walking Compleet — les 4", plaats: "Oud-Heverlee", uur: "18.00–19.30 u", noot: "Laatste les met een volledige tocht." },
];

/* ---------- hieronder niets aanpassen ---------- */
const MAANDEN = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const KORT = ["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"];
function vandaag(){ const d=new Date(); d.setHours(0,0,0,0); return d; }
function parse(s){ const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function item(a, open){
  const d=parse(a.datum);
  const uur = a.uur || "10.00–11.30 u";
  const pills = [a.km ? a.km+" km" : null, a.tempo, open ? "Open voor iedereen" : "Leden"].filter(Boolean)
    .map(p=>`<span class="pill">${esc(p)}</span>`).join("");
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(a.adres || a.plaats);
  return `<li>
    <div class="d"><b>${d.getDate()}</b><span>${KORT[d.getMonth()]}</span></div>
    <div><h3>${esc(a.titel)}</h3>
      <div class="meta">${esc(a.plaats||"Plaats volgt")}${a.adres ? " · <b>Vertrek:</b> "+esc(a.adres) : ""} · ${uur}${a.noot ? " · "+esc(a.noot) : ""}</div>
      <div style="margin-top:8px">${pills}</div></div>
    ${(a.adres||a.plaats) ? `<div class="r"><a class="btn ghost small" href="${maps}" target="_blank" rel="noopener">Route</a></div>` : ""}
  </li>`;
}
function komend(lijst){ const t=vandaag(); return lijst.filter(a=>parse(a.datum)>=t); }
function renderLijst(el, lijst, open, max){
  let items = komend(lijst); if(max) items = items.slice(0,max);
  if(!items.length){ el.innerHTML = '<p class="muted">Nieuwe data volgen binnenkort.</p>'; return; }
  if(max){ el.innerHTML = '<ul class="cal">'+items.map(a=>item(a,open)).join("")+'</ul>'; return; }
  let html="", m=-1;
  items.forEach(a=>{ const d=parse(a.datum); const k=d.getFullYear()*12+d.getMonth();
    if(k!==m){ if(m!==-1) html+="</ul>"; html+=`<h3 class="month">${MAANDEN[d.getMonth()]} ${d.getFullYear()}</h3><ul class="cal">`; m=k; }
    html+=item(a,open); });
  el.innerHTML = html+"</ul>";
}
function parseCSV(t){
  const rows=[];let r=[],f="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){ if(c=='"'){ if(t[i+1]=='"'){f+='"';i++;} else q=false; } else f+=c; }
    else if(c=='"') q=true; else if(c==','){r.push(f);f="";}
    else if(c=='\n'||c=='\r'){ if(c=='\r'&&t[i+1]=='\n') i++; r.push(f);rows.push(r);r=[];f=""; }
    else f+=c; }
  if(f!==""||r.length){r.push(f);rows.push(r);}
  return rows;
}
function normDatum(s){
  s=(s||"").trim(); let m;
  if(m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)) return `${m[1]}-${m[2].padStart(2,"0")}-${m[3].padStart(2,"0")}`;
  if(m=s.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/)) return `${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`;
  return null;
}
async function laadSheet(){
  if(!SHEET_CSV) return false;
  try{
    const res=await fetch(SHEET_CSV+(SHEET_CSV.includes("?")?"&":"?")+"t="+Date.now());
    if(!res.ok) return false;
    const rows=parseCSV(await res.text()).filter(r=>r.some(x=>x.trim()));
    const kop=rows.shift().map(h=>h.trim().toLowerCase());
    const col=n=>kop.indexOf(n);
    const z=[],o=[];
    rows.forEach(r=>{
      const g=n=>{const i=col(n);return i<0?"":(r[i]||"").trim();};
      const datum=normDatum(g("datum")); if(!datum||!g("titel")) return;
      const a={datum,titel:g("titel"),plaats:g("gemeente"),adres:g("vertrekplaats"),km:g("km"),tempo:g("tempo"),uur:g("uur"),noot:g("opmerking")};
      (g("soort").toLowerCase().startsWith("open")?o:z).push(a);
    });
    const sorteer=l=>l.sort((a,b)=>a.datum.localeCompare(b.datum));
    if(!z.length&&!o.length) return false;
    ZONDAGSTAPPEN.length=0; ZONDAGSTAPPEN.push(...sorteer(z));
    OPEN_ACTIVITEITEN.length=0; OPEN_ACTIVITEITEN.push(...sorteer(o));
    return true;
  }catch(e){ return false; }
}
function toonAlles(){
  const z=document.getElementById("kal-zondag"); if(z) renderLijst(z, ZONDAGSTAPPEN, false, +z.dataset.max||0);
  const o=document.getElementById("kal-open"); if(o) renderLijst(o, OPEN_ACTIVITEITEN, true, +o.dataset.max||0);
  const v=document.getElementById("volgende");
  if(v){ const n=komend(ZONDAGSTAPPEN)[0];
    v.innerHTML = n ? `<b>${parse(n.datum).getDate()} ${MAANDEN[parse(n.datum).getMonth()]}</b> · ${esc(n.titel)}, ${esc(n.plaats)}` : "Nieuwe data volgen binnenkort."; }
}
document.addEventListener("DOMContentLoaded",async()=>{ toonAlles(); if(await laadSheet()) toonAlles(); });
