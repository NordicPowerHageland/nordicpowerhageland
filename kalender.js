/* ==========================================================
   KALENDER
   De kalender wordt automatisch geladen uit de Google Sheet
   "Kalender Nordic Power Hageland (website)".
   Openbare kalender: gemeente, titel, km, tempo, uur, opmerking, organisator en begeleiding.
   Enkel ledenpagina: vertrekplaats, "opmerking leden".
   Kolom "tonen op": "Kalender en leden" of "Leden" (alleen ledenpagina).
   Lukt het laden niet, dan toont de site de lijst hieronder.
   ========================================================== */
const SHEET_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQMZZq4kd8ess3HsUpCdJowY1Of9BFYwoXkXxhH_EwZGVF7xoq3r0Iei1oS5_5p4egRVqm0hhS-o-kT/pub?gid=1027699447&single=true&output=csv"; /* link "Publiceren op internet" (CSV) */

const ZONDAGSTAPPEN = [
  {"datum": "2026-12-06", "titel": "Kleine Heidewandeling", "plaats": "Boutersem Kasteeldomein Kwabeek", "adres": "Parking achterzijde kasteel via Redingenstraat/Dreefstraat", "km": "8.41", "tempo": "Goed tempo", "uur": "10:00 u", "begeleiding": "Veerle, Bruno", "organisator": "Veerle"},
  {"datum": "2026-12-13", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2026-12-20", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2026-12-27", "titel": "Laatste walk van het jaar", "km": "7–11", "tempo": "Goed tempo", "uur": "10.00–11.30 u", "noot": "Achteraf warme chocomelk.", "begeleiding": "Veerle"},
  {"datum": "2027-01-03", "titel": "Eerst wandeling van het nieuwe jaar", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "begeleiding": "Veerle", "organisator": "Veerle"},
  {"datum": "2027-01-10", "titel": "Opvelp: Berkenhof en natuurgebied Hazeberg", "plaats": "Bierbeek (Opvelp)", "adres": "Parking Velpestraat, Opvelp", "km": "8,2", "tempo": "Goed tempo", "uur": "10.00 u stipt", "noot": "Vooral natuurpaden: stevige schoenen aanbevolen (kan modderig zijn).", "begeleiding": "Tomasz", "organisator": "Tomasz"},
  {"datum": "2027-01-17", "titel": "Welkom 2027: nieuwjaarswandeling met drink", "km": "7–11", "tempo": "Goed tempo", "uur": "10.00–11.30 u", "begeleiding": "Sonia", "organisator": "Sonia - Tomasz"},
  {"datum": "2027-01-31", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-07", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-14", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-21", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-28", "titel": "Stappen in Zelem met Luc en Andrea", "plaats": "Halen (Zelem)", "km": "7–11", "tempo": "Goed tempo", "uur": "10.00–11.30 u", "noot": "Achteraf een drankje.", "begeleiding": "Luc en Andrea", "organisator": "Luc - Andrea", "alleenLeden": true},
  {"datum": "2027-03-07", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-03-14", "titel": "Opfrisles Nordic Walking (ALFA-techniek)", "plaats": "nog te bepalen", "km": "–", "tempo": "Rustig, techniek", "uur": "10.00–11.30 u", "ledennoot": "€5 per persoon, ter plaatse te betalen", "begeleiding": "Tomasz", "organisator": "Tomasz", "alleenLeden": true},
  {"datum": "2027-03-21", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-03-28", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-04-11", "titel": "Jodoigne: veldwegen ten zuiden van de stad", "plaats": "Geldenaken (Jodoigne)", "adres": "Parking Pré-Pastur, centrum Jodoigne", "km": "8,6", "tempo": "Goed tempo", "uur": "10.00 u", "noot": "Weinig asfalt, vooral veld- en graswegen.", "begeleiding": "Tomasz", "organisator": "Tomasz"},
  {"datum": "2027-06-20", "titel": "Reis van 20 tot 25 juni naar Bach-Oostenrijk", "plaats": "Bach", "organisator": "Willy Vanderstraeten", "alleenLeden": true},
]

const OPEN_ACTIVITEITEN = [
]

/* ---------- hieronder niets aanpassen ---------- */
const MAANDEN = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const DAG_KORT = ["zo","ma","di","wo","do","vr","za"];
const KORT = ["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"];
function vandaag(){ const d=new Date(); d.setHours(0,0,0,0); return d; }
function parse(s){ const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function item(a, open, leden){
  const d=parse(a.datum);
  const uur = a.uur || "10.00–11.30 u";
  const pills = [a.km && !/^\s*[–-]\s*$/.test(a.km) ? a.km+" km" : null, a.tempo, open ? "Open voor iedereen" : (leden && a.alleenLeden ? "Alleen leden" : "Leden")].filter(Boolean)
    .map(p=>`<span class="pill">${esc(p)}</span>`).join("");
  const doel = leden && a.adres ? a.adres : a.plaats;
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(doel||"");
  const vertrek = leden ? `<div class="meta"><b>Vertrek:</b> ${a.adres ? esc(a.adres) : "startplaats volgt"}</div>` + wie(a) + (a.ledennoot ? `<div class="meta"><i>${esc(a.ledennoot)}</i></div>` : "") : `<div class="meta"><b>Vertrek:</b> zie ledenpagina</div>` + wie(a);
  return `<li>
    <div class="d"><span class="wd">${DAG_KORT[d.getDay()]}</span><b>${d.getDate()}</b><span>${KORT[d.getMonth()]}</span></div>
    <div><h3>${esc(a.titel)}</h3>
      <div class="meta">${esc(a.plaats||"Plaats volgt")} · ${uur}${a.noot ? " · "+esc(a.noot) : ""}</div>${vertrek}
      <div class="pills">${pills}</div>${leden ? `<div class="weer" data-weer="${a.datum}" data-weerplaats="${esc((a.plaats||"")+" "+(a.adres||""))}" data-weeruur="${esc(a.uur||"")}" data-weertitel="${esc(a.titel)}" hidden></div>` : ""}</div>
    <div class="r">${leden && doel && doel!=="nog te bepalen" ? `<a class="btn ghost small" href="${maps}" target="_blank" rel="noopener">Route</a>` : ""}<button type="button" class="btn ghost small agenda-knop" data-agenda="${AGENDA.push(leden ? a : Object.assign({}, a, {adres:"", ledennoot:"", publiek:true}))-1}">+ Agenda</button></div>
  </li>`;
}
function wie(a){
  const o=(a.organisator||"").trim(), b=(a.begeleiding||"").trim();
  return `<div class="meta"><b>Organisator:</b> ${o ? esc(o) : "volgt"} · <b>Begeleiding:</b> ${b ? esc(b) : "volgt"}</div>`;
}

/* ---------- "In mijn agenda" (alleen ledenpagina) ---------- */
const AGENDA=[];
function agendaTijden(a){
  const d=parse(a.datum), m=(a.uur||"10.00").match(/(\d{1,2})[.:h](\d{2})(?:\s*[–-]\s*(\d{1,2})[.:h](\d{2}))?/);
  const s=new Date(d), e=new Date(d);
  if(m){ s.setHours(+m[1],+m[2],0,0); if(m[3]) e.setHours(+m[3],+m[4],0,0); else e.setTime(s.getTime()+90*60000); }
  else { s.setHours(10,0,0,0); e.setHours(11,30,0,0); }
  return [s,e];
}
const utc=t=>t.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
function agendaInfo(a){
  return [a.noot, a.ledennoot, a.organisator?"Organisator: "+a.organisator:"", a.begeleiding?"Begeleiding: "+a.begeleiding:"",
    (a.km&&!/^\s*[–-]\s*$/.test(a.km))?a.km+" km":"", "Nordic Power Hageland – https://nordicpowerhageland.be/"+(a.publiek?"kalender.html":"leden.html")].filter(Boolean).join("\n");
}
function agendaGoogle(a){
  const [s,e]=agendaTijden(a);
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Nordic walking: "+a.titel)+
    "&dates="+utc(s)+"/"+utc(e)+"&details="+encodeURIComponent(agendaInfo(a))+"&location="+encodeURIComponent(a.adres||a.plaats||"")+"&ctz=Europe/Brussels";
}
function agendaIcs(a){
  const [s,e]=agendaTijden(a), x=t=>String(t||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/([,;])/g,"\\$1");
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Nordic Power Hageland//Kalender//NL","BEGIN:VEVENT",
    "UID:"+a.datum+"-"+encodeURIComponent(a.titel).slice(0,40)+"@nordicpowerhageland.be","DTSTAMP:"+utc(new Date()),
    "DTSTART:"+utc(s),"DTEND:"+utc(e),"SUMMARY:"+x("Nordic walking: "+a.titel),"LOCATION:"+x(a.adres||a.plaats||""),
    "DESCRIPTION:"+x(agendaInfo(a)),"BEGIN:VALARM","TRIGGER:-PT2H","ACTION:DISPLAY","DESCRIPTION:Nordic walking","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(ios){ location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics); return; }
  const url=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
  const l=document.createElement("a"); l.href=url; l.download="nordic-walking-"+a.datum+".ics"; document.body.appendChild(l); l.click(); l.remove();
  setTimeout(()=>URL.revokeObjectURL(url),4000);
}
document.addEventListener("click",ev=>{
  const k=ev.target.closest(".agenda-knop"); if(!k) return;
  const a=AGENDA[+k.dataset.agenda]; if(!a) return;
  document.querySelectorAll(".agenda-keuze").forEach(x=>x.remove());
  const m=document.createElement("div"); m.className="agenda-keuze";
  m.innerHTML='<button type="button" data-ics>iPhone / Apple / Outlook</button><a href="'+agendaGoogle(a)+'" target="_blank" rel="noopener">Google Agenda</a>';
  m.querySelector("[data-ics]").addEventListener("click",()=>{agendaIcs(a);m.remove();});
  m.querySelector("a").addEventListener("click",()=>setTimeout(()=>m.remove(),100));
  k.after(m);
});
function renderLeden(el){
  const items = komend(ZONDAGSTAPPEN);
  if(!items.length){ el.innerHTML = '<p class="muted">Nieuwe data volgen binnenkort.</p>'; return; }
  let html="", m=-1;
  items.forEach(a=>{ const d=parse(a.datum); const k=d.getFullYear()*12+d.getMonth();
    if(k!==m){ if(m!==-1) html+="</ul>"; html+=`<h3 class="month">${MAANDEN[d.getMonth()]} ${d.getFullYear()}</h3><ul class="cal">`; m=k; }
    html+=item(a,false,true); });
  el.innerHTML = html+"</ul>";
  toonWeer(el);
}
function komend(lijst){ const t=vandaag(); return lijst.filter(a=>parse(a.datum)>=t); }
function renderLijst(el, lijst, open, max){
  let items = komend(lijst).filter(a=>!a.alleenLeden); if(max) items = items.slice(0,max);
  if(!items.length){ el.innerHTML = open ? '<p><a href="https://www.hero.be/pages/nordic-power" target="_blank" rel="noopener">Lessenreeksen en data vind je op hero.be →</a></p>' : '<p class="muted">Nieuwe data volgen binnenkort.</p>'; return; }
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
      const datum=normDatum(g("datum")); if(!datum) return;
      const a={datum,titel:g("titel")||"Zondagse nordic walk",plaats:g("gemeente"),adres:g("vertrekplaats"),km:g("km"),tempo:g("tempo"),uur:g("uur"),noot:g("opmerking"),ledennoot:g("opmerking leden"),begeleiding:g("begeleiding"),organisator:g("organisator")||g("organisatie"),alleenLeden:/^\s*(alleen\s*)?leden\s*$/i.test(g("tonen op"))};
      if(/ynwa/i.test(a.titel+" "+a.organisator)) return; // YNWA-activiteiten niet tonen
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
  if(v){ const n=komend(ZONDAGSTAPPEN).filter(a=>!a.alleenLeden)[0];
    v.innerHTML = n ? `<b>${parse(n.datum).getDate()} ${MAANDEN[parse(n.datum).getMonth()]}</b> · ${esc(n.titel)}${n.plaats ? ", "+esc(n.plaats) : ""}` : "Nieuwe data volgen binnenkort."; }
}
document.addEventListener("DOMContentLoaded",async()=>{ toonAlles(); if(await laadSheet()) toonAlles(); });

/* ---- Clubnieuws (blad "Nieuws" in de kalender-Excel) ---- */
const NIEUWS_CSV = SHEET_CSV.replace(/gid=\d+/,"gid=190551338");
const NW_DAGEN = ["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const BANNERS = ["nieuwjaarsreceptie"];
const FOTOS = ["nieuwjaarsreceptie","groep-sneeuw","sneeuw-klim","alfa-techniek","bladertunnel","herfstpad","rijppad","stokken-plas","tegenlicht","weide-stokken"];
const NIEUWS_RESERVE = [
  {bericht:"2026-12-18",soort:"Activiteit",titel:"Welkom 2027: nieuwjaarswandeling met receptie",wanneer:"2027-01-17",uur:"10.00 u · tot ongeveer 11.30 u",waar:"Hero Outdoor, Tienen",afstand:"7 tot 11 km aan goed tempo · of korte walking van ± 5 km",wie:"Begeleiding: Tomasz · Organisatie: Sonia en Tomasz",extra:"Daarna nieuwjaarsreceptie met een hapje en een drankje, aangeboden door onze sponsor Hero Outdoor",foto:"nieuwjaarsreceptie",tot:"2027-01-17"},
  {bericht:"2026-12-18",soort:"Belangrijk",titel:"Opfrisles ALFA-techniek",wanneer:"2027-03-14",uur:"10.00 u",waar:"Plaats volgt",wie:"Tomasz",extra:"€5 per persoon, ter plaatse te betalen",tekst:"Werk je techniek bij met Tomasz.",foto:"alfa-techniek",tot:"2027-03-14"},
  {bericht:"2026-12-05",soort:"Nieuws",titel:"Welkom op onze nieuwe website!",tekst:"Hier vind je voortaan de kalender, de vertrekplaatsen en het clubnieuws. Bewaar deze pagina bij je favorieten."}
];
function nwDatumLang(iso){ const d=parse(iso); return `${NW_DAGEN[d.getDay()]} ${d.getDate()} ${MAANDEN[d.getMonth()].toLowerCase()} ${d.getFullYear()}`; }
function nwSoort(s){ s=(s||"").toLowerCase(); return s.startsWith("activ")?"activiteit":s.startsWith("belang")?"belangrijk":"gewoon"; }
function nwFeiten(n){
  const r=[];
  if(n.uur) r.push(["🕙",`<b>${esc(n.uur)}</b>`]);
  if(n.waar) r.push(["📍",esc(n.waar)]);
  if(n.afstand) r.push(["👟",esc(n.afstand)]);
  if(n.wie) r.push(["👥",esc(n.wie)]);
  if(n.extra) r.push(["✨",esc(n.extra)]);
  return r.length?`<dl class="nw-feit">${r.map(([i,t])=>`<dt>${i}</dt><dd>${t}</dd>`).join("")}</dl>`:"";
}
function nwKnoppen(n){
  if(!n.wanneer) return "";
  const doel=n.adres||n.waar; const k=[];
  k.push(`<button type="button" class="btn small agenda-knop" data-agenda="${AGENDA.push({datum:n.wanneer,titel:n.titel,plaats:n.waar||"",adres:n.adres||"",uur:n.uur||"",noot:n.extra||""})-1}">+ Agenda</button>`);
  if(doel && !/volgt|te bepalen/i.test(doel)) k.push(`<a class="btn ghost small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(doel)}">Route</a>`);
  return `<div class="nw-knoppen">${k.join("")}</div>`;
}
function nwTekst(n){ return n.tekst?`<p class="nw-tekst">${esc(n.tekst).replace(/\n/g,"<br>")}</p>`:""; }
function nwGroot(n){
  const so=nwSoort(n.soort); const foto=FOTOS.includes((n.foto||"").trim())?n.foto.trim():"groep-sneeuw";
  if(BANNERS.includes(foto)){
    const wanneer=n.wanneer?nwDatumLang(n.wanneer):"";
    return `<article class="nw-top banner"><img class="nw-banner" src="${foto}.jpg" alt="${esc(n.titel)}"><div class="in">
      <span class="nw-label ${so}">${esc(n.soort||"Nieuws")}</span>${wanneer?`<div class="nw-wanneer">${esc(wanneer)}</div>`:""}<h4>${esc(n.titel)}</h4>${nwFeiten(n)}${nwTekst(n)}${nwKnoppen(n)}</div></article>`;
  }
  let datum="";
  if(n.wanneer){ const d=parse(n.wanneer); datum=`<div class="datum"><span>${NW_DAGEN[d.getDay()]}</span><b>${d.getDate()}</b><span>${KORT[d.getMonth()]} ${d.getFullYear()}</span></div>`; }
  return `<article class="nw-top"><div class="foto" style="background-image:url(${foto}.jpg)">${datum}</div><div class="in">
    <span class="nw-label ${so}">${esc(n.soort||"Nieuws")}</span><h4>${esc(n.titel)}</h4>${nwFeiten(n)}${nwTekst(n)}${nwKnoppen(n)}</div></article>`;
}
function nwKlein(n){
  const so=nwSoort(n.soort);
  const wanneer=n.wanneer?nwDatumLang(n.wanneer)+(n.uur?" · "+n.uur.split("·")[0].trim():""):(n.bericht?nwDatumLang(n.bericht):"");
  return `<article class="nw-kaart ${so}"><span class="nw-label ${so}">${esc(n.soort||"Nieuws")}</span>
    ${wanneer?`<div class="wanneer">${esc(wanneer)}</div>`:""}<h4>${esc(n.titel)}</h4>${nwFeiten(n)}${nwTekst(n)}${nwKnoppen(n)}</article>`;
}
function renderNieuws(el,lijst){
  const vandaag=new Date().toISOString().slice(0,10);
  lijst=lijst.filter(n=>n.titel && !(n.tot && n.tot<vandaag));
  if(!lijst.length){ el.innerHTML=`<p class="muted">Nog geen nieuws. Binnenkort meer!</p>`; return; }
  // groot bovenaan: eerstvolgende activiteit of belangrijk bericht dat nog moet komen
  const kom=lijst.filter(n=>n.wanneer && n.wanneer>=vandaag && nwSoort(n.soort)!=="gewoon").sort((a,b)=>a.wanneer.localeCompare(b.wanneer));
  const top=kom[0]||null;
  const rest=lijst.filter(n=>n!==top).sort((a,b)=>{
    const ka=a.wanneer&&a.wanneer>=vandaag?"0"+a.wanneer:"1"+(9999-(+(a.bericht||"0").slice(0,4)))+(a.bericht||"");
    const kb=b.wanneer&&b.wanneer>=vandaag?"0"+b.wanneer:"1"+(9999-(+(b.bericht||"0").slice(0,4)))+(b.bericht||"");
    return ka<kb?-1:ka>kb?1:(b.bericht||"").localeCompare(a.bericht||"");
  });
  el.innerHTML=(top?nwGroot(top):"")+(rest.length?`<div class="nw-rest">${rest.map(nwKlein).join("")}</div>`:"");
}
async function toonNieuws(){
  const el=document.getElementById("clubnieuws"); if(!el) return;
  let lijst=null;
  try{
    const res=await fetch(NIEUWS_CSV+"&t="+Date.now());
    if(res.ok){
      const rows=parseCSV(await res.text());
      const h=rows[0].map(x=>x.trim().toLowerCase());
      const c=w=>h.findIndex(x=>x.startsWith(w));
      const k={bericht:c("datum bericht"),soort:c("soort"),titel:c("titel"),wanneer:c("wanneer"),uur:c("uur"),waar:c("waar"),adres:c("adres"),afstand:c("afstand"),wie:c("wie"),extra:c("extra"),tekst:c("tekst"),foto:c("foto"),tot:c("tonen tot"),aan:c("op de site")};
      if(k.titel>=0){
        const g=(r,i)=>i>=0?(r[i]||"").trim():"";
        lijst=rows.slice(1).filter(r=>["true","waar","ja","x"].includes(g(r,k.aan).toLowerCase())).map(r=>({
          bericht:normDatum(g(r,k.bericht)),soort:g(r,k.soort),titel:g(r,k.titel),wanneer:normDatum(g(r,k.wanneer)),uur:g(r,k.uur),waar:g(r,k.waar),adres:g(r,k.adres),
          afstand:g(r,k.afstand),wie:g(r,k.wie),extra:g(r,k.extra),tekst:g(r,k.tekst),foto:g(r,k.foto),tot:normDatum(g(r,k.tot))}));
      }
    }
  }catch(e){}
  renderNieuws(el, lijst||NIEUWS_RESERVE);
}

/* ---- Weerbericht op de ledenpagina (Open-Meteo, gratis voor niet-commerciële sites) ----
   Toont het weer tijdens de stap, vanaf 7 dagen vooraf. Lukt het laden niet, dan verschijnt er niets.
   Alleen de ligging van de gemeente gaat naar de weerdienst, nooit de vertrekplaats. */
const WEER_PLAATSEN = [
  [/opvelp|bierbeek/i,"Bierbeek",50.82,4.78],[/zelem|halen/i,"Halen",50.95,5.10],[/jodoigne|geldenaken/i,"Geldenaken",50.72,4.87],
  [/boutersem/i,"Boutersem",50.83,4.83],[/hoegaarden/i,"Hoegaarden",50.78,4.89],[/linter/i,"Linter",50.83,5.05],[/landen/i,"Landen",50.75,5.08],
  [/glabbeek/i,"Glabbeek",50.87,4.95],[/kortenaken/i,"Kortenaken",50.91,5.06],[/lubbeek/i,"Lubbeek",50.88,4.84],[/tielt-winge/i,"Tielt-Winge",50.92,4.89],
  [/zoutleeuw/i,"Zoutleeuw",50.83,5.10],[/diest/i,"Diest",50.98,5.05],[/aarschot/i,"Aarschot",50.98,4.83],[/leuven/i,"Leuven",50.88,4.70],
  [/overijse/i,"Overijse",50.77,4.53],[/tienen/i,"Tienen",50.81,4.94]
];
function weerSoort(c){
  if(c===0) return ["☀️","zonnig"]; if(c<=2) return ["🌤️","licht bewolkt"]; if(c===3) return ["☁️","bewolkt"];
  if(c===45||c===48) return ["🌫️","mist"]; if(c===56||c===57||c===66||c===67) return ["🧊","ijzel"];
  if(c<=55) return ["🌦️","motregen"]; if(c<=65) return ["🌧️","regen"]; if(c<=77) return ["🌨️","sneeuw"];
  if(c<=82) return ["🌧️","buien"]; if(c<=86) return ["🌨️","sneeuwbuien"]; return ["⛈️","onweer"];
}
async function toonWeer(el){
  const nu=vandaag(), cache={};
  for(const w of el.querySelectorAll("[data-weer]")){
    const dagen=Math.round((parse(w.dataset.weer)-nu)/864e5);
    if(dagen<0||dagen>7||/oostenrijk|\breis\b/i.test(w.dataset.weertitel)) continue;
    const p=WEER_PLAATSEN.find(x=>x[0].test(w.dataset.weerplaats))||[null,"Regio Tienen",50.81,4.94];
    const url="https://api.open-meteo.com/v1/forecast?latitude="+p[2]+"&longitude="+p[3]+"&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBrussels&forecast_days=8";
    try{
      cache[url]=cache[url]||fetch(url).then(r=>{ if(!r.ok) throw new Error("weer"); return r.json(); });
      const h=(await cache[url]).hourly, [s,e]=agendaTijden({datum:w.dataset.weer,uur:w.dataset.weeruur});
      const eind=e.getHours()+(e.getMinutes()?1:0);
      const ix=h.time.map((t,i)=>i).filter(i=>{ const u=+h.time[i].slice(11,13); return h.time[i].slice(0,10)===w.dataset.weer&&u>=s.getHours()&&u<=eind&&h.temperature_2m[i]!=null; });
      if(!ix.length) continue;
      const max=k=>Math.max(...ix.map(i=>h[k][i]||0)), t=ix.map(i=>Math.round(h.temperature_2m[i])), lo=Math.min(...t), hi=Math.max(...t);
      const kansen=ix.map(i=>h.precipitation_probability[i]).filter(x=>x!=null), kans=kansen.length?Math.round(Math.max(...kansen)):null;
      let code=max("weather_code");
      if(kans!==null&&kans<30&&[51,53,55,61,63,65,80,81,82].includes(code)) code=3; // kleine kans op regen: "bewolkt" (ijzel, sneeuw en onweer blijven altijd staan)
      const [icoon,naam]=weerSoort(code);
      w.innerHTML=`<span class="weer-icoon" aria-hidden="true">${icoon}</span><span><b>${lo===hi?lo:lo+"–"+hi} °C, ${naam}</b><br>${kans!==null?"Neerslag "+kans+"% · ":""}wind ${Math.round(max("wind_speed_10m"))} km/u<br><small>${esc(p[1])}${dagen>3?" · voorlopig":""} · <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></small></span>`;
      w.hidden=false;
    }catch(err){}
  }
}
