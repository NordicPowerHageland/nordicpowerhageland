/* ==========================================================
   KALENDER — pas alleen dit bestand aan om activiteiten
   toe te voegen of te wijzigen. Datum: "JJJJ-MM-DD".
   ========================================================== */
const ZONDAGSTAPPEN = [
  { datum: "2026-11-29", titel: "Stap langs de Gete", plaats: "Zoutleeuw", km: "6,5", tempo: "Rustig tempo" },
  { datum: "2026-12-06", titel: "Heuvels en holle wegen", plaats: "Hoegaarden", km: "7", tempo: "Rustig tempo" },
  { datum: "2026-12-13", titel: "Techniekstap: de volledige beweging", plaats: "Tienen", km: "5,5", tempo: "Met techniekstops", noot: "Extra tijd voor afzet en armzwaai." },
  { datum: "2026-12-20", titel: "Winterstap door de vallei", plaats: "Landen", km: "6", tempo: "Rustig tempo" },
  { datum: "2026-12-27", titel: "Laatste stap van het jaar", plaats: "Linter", km: "6", tempo: "Rustig tempo", noot: "Achteraf warme chocomelk." },
  { datum: "2027-01-03", titel: "Nieuwjaarsstap", plaats: "Tienen", km: "6,5", tempo: "Rustig tempo" },
  { datum: "2027-01-10", titel: "Boomgaarden en veldwegen", plaats: "Glabbeek", km: "7", tempo: "Rustig tempo" },
  { datum: "2027-01-17", titel: "Stap met extra aandacht voor houding", plaats: "Kortenaken", km: "5,5", tempo: "Met techniekstops" },
  { datum: "2027-01-24", titel: "Bos en beek", plaats: "Geetbets", km: "6,5", tempo: "Rustig tempo" },
  { datum: "2027-01-31", titel: "Veldwegenstap", plaats: "Zoutleeuw", km: "7", tempo: "Rustig tempo" },
  { datum: "2027-02-07", titel: "Tussen de akkers van Haspengouw", plaats: "Hannuit", km: "6,5", tempo: "Rustig tempo" },
  { datum: "2027-02-14", titel: "Stap voor twee", plaats: "Tienen", km: "6", tempo: "Rustig tempo", noot: "Breng gerust iemand mee." },
  { datum: "2027-02-21", titel: "Heuvelstap met uitzicht", plaats: "Hoegaarden", km: "7", tempo: "Rustig tempo" },
  { datum: "2027-02-28", titel: "Techniekstap: hellingen en afdalingen", plaats: "Gingelom", km: "6", tempo: "Met techniekstops" },
  { datum: "2027-03-07", titel: "Voorjaarsstap door de bloesems", plaats: "Glabbeek", km: "7", tempo: "Rustig tempo" },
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
      <div class="meta">${esc(a.plaats)} · ${uur}${a.noot ? " · "+esc(a.noot) : ""}</div>
      <div style="margin-top:8px">${pills}</div></div>
    <div class="r"><a class="btn ghost small" href="${maps}" target="_blank" rel="noopener">Route</a></div>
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
document.addEventListener("DOMContentLoaded",()=>{
  const z=document.getElementById("kal-zondag"); if(z) renderLijst(z, ZONDAGSTAPPEN, false, +z.dataset.max||0);
  const o=document.getElementById("kal-open"); if(o) renderLijst(o, OPEN_ACTIVITEITEN, true, +o.dataset.max||0);
  const v=document.getElementById("volgende");
  if(v){ const n=komend(ZONDAGSTAPPEN)[0];
    v.innerHTML = n ? `<b>${parse(n.datum).getDate()} ${MAANDEN[parse(n.datum).getMonth()]}</b> · ${esc(n.titel)}, ${esc(n.plaats)}` : "Nieuwe data volgen binnenkort."; }
});
