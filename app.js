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
const KEY='floodlight.v1';
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||!Array.isArray(S.visits))S={visits:[]};
if(S.visits.some(v=>v.sample)){S.visits=S.visits.filter(v=>!v.sample);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}}
/* speichern; ist der Speicher voll, wird zuerst der Zwischenspeicher (Ligen, Stadien) geopfert, nie deine Daten */
function store(k,v){try{localStorage.setItem(k,v);return true}catch(_){try{localStorage.removeItem(KEY+'.cache');CACHE_DROPPED=true}catch(__){}try{localStorage.setItem(k,v);return true}catch(__){return false}}}
var CACHE_DROPPED=false;
const save=()=>store(KEY,JSON.stringify(S));
let filt='all',editId=null;
/* Optionen */
const OK=KEY+'.opt';
let OPT={min:10000,rad:100,unk:true};
try{OPT={...OPT,...JSON.parse(localStorage.getItem(OK)||'{}')}}catch(_){}
const RADS=[5,10,25,50,100,200,300,500];
const snapRad=r=>RADS.reduce((b,x)=>Math.abs(x-r)<Math.abs(b-r)?x:b,RADS[0]);
if(!OPT.v2){OPT.min=10000;OPT.rad=snapRad(+OPT.rad||100);OPT.v2=1;try{localStorage.setItem(OK,JSON.stringify(OPT))}catch(_){}}
const saveOpt=()=>store(OK,JSON.stringify(OPT));
/* Homeground liegt zusätzlich bei deinen Einträgen, damit er nicht verloren geht */
if(!OPT.home&&S.home)OPT.home=S.home;
try{localStorage.removeItem(KEY+'.afkey')}catch(_){}
/* Länder: ISO, Name bei API-Football, Name in der App */
const CTRY={DE:['Germany','Deutschland'],GB:['England','England'],WAL:['Wales','Wales'],SCO:['Scotland','Schottland'],ES:['Spain','Spanien'],IT:['Italy','Italien'],FR:['France','Frankreich'],NL:['Netherlands','Niederlande'],BE:['Belgium','Belgien'],LU:['Luxembourg','Luxemburg'],PT:['Portugal','Portugal'],AT:['Austria','Österreich'],CH:['Switzerland','Schweiz'],TR:['Turkey','Türkei'],DK:['Denmark','Dänemark'],PL:['Poland','Polen'],CZ:['Czech-Republic','Tschechien'],AR:['Argentina','Argentinien'],BR:['Brazil','Brasilien'],UY:['Uruguay','Uruguay'],CL:['Chile','Chile'],PY:['Paraguay','Paraguay']};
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
  renderStats();renderBkHint();fillFilters();
  const q=norm($('q').value);
  const L=V.filter(v=>filt==='all'||(filt==='foot')===isFoot(v))
    .filter(v=>!q||norm([v.stadium,v.team,v.city,v.country,v.match,v.comp,v.sport,v.with].join(' ')).includes(q))
    .filter(passFilters)
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('flCount').textContent=L.length!==V.length?`${L.length} von ${V.length} Besuchen`:'';
  if(!V.length){$('list').innerHTML=`<div class="empty"><p>Noch keine Grounds. Zeit für den ersten Haken.</p><a class="btn pri" href="#neu" style="display:inline-flex;align-items:center;text-decoration:none">Ersten Ground eintragen</a></div>`;return}
  if(!L.length){$('list').innerHTML=`<div class="empty">Keine Treffer.</div>`;return}
  if(OPT.compact){$('list').innerHTML=L.map(v=>{const d=parseD(v.date);const km=homeKm(v);
    return `<button type="button" class="crow" data-ed="${esc(v.id)}"><span class="cd">${pad(d.getDate())}.${pad(d.getMonth()+1)}.${String(d.getFullYear()).slice(2)}</span><span><b>${esc(v.stadium)}</b>${v.match?' · '+esc(v.match):''}${v.score?' '+esc(v.score):''}</span><span class="ck">${km!=null?nf.format(Math.round(km))+' km':''}</span></button>`}).join('');return}
  $('list').innerHTML=L.map(v=>{const d=parseD(v.date);const km=homeKm(v);const meta=[v.city&&v.country?v.city+', '+v.country:(v.city||v.country),v.comp,v.spec?nf.format(v.spec)+' Zuschauer':'',v.cap?nf.format(v.cap)+' Plätze':'',km!=null?(km<2?'Heimspiel':nf.format(Math.round(km))+' km von daheim'):'',v.with?'mit '+v.with:'',v.rating?'★'.repeat(+v.rating):''].filter(Boolean);
    return `<article class="stub"><div class="d"><div class="dd">${pad(d.getDate())}</div><div class="mm">${MON[d.getMonth()]}</div><div class="yy">${d.getFullYear()}</div></div><div class="b">
    <h3>${esc(v.stadium)}</h3>${v.match?`<div class="m">${esc(v.match)}${v.score?' · <b>'+esc(v.score)+'</b>':''}</div>`:''}
    <div class="meta"><span class="tag${isFoot(v)?'':' o'}">${esc(v.sport||'Fußball')}</span>${meta.map(m=>`<span>${esc(m)}</span>`).join('')}</div>
    ${v.notes?`<div class="meta" style="margin-top:4px">${esc(v.notes)}</div>`:''}
    <div class="acts"><button data-ed="${esc(v.id)}">Bearbeiten</button><button class="del" data-del="${esc(v.id)}">Löschen</button></div></div></article>`}).join('');
}
/* ---------- Homeground, Statistik, Filter ---------- */
const homeKm=v=>{if(!OPT.home)return null;const c=coordOf(v);return c?dist(OPT.home,{lat:c[0],lng:c[1]}):null};
const withList=v=>String(v.with||'').split(/[,;]/).map(x=>x.trim()).filter(Boolean);
const isoOfVisit=v=>isoOfDe(String(v.country||'').trim())||isoOfAny(String(v.country||'').trim());
function flag(iso){const tag=t=>String.fromCodePoint(0x1F3F4,...[...t].map(c=>0xE0000+c.charCodeAt(0)),0xE007F);
  if(iso==='GB')return tag('gbeng');if(iso==='SCO')return tag('gbsct');if(iso==='WAL')return tag('gbwls');
  return /^[A-Z]{2}$/.test(iso||'')?String.fromCodePoint(...[...iso].map(c=>0x1F1E6+c.charCodeAt(0)-65)):''}
const MS={grounds:[1,10,25,50,75,100,150,200,250,300,400,500,750,1000],countries:[2,3,5,10,15,20,30,50],visits:[10,25,50,100,250,500,1000],far:[100,250,500,1000,2500,5000,10000]};
function msTile(label,val,steps,unit){const done=steps.filter(x=>val>=x).pop(),next=steps.find(x=>val<x);
  const pct=next?Math.round(100*val/next):100;
  return `<div class="ms"><b>${done?'🏅 '+nf.format(done)+(unit||''):'Noch kein Abzeichen'}</b>${esc(label)}: ${nf.format(Math.round(val))}${unit||''}${next?' · nächstes Ziel '+nf.format(next)+(unit||''):' · alles geschafft'}<div class="pb"><i style="width:${Math.min(100,pct)}%"></i></div></div>`}
function renderStats(){
  const V=S.visits.filter(v=>v.date);const el=$('stats');
  if(!V.length){el.innerHTML='';return}
  /* Grounds je Jahr, davon neu */
  const byY={},seen=new Set();
  [...V].sort((a,b)=>String(a.date).localeCompare(String(b.date))).forEach(v=>{const y=String(v.date).slice(0,4);const o=byY[y]||(byY[y]={n:0,neu:0});o.n++;const k=groundKey(v);if(!seen.has(k)){seen.add(k);o.neu++}});
  const ys=Object.keys(byY).sort().reverse();const maxY=Math.max(...ys.map(y=>byY[y].n));
  /* Grounds mit Entfernung */
  const G=new Map();V.forEach(v=>{const k=groundKey(v);if(!G.has(k))G.set(k,{v,km:homeKm(v)})});
  const withKm=[...G.values()].filter(g=>g.km!=null);
  const far=withKm.sort((a,b)=>b.km-a.km)[0];
  const avg=withKm.length?withKm.reduce((a,g)=>a+g.km,0)/withKm.length:0;
  const trip=V.reduce((a,v)=>{const k=homeKm(v);return a+(k?2*k:0)},0);
  /* Länder */
  const C={};G.forEach(g=>{const n=String(g.v.country||'').trim()||'Unbekannt';(C[n]=C[n]||{n:0,iso:isoOfVisit(g.v)}).n++});
  const cs=Object.entries(C).sort((a,b)=>b[1].n-a[1].n);
  /* Begleitung */
  const W={};V.forEach(v=>withList(v).forEach(n=>W[n]=(W[n]||0)+1));const ws=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,8);
  /* komplette Ligen aus den gespeicherten Ligadaten */
  let full=0,best=null;LIGEN.forEach(L=>{const c=cacheGet('tm4:'+L[0]+':'+curSeason(),24*365);if(!c||!c.d||c.d.length<10)return;const r=ligStats(L,c.d);if(r.n>=10&&r.seen===r.n)full++;if(r.seen&&(!best||r.pct>best.pct))best=r});
  const home=OPT.home?esc(OPT.home.name):'';
  el.innerHTML=`<h3>Statistik</h3>
  ${OPT.home?`<h4>Unterwegs ab ${home}</h4><div class="kpis"><div class="kpi"><b>${far?nf.format(Math.round(far.km)):'–'}</b>km weitester Ground${far?' ('+esc(far.v.stadium)+')':''}</div><div class="kpi"><b>${nf.format(Math.round(avg))}</b>km im Schnitt</div><div class="kpi"><b>${nf.format(Math.round(trip))}</b>km gereist (hin und zurück)</div></div>`
   :`<p class="note">Lege unter <a href="#optionen">Optionen</a> deinen Homeground fest, dann siehst du hier deine Kilometer.</p>`}
  <h4>Meilensteine</h4><div class="mst">${msTile('Grounds',seen.size,MS.grounds)}${msTile('Länder',Object.keys(C).filter(n=>n!=='Unbekannt').length,MS.countries)}${msTile('Spiele',V.length,MS.visits)}${OPT.home?msTile('Weitester Ground',far?far.km:0,MS.far,' km'):''}
   <div class="ms"><b>${full?'🏅 '+full+' '+(full===1?'Liga':'Ligen')+' komplett':'Noch keine Liga komplett'}</b>${best?'Am weitesten: '+esc(best.L[1])+' '+best.pct+' %':'Ligen-Daten laden im Hintergrund'}<div class="pb"><i style="width:${best?best.pct:0}%"></i></div></div></div>
  <h4>Jahre <span class="note" style="font-family:Barlow">· gelb = neue Grounds, antippen zeigt die Besuche</span></h4>
  ${ys.map(y=>`<button type="button" class="yr" data-fy="${y}"><span>${y}</span><span class="yb"><i class="n" style="width:${100*byY[y].neu/maxY}%"></i><i style="width:${100*(byY[y].n-byY[y].neu)/maxY}%"></i></span><span>${byY[y].n} · ${byY[y].neu} neu</span></button>`).join('')}
  <h4>Länder</h4><div class="flags">${cs.map(([n,o])=>`<span>${flag(o.iso)} ${esc(n)} ${o.n}</span>`).join('')}</div>
  ${ws.length?`<h4>Begleitung</h4><div class="flags">${ws.map(([n,c])=>`<span>${esc(n)} ${c}×</span>`).join('')}</div>`:''}`;
}
function renderBkHint(){
  const last=OPT.lastBackup||0,days=last?Math.floor((Date.now()-last)/864e5):null;
  $('bkHint').innerHTML=S.visits.length&&(days===null||days>30)?`<div class="bk">${days===null?'Du hast deine Einträge noch nie gesichert.':'Letzte Sicherung vor '+days+' Tagen.'} <a href="#optionen">Jetzt in iCloud sichern</a></div>`:'';
}
const FL={country:'',year:'',comp:'',with:'',rate:''};
function passFilters(v){
  if(FL.country&&String(v.country||'').trim()!==FL.country)return false;
  if(FL.year&&String(v.date||'').slice(0,4)!==FL.year)return false;
  if(FL.comp&&String(v.comp||'').trim()!==FL.comp)return false;
  if(FL.with&&!withList(v).includes(FL.with))return false;
  if(FL.rate&&!(+v.rating>=+FL.rate))return false;
  return true;
}
function fillFilters(){
  const V=S.visits;const uniq=a=>[...new Set(a.filter(Boolean))].sort((x,y)=>String(x).localeCompare(String(y),'de'));
  const opts=(id,label,vals,key)=>{const cur=FL[key];if(cur&&!vals.includes(cur))vals.push(cur);$(id).innerHTML=`<option value="">${label}</option>`+vals.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('')};
  opts('fl_country','Alle Länder',uniq(V.map(v=>String(v.country||'').trim())),'country');
  opts('fl_year','Alle Jahre',uniq(V.map(v=>String(v.date||'').slice(0,4))).reverse(),'year');
  opts('fl_comp','Alle Wettbewerbe',uniq(V.map(v=>String(v.comp||'').trim())),'comp');
  opts('fl_with','Alle Begleitungen',uniq(V.flatMap(withList)),'with');
  $('fl_rate').innerHTML=['','2','3','4','5'].map(x=>`<option value="${x}"${x===FL.rate?' selected':''}>${x?'ab '+'★'.repeat(+x):'Jede Bewertung'}</option>`).join('');
  $('fl_compact').classList.toggle('on',!!OPT.compact);$('fl_compact').setAttribute('aria-pressed',!!OPT.compact);
  $('dlWith').innerHTML=uniq(V.flatMap(withList)).map(n=>`<option value="${esc(n)}">`).join('');
}
[['fl_country','country'],['fl_year','year'],['fl_comp','comp'],['fl_with','with'],['fl_rate','rate']].forEach(([id,k])=>$(id).addEventListener('change',()=>{FL[k]=$(id).value;render()}));
$('fl_compact').addEventListener('click',()=>{OPT.compact=!OPT.compact;saveOpt();render()});
$('fl_reset').addEventListener('click',()=>{Object.keys(FL).forEach(k=>FL[k]='');$('q').value='';filt='all';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fy]');if(!b)return;FL.year=b.dataset.fy;if(location.hash!=='#start')location.hash='start';else render();setTimeout(()=>$('q').scrollIntoView({behavior:'smooth',block:'center'}),80)});
/* Homeground festlegen: Stadion aus der Liste, Verein (Wikidata) oder Ort */
async function resolveHome(q){
  q=String(q||'').trim();if(!q)return null;const v=norm(q);
  const s=DB.find(x=>norm(x.n)===v)||DB.find(x=>x.t.split('/').some(t=>sameClub(t.trim(),q)));
  if(s)return{name:s.n,lat:s.lat,lng:s.lng};
  const k=knownClubs().find(x=>(norm(x.n)===v||sameClub(x.team,q))&&x.lat!=null);if(k)return{name:k.n,lat:k.lat,lng:k.lng};
  const w=await clubInfo(q);if(w)return{name:w.name||q,lat:w.lat,lng:w.lng};
  const g=await geocode(q,null);return g?{name:q,lat:g.lat,lng:g.lng}:null;
}
async function saveHome(input,msgEl){
  msgEl.className='status';msgEl.textContent='Suche …';
  let r=null;try{r=await resolveHome(input)}catch(_){}
  if(!r){msgEl.className='status err';msgEl.textContent='Nicht gefunden. Versuch den Stadionnamen aus der Liste, den Vereinsnamen oder eine Stadt.';return false}
  OPT.home=r;saveOpt();S.home=r;save();msgEl.textContent='Gespeichert: '+r.name+'.';if($('v-start').classList.contains('on'))render();if($('v-karte').classList.contains('on')){renderStats();buildMap()}return true;
}
$('h_ok').addEventListener('click',async()=>{if(await saveHome($('h_in').value,$('h_msg')))$('homeDlg').close()});
$('h_skip').addEventListener('click',()=>{OPT.homeSkip=1;saveOpt();$('homeDlg').close()});
$('o_homeBtn').addEventListener('click',async()=>{if(await saveHome($('o_home').value,$('o_homeMsg')))fillOpt()});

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
  if(mapFirst){mapFirst=false;focusMap(vis.length?'mine':(OPT.home?'home':'eu'),false)}
}
function focusMap(k,anim=true){
  if(!MAP)return;const o={animate:anim};
  if(k==='home'){if(OPT.home){MAP.setView([OPT.home.lat,OPT.home.lng],9,o);return}k='mine'}
  if(k==='mine'){if(visBounds){if(visBounds.getNorthEast().equals(visBounds.getSouthWest()))MAP.setView(visBounds.getCenter(),13,o);else MAP.fitBounds(visBounds.pad(.15),{...o,maxZoom:13});return}k='eu'}
  if(k==='eu')MAP.setView([50,9],4,o);else if(k==='sa')MAP.setView([-30,-62],4,o);else MAP.setView([25,10],2,o);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mf]');if(b)focusMap(b.dataset.mf)});
let rsT;window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if($('v-karte').classList.contains('on'))buildMap()},250)});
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

/* form */
const F=['stadium','sport','date','match','score','comp','spec','cap','team','city','country','rating','with','notes'];
let coords=null;
/* Zuschauer nachschlagen: Websuche nach Spiel, Datum und "Zuschauer" */
function updLook(){const a=$('specLook');const m=$('f_match').value.trim()||$('f_team').value.trim()||$('f_stadium').value.trim();const d=$('f_date').value;
  a.hidden=!m||$('f_sport').value!=='Fußball';if(a.hidden)return;
  a.href='https://www.google.com/search?q='+encodeURIComponent(m.replace(/\s+[–-]\s+/,' ')+(d?' '+parseD(d).toLocaleDateString('de-DE'):'')+' Zuschauer')}
['f_match','f_team','f_stadium','f_date','f_sport'].forEach(id=>{$(id).addEventListener('input',updLook);$(id).addEventListener('change',updLook)});
function openForm(id){
  editId=id||null;const v=id?S.visits.find(x=>x.id===id):null;
  F.forEach(k=>$('f_'+k).value=v?(v[k]??''):'');
  if(!v){$('f_sport').value='Fußball';$('f_date').value=today()}
  coords=v&&v.lat!=null?{lat:v.lat,lng:v.lng}:null;
  updLook();
  $('formTitle').textContent=v?'Ground bearbeiten':'Ground eintragen';
  $('fxBox').hidden=$('f_sport').value!=='Fußball';$('fxPick').innerHTML='';
  if(location.hash!=='#neu'){skipReset=true;location.hash='neu'}else route();
}
let skipReset=false;
/* Vereine und Stadien, die die Ligen-Seite schon kennt (gleicher Zwischenspeicher) */
function knownClubs(){
  const out=[];Object.keys(CACHE).forEach(k=>{if(!k.startsWith('tm4:'))return;const L=LIGEN.find(x=>x[0]===k.split(':')[1]);const co=L&&CTRY[L[2]]?CTRY[L[2]][1]:'';
    (CACHE[k].d||[]).forEach(t=>{const p=teamPlace(t);if(p.st)out.push({team:t.name,n:p.st,c:p.city||'',co,cap:p.cap||0,lat:p.lat,lng:p.lng})})});
  return out;
}
function fillStadiumList(){
  const seen=new Set(DB.map(s=>norm(s.n)));const extra=knownClubs().filter(k=>!seen.has(norm(k.n))&&seen.add(norm(k.n)));
  $('dlStadiums').innerHTML=DB.map(s=>`<option value="${esc(s.n)}">${esc(s.t+' · '+s.c)}</option>`).join('')+extra.map(k=>`<option value="${esc(k.n)}">${esc(k.team+(k.c?' · '+k.c:''))}</option>`).join('');
}
$('f_stadium').addEventListener('input',()=>{
  const v=norm($('f_stadium').value);
  let s=DB.find(x=>norm(x.n)===v);
  if(!s){const k=knownClubs().find(x=>norm(x.n)===v);if(k)s={t:k.team,c:k.c,co:k.co,cap:k.cap||'',lat:k.lat,lng:k.lng}}
  if(!s)return;
  [['team',s.t],['city',s.c],['country',s.co],['cap',s.cap]].forEach(([k,val])=>{if(!$('f_'+k).value&&val)$('f_'+k).value=val});
  if(s.lat!=null)coords={lat:s.lat,lng:s.lng};
});
$('f_team').addEventListener('change',async()=>{
  const t=$('f_team').value.trim();if(!t||($('f_stadium').value&&$('f_cap').value&&coords))return;
  const d=DB.find(s=>s.t.split('/').some(x=>norm(x)===norm(t)));
  const kc=!d&&knownClubs().find(k=>sameClub(k.team,t));
  const w=d?{name:d.n,city:d.c,cap:d.cap,lat:d.lat,lng:d.lng}:kc?{name:kc.n,city:kc.c,cap:kc.cap,lat:kc.lat,lng:kc.lng}:await clubInfo(t);
  if(!w){$('fxMsg').textContent='Zu „'+t+'“ habe ich kein Stadion gefunden – trag Stadion und Stadt einfach selbst ein.';return}
  if(!$('f_stadium').value&&w.name)$('f_stadium').value=w.name;
  if(!$('f_city').value&&w.city)$('f_city').value=w.city;
  if(!$('f_cap').value&&w.cap)$('f_cap').value=w.cap;
  if(!coords&&w.lat!=null)coords={lat:w.lat,lng:w.lng};
  $('fxMsg').textContent='Stadion zu „'+t+'“ übernommen'+(d?'.':' (aus Wikidata) – bitte kurz prüfen.');
});
$('f').addEventListener('submit',e=>{
  e.preventDefault();
  const o={};F.forEach(k=>o[k]=$('f_'+k).value.trim());
  o.spec=o.spec?+o.spec:'';o.cap=o.cap?+o.cap:'';o.sport=o.sport||'Fußball';
  if(coords){o.lat=coords.lat;o.lng=coords.lng}
  if(editId){const i=S.visits.findIndex(v=>v.id===editId);if(i>-1)S.visits[i]={...S.visits[i],...o}}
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
/* Spieldaten: ESPN (öffentliche Scoreboards) und OpenLigaDB (Community-Datenbank, v. a. untere deutsche Ligen) */
const CK=KEY+'.cache';
const CLUBTTL=24*90;
let CACHE={};try{CACHE=JSON.parse(localStorage.getItem(CK)||'{}')}catch(_){CACHE={}}
/* aufräumen: abgelaufene Einträge entfernen (Orte nach einem Jahr, alles andere nach 91 Tagen) */
{let n=0;Object.keys(CACHE).forEach(k=>{const max=(k.startsWith('geo:')?366:91)*864e5;if(!CACHE[k]||Date.now()-CACHE[k].t>max){delete CACHE[k];n++}});if(n)try{localStorage.setItem(CK,JSON.stringify(CACHE))}catch(_){}}
function cacheSet(path,d){if(CACHE_DROPPED){CACHE={};CACHE_DROPPED=false}CACHE[path]={t:Date.now(),d};try{localStorage.setItem(CK,JSON.stringify(CACHE))}catch(_){const keep={};keep[path]=CACHE[path];CACHE=keep;try{localStorage.setItem(CK,JSON.stringify(CACHE))}catch(__){}}}
const cacheGet=(path,ttlH)=>{const c=CACHE[path];return c&&Date.now()-c.t<ttlH*3600e3?c:null};
const ESPN_L={DE:['ger.1','ger.2','ger.dfb_pokal'],GB:['eng.1','eng.2','eng.3','eng.4','eng.5','eng.fa','eng.league_cup'],SCO:['sco.1','sco.2'],ES:['esp.1','esp.2','esp.copa_del_rey'],IT:['ita.1','ita.2','ita.coppa_italia'],FR:['fra.1','fra.2','fra.coupe_de_france'],NL:['ned.1','ned.2','ned.cup'],BE:['bel.1'],PT:['por.1','por.taca.portugal'],AT:['aut.1'],DK:['den.1'],TR:['tur.1'],AR:['arg.1','arg.2','arg.copa'],UY:['uru.1','uru.2'],BR:['bra.1','bra.2']};
const EU=new Set(['DE','GB','SCO','WAL','ES','IT','FR','NL','BE','LU','PT','AT','CH','TR','DK','PL','CZ']);
const UEFA=['uefa.champions','uefa.europa','uefa.europa.conf'];
const OLDB=['bl3','regio-bayern','rlno','rln','OL1','OH','nofvos','nofvon'];
const EN_ALIAS={'United Kingdom':'GB','USA':'US','Czechia':'CZ','Czech Republic':'CZ','Türkiye':'TR'};
const isoOfAny=c=>c?(isoOfEn(c)||EN_ALIAS[c]||isoOfDe(c)||null):null;
async function getJSON(url){const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
const ymd=d=>d.replace(/-/g,'');
async function espnDay(slug,date){
  const key='es:'+slug+':'+date;const c=cacheGet(key,date<today()?24:3);if(c)return c.d;
  const j=await getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/'+slug+'/scoreboard?dates='+ymd(date)+'&limit=200');
  const lg=(j.leagues&&j.leagues[0]&&j.leagues[0].name)||slug;
  const d=(j.events||[]).map(e=>{const c=(e.competitions||[])[0]||{};const cs=c.competitors||[];const H=cs.find(x=>x.homeAway==='home')||cs[0]||{},A=cs.find(x=>x.homeAway==='away')||cs[1]||{};
    const st=(c.status||e.status||{}).type||{};const v=c.venue||{},ad=v.address||{};
    return{id:'es'+e.id,dt:e.date,h:(H.team||{}).displayName||'',a:(A.team||{}).displayName||'',gh:H.score!=null?+H.score:null,ga:A.score!=null?+A.score:null,fin:!!st.completed,lg,vn:v.fullName||'',vc:ad.city||'',iso:isoOfAny(ad.country)}});
  cacheSet(key,d);return d;
}
async function oldbSeason(sc,season){
  const key='ol:'+sc+':'+season;const c=cacheGet(key,12);if(c)return c.d;
  const j=await getJSON('https://api.openligadb.de/getmatchdata/'+sc+'/'+season);
  const d=(Array.isArray(j)?j:[]).map(m=>{const rs=m.matchResults||[];const R=rs.find(x=>x.resultTypeID===2)||rs[rs.length-1];const L=m.location||{};
    return{id:'ol'+m.matchID,day:String(m.matchDateTime||'').slice(0,10),dt:m.matchDateTimeUTC||m.matchDateTime,h:(m.team1||{}).teamName||'',a:(m.team2||{}).teamName||'',gh:R?R.pointsTeam1:null,ga:R?R.pointsTeam2:null,fin:!!m.matchIsFinished,lg:String(m.leagueName||sc).replace(/\s*\d{4}\/\d{4}\s*$/,''),vn:L.locationStadium||'',vc:L.locationCity||'',iso:'DE'}});
  cacheSet(key,d);return d;
}
/* alle Spiele eines Tages für die gegebenen Länder; liefert {fx, ok, fail} */
async function gamesOn(date,isos){
  const jobs=[];const add=(n,f)=>jobs.push({n,f});
  const eu=[...isos].some(i=>EU.has(i));
  [...isos].forEach(i=>(ESPN_L[i]||[]).forEach(sl=>add('ESPN '+sl,()=>espnDay(sl,date))));
  if(eu)UEFA.forEach(sl=>add('ESPN '+sl,()=>espnDay(sl,date)));
  if(isos.has('DE')){const y=+date.slice(0,4),m=+date.slice(5,7);const season=m>=7?y:y-1;
    OLDB.forEach(sc=>add('OpenLigaDB '+sc,async()=>(await oldbSeason(sc,season)).filter(x=>x.day===date)))}
  let ok=0,fail=0;const all=[],src={ESPN:[0,0],OpenLigaDB:[0,0]};
  await pool(jobs,6,async j=>{const k=j.n.split(' ')[0];src[k][1]++;try{const r=await j.f();all.push(...r);ok++;src[k][0]++}catch(_){fail++}});
  const seen=new Set(),fx=[];
  all.forEach(f=>{const k=norm(f.h)+'|'+norm(f.a);if(seen.has(k))return;seen.add(k);fx.push(f)});
  return{fx,ok,fail,total:jobs.length,src};
}
/* Stadion zu einem Spiel: bekannte Stadien aus der App-Liste, sonst Ortssuche */
const TEAMSTOP=new Set(['fc','sv','tsv','sc','vfl','vfb','vfr','spvgg','ssv','fsv','tus','sg','sv','1','ii','u23','u21','am','kickers','fortuna','preussen','hansa','rot','weiss','blau','eintracht','borussia','dynamo','alemannia','union','viktoria','energie','carl','zeiss','chemie','lok','lokomotive','stuttgarter','wacker','teutonia','germania','sportfreunde','sf','bsg','bfc','fv','jahn','olympia','arminia','holstein','werder','schalke','bayern','munchen','ev','e','v','de','la','cf','cd','ud','ac','as','ssc','club','real','atletico','deportivo','united','city','town','athletic','rovers','wanderers','sporting','racing','olympique','stade','royal','kv','krc','kaa','rsc','sk','fk','afc']);
function dbFor(f){const vn=norm(f.vn);
  return (vn&&DB.find(s=>{const n=norm(s.n);return n===vn||(n.length>5&&vn.includes(n))||(vn.length>5&&n.includes(vn))}))||DB.find(s=>s.t.split('/').some(t=>{const a=norm(t),b=norm(f.h);return a&&b&&(a===b||(a.length>5&&b.includes(a))||(b.length>5&&a.includes(b)))}))||null}
/* Vereinsliste: Wikidata (Heimstadion, Ort, Kapazität, Koordinaten), auf dem Gerät gespeichert */
const WD='https://www.wikidata.org/w/api.php?format=json&origin=*&';
const wdVal=x=>x&&x.mainsnak&&x.mainsnak.datavalue&&x.mainsnak.datavalue.value;
const wdClaims=(e,p)=>((e&&e.claims&&e.claims[p])||[]).filter(x=>x.rank!=='deprecated');
const wdPick=(e,p)=>{const c=wdClaims(e,p);return c.find(x=>x.rank==='preferred')||c[c.length-1]||null};
const wdIds=(e,p)=>wdClaims(e,p).map(x=>(wdVal(x)||{}).id).filter(Boolean);
const wdId=(e,p)=>{const x=wdPick(e,p);return x&&wdVal(x)&&wdVal(x).id||null};
const wdCoord=e=>{const x=wdPick(e,'P625');const v=x&&wdVal(x);return v&&v.latitude!=null?{lat:v.latitude,lng:v.longitude}:null};
const wdQty=(e,p)=>{const x=wdPick(e,p);const v=x&&wdVal(x);return v&&v.amount?Math.round(+v.amount):0};
const wdLabel=e=>e&&e.labels?((e.labels.de||e.labels.en||{}).value||''):'';
async function wdGet(ids){if(!ids.length)return{};const j=await getJSON(WD+'action=wbgetentities&props=claims|labels|descriptions&languages=de|en&ids='+ids.join('|'));return j.entities||{}}
const CLUB_RX=/fußball|fussball|football|soccer|voetbal|futbol|fútbol|calcio/i;
function wdIsClub(e){const p31=wdIds(e,'P31');const ds=e&&e.descriptions?((e.descriptions.de||e.descriptions.en||{}).value||''):'';
  return p31.includes('Q476028')||p31.includes('Q103229495')||p31.includes('Q1194951')||(wdIds(e,'P641').includes('Q2736')&&!/spieler|player|trainer|coach/i.test(ds))||(CLUB_RX.test(ds)&&/verein|club|klub|mannschaft|team|reserve/i.test(ds))}
async function clubInfo(name){
  if(!name)return null;
  const key='club:'+norm(name);const c=cacheGet(key,CLUBTTL);if(c)return c.d;
  let d=null;
  try{
    const sr=await getJSON(WD+'action=wbsearchentities&type=item&limit=7&language=de&uselang=de&search='+encodeURIComponent(name));
    const ids=(sr.search||[]).map(x=>x.id);
    const E=await wdGet(ids);
    const club=ids.map(i=>E[i]).find(wdIsClub);
    if(club)d=await venueOf(club);
  }catch(_){return null}
  cacheSet(key,d);return d;
}
async function venueOf(club){
  const vId=wdId(club,'P115');const V=vId?(await wdGet([vId]))[vId]:null;
  const cId=wdId(V,'P131')||wdId(club,'P159')||wdId(club,'P131');const C=cId?(await wdGet([cId]))[cId]:null;
  const p=wdCoord(V)||wdCoord(club)||wdCoord(C);
  return p?{lat:p.lat,lng:p.lng,cap:wdQty(V,'P1083'),name:wdLabel(V),city:wdLabel(C),src:'wd'}:null;
}
/* Verein direkt über die Wikidata-Nummer (OpenLigaDB liefert sie mit) */
async function clubById(qid){
  const key='club:'+qid;const c=cacheGet(key,CLUBTTL);if(c)return c.d;
  let d=null;try{const E=await wdGet([qid]);if(E[qid])d=await venueOf(E[qid])}catch(_){return null}
  cacheSet(key,d);return d;
}
/* Stadien gesammelt über die verlinkten Wikipedia-Artikel: Artikel → Wikidata-Verein → Heimstadion (P115) */
async function clubsByWiki(titles){
  titles=[...new Set(titles.filter(t=>t&&!cacheGet('club:wt:'+t,CLUBTTL)))];if(!titles.length)return;
  const chunk=(a,n)=>Array.from({length:Math.ceil(a.length/n)},(_,i)=>a.slice(i*n,i*n+n));
  const q={};
  for(const part of chunk(titles,50)){
    const j=await getJSON('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageprops&ppprop=wikibase_item&titles='+encodeURIComponent(part.join('|')));
    const qq=j.query||{};const map={};part.forEach(t=>map[t]=t);
    (qq.normalized||[]).forEach(x=>Object.keys(map).forEach(k=>{if(map[k]===x.from)map[k]=x.to}));
    (qq.redirects||[]).forEach(x=>Object.keys(map).forEach(k=>{if(map[k]===x.from)map[k]=x.to}));
    const byTitle={};(qq.pages||[]).forEach(p=>{if(p.pageprops&&p.pageprops.wikibase_item)byTitle[p.title]=p.pageprops.wikibase_item});
    part.forEach(t=>{q[t]=byTitle[map[t]]||null});
  }
  const get=async ids=>{const out={};for(const p of chunk([...new Set(ids.filter(Boolean))],50))Object.assign(out,await wdGet(p));return out};
  const C=await get(Object.values(q));
  const vid={};Object.entries(q).forEach(([t,id])=>{vid[t]=id&&C[id]?wdId(C[id],'P115'):null});
  const V=await get(Object.values(vid));
  const cid={};Object.entries(vid).forEach(([t,v])=>{cid[t]=(v&&V[v]&&wdId(V[v],'P131'))||(q[t]&&C[q[t]]&&wdId(C[q[t]],'P159'))||null});
  const T=await get(Object.values(cid));
  titles.forEach(t=>{const club=q[t]&&C[q[t]],ven=vid[t]&&V[vid[t]],city=cid[t]&&T[cid[t]];
    const p=wdCoord(ven)||wdCoord(club)||wdCoord(city);
    cacheSet('club:wt:'+t,ven&&p?{lat:p.lat,lng:p.lng,cap:wdQty(ven,'P1083'),name:wdLabel(ven),city:wdLabel(city),src:'wd'}:null)});
}
/* eigene Grounds als bekannte Stadien */
function myGround(f){const h=norm(f.h),vn=norm(f.vn);
  const v=S.visits.find(x=>x.lat!=null&&x.lat!==''&&((h&&norm(x.team)===h)||(vn&&norm(x.stadium)===vn)));
  return v?{lat:+v.lat,lng:+v.lng,cap:+v.cap||0,name:v.stadium,city:v.city||'',iso:isoOfAny(v.country)}:null}
async function nameGeo(f){const toks=String(f.h).split(/[\s\-\/.]+/).filter(t=>t.length>=3&&!TEAMSTOP.has(norm(t))&&!/^\d+$/.test(t)).sort((a,b)=>b.length-a.length);
  for(const t of toks.slice(0,2)){const p=await geocode(t,f.iso);if(p)return p}return null}
async function placeOf(f){
  const d=dbFor(f);if(d)return{lat:d.lat,lng:d.lng,cap:d.cap,name:d.n,city:d.c,iso:isoOfDe(d.co),src:'app'};
  const m=myGround(f);if(m)return{...m,src:'mine'};
  const p=f.vc?await geocode(f.vc,f.iso):null;
  return p?{lat:p.lat,lng:p.lng,cap:0,name:f.vn,city:f.vc,iso:f.iso,src:'city'}:null;
}
/* genauer machen: Vereinsliste (Wikidata), sonst Ortssuche über den Vereinsnamen */
async function refinePlace(f,p){
  const w=await clubInfo(f.h);
  if(w)return{lat:w.lat,lng:w.lng,cap:w.cap||(p&&p.cap)||0,name:w.name||(p&&p.name)||f.vn,city:w.city||(p&&p.city)||f.vc,iso:f.iso,src:'wd'};
  return p||null;
}
async function geocode(city,iso){
  if(!city)return null;
  const key='geo:'+(iso||'')+':'+norm(city);const c=cacheGet(key,24*365);if(c)return c.d;
  let d=null;
  try{const cc=iso==='SCO'||iso==='WAL'?'GB':iso;const j=await getJSON('https://geocoding-api.open-meteo.com/v1/search?count=1&language=de&name='+encodeURIComponent(city.replace(/\s*\(.*\)\s*/g,' ').trim())+(cc&&cc.length===2?'&countryCode='+cc:''));const g=j.results&&j.results[0];if(g)d={lat:g.latitude,lng:g.longitude}}catch(_){return null}
  cacheSet(key,d);return d;
}
const GEN=new Set(['united','city','real','borussia','sporting','athletic','olympique','racing','club','nationalteam','fc','sv','sc','cf','ac','as','vfl','vfb','tsg','rb','osc','spvgg','ssv','fsv']);
const tLocal=iso=>{try{return new Date(iso).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})}catch(_){return ''}};
let NGL=[],NGMULTI=false;
/* schon besucht? gleicher Ground (Name+Stadt), gleicher Heimverein oder weniger als 300 m entfernt */
function visitedFor(s){
  const k=norm(s.name)+'|'+norm(s.city),h=s.g?norm(s.g.h):norm(s.team);
  return S.visits.filter(v=>groundKey(v)===k||(h&&v.team&&norm(v.team)===h)||(s.lat!=null&&(c=>c&&dist({lat:c[0],lng:c[1]},s)<0.3)(coordOf(v))));
}
function ngCard(s,i,withGames,ds){
  const g=s.g;const vs=visitedFor(s);
  const fx=g?`<div class="fx">${NGMULTI&&g.day?esc(parseD(g.day).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'}))+' · ':''}<b>${esc(g.h)} – ${esc(g.a)}</b>${g.score?' · '+esc(g.score):''}${g.time?' · '+esc(g.time)+' Uhr':''}${g.lg?' · '+esc(g.lg):''}</div>`
    :`<div class="fx">${withGames?'Kein Spiel an diesem Tag gefunden.':'Spielplan:'} <a href="https://www.google.com/search?q=${encodeURIComponent((s.team||s.name)+' Spiel '+ds)}" target="_blank" rel="noopener">${esc(s.team||s.name)} am ${esc(ds)} prüfen</a></div>`;
  const cap=s.cap?nf.format(s.cap)+' Plätze':'Größe unbekannt';
  const last=vs.map(v=>String(v.date||'')).sort().pop();
  const been=vs.length?` · <span class="seen">✓ ${vs.length}× besucht${last?', zuletzt '+esc(parseD(last).toLocaleDateString('de-DE')):''}</span>`:'';
  return `<article class="game${g?' has':''}"><h3>${esc(s.name)}</h3><div class="km">${nf.format(Math.round(s.km))} km</div>${fx}<div class="meta">${s.team&&!g?esc(s.team)+' · ':''}${esc(s.city)}${s.co?', '+esc(s.co):''} · ${cap}${been}</div>${g?`<button class="add" type="button" data-add="${i}">Als besucht eintragen</button>`:''}</article>`;
}
function ngRender(rows,withGames,date){
  NGL=rows;
  const ds=parseD(date).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
  if(!rows.length){$('ngList').innerHTML=`<div class="empty">Kein passendes Spiel oder Stadion im Umkreis. Umkreis vergrößern oder Mindestgröße senken.</div>`;return}
  const fresh=[],old=[];
  rows.forEach((s,i)=>(visitedFor(s).length?old:fresh).push(ngCard(s,i,withGames,ds)));
  const sec=(t,list,empty)=>`<h3 style="font-size:24px;margin:22px 0 4px">${t} <span style="font-family:Barlow,sans-serif;font-size:15px;font-weight:600;color:var(--mut)">${list.length}</span></h3>`+(list.length?list.join(''):`<p class="note">${empty}</p>`);
  $('ngList').innerHTML=sec('Neue Stadien',fresh,'Alle Spiele im Umkreis sind in Stadien, in denen du schon warst.')+sec('Bereits besucht',old,'Noch keins deiner besuchten Stadien dabei.');
}
function prefill(o){
  openFormFresh();
  const set=(k,v)=>{if(v!=null&&v!=='')$('f_'+k).value=v};
  set('stadium',o.stadium);set('team',o.team);set('city',o.city);set('country',o.country);set('date',o.date);set('match',o.match);set('score',o.score);set('comp',o.comp);set('cap',o.cap||'');updLook();
  if(o.lat!=null)coords={lat:o.lat,lng:o.lng};
  skipReset=true;location.hash='neu';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const s=NGL[+b.dataset.add];if(!s||!s.g)return;
  prefill({stadium:s.name,team:s.g.h,city:s.city,country:s.co,date:s.g.day||$('n_date').value,match:s.g.h+' – '+s.g.a,score:s.g.score||'',comp:s.g.lg,cap:s.cap,lat:s.lat,lng:s.lng})});
const ngSrcNote=()=>{$('ngSrc').innerHTML='Spiele: ESPN (1. und 2. Ligen vieler Länder, Pokale, Europapokal) und OpenLigaDB (3. Liga, Regionalliga Bayern, Nord und Nordost, einige Oberligen). Stadion und Größe kommen aus der App-Liste, deinen eigenen Grounds oder Wikidata; fehlt alles, steht „Größe unbekannt“. Welche Ligen genau dabei sind, steht unter <a href="#optionen">Optionen → Info</a>. Amateurligen findest du auf <a href="https://www.fussball.de" target="_blank" rel="noopener">fussball.de</a> und trägst sie danach selbst ein.'};
async function pool(items,n,fn){let i=0;const run=async()=>{while(i<items.length){const k=i++;await fn(items[k],k)}};await Promise.all(Array.from({length:Math.min(n,items.length)},run))}
function isosNear(loc,r){
  const isos=new Set();if(loc.iso&&CTRY[loc.iso.toUpperCase()])isos.add(loc.iso.toUpperCase());
  DB.forEach(s=>{if(dist(loc,s)<=r+100){const i=isoOfDe(s.co);if(i)isos.add(i)}});
  if(!isos.size){const near=[...DB].sort((a,b)=>dist(loc,a)-dist(loc,b))[0];const i=near&&isoOfDe(near.co);if(i)isos.add(i)}
  return isos;
}
$('ng').addEventListener('submit',async e=>{
  e.preventDefault();
  const st=$('ngStatus');st.className='status';st.textContent='Suche Ort …';$('ngList').innerHTML='';
  const place=$('n_place').value.trim(),min=+$('n_min').value||0,r=+$('n_rad').value;
  let date=$('n_date').value,date2=$('n_date2').value||date;if(date2<date)[date,date2]=[date2,date];
  const days=[];for(let d=parseD(date);d<=parseD(date2);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1))days.push(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()));
  if(days.length>14){st.className='status err';st.textContent='Bitte höchstens 14 Tage auf einmal suchen.';return}
  NGMULTI=days.length>1;
  try{if(place!=='Mein Standort')localStorage.setItem(KEY+'.ng',JSON.stringify({place}))}catch(_){}
  let loc=null;
  try{loc=await locate(place)}catch(_){loc=null}
  if(!loc){st.className='status err';st.textContent='Ort nicht gefunden. Prüfe die Schreibweise oder wähle eine Stadt aus der Liste.';return}
  const fmt=x=>parseD(x).toLocaleDateString('de-DE',{day:'numeric',month:'long'});
  const ds=NGMULTI?fmt(date)+' bis '+fmt(date2):fmt(date);
  const isos=isosNear(loc,r);
  const G={fx:[],ok:0,src:{ESPN:[0,0],OpenLigaDB:[0,0]}};const ids=new Set();
  for(let i=0;i<days.length;i++){
    st.textContent='Lade Spielpläne ('+[...isos].map(i=>CTRY[i]?CTRY[i][1]:i).join(', ')+')'+(NGMULTI?` · Tag ${i+1}/${days.length}`:'')+' …';
    const g=await gamesOn(days[i],isos);G.ok+=g.ok;['ESPN','OpenLigaDB'].forEach(k=>{G.src[k][0]+=g.src[k][0];G.src[k][1]+=g.src[k][1]});
    g.fx.forEach(f=>{if(ids.has(f.id))return;ids.add(f.id);G.fx.push({...f,day:days[i]})});
  }
  if(!G.ok){st.className='status err';st.textContent='Die Spielpläne sind gerade nicht erreichbar (offline?). Bitte später nochmal versuchen.';ngRender([],false,date);return}
  const pos=new Map();let done=0;
  await pool(G.fx,6,async f=>{let p=await placeOf(f);if(!p){const g=await nameGeo(f);if(g)p={lat:g.lat,lng:g.lng,cap:0,name:f.vn,city:f.vc,iso:f.iso,src:'name'}}
    pos.set(f.id,p);done++;if(done%8===0)st.textContent=`Ordne Stadien zu … ${done}/${G.fx.length}`});
  const need=G.fx.filter(f=>{const p=pos.get(f.id);if(!p)return true;if(p.src==='app'||p.src==='mine')return false;return dist(loc,p)<=r+60&&(!p.cap||p.src==='name')});
  done=0;
  await pool(need,4,async f=>{pos.set(f.id,await refinePlace(f,pos.get(f.id)));done++;st.textContent=`Schlage Vereine nach … ${done}/${need.length}`});
  const rows=[];let out=0,small=0,nopos=0,nearOut=null;
  G.fx.forEach(f=>{const p=pos.get(f.id);if(!p){nopos++;return}const km=dist(loc,p);if(km>r){out++;if(nearOut===null||km<nearOut.km)nearOut={km,f};return}
    if(p.cap?p.cap<min:!(OPT.unk||min<=0)){small++;return}
    rows.push({name:p.name||f.vn||('Heimspiel '+f.h),city:p.city||f.vc||'',co:p.iso&&CTRY[p.iso]?CTRY[p.iso][1]:'',cap:p.cap,km,lat:p.lat,lng:p.lng,
      g:{h:f.h,a:f.a,day:f.day,time:f.dt?tLocal(f.dt):'',lg:f.lg,score:f.fin&&f.gh!=null?f.gh+':'+f.ga:''}})});
  rows.sort((a,b)=>String(a.g.day).localeCompare(String(b.g.day))||a.km-b.km||String(a.g.time).localeCompare(String(b.g.time)));
  const sv=k=>G.src[k][1]?`${k} ${G.src[k][0]}/${G.src[k][1]}`:'';
  st.textContent=`${rows.length} ${rows.length===1?'Spiel':'Spiele'} ${NGMULTI?'vom':'am'} ${ds} im Umkreis von ${r} km um ${loc.name} · Stadien ab ${nf.format(min)} Plätzen${OPT.unk?' oder Größe unbekannt':''} · Zeiten in deiner Zeitzone.`
    +` Geladen: ${G.fx.length} Spiele (Quellen erreichbar: ${[sv('ESPN'),sv('OpenLigaDB')].filter(Boolean).join(', ')}).`
    +(out?` ${out} weitere außerhalb des Umkreises, das nächste: ${nearOut.f.h} – ${nearOut.f.a} in ${nf.format(Math.round(nearOut.km))} km.`:'')
    +(small?` ${small} in zu kleinen Stadien.`:'')+(nopos?` ${nopos} ohne bekannten Spielort.`:'');
  ngRender(rows,true,date);
});

/* Ergebnis abrufen */
/* gleicher Verein? Englische Namen (Cologne, Munich) werden angeglichen; Allerweltswörter wie Eintracht, Borussia zählen allein nicht */
function teamHit(q,name){const tk=x=>norm(x).split(' ').filter(Boolean).map(t=>ALIAS[t]||t);const A=tk(q),B=tk(name);const a=A.join(' '),b=B.join(' ');
  if(!a||!b)return false;if(a===b||(a.length>4&&b.includes(a))||(b.length>4&&a.includes(b)))return true;
  const sig=A.filter(t=>t.length>=4&&!GEN.has(t)&&!TEAMSTOP.has(t));
  return sig.some(t=>B.some(u=>u===t||(t.length>=6&&u.length>=6&&(u.startsWith(t)||t.startsWith(u)))))}
$('f_sport').addEventListener('change',()=>{$('fxBox').hidden=$('f_sport').value!=='Fußball'});
$('fxBtn').addEventListener('click',async()=>{
  const msg=$('fxMsg'),pick=$('fxPick');pick.innerHTML='';
  const date=$('f_date').value;if(!date){msg.textContent='Bitte zuerst das Datum eintragen.';return}
  const team=$('f_team').value,match=$('f_match').value,stad=$('f_stadium').value;
  if(!team&&!match&&!stad){msg.textContent='Bitte Stadion, Heimverein oder Spiel eintragen, damit ich das Spiel finde.';return}
  const iso=isoOfDe($('f_country').value.trim())||isoOfAny($('f_country').value.trim())||'DE';
  msg.textContent='Suche Spiele vom '+parseD(date).toLocaleDateString('de-DE')+' ('+(CTRY[iso]?CTRY[iso][1]:iso)+') …';
  const G=await gamesOn(date,new Set([iso]));
  if(!G.ok){msg.textContent='Die Spielpläne sind gerade nicht erreichbar (offline?).';return}
  const parts=match.split(/\s+[-–:]\s+|\s+vs\.?\s+/i).filter(Boolean);
  const sc=f=>{let p=0;if(team){if(teamHit(team,f.h))p+=4;else if(teamHit(team,f.a))p+=1}
    parts.forEach(x=>{if(teamHit(x,f.h)||teamHit(x,f.a))p+=2});
    if(stad&&f.vn&&(norm(f.vn).includes(norm(stad))||norm(stad).includes(norm(f.vn))))p+=3;
    if(stad&&!f.vn){const d=dbFor(f);if(d&&norm(d.n)===norm(stad))p+=3}
    return p};
  let hits=G.fx.map(f=>({f,p:sc(f)})).filter(x=>x.p>0).sort((a,b)=>b.p-a.p);
  if(hits.length){const top=hits[0].p;hits=hits.filter(x=>x.p>=Math.max(2,top*0.6)).slice(0,6)}
  if(!hits.length){msg.textContent='Kein passendes Spiel an diesem Tag gefunden. Prüfe Datum, Land und Vereinsnamen – sehr tiefe Ligen sind nicht abgedeckt.';return}
  msg.textContent=hits.length===1?'Gefunden – zum Übernehmen antippen:':'Welches Spiel war es? Zum Übernehmen antippen:';
  pick.innerHTML=hits.map((x,i)=>{const f=x.f;const res=f.fin&&f.gh!=null?' '+f.gh+':'+f.ga:'';return `<button type="button" data-fx="${i}">${esc(f.h)} – ${esc(f.a)}${esc(res)}<small>${esc(f.lg)}${f.vn?' · '+esc(f.vn):''}${f.vc?', '+esc(f.vc):''}</small></button>`}).join('');
  pick.onclick=ev=>{const b=ev.target.closest('[data-fx]');if(!b)return;const f=hits[+b.dataset.fx].f;
    $('f_match').value=f.h+' – '+f.a;
    if(f.fin&&f.gh!=null)$('f_score').value=f.gh+':'+f.ga;
    $('f_comp').value=f.lg;
    if(!$('f_team').value)$('f_team').value=f.h;
    if(!$('f_stadium').value&&f.vn)$('f_stadium').value=f.vn;
    if(!$('f_city').value&&f.vc)$('f_city').value=f.vc;
    if(!$('f_country').value&&f.iso&&CTRY[f.iso])$('f_country').value=CTRY[f.iso][1];
    const d=dbFor(f);if(d){if(!$('f_cap').value)$('f_cap').value=d.cap;if(!coords)coords={lat:d.lat,lng:d.lng}}
    else clubInfo(f.h).then(w=>{if(!w)return;if(!$('f_cap').value&&w.cap)$('f_cap').value=w.cap;if(!$('f_stadium').value&&w.name)$('f_stadium').value=w.name;if(!$('f_city').value&&w.city)$('f_city').value=w.city;if(!coords)coords={lat:w.lat,lng:w.lng}});
    pick.innerHTML='';
    msg.textContent=(f.fin?'Übernommen.':'Spiel übernommen, ein Endergebnis gibt es noch nicht.')+' Die Zuschauerzahl findest du über „Zuschauer nachschlagen“.';updLook()};
});

/* Ligen-Statistik: aktuelle Teams je Liga, Stadien und davon besuchte */
const LIGEN=[['ger.1','Bundesliga','DE',1],['ger.2','2. Bundesliga','DE',2],['bl3','3. Liga','DE',3,'ol'],
  ['rln','Regionalliga Nord','DE',4,'wp','R',/\b(nord|north)\b/],['rlno','Regionalliga Nordost','DE',4,'wp','R',/nordost|northeast|north east/],['rlw','Regionalliga West','DE',4,'wp','R',/^(?!.*(sud|south)).*\bwest\b/],['rlsw','Regionalliga Südwest','DE',4,'wp','R',/sudwest|southwest|south west/],['rlby','Regionalliga Bayern','DE',4,'wp','R',/bayern|bavaria/],
  ['olbw','Oberliga Baden-Württemberg','DE',5,'wp','O',/baden/],['olbyn','Bayernliga Nord','DE',5,'wp','O',/(bayern|bavaria).*\b(nord|north)\b/],['olbys','Bayernliga Süd','DE',5,'wp','O',/(bayern|bavaria).*\b(sud|south)\b/],
  ['olhb','Bremen-Liga','DE',5,'wp','O',/bremen/],['olhh','Oberliga Hamburg','DE',5,'wp','O',/hamburg/],['olhe','Hessenliga','DE',5,'wp','O',/hessen|hesse/],['olmr','Mittelrheinliga','DE',5,'wp','O',/mittelrhein|middle rhine/],
  ['olnr','Oberliga Niederrhein','DE',5,'wp','O',/niederrhein|lower rhine/],['olni','Oberliga Niedersachsen','DE',5,'wp','O',/niedersachsen|lower saxony/],
  ['olnon','NOFV-Oberliga Nord','DE',5,'wp','O',/(nordost|nofv|northeast|north east).*\b(nord|north)\b/],['olnos','NOFV-Oberliga Süd','DE',5,'wp','O',/(nordost|nofv|northeast|north east).*\b(sud|south)\b/],
  ['olrps','Oberliga Rheinland-Pfalz/Saar','DE',5,'wp','O',/rheinland|rhineland/],['olsh','Oberliga Schleswig-Holstein','DE',5,'wp','O',/schleswig/],['olwf','Oberliga Westfalen','DE',5,'wp','O',/westfalen|westphalia/],
  ['eng.1','Premier League','GB',1],['eng.2','Championship','GB',2],['eng.3','League One','GB',3],['eng.4','League Two','GB',4],['eng.5','National League','GB',5],['sco.1','Premiership','SCO',1],['sco.2','Championship','SCO',2],
  ['esp.1','LaLiga','ES',1],['esp.2','LaLiga 2','ES',2],['ita.1','Serie A','IT',1],['ita.2','Serie B','IT',2],['fra.1','Ligue 1','FR',1],['fra.2','Ligue 2','FR',2],['ned.1','Eredivisie','NL',1],['ned.2','Eerste Divisie','NL',2],
  ['bel.1','Pro League','BE',1],['por.1','Primeira Liga','PT',1],['aut.1','Bundesliga','AT',1],['den.1','Superliga','DK',1],['tur.1','Süper Lig','TR',1],
  ['arg.1','Liga Profesional','AR',1],['arg.2','Primera Nacional','AR',2],['uru.1','Primera División','UY',1],['uru.2','Segunda División','UY',2],['bra.1','Série A','BR',1],['bra.2','Série B','BR',2]];
const curSeason=()=>{const d=new Date();return d.getMonth()>=6?d.getFullYear():d.getFullYear()-1};
/* Regional- und Oberligen: Tabellen aus der englischen Wikipedia (Saisonseiten „2026–27 Regionalliga“ und „2026–27 Oberliga“) */
const wpTitle=k=>{const y=curSeason();return y+'–'+String((y+1)%100).padStart(2,'0')+' '+(k==='R'?'Regionalliga':'Oberliga')};
const WPP={};
function wpGroups(k){
  const key='wp2:'+wpTitle(k);const c=cacheGet(key,LIGTTL);if(c)return Promise.resolve(c.d);
  return WPP[k]||(WPP[k]=(async()=>{
    const j=await getJSON('https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&redirects=1&prop=text&origin=*&page='+encodeURIComponent(wpTitle(k)));
    if(!j.parse||!j.parse.text)throw new Error('missing');
    const doc=new DOMParser().parseFromString(j.parse.text,'text/html');
    const out=[];let h2='',h3='';
    doc.querySelectorAll('h2,h3,h4,table').forEach(el=>{
      const tag=el.tagName;
      if(tag==='H2'){h2=el.textContent.replace(/\[.*?\]/g,'').trim();h3='';return}
      if(tag==='H3'||tag==='H4'){h3=el.textContent.replace(/\[.*?\]/g,'').trim();return}
      if(!el.classList.contains('wikitable'))return;
      const rows=[...el.querySelectorAll('tr')];if(rows.length<4)return;
      const hdr=[...rows[0].children].map(c=>norm(c.textContent));
      const ti=hdr.findIndex(h=>h==='team'||h==='club');if(ti<0)return;
      const isTab=hdr.some(h=>h==='pld'||h==='pts'),si=hdr.findIndex(h=>h.startsWith('stadium')||h.startsWith('ground')),ci=hdr.findIndex(h=>h.startsWith('capacity'));
      if(!isTab&&si<0)return;
      const clean=x=>String(x||'').replace(/\[[^\]]*\]/g,'').replace(/\s*\((?:[A-Z]{1,2}(?:,\s*)?)+\)\s*$/,'').replace(/\s+/g,' ').trim();
      const teams=rows.slice(1).map(r=>{const cells=[...r.children];if(cells.length<=Math.max(ti,isTab?0:si))return null;
        const th=isTab&&r.querySelector('th[scope=row]');const cell=th||cells[ti];const n=clean(cell.textContent);if(!n||/^\d+$/.test(n))return null;
        const a=cell.querySelector('a[href^="/wiki/"]');const wt=a?decodeURIComponent(a.getAttribute('href').slice(6).split('#')[0]).replace(/_/g,' '):'';
        return isTab?{name:n,wt}:{name:n,wt,st:clean(cells[si].textContent),cap:ci>=0?+String(cells[ci].textContent).replace(/[^\d]/g,'')||0:0}}).filter(Boolean);
      const cap=el.querySelector('caption');if(teams.length>=6)out.push({key:norm(h2+' '+h3+' '+(cap?cap.textContent:'')),kind:isTab?'tab':'st',teams});
    });
    cacheSet(key,out);return out;
  })().finally(()=>{delete WPP[k]}));
}
/* Haltbarkeit: Vereinslisten 14 Tage, Stadien 90 Tage */
const LIGTTL=24*14;
const TP={};
function ligTeams(L){const id=L[0];return TP[id]||(TP[id]=ligTeams0(L).finally(()=>{delete TP[id]}))}
async function ligTeams0(L){
  const [id,,,,src,pg,rx]=L;const key='tm4:'+id+':'+curSeason();const c=cacheGet(key,LIGTTL);if(c)return c.d;
  let d;
  if(src==='wp'){
    const G=await wpGroups(pg);
    /* Südwest/Nordost zuerst ausschließen, damit „West“ und „Nord“ nicht doppelt greifen */
    const fit=g=>rx.test(g.key)&&!(id==='rlw'&&/sud|south/.test(g.key))&&!(id==='rln'&&/nordost|northeast|north east/.test(g.key));
    const tab=G.find(g=>g.kind==='tab'&&fit(g));if(!tab)throw new Error('nogroup');
    const st=G.filter(g=>g.kind==='st'&&fit(g)).flatMap(g=>g.teams);
    d=tab.teams.map(t=>{const s=st.find(x=>sameClub(x.name,t.name));return{name:t.name,wt:t.wt||'',logo:'',st:s?s.st:'',cap:s?s.cap:0}});
  }
  else if(src==='ol'){const j=await getJSON('https://api.openligadb.de/getavailableteams/'+id+'/'+curSeason());d=(Array.isArray(j)?j:[]).map(t=>({name:t.teamName,logo:t.teamIconUrl||'',qid:t.wikidataId||''}))}
  else d=await espnTeams(id);
  d=d.filter(t=>t.name);cacheSet(key,d);return d;
}
/* ESPN: Vereine und ihr Heimstadion aus den Spielen der letzten 4 Monate und der nächsten 30 Tage der laufenden Saison */
async function espnTeams(id){
  const B='https://site.api.espn.com/apis/';let err;
  /* 1) Tabelle */
  try{const j=await getJSON(B+'v2/sports/soccer/'+id+'/standings');
    const E=[];const walk=o=>{if(!o)return;if(o.standings&&o.standings.entries)E.push(...o.standings.entries);(o.children||[]).forEach(walk)};walk(j);
    const d=E.map(e=>{const t=e.team||{};return{name:t.displayName||t.name||'',logo:((t.logos||[])[0]||{}).href||t.logo||'',st:''}}).filter(t=>t.name);
    if(d.length>=8)return d}catch(e){err=e}
  /* 2) Spieltage aus dem Kalender der aktuellen Spielwoche, je Tag einzeln wie bei Next Game */
  try{const j=await getJSON(B+'site/v2/sports/soccer/'+id+'/scoreboard');
    const cal=(((j.leagues||[])[0]||{}).calendar||[]).map(x=>typeof x==='string'?x:(x&&x.startDate)||'').map(x=>x.slice(0,10)).filter(Boolean);
    const t0=today();const days=[...new Set(cal)].filter(x=>x<=t0).slice(-10);
    const T=new Map();const add=f=>{[[f.h,1],[f.a,0]].forEach(([n,home])=>{if(!n)return;let r=T.get(n);if(!r){r={name:n,logo:'',v:{}};T.set(n,r)}if(home&&f.vn)r.v[f.vn]=(r.v[f.vn]||0)+1})};
    for(const d of days){(await espnDay(id,d)).forEach(add)}
    (j.events||[]).forEach(e=>{const c=(e.competitions||[])[0]||{};(c.competitors||[]).forEach(x=>{const t=x.team||{};const n=t.displayName;if(n&&!T.has(n))T.set(n,{name:n,logo:t.logo||'',v:{}})})});
    const d=[...T.values()].map(r=>{const v=Object.entries(r.v).sort((p,q)=>q[1]-p[1])[0];return{name:r.name,logo:r.logo,st:v?v[0]:''}});
    if(d.length>=8)return d}catch(e){err=e}
  throw err||new Error('leer');
}
/* gleicher Verein? Zweite Mannschaften (II, U23) zählen getrennt */
const isReserve=n=>{const t=norm(n).split(' ');return t.some(x=>x==='ii'||x==='iii'||x==='u23'||x==='u21'||x==='b')||t[t.length-1]==='2'};
/* streng: alle prägenden Namensteile müssen passen, der Stadtname allein reicht nicht (1. FC Frankfurt ≠ Eintracht Frankfurt, Viktoria Köln ≠ 1. FC Köln) */
const CLUBGEN=new Set(['fc','sv','sc','tsv','vfl','vfb','vfr','ssv','fsv','spvgg','spvg','tus','sg','ev','e','v','ac','as','cf','cd','ud','afc','sk','fk','kv','krc','rsc','ssc','de','la','del','ii','iii','u23','u21','b','fussball','calcio','futbol','clube','cp','ssd','asd','bk','if','club','sportclub','sportverein','bsc']);
const CLUBALIAS={...ALIAS,internazionale:'inter',hamburger:'hamburg',munchner:'munchen',koelner:'koln',kolner:'koln',gladbach:'monchengladbach',mgladbach:'monchengladbach'};
const clubTok=n=>norm(n).split(' ').map(t=>CLUBALIAS[t]||t).filter(t=>t&&!CLUBGEN.has(t)&&!/^\d+$/.test(t));
const tokEq=(x,y)=>x===y||(x.length>=6&&y.length>=6&&(x.startsWith(y)||y.startsWith(x)));
const sameClub=(a,b)=>{if(!a||!b||isReserve(a)!==isReserve(b))return false;const A=clubTok(a),B=clubTok(b);if(!A.length||!B.length)return norm(a)===norm(b);
  return A.every(x=>B.some(y=>tokEq(x,y)))&&B.every(y=>A.some(x=>tokEq(x,y)))};
const homeOf=v=>String(v.match||'').split(/\s+[–-]\s+/)[0].trim();
function teamPlace(t){
  const d=DB.find(s=>s.t.split('/').some(x=>sameClub(x.trim(),t.name)));
  if(d)return{st:d.n,lat:d.lat,lng:d.lng,cap:d.cap,city:d.c};
  const k=t.st&&DB.find(s=>norm(s.n)===norm(t.st));if(k)return{st:k.n,lat:k.lat,lng:k.lng,cap:k.cap,city:k.c};
  const ok=c=>c&&c.d?c:null;
  const c=ok(t.wt&&cacheGet('club:wt:'+t.wt,CLUBTTL))||ok(t.qid&&cacheGet('club:'+t.qid,CLUBTTL))||ok(cacheGet('club:'+norm(t.name),CLUBTTL));
  if(c)return{st:t.st||c.d.name||'',lat:c.d.lat,lng:c.d.lng,cap:t.cap||c.d.cap||0,city:c.d.city||''};
  return{st:t.st||'',lat:null,lng:null,cap:t.cap||0,city:''};
}
function teamVisits(t,p){
  return S.visits.filter(v=>isFoot(v)&&(sameClub(v.team,t.name)||sameClub(homeOf(v),t.name)||(p.st&&norm(v.stadium)===norm(p.st))||(p.lat!=null&&(c=>c&&dist({lat:c[0],lng:c[1]},p)<0.3)(coordOf(v)))));
}
function ligStats(L,teams){
  const G=new Map();
  teams.forEach(t=>{const p=teamPlace(t);const k=p.st?'s:'+norm(p.st):'t:'+norm(t.name);let g=G.get(k);if(!g){g={st:p.st,teams:[],vis:[]};G.set(k,g)}g.teams.push(t);
    teamVisits(t,p).forEach(v=>{if(!g.vis.includes(v))g.vis.push(v)})});
  const grounds=[...G.values()];const n=grounds.length,seen=grounds.filter(g=>g.vis.length).length;
  return{L,teams,grounds,n,seen,pct:n?Math.round(seen*100/n):0};
}
let LIG=[],ligOpen=new Set(),ligBusy=false;
const tierTxt=t=>t===1?'1. Liga':t+'. Liga';
function ligCard(r){
  const [id,name,iso,tier]=r.L;const open=ligOpen.has(id);const full=r.n&&r.seen===r.n;
  const rows=open?[...r.grounds].sort((a,b)=>(b.vis.length?1:0)-(a.vis.length?1:0)||a.teams[0].name.localeCompare(b.teams[0].name)).map(g=>{
    const last=g.vis.map(v=>String(v.date||'')).sort().pop();
    return `<li class="${g.vis.length?'ok':''}">${g.teams[0].logo?`<img src="${esc(g.teams[0].logo)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`:'<span class="nologo"></span>'}<div><b>${esc(g.teams.map(t=>t.name).join(' / '))}</b><small>${g.st?esc(g.st):'Stadion unbekannt'}</small></div><span class="st">${g.vis.length?'✓ '+(last?esc(parseD(last).toLocaleDateString('de-DE')):''):'offen'}</span></li>`}).join(''):'';
  return `<article class="lgc${full?' full':''}${open?' open':''}" data-lid="${esc(id)}"><button type="button" class="lgb" data-lig="${esc(id)}" aria-expanded="${open}">
    <span class="lgn"><b>${esc(name)}</b><small>${esc(CTRY[iso]?CTRY[iso][1]:iso)} · ${tierTxt(tier)}</small></span><span class="lgp num">${r.pct}<i>%</i></span>
    <span class="bar"><i style="width:${r.pct}%"></i></span><span class="lgc2">${r.seen} von ${r.n} Stadien besucht${full?' · komplett':''}</span></button>
    ${open?`<ul class="tl">${rows}</ul><p class="note" data-ligmsg="${esc(id)}"></p>`:''}</article>`;
}
function ligSum(){
  const R=LIG.filter(r=>r.n>=10);const full=R.filter(r=>r.seen===r.n).length,started=R.filter(r=>r.seen).length,gr=R.reduce((a,r)=>a+r.seen,0);
  $('lgSum').innerHTML=`<div><span class="num">${started}</span>Ligen angefangen</div><div><span class="num">${full}</span>komplett</div><div><span class="num">${gr}</span>Stadien abgehakt</div>`;
}
function ligDraw(){
  const R=LIG.filter(r=>r.n>=10).sort((a,b)=>b.pct-a.pct||b.seen-a.seen||a.L[3]-b.L[3]||a.L[1].localeCompare(b.L[1]));
  const thin=LIG.filter(r=>r.n<10).map(r=>r.L[1]);
  ligSum();
  $('lgList').innerHTML=R.map(ligCard).join('')||'<div class="empty">Keine Ligadaten geladen.</div>';
  ligObserve();
  $('lgNote').textContent='Teams der aktuellen Saison laut ESPN, OpenLigaDB (3. Liga) und Wikipedia (Regional- und Oberligen), alle 14 Tage neu geladen, Stadien alle 90 Tage. Beim App-Start werden alle Ligen nacheinander im Hintergrund vorbereitet. Ein Stadion zählt als besucht, wenn du dort warst oder ein Spiel dieses Heimvereins eingetragen hast. Teilen sich zwei Vereine ein Stadion, zählt es einmal.'+(thin.length?' Nicht angezeigt, weil gerade keine vollständige Vereinsliste vorliegt: '+thin.join(', ')+'.':'');
}
async function ligLoad(){
  if(ligBusy)return;ligBusy=true;const st=$('lgStatus');st.className='status';
  const out=[];let done=0,fail=0;st.textContent='Lade Ligen … 0/'+LIGEN.length;
  let why='';await pool(LIGEN,4,async L=>{try{out.push(ligStats(L,await ligTeams(L)))}catch(e){if(e&&e.message==='nogroup')out.push(ligStats(L,[]));else{fail++;why=why||String(e&&e.message||e)}}done++;st.textContent=`Lade Ligen … ${done}/${LIGEN.length}`});
  LIG=out;ligBusy=false;
  st.textContent=fail?`${fail} ${fail===1?'Liga konnte':'Ligen konnten'} gerade nicht geladen werden (Fehler: ${why}).`:'';
  if(fail&&!out.length)st.className='status err';
  ligDraw();
}
/* fehlende Stadien nachschlagen (Wikipedia-Links → Wikidata, sonst Namenssuche) */
async function enrichTeams(teams,msg){
  const miss=teams.filter(t=>!teamPlace(t).st);if(!miss.length)return;
  if(msg)msg(`Suche ${miss.length} Stadien …`);
  try{await clubsByWiki(miss.map(t=>t.wt))}catch(_){}
  const rest=miss.filter(t=>!teamPlace(t).st);let n=0;
  await pool(rest,2,async t=>{await(t.qid?clubById(t.qid):clubInfo(t.name));n++;if(msg)msg(`Suche Stadien … ${n}/${rest.length}`)});
}
/* Liga neu zählen und ihre Karte an Ort und Stelle ersetzen (kein Springen beim Scrollen; sortiert wird beim nächsten Öffnen) */
function ligRefresh(id){
  const i=LIG.findIndex(x=>x.L[0]===id);if(i<0)return;LIG[i]=ligStats(LIG[i].L,LIG[i].teams);
  const el=document.querySelector(`.lgc[data-lid="${id}"]`);if(el&&LIG[i].n>=10)el.outerHTML=ligCard(LIG[i]);
  ligSum();
}
const ligDone=new Set();
async function ligEnrich(id){
  if(ligDone.has(id))return;ligDone.add(id);
  const r=LIG.find(x=>x.L[0]===id);if(!r)return;
  const msg=t=>{const m=document.querySelector(`[data-ligmsg="${id}"]`);if(m)m.textContent=t};
  await enrichTeams(r.teams,msg);
  ligRefresh(id);
}
/* beim App-Start: alle Ligen und ihre Stadien nacheinander im Hintergrund vorbereiten (nur was abgelaufen ist, wird geladen) */
async function bgPreload(){
  if(navigator.onLine===false)return;
  for(const L of LIGEN){
    const id=L[0];if(ligDone.has(id))continue;
    try{const teams=await ligTeams(L);if(ligDone.has(id))continue;ligDone.add(id);await enrichTeams(teams);ligRefresh(id)}catch(_){}
    await new Promise(r=>setTimeout(r,250));
  }
}
/* Lazy Loading: sichtbare Ligen nacheinander im Hintergrund vervollständigen */
let ligIO=null;const ligQ=[];let ligQRun=false;
async function ligQueue(){if(ligQRun)return;ligQRun=true;while(ligQ.length){const id=ligQ.shift();try{await ligEnrich(id)}catch(_){}}ligQRun=false}
function ligObserve(){
  if(!('IntersectionObserver' in window))return;
  if(ligIO)ligIO.disconnect();
  ligIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.dataset.lid;ligIO.unobserve(e.target);
    if(!ligDone.has(id)&&!ligQ.includes(id)){ligQ.push(id);ligQueue()}}),{rootMargin:'200px 0px'});
  document.querySelectorAll('.lgc[data-lid]').forEach(el=>{if(!ligDone.has(el.dataset.lid))ligIO.observe(el)});
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-lig]');if(!b)return;const id=b.dataset.lig;
  if(ligOpen.has(id)){ligOpen.delete(id);ligDraw();return}
  ligOpen.add(id);ligDraw();
  const k=ligQ.indexOf(id);if(k>=0)ligQ.splice(k,1);
  await ligEnrich(id);
});

/* Optionen & Backup */
function fillExp(){$('exp').value=JSON.stringify(S,null,1)}
function fillOpt(){
  $('o_homeCur').textContent=OPT.home?'Aktuell: '+OPT.home.name:'Noch kein Homeground festgelegt.';
  const last=OPT.lastBackup;$('bkLast').textContent=last?'Letzte Sicherung: '+new Date(last).toLocaleDateString('de-DE')+' ('+Math.floor((Date.now()-last)/864e5)+' Tage her).':'Noch keine Sicherung.';
  $('o_min').value=OPT.min;$('o_rad').value=String(OPT.rad);$('o_unk').checked=!!OPT.unk;
  const n=Object.keys(CACHE).length;const clubs=Object.keys(CACHE).filter(k=>k.startsWith('club:')&&CACHE[k].d).length;let kb=0;try{kb=Math.round((localStorage.getItem(CK)||'').length/1024)}catch(_){}
  $('o_cache').textContent=n?`${n} gespeicherte Abfragen (ca. ${nf.format(kb)} KB): Spielpläne, Orte und ${clubs} Vereine aus Wikidata. Macht wiederholte Suchen schneller.`:'Leer.';
}
$('o_min').addEventListener('change',()=>{OPT.min=Math.max(0,+$('o_min').value||0);saveOpt();$('n_min').value=OPT.min});
$('o_rad').addEventListener('change',()=>{OPT.rad=+$('o_rad').value;saveOpt();setRad(OPT.rad)});
/* Umkreis als Auswahlknöpfe */
function setRad(r){$('n_rad').value=String(r);document.querySelectorAll('#radChips .chip').forEach(b=>{const on=+b.dataset.r===+r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$('radChips').innerHTML=RADS.map(r=>`<button type="button" class="chip" data-r="${r}" aria-pressed="false">${r} km</button>`).join('');
$('radChips').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)setRad(b.dataset.r)});
$('o_rad').innerHTML=RADS.map(r=>`<option value="${r}">${r} km</option>`).join('');
$('o_unk').addEventListener('change',()=>{OPT.unk=$('o_unk').checked;saveOpt()});
$('o_clear').addEventListener('click',()=>{CACHE={};try{localStorage.removeItem(CK)}catch(_){}fillOpt()});
$('copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S));$('copyMsg').textContent='Kopiert.'}catch(_){$('exp').select();$('copyMsg').textContent='Text ist markiert – bitte manuell kopieren.'}});
/* Datei teilen (iPhone: Teilen-Menü → In Dateien sichern → iCloud Drive) oder herunterladen */
async function saveFile(name,text,type){
  const f=new File([text],name,{type});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return 'shared'}catch(e){if(e&&e.name==='AbortError')return 'abort';}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return 'download';
}
const stamp=()=>today();
$('bkSave').addEventListener('click',async()=>{
  const data=JSON.stringify({app:'Floodlight',version:1,saved:new Date().toISOString(),visits:S.visits,home:OPT.home||null},null,1);
  const r=await saveFile('floodlight-backup-'+stamp()+'.json',data,'application/json');
  if(r==='abort'){$('bkMsg').textContent='Abgebrochen – nichts gesichert.';return}
  OPT.lastBackup=Date.now();saveOpt();fillOpt();renderBkHint();
  $('bkMsg').textContent=r==='shared'?'Gesichert, falls du „In Dateien sichern“ gewählt hast.':'Datei heruntergeladen – in der Dateien-App nach iCloud Drive verschieben.';
});
$('bkFile').addEventListener('change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  try{const o=JSON.parse(await file.text());if(!o||!Array.isArray(o.visits))throw 0;
    if(!confirm(`Backup vom ${o.saved?new Date(o.saved).toLocaleDateString('de-DE'):'unbekannten Datum'} mit ${o.visits.length} Einträgen laden? Deine jetzigen ${S.visits.length} Einträge werden ersetzt.`))return;
    o.visits.forEach(v=>{if(!v.id)v.id=uid()});S={visits:o.visits,home:S.home||o.home||null,homeAsked:1};save();if(o.home&&!OPT.home){OPT.home=o.home;saveOpt()}
    $('bkMsg').textContent=o.visits.length+' Einträge wiederhergestellt.';fillExp();fillOpt();
  }catch(_){$('bkMsg').textContent='Das ist keine gültige Floodlight-Sicherung.'}
});
/* CSV */
const CSVCOLS=[['date',/^(datum|date|tag)$/],['stadium',/^(stadion|stadium|ground|spielort|venue)$/],['city',/^(stadt|city|ort)$/],['country',/^(land|country)$/],['team',/^(heim|heimverein|home|verein|club)$/],['away',/^(gast|away|gegner|auswarts)$/],['match',/^(spiel|match|paarung)$/],['score',/^(ergebnis|score|result|resultat)$/],['comp',/^(wettbewerb|liga|competition|league|bewerb)$/],['spec',/^(zuschauer|attendance|spectators)$/],['cap',/^(kapazitat|capacity|platze)$/],['sport',/^(sportart|sport)$/],['with',/^(begleitung|mit|with|companions)$/],['rating',/^(bewertung|rating|sterne)$/],['notes',/^(notizen|notes|bemerkung|kommentar)$/]];
function parseCSV(text){
  text=text.replace(/^﻿/,'');const first=text.split(/\r?\n/)[0]||'';const sep=(first.match(/;/g)||[]).length>=(first.match(/,/g)||[]).length?';':',';
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
    else if(c==='"')q=true;else if(c===sep){row.push(cur);cur=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cur);rows.push(row);row=[];cur=''}else cur+=c}
  if(cur||row.length){row.push(cur);rows.push(row)}
  return rows.filter(r=>r.some(x=>String(x).trim()));
}
function csvDate(x){x=String(x||'').trim();let m;
  if(m=x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))return m[1]+'-'+pad(+m[2])+'-'+pad(+m[3]);
  if(m=x.match(/^(\d{1,2})[.\/](\d{1,2})[.\/](\d{2,4})$/)){let y=+m[3];if(y<100)y+=y>50?1900:2000;return y+'-'+pad(+m[2])+'-'+pad(+m[1])}
  return ''}
$('csvFile').addEventListener('change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;const msg=$('csvMsg');
  try{
    const rows=parseCSV(await file.text());if(rows.length<2)throw new Error('leer');
    const head=rows[0].map(x=>norm(x).replace(/ /g,''));const idx={};CSVCOLS.forEach(([k,rx])=>{const i=head.findIndex(h=>rx.test(h));if(i>=0)idx[k]=i});
    if(idx.date==null||idx.stadium==null){msg.className='status err';msg.textContent='Spalten „Datum“ und „Stadion“ nicht gefunden. Erste Zeile: '+rows[0].join(' | ');return}
    const have=new Set(S.visits.map(v=>v.date+'|'+norm(v.stadium)));let add=0,dup=0;const bad=[],added=[];
    rows.slice(1).forEach((r,n)=>{const g=k=>idx[k]!=null?String(r[idx[k]]||'').trim():'';
      const date=csvDate(g('date')),stadium=g('stadium');if(!date||!stadium){bad.push(n+2);return}
      const k=date+'|'+norm(stadium);if(have.has(k)){dup++;return}have.add(k);
      const db=DB.find(x=>norm(x.n)===norm(stadium))||knownClubs().find(x=>norm(x.n)===norm(stadium));
      const v={id:uid(),date,stadium,city:g('city')||(db?db.c:''),country:g('country')||(db?db.co:''),team:g('team')||(db?(db.t||db.team||''):''),
        match:g('match')||(g('team')&&g('away')?g('team')+' – '+g('away'):''),score:g('score'),comp:g('comp'),spec:+g('spec').replace(/[^\d]/g,'')||'',cap:+g('cap').replace(/[^\d]/g,'')||(db&&db.cap)||'',
        sport:g('sport')||'Fußball',with:g('with'),rating:/^[1-5]$/.test(g('rating'))?g('rating'):'',notes:g('notes')};
      if(db&&db.lat!=null){v.lat=db.lat;v.lng=db.lng}
      S.visits.push(v);added.push(v);add++});
    save();msg.className='status';msg.textContent=`${add} importiert`+(dup?`, ${dup} schon vorhanden`:'')+(bad.length?`, ${bad.length} ohne gültiges Datum/Stadion (Zeile ${bad.slice(0,8).join(', ')}${bad.length>8?' …':''})`:'')+'.'+(added.some(v=>v.lat==null&&v.city)?' Orte werden im Hintergrund auf der Karte eingetragen.':'');
    fillExp();
    /* fehlende Kartenpositionen über die Stadt nachtragen */
    await pool(added.filter(v=>v.lat==null&&v.city),2,async v=>{const iso=isoOfVisit(v);const p=await geocode(v.city,iso);if(p){v.lat=p.lat;v.lng=p.lng}});save();
  }catch(_){msg.className='status err';msg.textContent='Die Datei konnte nicht gelesen werden. Ist es eine CSV-Datei?'}
});
const csvCell=x=>{x=String(x??'');return /[;"\n\r]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
const CSVHEAD=['Datum','Stadion','Stadt','Land','Heim','Gast','Ergebnis','Wettbewerb','Zuschauer','Kapazität','Sportart','Begleitung','Bewertung','Notizen'];
$('csvTpl').addEventListener('click',()=>saveFile('floodlight-vorlage.csv','﻿'+[CSVHEAD,['01.11.2026','Deutsche Bank Park','Frankfurt am Main','Deutschland','Eintracht Frankfurt','Hamburger SV','3:1','Bundesliga','58000','58000','Fußball','Max, Lisa','5','Flutlicht, super Stimmung'],['15.03.2025','Sportpark Königsdorf','Königsdorf','Deutschland','TuS Königsdorf','SV Bergheim','1:1','Kreisliga','120','','Fußball','','3','']].map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv'));
$('csvExp').addEventListener('click',()=>{
  const sp=m=>String(m||'').split(/\s+[–-]\s+/);
  const rows=[...S.visits].sort((a,b)=>String(a.date).localeCompare(String(b.date))).map(v=>{const d=parseD(v.date);const [h,a]=sp(v.match);
    return[pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear(),v.stadium,v.city,v.country,v.team||h||'',a||'',v.score,v.comp,v.spec,v.cap,v.sport,v.with,v.rating,v.notes]});
  saveFile('floodlight-export-'+stamp()+'.csv','﻿'+[CSVHEAD,...rows].map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv');
});
$('impBtn').addEventListener('click',()=>{try{const o=JSON.parse($('imp').value);if(!o||!Array.isArray(o.visits))throw 0;o.visits.forEach(v=>{if(!v.id)v.id=uid()});S={visits:o.visits,home:S.home||null,homeAsked:1};save();$('impMsg').textContent=o.visits.length+' Einträge importiert.';$('imp').value='';fillExp();render()}catch(_){$('impMsg').textContent='Das ist kein gültiges Backup.'}});

/* routing */
const VIEWS=['start','karte','neu','next','ligen','optionen'];
function route(){
  let h=location.hash.slice(1);if(h==='daten')h='optionen';const v=VIEWS.includes(h)?h:'start';
  VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===(v==='neu'?'start':v)));
  if(v!=='neu')editId=null;
  if(v==='neu'&&!skipReset&&!editId)openFormFresh();
  skipReset=false;
  if(v==='start')render();
  if(v==='karte'){renderStats();buildMap()}
  if(v==='optionen'){fillExp();fillOpt()}
  if(v==='next')ngSrcNote();
  if(v==='ligen')ligLoad();
  window.scrollTo(0,0);
}
function openFormFresh(){fillStadiumList();F.forEach(k=>$('f_'+k).value='');$('f_sport').value='Fußball';$('f_date').value=today();coords=null;$('formTitle').textContent='Ground eintragen';$('fxBox').hidden=false;$('fxPick').innerHTML='';$('fxMsg').textContent='Findet das Spiel über Datum und Verein oder Stadion und füllt Spiel, Ergebnis und Wettbewerb aus.';updLook()}
window.addEventListener('hashchange',route);
$('n_date').value=today();
$('n_min').value=OPT.min;setRad(OPT.rad);
try{const p=JSON.parse(localStorage.getItem(KEY+'.ng')||'null');if(p&&p.place)$('n_place').value=p.place}catch(_){}
route();
setTimeout(()=>{bgPreload().catch(()=>{})},4000);
/* erster Start: nach dem Homeground fragen */
if(!OPT.home&&!OPT.homeSkip&&!S.homeAsked&&$('homeDlg').showModal)setTimeout(()=>{fillStadiumList();S.homeAsked=1;save();try{$('homeDlg').showModal()}catch(_){}},700);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
