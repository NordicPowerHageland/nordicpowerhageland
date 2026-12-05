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
  {"datum": "2027-01-30", "titel": "Zeewandeling Blankenberge en Uitkerkse polder", "plaats": "Blankenberge", "uur": "10.00 u", "organisator": "YNWA", "alleenLeden": true},
  {"datum": "2027-01-31", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-07", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-14", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-21", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-02-28", "titel": "Stappen in Zelem met Luc en Andrea", "plaats": "Halen (Zelem)", "km": "7–11", "tempo": "Goed tempo", "uur": "10.00–11.30 u", "noot": "Achteraf een drankje.", "begeleiding": "Luc en Andrea", "organisator": "Luc - Andrea", "alleenLeden": true},
  {"datum": "2027-03-07", "titel": "YNWA-maandwandeling", "uur": "13:30 u", "organisator": "YNWA Pajottenland", "alleenLeden": true},
  {"datum": "2027-03-07", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-03-14", "titel": "Opfrisles Nordic Walking (ALFA-techniek)", "plaats": "nog te bepalen", "km": "–", "tempo": "Rustig, techniek", "uur": "10.00–11.30 u", "ledennoot": "€5 per persoon, ter plaatse te betalen", "begeleiding": "Tomasz", "organisator": "Tomasz", "alleenLeden": true},
  {"datum": "2027-03-21", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-03-28", "titel": "Zondagse nordic walk", "km": "7-11", "tempo": "Goed tempo", "uur": "10:00 u", "organisator": "Sonia"},
  {"datum": "2027-04-04", "titel": "YNWA-maandwandeling", "uur": "09:30 u", "organisator": "YNWA Leuven", "alleenLeden": true},
  {"datum": "2027-04-11", "titel": "Jodoigne: veldwegen ten zuiden van de stad", "plaats": "Geldenaken (Jodoigne)", "adres": "Parking Pré-Pastur, centrum Jodoigne", "km": "8,6", "tempo": "Goed tempo", "uur": "10.00 u", "noot": "Weinig asfalt, vooral veld- en graswegen.", "begeleiding": "Tomasz", "organisator": "Tomasz"},
  {"datum": "2027-05-02", "titel": "YNWA-dagwandeling", "plaats": "Heusden-Zolder", "uur": "10:00 u", "noot": "Dagwandeling met picknick", "organisator": "YNWA", "alleenLeden": true},
  {"datum": "2027-06-20", "titel": "Reis van 20 tot 25 juni naar Bach-Oostenrijk", "plaats": "Bach", "organisator": "Willy Vanderstraeten", "alleenLeden": true},
  {"datum": "2027-07-11", "titel": "YNWA-dagwandeling", "plaats": "Corsendonck", "uur": "10:00 u", "noot": "Dagwandeling gevolgd door gezellig samenzijn", "organisator": "YNWA", "alleenLeden": true},
  {"datum": "2027-09-10", "titel": "YNWA week-end in Belgisch Picardië", "plaats": "Mont-Saint-Aubert", "uur": "14:00 u", "noot": "Week-end", "organisator": "YNWA", "alleenLeden": true},
  {"datum": "2027-10-03", "titel": "YNWA maandwandeling", "uur": "09:30 u", "organisator": "YNWA Leuven", "alleenLeden": true},
  {"datum": "2027-11-07", "titel": "YNWA maandwandeling", "uur": "13:30 u", "organisator": "YNWA Pajottenland", "alleenLeden": true},
  {"datum": "2027-12-05", "titel": "YNWA maandwandeling", "plaats": "Jodoigne", "km": "8-10-15", "uur": "09:30 u", "organisator": "Nordic Power Hageland"},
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
      <div style="margin-top:8px">${pills}</div></div>
    <div class="r">${leden && doel && doel!=="nog te bepalen" ? `<a class="btn ghost small" href="${maps}" target="_blank" rel="noopener">Route</a>` : ""}<button type="button" class="btn ghost small agenda-knop" data-agenda="${AGENDA.push(leden ? a : Object.assign({}, a, {adres:"", ledennoot:"", publiek:true}))-1}">In mijn agenda</button></div>
  </li>`;
}
function wie(a){
  const o=(a.organisator||"").trim(), b=(a.begeleiding||"").trim();
  return `<div class="meta"><b>Organisator:</b> ${o ? esc(o) : "volgt"}</div><div class="meta"><b>Begeleiding:</b> ${b ? esc(b) : "volgt"}</div>`;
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
