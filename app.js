// Floodlight – App-Logik
{
const SPORTS=['Fußball','Eishockey','Handball','Basketball','American Football','Rugby','Baseball','Volleyball','Futsal','Sonstiges'];
const RAW=`Signal Iduna Park|Borussia Dortmund|Dortmund|Deutschland|81365|51.4926|7.4519
Allianz Arena|Bayern München|München|Deutschland|75024|48.2188|11.6247
Olympiastadion Berlin|Hertha BSC|Berlin|Deutschland|74475|52.5147|13.2395
Veltins-Arena|Schalke 04|Gelsenkirchen|Deutschland|62271|51.5546|7.0676
MHPArena|VfB Stuttgart|Stuttgart|Deutschland|60058|48.7922|9.2320
Deutsche Bank Park|Eintracht Frankfurt|Frankfurt am Main|Deutschland|58000|50.0686|8.6455
Volksparkstadion|Hamburger SV|Hamburg|Deutschland|57000|53.5872|9.8986
Merkur Spiel-Arena|Fortuna Düsseldorf|Düsseldorf|Deutschland|54600|51.2615|6.7332
Borussia-Park|Borussia Mönchengladbach|Mönchengladbach|Deutschland|54042|51.1746|6.3855
RheinEnergieStadion|1. FC Köln|Köln|Deutschland|50000|50.9335|6.8752
Max-Morlock-Stadion|1. FC Nürnberg|Nürnberg|Deutschland|49923|49.4262|11.1256
Fritz-Walter-Stadion|1. FC Kaiserslautern|Kaiserslautern|Deutschland|49850|49.4345|7.7766
Heinz von Heiden Arena|Hannover 96|Hannover|Deutschland|49000|52.3600|9.7313
Red Bull Arena|RB Leipzig|Leipzig|Deutschland|47069|51.3458|12.3483
Weserstadion|Werder Bremen|Bremen|Deutschland|42100|53.0664|8.8376
Europa-Park Stadion|SC Freiburg|Freiburg|Deutschland|34700|48.0216|7.8297
Wildparkstadion|Karlsruher SC|Karlsruhe|Deutschland|34302|49.0200|8.4130
Mewa Arena|Mainz 05|Mainz|Deutschland|33305|49.9841|8.2244
Tivoli|Alemannia Aachen|Aachen|Deutschland|32960|50.7934|6.0966
Rudolf-Harbig-Stadion|Dynamo Dresden|Dresden|Deutschland|32066|51.0408|13.7477
WWK Arena|FC Augsburg|Augsburg|Deutschland|30660|48.3232|10.8862
BayArena|Bayer Leverkusen|Leverkusen|Deutschland|30210|51.0383|7.0022
PreZero Arena|TSG Hoffenheim|Sinsheim|Deutschland|30150|49.2381|8.8876
Avnet Arena|1. FC Magdeburg|Magdeburg|Deutschland|30098|52.1250|11.6706
Millerntor-Stadion|FC St. Pauli|Hamburg|Deutschland|29546|53.5546|9.9676
Ostseestadion|Hansa Rostock|Rostock|Deutschland|29000|54.0848|12.0942
Volkswagen Arena|VfL Wolfsburg|Wolfsburg|Deutschland|28917|52.4327|10.8039
SchücoArena|Arminia Bielefeld|Bielefeld|Deutschland|26515|52.0313|8.5166
Vonovia Ruhrstadion|VfL Bochum|Bochum|Deutschland|26000|51.4900|7.2365
Carl-Benz-Stadion|Waldhof Mannheim|Mannheim|Deutschland|24302|49.4794|8.5025
Eintracht-Stadion|Eintracht Braunschweig|Braunschweig|Deutschland|23325|52.2900|10.5214
Stadion An der Alten Försterei|Union Berlin|Berlin|Deutschland|22012|52.4573|13.5681
Stadion an der Hafenstraße|Rot-Weiss Essen|Essen|Deutschland|19962|51.4867|6.9767
Steigerwaldstadion|Rot-Weiß Erfurt|Erfurt|Deutschland|18599|50.9628|11.0154
Stadion am Böllenfalltor|Darmstadt 98|Darmstadt|Deutschland|17650|49.8578|8.6724
Donaustadion|SSV Ulm 1846|Ulm|Deutschland|17400|48.4011|10.0108
Sportpark Ronhof|Greuther Fürth|Fürth|Deutschland|16626|49.4870|10.9989
Ludwigspark|1. FC Saarbrücken|Saarbrücken|Deutschland|16003|49.2405|6.9775
Stadion an der Bremer Brücke|VfL Osnabrück|Osnabrück|Deutschland|15741|52.2800|8.0710
Jahnstadion|Jahn Regensburg|Regensburg|Deutschland|15210|48.9908|12.1072
Holstein-Stadion|Holstein Kiel|Kiel|Deutschland|15034|54.3492|10.1238
Home Deluxe Arena|SC Paderborn|Paderborn|Deutschland|15000|51.7311|8.7110
Voith-Arena|1. FC Heidenheim|Heidenheim|Deutschland|15000|48.6685|10.1393
Grünwalder Stadion|1860 München|München|Deutschland|15000|48.1110|11.5747
Preußenstadion|Preußen Münster|Münster|Deutschland|14300|51.9318|7.6265
Ernst-Happel-Stadion|Österreich Nationalteam|Wien|Österreich|50865|48.2073|16.4207
Red Bull Arena Salzburg|Red Bull Salzburg|Salzburg|Österreich|30188|47.8163|12.9983
Allianz Stadion|Rapid Wien|Wien|Österreich|28345|48.1983|16.2662
Raiffeisen Arena|LASK|Linz|Österreich|19080|48.2939|14.2786
Generali Arena|Austria Wien|Wien|Österreich|17656|48.1625|16.3875
Merkur Arena|Sturm Graz|Graz|Österreich|16364|47.0464|15.4547
St. Jakob-Park|FC Basel|Basel|Schweiz|38512|47.5415|7.6203
Stadion Wankdorf|Young Boys|Bern|Schweiz|31783|46.9632|7.4646
Letzigrund|FC Zürich|Zürich|Schweiz|26104|47.3826|8.5040
Wembley Stadium|England Nationalteam|London|England|90000|51.5560|-0.2795
Old Trafford|Manchester United|Manchester|England|74310|53.4631|-2.2913
Tottenham Hotspur Stadium|Tottenham Hotspur|London|England|62850|51.6043|-0.0664
London Stadium|West Ham United|London|England|62500|51.5386|-0.0166
Anfield|Liverpool|Liverpool|England|61276|53.4308|-2.9608
Emirates Stadium|Arsenal|London|England|60704|51.5549|-0.1084
Etihad Stadium|Manchester City|Manchester|England|53400|53.4831|-2.2004
Hill Dickinson Stadium|Everton|Liverpool|England|52888|53.4256|-3.0006
St James' Park|Newcastle United|Newcastle|England|52305|54.9756|-1.6216
Stadium of Light|Sunderland|Sunderland|England|48707|54.9146|-1.3882
Villa Park|Aston Villa|Birmingham|England|42640|52.5092|-1.8847
Stamford Bridge|Chelsea|London|England|40173|51.4817|-0.1910
Hillsborough|Sheffield Wednesday|Sheffield|England|39732|53.4114|-1.5006
Elland Road|Leeds United|Leeds|England|37608|53.7778|-1.5722
Celtic Park|Celtic|Glasgow|Schottland|60411|55.8497|-4.2055
Ibrox Stadium|Rangers|Glasgow|Schottland|50817|55.8530|-4.3093
Spotify Camp Nou|FC Barcelona|Barcelona|Spanien|99354|41.3809|2.1228
Estadio Santiago Bernabéu|Real Madrid|Madrid|Spanien|83186|40.4531|-3.6883
Riyadh Air Metropolitano|Atlético Madrid|Madrid|Spanien|70460|40.4362|-3.5995
Estadio Benito Villamarín|Real Betis|Sevilla|Spanien|60721|37.3564|-5.9817
San Mamés|Athletic Bilbao|Bilbao|Spanien|53289|43.2641|-2.9494
Mestalla|Valencia|Valencia|Spanien|49430|39.4746|-0.3583
Estadio Ramón Sánchez-Pizjuán|Sevilla FC|Sevilla|Spanien|43883|37.3840|-5.9706
Reale Arena|Real Sociedad|San Sebastián|Spanien|39500|43.3014|-1.9736
Stadio San Siro|AC Milan / Inter|Mailand|Italien|75817|45.4781|9.1240
Stadio Olimpico|AS Roma / Lazio|Rom|Italien|70634|41.9341|12.4547
Stadio Diego Armando Maradona|Napoli|Neapel|Italien|54726|40.8280|14.1931
Stadio Artemio Franchi|Fiorentina|Florenz|Italien|43147|43.7808|11.2823
Allianz Stadium|Juventus|Turin|Italien|41507|45.1096|7.6413
Stadio Renato Dall'Ara|Bologna|Bologna|Italien|36462|44.4924|11.3097
Stadio Luigi Ferraris|Genoa / Sampdoria|Genua|Italien|33205|44.4164|8.9526
Stade de France|Frankreich Nationalteam|Saint-Denis|Frankreich|80698|48.9245|2.3602
Orange Vélodrome|Olympique Marseille|Marseille|Frankreich|67394|43.2699|5.3959
Groupama Stadium|Olympique Lyonnais|Lyon|Frankreich|59186|45.7653|4.9822
Stade Pierre-Mauroy|Lille OSC|Lille|Frankreich|50186|50.6119|3.1305
Parc des Princes|Paris Saint-Germain|Paris|Frankreich|47929|48.8414|2.2530
Stade Bollaert-Delelis|RC Lens|Lens|Frankreich|38223|50.4329|2.8150
Stade de la Meinau|RC Strasbourg|Straßburg|Frankreich|26109|48.5602|7.7550
Johan Cruijff ArenA|Ajax|Amsterdam|Niederlande|55865|52.3143|4.9419
De Kuip|Feyenoord|Rotterdam|Niederlande|47500|51.8939|4.5231
Philips Stadion|PSV Eindhoven|Eindhoven|Niederlande|35000|51.4417|5.4675
Jan Breydelstadion|Club Brugge|Brügge|Belgien|29062|51.1934|3.1806
Lotto Park|Anderlecht|Brüssel|Belgien|21500|50.8342|4.2981
Estádio da Luz|Benfica|Lissabon|Portugal|64642|38.7527|-9.1847
Estádio José Alvalade|Sporting CP|Lissabon|Portugal|50095|38.7612|-9.1608
Estádio do Dragão|FC Porto|Porto|Portugal|50033|41.1618|-8.5836
Rams Park|Galatasaray|Istanbul|Türkei|52223|41.1034|28.9908
PGE Narodowy|Polen Nationalteam|Warschau|Polen|58580|52.2395|21.0458
Parken|FC Copenhagen|Kopenhagen|Dänemark|38065|55.7025|12.5722
Estadio Más Monumental|River Plate|Buenos Aires|Argentinien|85018|-34.5453|-58.4498
Estadio Mario Alberto Kempes|Talleres / Belgrano|Córdoba|Argentinien|57000|-31.3687|-64.2459
La Bombonera|Boca Juniors|Buenos Aires|Argentinien|54000|-34.6356|-58.3647
Estadio Único Diego Armando Maradona|Gimnasia / Estudiantes|La Plata|Argentinien|53000|-34.9136|-57.9891
Estadio Presidente Perón|Racing Club|Avellaneda|Argentinien|51389|-34.6676|-58.3687
Estadio José Amalfitani|Vélez Sarsfield|Buenos Aires|Argentinien|49540|-34.6355|-58.5208
Estadio Tomás Adolfo Ducó|Huracán|Buenos Aires|Argentinien|48314|-34.6436|-58.3966
Estadio Pedro Bidegain|San Lorenzo|Buenos Aires|Argentinien|47964|-34.6517|-58.4400
Estadio Ciudad de Lanús|Lanús|Lanús|Argentinien|47027|-34.7173|-58.3922
Estadio Libertadores de América|Independiente|Avellaneda|Argentinien|42069|-34.6705|-58.3712
Estadio Marcelo Bielsa|Newell's Old Boys|Rosario|Argentinien|42000|-32.9556|-60.6611
Estadio Gigante de Arroyito|Rosario Central|Rosario|Argentinien|41654|-32.9137|-60.6744
Estadio Florencio Sola|Banfield|Banfield|Argentinien|34901|-34.7525|-58.3973
Estadio Diego Armando Maradona|Argentinos Juniors|Buenos Aires|Argentinien|26000|-34.6066|-58.4753
Estadio Centenario|Uruguay Nationalteam|Montevideo|Uruguay|60235|-34.8945|-56.1529
Maracanã|Flamengo / Fluminense|Rio de Janeiro|Brasilien|78838|-22.9121|-43.2302
Morumbis|São Paulo FC|São Paulo|Brasilien|66795|-23.6000|-46.7202`;
const DB=RAW.split('\n').map(l=>{const p=l.split('|');return{n:p[0],t:p[1],c:p[2],co:p[3],cap:+p[4],lat:+p[5],lng:+p[6]}});
const ALIAS={munich:'munchen',muenchen:'munchen',cologne:'koln',koeln:'koln',milan:'mailand',milano:'mailand',rome:'rom',roma:'rom',naples:'neapel',napoli:'neapel',torino:'turin',lisbon:'lissabon',lisboa:'lissabon',vienna:'wien',florence:'florenz',firenze:'florenz',genoa:'genua',genova:'genua',warsaw:'warschau',copenhagen:'kopenhagen',brussels:'brussel',bruxelles:'brussel',bruges:'brugge',strasbourg:'strassburg',frankfurt:'frankfurt am main',caba:'buenos aires',nuremberg:'nurnberg',hanover:'hannover',zurich:'zurich'};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const nf=new Intl.NumberFormat('de-DE');
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const parseD=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const MON=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const isFoot=v=>(v.sport||'Fußball')==='Fußball';
const SAMPLE=[
 {id:'s1',sample:true,stadium:'Signal Iduna Park',team:'Borussia Dortmund',city:'Dortmund',country:'Deutschland',sport:'Fußball',date:'2026-10-18',match:'Borussia Dortmund – 1. FC Köln',score:'3:1',comp:'Bundesliga',spec:81365,cap:81365,rating:'5',notes:'Südtribüne vor dem Anpfiff'},
 {id:'s2',sample:true,stadium:'La Bombonera',team:'Boca Juniors',city:'Buenos Aires',country:'Argentinien',sport:'Fußball',date:'2026-11-09',match:'Boca Juniors – Racing Club',score:'1:1',comp:'Liga Profesional',spec:54000,cap:54000,rating:'5',notes:''},
 {id:'s3',sample:true,stadium:'Lanxess Arena',team:'Kölner Haie',city:'Köln',country:'Deutschland',sport:'Eishockey',date:'2026-09-26',match:'Kölner Haie – Adler Mannheim',score:'4:2',comp:'DEL',spec:18500,cap:18500,lat:50.9384,lng:6.9830,rating:'4',notes:''}
];
const KEY='floodlight.v1';
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||!Array.isArray(S.visits))S={visits:SAMPLE.map(x=>({...x}))};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let filt='all',editId=null;
/* Optionen */
const OK=KEY+'.opt',AK=KEY+'.afkey';
let OPT={min:25000,rad:100,unk:true};
try{OPT={...OPT,...JSON.parse(localStorage.getItem(OK)||'{}')}}catch(_){}
const saveOpt=()=>{try{localStorage.setItem(OK,JSON.stringify(OPT))}catch(_){}};
const afKey=()=>{try{return localStorage.getItem(AK)||''}catch(_){return ''}};
/* Länder: ISO, Name bei API-Football, Name in der App */
const CTRY={DE:['Germany','Deutschland'],GB:['England','England'],SCO:['Scotland','Schottland'],ES:['Spain','Spanien'],IT:['Italy','Italien'],FR:['France','Frankreich'],NL:['Netherlands','Niederlande'],BE:['Belgium','Belgien'],LU:['Luxembourg','Luxemburg'],PT:['Portugal','Portugal'],AT:['Austria','Österreich'],CH:['Switzerland','Schweiz'],TR:['Turkey','Türkei'],DK:['Denmark','Dänemark'],PL:['Poland','Polen'],CZ:['Czech-Republic','Tschechien'],AR:['Argentina','Argentinien'],BR:['Brazil','Brasilien'],UY:['Uruguay','Uruguay'],CL:['Chile','Chile'],PY:['Paraguay','Paraguay']};
const isoOfDe=de=>Object.keys(CTRY).find(k=>CTRY[k][1]===de)||null;
const isoOfEn=en=>Object.keys(CTRY).find(k=>CTRY[k][0]===en)||null;
const geoCC=iso=>iso==='SCO'?'GB':iso;

$('hdrDate').textContent=new Date().toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
$('f_sport').innerHTML=SPORTS.map(s=>`<option>${esc(s)}</option>`).join('');
$('dlStadiums').innerHTML=DB.map(s=>`<option value="${esc(s.n)}">${esc(s.t+' · '+s.c)}</option>`).join('');
$('dlCities').innerHTML=[...new Set(DB.map(s=>s.c))].sort().map(c=>`<option value="${esc(c)}">`).join('');

const groundKey=v=>norm(v.stadium)+'|'+norm(v.city);
function render(){
  const V=S.visits;
  const foot=new Set(),other=new Set(),bySport={},countries=new Set();
  let spec=0;
  V.forEach(v=>{const k=groundKey(v);if(isFoot(v))foot.add(k);else{other.add(k);(bySport[v.sport]=bySport[v.sport]||new Set()).add(k)}if(v.country)countries.add(norm(v.country));spec+=+v.spec||0});
  buildMap();
  $('nFoot').textContent=foot.size;$('nOther').textContent=other.size;
  const fv=V.filter(isFoot).length,ov=V.length-fv;
  $('sFoot').textContent=fv+(fv===1?' Spiel':' Spiele');
  $('sOther').textContent=ov+(ov===1?' Spiel':' Spiele');
  $('bySport').innerHTML=Object.keys(bySport).sort().map(s=>`<span>${esc(s)}: ${bySport[s].size}</span>`).join('');
  $('mini').innerHTML=`<span><b>${V.length}</b>Besuche</span><span><b>${nf.format(spec)}</b>Zuschauer gesamt</span><span><b>${countries.size}</b>${countries.size===1?'Land':'Länder'}</span>`;
  $('pFoot').classList.toggle('sel',filt==='foot');$('pOther').classList.toggle('sel',filt==='other');
  $('chips').innerHTML=[['all','Alle'],['foot','Fußball'],['other','Sonstige']].map(([k,l])=>`<button class="chip${filt===k?' on':''}" data-f="${k}">${l}</button>`).join('');
  $('sampleNote').hidden=!V.some(v=>v.sample);
  const q=norm($('q').value);
  const L=V.filter(v=>filt==='all'||(filt==='foot')===isFoot(v))
    .filter(v=>!q||norm([v.stadium,v.team,v.city,v.country,v.match,v.comp,v.sport].join(' ')).includes(q))
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  if(!V.length){$('list').innerHTML=`<div class="empty"><p>Noch keine Grounds. Zeit für den ersten Haken.</p><a class="btn pri" href="#neu" style="display:inline-flex;align-items:center;text-decoration:none">Ersten Ground eintragen</a></div>`;return}
  if(!L.length){$('list').innerHTML=`<div class="empty">Keine Treffer.</div>`;return}
  $('list').innerHTML=L.map(v=>{const d=parseD(v.date);const meta=[v.city&&v.country?v.city+', '+v.country:(v.city||v.country),v.comp,v.spec?nf.format(v.spec)+' Zuschauer':'',v.cap?nf.format(v.cap)+' Plätze':'',v.rating?'★'.repeat(+v.rating):''].filter(Boolean);
    return `<article class="stub"><div class="d"><div class="dd">${pad(d.getDate())}</div><div class="mm">${MON[d.getMonth()]}</div><div class="yy">${d.getFullYear()}</div></div><div class="b">
    <h3>${esc(v.stadium)}</h3>${v.match?`<div class="m">${esc(v.match)}${v.score?' · <b>'+esc(v.score)+'</b>':''}</div>`:''}
    <div class="meta"><span class="tag${isFoot(v)?'':' o'}">${esc(v.sport||'Fußball')}</span>${v.sample?'<span class="tag o">Beispiel</span>':''}${meta.map(m=>`<span>${esc(m)}</span>`).join('')}</div>
    ${v.notes?`<div class="meta" style="margin-top:4px">${esc(v.notes)}</div>`:''}
    <div class="acts"><button data-ed="${esc(v.id)}">Bearbeiten</button><button class="del" data-del="${esc(v.id)}">Löschen</button></div></div></article>`}).join('');
}

/* map */
const coordOf=v=>{if(v.lat!=null&&v.lat!==''&&!isNaN(+v.lat))return[+v.lat,+v.lng];const n=norm(v.stadium);const s=DB.find(x=>norm(x.n)===n&&(!v.city||norm(x.c)===norm(v.city)))||DB.find(x=>norm(x.n)===n);return s?[s.lat,s.lng]:null};
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
let MAP=null,LAYER=null,TILE=null,visBounds=null,mapSig='',mapFirst=true;
function buildMap(){
  const el=$('map');
  if(!window.L){$('mapNote').textContent='Die Karte konnte nicht geladen werden (offline?).';return}
  if(!el.offsetWidth)return;
  if(!MAP){MAP=L.map(el,{worldCopyJump:true,minZoom:2,maxZoom:18}).setView([50,9],4);LAYER=L.layerGroup().addTo(MAP)}
  MAP.invalidateSize();
  const dark=isDark();
  if(!TILE)TILE=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:'tiles',attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'}).addTo(MAP);
  el.classList.toggle('dk',dark);
  const G=new Map();let noC=0;
  S.visits.forEach(v=>{const k=groundKey(v);let g=G.get(k);if(!g){const c=coordOf(v);if(!c){noC++;return}g={name:v.stadium,city:v.city,team:v.team,c,foot:false,other:false,n:0,last:'',sports:new Set()};G.set(k,g)}g.n++;g.sports.add(v.sport||'Fußball');if(isFoot(v))g.foot=true;else g.other=true;if(String(v.date)>g.last)g.last=String(v.date)});
  const vis=[...G.values()];
  const visKeys=new Set(vis.map(g=>norm(g.name)+'|'+norm(g.city)));
  const open=DB.filter(s=>!visKeys.has(norm(s.n)+'|'+norm(s.c)));
  $('mapNote').textContent=(vis.length?vis.length+' besuchte '+(vis.length===1?'Ground':'Grounds')+' auf der Karte. ':'')+(noC?noC+' ohne Koordinaten (Stadt wird beim Speichern nachgeschlagen). ':'')+'Zoomen mit + / −, Mausrad oder zwei Fingern. Punkt antippen für Details.';
  const sig=JSON.stringify([vis.map(g=>[g.name,g.c,g.foot,g.n,g.last]),open.length,dark]);
  if(sig===mapSig)return;
  mapSig=sig;LAYER.clearLayers();
  const grey=dark?'#8aa095':'#6d8077';
  open.forEach(s=>L.circleMarker([s.lat,s.lng],{radius:4,weight:0,fillColor:grey,fillOpacity:.85}).bindPopup('<b>'+esc(s.n)+'</b>'+esc(s.t)+'<div class="pm">'+esc(s.c+', '+s.co)+' · '+nf.format(s.cap)+' Plätze · noch offen</div>').addTo(LAYER));
  vis.forEach(g=>{const d=g.last?parseD(g.last).toLocaleDateString('de-DE'):'';
    L.circleMarker(g.c,{radius:9,color:dark?'#0a1510':'#0d3b28',weight:2.5,fillColor:g.foot?'#ffd43b':'#ff7a45',fillOpacity:1}).bindPopup('<b>✓ '+esc(g.name)+'</b>'+esc([g.team,g.city].filter(Boolean).join(' · '))+'<div class="pm">'+g.n+(g.n===1?' Besuch':' Besuche')+(d?' · zuletzt '+esc(d):'')+' · '+esc([...g.sports].join(', '))+'</div>').addTo(LAYER)});
  visBounds=vis.length?L.latLngBounds(vis.map(g=>g.c)):null;
  if(mapFirst){mapFirst=false;focusMap(vis.length?'mine':'eu',false)}
}
function focusMap(k,anim=true){
  if(!MAP)return;const o={animate:anim};
  if(k==='mine'){if(visBounds){if(visBounds.getNorthEast().equals(visBounds.getSouthWest()))MAP.setView(visBounds.getCenter(),13,o);else MAP.fitBounds(visBounds.pad(.15),{...o,maxZoom:13});return}k='eu'}
  if(k==='eu')MAP.setView([50,9],4,o);else if(k==='sa')MAP.setView([-30,-62],4,o);else MAP.setView([25,10],2,o);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mf]');if(b)focusMap(b.dataset.mf)});
let rsT;window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if($('v-start').classList.contains('on'))buildMap()},250)});
new MutationObserver(()=>buildMap()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>buildMap());

/* events: start */
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-f]');
  if(f){filt=(filt===f.dataset.f&&f.classList.contains('panel'))?'all':f.dataset.f;render();return}
  const ed=e.target.closest('[data-ed]');
  if(ed){openForm(ed.dataset.ed);return}
  const del=e.target.closest('[data-del]');
  if(del){if(del.classList.contains('arm')){S.visits=S.visits.filter(v=>v.id!==del.dataset.del);save();render()}else{del.classList.add('arm');del.textContent='Wirklich löschen?';setTimeout(()=>{if(del.isConnected){del.classList.remove('arm');del.textContent='Löschen'}},3500)}}
});
$('q').addEventListener('input',render);
$('rmSample').addEventListener('click',()=>{S.visits=S.visits.filter(v=>!v.sample);save();render()});

/* form */
const F=['stadium','sport','date','match','score','comp','spec','cap','team','city','country','rating','notes'];
let coords=null;
function openForm(id){
  editId=id||null;const v=id?S.visits.find(x=>x.id===id):null;
  F.forEach(k=>$('f_'+k).value=v?(v[k]??''):'');
  if(!v){$('f_sport').value='Fußball';$('f_date').value=today()}
  coords=v&&v.lat!=null?{lat:v.lat,lng:v.lng}:null;
  $('formTitle').textContent=v?'Ground bearbeiten':'Ground eintragen';
  $('fxBox').hidden=$('f_sport').value!=='Fußball';$('fxPick').innerHTML='';
  if(location.hash!=='#neu'){skipReset=true;location.hash='neu'}else route();
}
let skipReset=false;
$('f_stadium').addEventListener('input',()=>{
  const s=DB.find(x=>norm(x.n)===norm($('f_stadium').value));if(!s)return;
  [['team',s.t],['city',s.c],['country',s.co],['cap',s.cap]].forEach(([k,val])=>{if(!$('f_'+k).value)$('f_'+k).value=val});
  coords={lat:s.lat,lng:s.lng};
});
$('f').addEventListener('submit',e=>{
  e.preventDefault();
  const o={};F.forEach(k=>o[k]=$('f_'+k).value.trim());
  o.spec=o.spec?+o.spec:'';o.cap=o.cap?+o.cap:'';o.sport=o.sport||'Fußball';
  if(coords){o.lat=coords.lat;o.lng=coords.lng}
  if(editId){const i=S.visits.findIndex(v=>v.id===editId);if(i>-1)S.visits[i]={...S.visits[i],...o,sample:false}}
  else S.visits.push({id:uid(),...o});
  const tgt=editId?S.visits.find(v=>v.id===editId):S.visits[S.visits.length-1];
  if(tgt&&!coordOf(tgt)&&tgt.city){fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=de&name='+encodeURIComponent(tgt.city)).then(r=>r.json()).then(j=>{const g=j.results&&j.results[0];if(g){tgt.lat=g.latitude;tgt.lng=g.longitude;save();if($('v-start').classList.contains('on'))render()}}).catch(()=>{})}
  save();editId=null;filt='all';location.hash='start';
});
$('cancelBtn').addEventListener('click',()=>{editId=null;location.hash='start'});

/* next game */
const rad=x=>x*Math.PI/180;
const dist=(a,b)=>{const R=6371,dl=rad(b.lat-a.lat),dn=rad(b.lng-a.lng);const h=Math.sin(dl/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
let myPos=null;
$('geoBtn').addEventListener('click',()=>{const st=$('ngStatus');if(!navigator.geolocation){st.textContent='Standort wird von diesem Gerät nicht unterstützt.';return}
  st.className='status';st.textContent='Bestimme Standort …';
  navigator.geolocation.getCurrentPosition(p=>{myPos={lat:p.coords.latitude,lng:p.coords.longitude};$('n_place').value='Mein Standort';st.textContent='Standort gefunden.'},()=>{st.className='status err';st.textContent='Standort nicht verfügbar – bitte Freigabe in den Einstellungen prüfen oder Ort eingeben.'},{enableHighAccuracy:false,timeout:10000,maximumAge:600000})});
async function locate(q){
  if(q==='Mein Standort'&&myPos)return{...myPos,name:'deinem Standort',iso:null};
  let n=norm(q);n=ALIAS[n]||n;
  const hits=DB.filter(s=>norm(s.c)===n);
  if(hits.length)return{lat:hits.reduce((a,s)=>a+s.lat,0)/hits.length,lng:hits.reduce((a,s)=>a+s.lng,0)/hits.length,name:hits[0].c,iso:isoOfDe(hits[0].co)};
  const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=de&name='+encodeURIComponent(q));
  const j=await r.json();const g=j.results&&j.results[0];
  return g?{lat:g.latitude,lng:g.longitude,name:g.name+(g.country?', '+g.country:''),iso:g.country_code||null}:null;
}
/* Spielplan: TheSportsDB, Spieltage pro Liga (kostenloser Schlüssel liefert pro Tag nur 3 Spiele, pro Spieltag aber alle) */
const API='https://www.thesportsdb.com/api/v1/json/123/';
const LEAGUES={Deutschland:[4331,4399],England:[4328,4329],Schottland:[4330],Spanien:[4335],Italien:[4332],Frankreich:[4334],Niederlande:[4337],Belgien:[4338],Portugal:[4344],Österreich:[4621],Schweiz:[4675],Türkei:[4339],Dänemark:[4340],Polen:[4422],Argentinien:[4406],Brasilien:[4351]};
const CK=KEY+'.cache';
let CACHE={};try{CACHE=JSON.parse(localStorage.getItem(CK)||'{}')}catch(_){CACHE={}}
async function api(path,ttlH){
  const c=CACHE[path];if(c&&Date.now()-c.t<ttlH*3600e3)return c.d;
  const r=await fetch(API+path);if(!r.ok)throw new Error('http '+r.status);
  const d=await r.json();
  cacheSet(path,d);
  return d;
}
function cacheSet(path,d){CACHE[path]={t:Date.now(),d};try{localStorage.setItem(CK,JSON.stringify(CACHE))}catch(_){const keep={};keep[path]=CACHE[path];CACHE=keep;try{localStorage.setItem(CK,JSON.stringify(CACHE))}catch(__){}}}
const cacheGet=(path,ttlH)=>{const c=CACHE[path];return c&&Date.now()-c.t<ttlH*3600e3?c:null};
/* API-Football */
const AF='https://v3.football.api-sports.io/';
async function af(path){
  const k=afKey();if(!k)throw new Error('Kein API-Football-Schlüssel hinterlegt.');
  let r;try{r=await fetch(AF+path,{headers:{'x-apisports-key':k}})}catch(_){throw new Error('API-Football ist gerade nicht erreichbar (offline?).')}
  const j=await r.json().catch(()=>({}));
  const er=j.errors&&(Array.isArray(j.errors)?j.errors:Object.values(j.errors));
  if(er&&er.length)throw new Error('API-Football: '+er.join(' '));
  if(!r.ok)throw new Error('API-Football antwortet mit Fehler '+r.status+'.');
  return j;
}
const TZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Berlin'}catch(_){return 'Europe/Berlin'}})();
async function fixturesOn(date){
  const key='afd:'+date,past=date<today();
  const c=cacheGet(key,past?24:3);if(c)return c.d;
  const j=await af('fixtures?date='+date+'&timezone='+encodeURIComponent(TZ));
  const d=(j.response||[]).map(x=>({id:x.fixture.id,dt:x.fixture.date,st:x.fixture.status&&x.fixture.status.short,vid:x.fixture.venue&&x.fixture.venue.id,vn:x.fixture.venue&&x.fixture.venue.name,vc:x.fixture.venue&&x.fixture.venue.city,lg:x.league.name,lc:x.league.country,rd:x.league.round,h:x.teams.home.name,a:x.teams.away.name,gh:x.goals.home,ga:x.goals.away}));
  cacheSet(key,d);return d;
}
async function venuesOf(iso){
  const key='afv:'+iso;const c=cacheGet(key,24*30);if(c)return c.d;
  const j=await af('venues?country='+encodeURIComponent(CTRY[iso][0]));
  const d={};(j.response||[]).forEach(v=>{d[v.id]={n:v.name,c:v.city,cap:v.capacity||0,iso}});
  cacheSet(key,d);return d;
}
async function venueById(id){
  for(const k in CACHE){if(k.startsWith('afv:')&&CACHE[k].d[id])return CACHE[k].d[id]}
  const key='afvi:'+id;const c=cacheGet(key,24*30);if(c)return c.d;
  const j=await af('venues?id='+id);const v=(j.response||[])[0];
  const d=v?{n:v.name,c:v.city,cap:v.capacity||0,iso:isoOfEn(v.country)}:null;
  cacheSet(key,d);return d;
}
async function geocode(city,iso){
  if(!city)return null;
  const key='geo:'+iso+':'+norm(city);const c=cacheGet(key,24*365);if(c)return c.d;
  let d=null;
  try{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=de&name='+encodeURIComponent(city.replace(/\s*\(.*\)\s*/g,' ').trim())+(iso?'&countryCode='+geoCC(iso):''));const j=await r.json();const g=j.results&&j.results[0];if(g)d={lat:g.latitude,lng:g.longitude}}catch(_){return null}
  cacheSet(key,d);return d;
}
const evDay=e=>e.dateEventLocal||e.dateEvent||'';
const dayDiff=(a,b)=>Math.round((parseD(a)-parseD(b))/864e5);
async function leagueDay(id,date){
  const L=await api('lookupleague.php?id='+id,72);
  const season=(L.leagues&&L.leagues[0]&&L.leagues[0].strCurrentSeason)||'';
  if(!season)return[];
  const y=+season.slice(0,4);
  const start=season.includes('-')?y+'-08-01':y+'-02-01';
  let r=Math.min(38,Math.max(1,Math.round(dayDiff(date,start)/7)+1));
  const seen=new Set(),out=[];
  for(let i=0;i<7&&!seen.has(r)&&r>=1&&r<=50;i++){
    seen.add(r);
    const d=await api('eventsround.php?id='+id+'&r='+r+'&s='+encodeURIComponent(season),12);
    const evs=Array.isArray(d.events)?d.events:[];
    if(!evs.length){r=r-2;continue}
    evs.forEach(e=>{if(evDay(e)===date&&!out.some(o=>o.idEvent===e.idEvent))out.push(e)});
    let best=null;evs.forEach(e=>{const k=dayDiff(evDay(e),date);if(best===null||Math.abs(k)<Math.abs(best))best=k});
    if(out.length||Math.abs(best)<=2)break;
    r+=best>0?-Math.max(1,Math.round(best/7)):Math.max(1,Math.round(-best/7));
  }
  return out;
}
const GEN=new Set(['united','city','real','borussia','sporting','athletic','olympique','racing','club','nationalteam','fc','sv','sc','cf','ac','as','vfl','vfb','tsg','rb','osc','spvgg','ssv','fsv']);
function findGame(st,evs){
  const city=new Set(norm(st.c).split(' '));
  for(const team of st.t.split('/')){
    const tn=norm(team);const toks=tn.split(' ').filter(t=>t.length>=4&&!GEN.has(t)&&!city.has(t)&&!/^\d+$/.test(t));
    for(const e of evs){const h=norm(e.strHomeTeam);if(!h)continue;const ht=new Set(h.split(' '));
      if(toks.length?toks.some(t=>ht.has(t)):(h.includes(tn)||tn.includes(h)))return e}
  }
  const vn=norm(st.n);
  return evs.find(e=>{const v=norm(e.strVenue);return v.length>4&&(v===vn||v.includes(vn)||vn.includes(v))})||null;
}
let NGL=[];
function ngRender(rows,withGames,date){
  NGL=rows;
  const seen=new Set(S.visits.map(groundKey));
  const ds=parseD(date).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
  $('ngList').innerHTML=rows.length?rows.map((s,i)=>{const g=s.g;const been=seen.has(norm(s.name)+'|'+norm(s.city));
    const fx=g?`<div class="fx"><b>${esc(g.h)} – ${esc(g.a)}</b>${g.score?' · '+esc(g.score):''}${g.time?' · '+esc(g.time)+' Uhr':''}${g.lg?' · '+esc(g.lg):''}</div>`
      :`<div class="fx">${withGames?'Kein Spiel an diesem Tag gefunden.':'Spielplan:'} <a href="https://www.google.com/search?q=${encodeURIComponent((s.team||s.name)+' Spiel '+ds)}" target="_blank" rel="noopener">${esc(s.team||s.name)} am ${esc(ds)} prüfen</a></div>`;
    const cap=s.cap?nf.format(s.cap)+' Plätze':'Größe unbekannt';
    return `<article class="game${g?' has':''}"><h3>${esc(s.name)}</h3><div class="km">${nf.format(Math.round(s.km))} km</div>${fx}<div class="meta">${s.team&&!g?esc(s.team)+' · ':''}${esc(s.city)}${s.co?', '+esc(s.co):''} · ${cap} ${been?'· <span class="seen">✓ schon gehoppt</span>':''}</div>${g?`<button class="add" type="button" data-add="${i}">Als besucht eintragen</button>`:''}</article>`}).join('')
    :`<div class="empty">Kein passendes Spiel oder Stadion im Umkreis. Umkreis vergrößern oder Mindestgröße senken.</div>`;
}
function prefill(o){
  openFormFresh();
  const set=(k,v)=>{if(v!=null&&v!=='')$('f_'+k).value=v};
  set('stadium',o.stadium);set('team',o.team);set('city',o.city);set('country',o.country);set('date',o.date);set('match',o.match);set('score',o.score);set('comp',o.comp);set('cap',o.cap||'');
  if(o.lat!=null)coords={lat:o.lat,lng:o.lng};
  skipReset=true;location.hash='neu';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const s=NGL[+b.dataset.add];if(!s||!s.g)return;
  prefill({stadium:s.name,team:s.g.h,city:s.city,country:s.co,date:$('n_date').value,match:s.g.h+' – '+s.g.a,score:s.g.score||'',comp:s.g.lg,cap:s.cap,lat:s.lat,lng:s.lng})});
const ngSrcNote=()=>{$('ngSrc').textContent=afKey()?'Spiele: API-Football (alle Ligen, Stadiongröße laut API-Football). Eine Suche kostet meist 1 Abfrage, beim ersten Mal pro Land eine mehr.':'Spiele: TheSportsDB (nur 1. und 2. Ligen großer Länder, Stadien aus der App-Liste). Für untere Ligen und mehr Länder unter Optionen einen API-Football-Schlüssel hinterlegen.'};
async function pool(items,n,fn){let i=0;const run=async()=>{while(i<items.length){const k=i++;await fn(items[k],k)}};await Promise.all(Array.from({length:Math.min(n,items.length)},run))}
async function ngAF(loc,date,min,r,st){
  const isos=new Set();if(loc.iso&&CTRY[loc.iso])isos.add(loc.iso);
  DB.forEach(s=>{if(dist(loc,s)<=r+100){const i=isoOfDe(s.co);if(i)isos.add(i)}});
  if(!isos.size){const near=[...DB].sort((a,b)=>dist(loc,a)-dist(loc,b))[0];const i=near&&isoOfDe(near.co);if(i)isos.add(i)}
  st.textContent='Lade Spiele des Tages …';
  const fx=await fixturesOn(date);
  const vm={};
  for(const iso of isos){st.textContent='Lade Stadien ('+CTRY[iso][1]+') …';try{Object.assign(vm,await venuesOf(iso))}catch(err){if(/Schlüssel|request|limit|plan/i.test(err.message))throw err}}
  const isoSet=new Set(isos);
  const cands=[];
  fx.forEach(f=>{let v=f.vid&&vm[f.vid];
    if(!v){const i=isoOfEn(f.lc);if(!i||!isoSet.has(i))return;v={n:f.vn,c:f.vc,cap:0,iso:i}}
    if(v.cap?v.cap<min:!(OPT.unk||min<=0))return;
    cands.push({f,v})});
  const keys=[...new Set(cands.map(x=>(x.f.vid||'')+'|'+norm(x.v.n||x.f.vn)+'|'+norm(x.v.c||x.f.vc)))];
  const pos={};let done=0;
  await pool(keys,6,async k=>{const x=cands.find(c=>(c.f.vid||'')+'|'+norm(c.v.n||c.f.vn)+'|'+norm(c.v.c||c.f.vc)===k);
    const nm=norm(x.v.n||x.f.vn);const d=DB.find(s=>norm(s.n)===nm);
    pos[k]=d?{lat:d.lat,lng:d.lng}:await geocode(x.v.c||x.f.vc,x.v.iso);
    done++;if(done%5===0)st.textContent=`Ordne Stadien zu … ${done}/${keys.length}`});
  const rows=[];
  cands.forEach(x=>{const k=(x.f.vid||'')+'|'+norm(x.v.n||x.f.vn)+'|'+norm(x.v.c||x.f.vc);const p=pos[k];if(!p)return;const km=dist(loc,p);if(km>r)return;
    const fin=['FT','AET','PEN'].includes(x.f.st)&&x.f.gh!=null;
    rows.push({name:x.v.n||x.f.vn||'Unbekanntes Stadion',city:x.v.c||x.f.vc||'',co:CTRY[x.v.iso]?CTRY[x.v.iso][1]:'',cap:x.v.cap,km,lat:p.lat,lng:p.lng,
      g:{h:x.f.h,a:x.f.a,time:String(x.f.dt||'').slice(11,16),lg:x.f.lg,score:fin?x.f.gh+':'+x.f.ga:''}})});
  rows.sort((a,b)=>a.km-b.km||String(a.g.time).localeCompare(String(b.g.time)));
  return rows;
}
async function ngTSDB(loc,date,min,r,st,list){
  const lids=[...new Set(list.flatMap(s=>LEAGUES[s.co]||[]))];
  if(!lids.length)return{rows:list.map(dbRow),games:false,msg:'Für diese Region gibt es ohne API-Football-Schlüssel keinen Live-Spielplan – prüfe die Links.'};
  st.textContent=`Lade Spielplan für ${lids.length} ${lids.length===1?'Liga':'Ligen'} …`;
  let evs=[],fails=0;
  for(const id of lids){try{evs=evs.concat(await leagueDay(id,date))}catch(_){fails++}}
  if(fails===lids.length)return{rows:list.map(dbRow),games:false,msg:'Der Live-Spielplan ist gerade nicht erreichbar – später nochmal versuchen oder die Links prüfen.'};
  const rows=list.map(s=>{const e=LEAGUES[s.co]?findGame(s,evs):null;const row=dbRow(s);
    if(e){const fin=e.intHomeScore!=null&&e.intHomeScore!==''&&evDay(e)<today();row.g={h:e.strHomeTeam,a:e.strAwayTeam,time:String(e.strTimeLocal||e.strTime||'').slice(0,5),lg:e.strLeague,score:fin?e.intHomeScore+':'+e.intAwayScore:''}}
    return row});
  rows.sort((a,b)=>(!!b.g-!!a.g)||a.km-b.km);
  return{rows,games:true,msg:fails?fails+' Liga(en) nicht erreichbar.':''};
}
const dbRow=s=>({name:s.n,team:s.t,city:s.c,co:s.co,cap:s.cap,km:s.km,lat:s.lat,lng:s.lng,g:null});
$('ng').addEventListener('submit',async e=>{
  e.preventDefault();
  const st=$('ngStatus');st.className='status';st.textContent='Suche Ort …';$('ngList').innerHTML='';
  const place=$('n_place').value.trim(),date=$('n_date').value,min=+$('n_min').value||0,r=+$('n_rad').value;
  try{if(place!=='Mein Standort')localStorage.setItem(KEY+'.ng',JSON.stringify({place}))}catch(_){}
  let loc=null;
  try{loc=await locate(place)}catch(_){loc=null}
  if(!loc){st.className='status err';st.textContent='Ort nicht gefunden. Prüfe die Schreibweise oder wähle eine Stadt aus der Liste.';return}
  const ds=parseD(date).toLocaleDateString('de-DE',{day:'numeric',month:'long'});
  if(afKey()){
    try{
      const rows=await ngAF(loc,date,min,r,st);
      st.textContent=`${rows.length} ${rows.length===1?'Spiel':'Spiele'} am ${ds} im Umkreis von ${r} km um ${loc.name} · Stadien ab ${nf.format(min)} Plätzen${OPT.unk?' (oder Größe unbekannt)':''} · Zeiten in deiner Zeitzone.`;
      ngRender(rows,true,date);return;
    }catch(err){st.className='status err';st.textContent=err.message+' Ich versuche es mit TheSportsDB.';}
  }
  const list=DB.filter(s=>s.cap>=min).map(s=>({...s,km:dist(loc,s)})).filter(s=>s.km<=r).sort((a,b)=>a.km-b.km);
  if(!list.length){st.className='status';st.textContent=`Um ${loc.name} gibt es in der App-Liste kein passendes Stadion.`;ngRender([],false,date);return}
  const prev=st.className==='status err'?st.textContent+' ':'';
  ngRender(list.map(dbRow),false,date);
  const res=await ngTSDB(loc,date,min,r,st,list);
  const n=res.rows.filter(x=>x.g).length;
  st.className=res.games?'status':'status err';
  st.textContent=prev+(res.games?`${n} ${n===1?'Spiel':'Spiele'} am ${ds} · ${list.length} Stadien um ${loc.name} · TheSportsDB (1. und 2. Liga, Ortszeit). ${res.msg}`:`${list.length} Stadien um ${loc.name}. ${res.msg}`);
  ngRender(res.rows,res.games,date);
});

/* Ergebnis abrufen */
function teamHit(q,name){const a=norm(q),b=norm(name);if(!a||!b)return false;if(a.includes(b)||b.includes(a))return true;
  const t=a.split(' ').filter(x=>x.length>=4&&!GEN.has(x));const bt=new Set(b.split(' '));return t.some(x=>bt.has(x))}
$('f_sport').addEventListener('change',()=>{$('fxBox').hidden=$('f_sport').value!=='Fußball'});
$('fxBtn').addEventListener('click',async()=>{
  const msg=$('fxMsg'),pick=$('fxPick');pick.innerHTML='';
  if(!afKey()){msg.textContent='Dafür unter Optionen einen API-Football-Schlüssel hinterlegen.';return}
  const date=$('f_date').value;if(!date){msg.textContent='Bitte zuerst das Datum eintragen.';return}
  const team=$('f_team').value,match=$('f_match').value,stad=$('f_stadium').value;
  if(!team&&!match&&!stad){msg.textContent='Bitte Stadion, Heimverein oder Spiel eintragen, damit ich das Spiel finde.';return}
  msg.textContent='Suche Spiele vom '+parseD(date).toLocaleDateString('de-DE')+' …';
  let fx;try{fx=await fixturesOn(date)}catch(err){msg.textContent=err.message;return}
  const parts=match.split(/\s+[-–:]\s+|\s+vs\.?\s+/i).filter(Boolean);
  const sc=f=>{let p=0;if(team){if(teamHit(team,f.h))p+=4;else if(teamHit(team,f.a))p+=1}
    parts.forEach(x=>{if(teamHit(x,f.h)||teamHit(x,f.a))p+=2});
    if(stad&&f.vn&&(norm(f.vn).includes(norm(stad))||norm(stad).includes(norm(f.vn))))p+=3;return p};
  const hits=fx.map(f=>({f,p:sc(f)})).filter(x=>x.p>0).sort((a,b)=>b.p-a.p).slice(0,6);
  if(!hits.length){msg.textContent='Kein passendes Spiel an diesem Tag gefunden. Prüfe Datum und Vereinsnamen.';return}
  msg.textContent=hits.length===1?'Gefunden – zum Übernehmen antippen:':'Welches Spiel war es? Zum Übernehmen antippen:';
  pick.innerHTML=hits.map((x,i)=>{const f=x.f;const res=f.gh!=null?' '+f.gh+':'+f.ga:'';return `<button type="button" data-fx="${i}">${esc(f.h)} – ${esc(f.a)}${esc(res)}<small>${esc(f.lg)}${f.vn?' · '+esc(f.vn):''}${f.vc?', '+esc(f.vc):''}</small></button>`}).join('');
  pick.onclick=async ev=>{const b=ev.target.closest('[data-fx]');if(!b)return;const f=hits[+b.dataset.fx].f;
    $('f_match').value=f.h+' – '+f.a;
    if(f.gh!=null&&['FT','AET','PEN'].includes(f.st))$('f_score').value=f.gh+':'+f.ga;
    $('f_comp').value=f.lg+(f.rd?' · '+f.rd:'');
    if(!$('f_team').value)$('f_team').value=f.h;
    if(!$('f_stadium').value&&f.vn)$('f_stadium').value=f.vn;
    if(!$('f_city').value&&f.vc)$('f_city').value=f.vc;
    const iso=isoOfEn(f.lc);if(!$('f_country').value&&iso)$('f_country').value=CTRY[iso][1];
    pick.innerHTML='';
    let note='Übernommen. Zuschauerzahlen liefert API-Football nicht – bitte selbst eintragen.';
    if(!$('f_cap').value&&f.vid){try{const v=await venueById(f.vid);if(v&&v.cap)$('f_cap').value=v.cap}catch(_){}}
    if(f.gh==null||!['FT','AET','PEN'].includes(f.st))note='Spiel übernommen, ein Endergebnis gibt es noch nicht. Zuschauerzahlen liefert API-Football nicht – bitte selbst eintragen.';
    msg.textContent=note};
});

/* Optionen & Backup */
function fillExp(){$('exp').value=JSON.stringify(S,null,1)}
function fillOpt(){
  const k=afKey();$('o_key').value=k;$('o_key').type='password';$('o_show').textContent='Zeigen';
  $('o_status').className='status';$('o_status').textContent=k?'Schlüssel hinterlegt.':'Kein Schlüssel hinterlegt.';
  $('o_min').value=OPT.min;$('o_rad').value=String(OPT.rad);$('o_unk').checked=!!OPT.unk;
  const n=Object.keys(CACHE).length;let kb=0;try{kb=Math.round((localStorage.getItem(CK)||'').length/1024)}catch(_){}
  $('o_cache').textContent=n?`${n} gespeicherte Abfragen (ca. ${nf.format(kb)} KB): Spieltage, Stadien und Orte. Spart Abfragen bei API-Football.`:'Leer.';
}
$('o_show').addEventListener('click',()=>{const i=$('o_key');i.type=i.type==='password'?'text':'password';$('o_show').textContent=i.type==='password'?'Zeigen':'Verbergen'});
$('o_save').addEventListener('click',async()=>{const k=$('o_key').value.trim();const st=$('o_status');st.className='status';
  if(!k){st.textContent='Bitte zuerst einen Schlüssel einfügen.';return}
  try{localStorage.setItem(AK,k)}catch(_){st.className='status err';st.textContent='Speichern nicht möglich (Speicher blockiert).';return}
  st.textContent='Gespeichert. Teste Verbindung …';ngSrcNote();
  try{const j=await af('status');const R=j.response||{};const q=R.requests||{},sub=R.subscription||{};
    st.textContent=`Verbunden · Tarif ${sub.plan||'?'} · heute ${q.current??'?'} von ${q.limit_day??'?'} Abfragen genutzt.`}
  catch(err){st.className='status err';st.textContent=err.message}});
$('o_del').addEventListener('click',()=>{try{localStorage.removeItem(AK)}catch(_){}fillOpt();ngSrcNote()});
$('o_min').addEventListener('change',()=>{OPT.min=Math.max(0,+$('o_min').value||0);saveOpt();$('n_min').value=OPT.min});
$('o_rad').addEventListener('change',()=>{OPT.rad=+$('o_rad').value;saveOpt();$('n_rad').value=String(OPT.rad)});
$('o_unk').addEventListener('change',()=>{OPT.unk=$('o_unk').checked;saveOpt()});
$('o_clear').addEventListener('click',()=>{CACHE={};try{localStorage.removeItem(CK)}catch(_){}fillOpt()});
$('copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S));$('copyMsg').textContent='Kopiert.'}catch(_){$('exp').select();$('copyMsg').textContent='Text ist markiert – bitte manuell kopieren.'}});
$('impBtn').addEventListener('click',()=>{try{const o=JSON.parse($('imp').value);if(!o||!Array.isArray(o.visits))throw 0;o.visits.forEach(v=>{if(!v.id)v.id=uid()});S={visits:o.visits};save();$('impMsg').textContent=o.visits.length+' Einträge importiert.';$('imp').value='';fillExp();render()}catch(_){$('impMsg').textContent='Das ist kein gültiges Backup.'}});

/* routing */
const VIEWS=['start','neu','next','optionen'];
function route(){
  let h=location.hash.slice(1);if(h==='daten')h='optionen';const v=VIEWS.includes(h)?h:'start';
  VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
  if(v!=='neu')editId=null;
  if(v==='neu'&&!skipReset&&!editId)openFormFresh();
  skipReset=false;
  if(v==='start')render();
  if(v==='optionen'){fillExp();fillOpt()}
  if(v==='next')ngSrcNote();
  window.scrollTo(0,0);
}
function openFormFresh(){F.forEach(k=>$('f_'+k).value='');$('f_sport').value='Fußball';$('f_date').value=today();coords=null;$('formTitle').textContent='Ground eintragen';$('fxBox').hidden=false;$('fxPick').innerHTML='';$('fxMsg').textContent='Findet das Spiel über Datum und Verein oder Stadion und füllt Spiel, Ergebnis und Wettbewerb aus.'}
window.addEventListener('hashchange',route);
$('n_date').value=today();
$('n_min').value=OPT.min;$('n_rad').value=String(OPT.rad);
try{const p=JSON.parse(localStorage.getItem(KEY+'.ng')||'null');if(p&&p.place)$('n_place').value=p.place}catch(_){}
route();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
