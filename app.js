(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let S={script:'kn',size:26,lh:1.9,bold:0,wake:1,speed:30,rpt:0,focus:0,bm:{},snd:1,pl:[{n:'ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆ',ids:[]}],meaning:0,fav:[],sp:{},jt:108,jc:{},rec:[],th:'0',last:null};
try{Object.assign(S,JSON.parse(localStorage.getItem('st')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('st',JSON.stringify(S))}catch(e){}};
// Devanagari -> Kannada (parallel Unicode blocks) and -> Roman
const toKn=s=>s.replace(/ॐ/g,'ಓಂ').replace(/[\u0951-\u0954]/g,'').replace(/[\u0901-\u0963]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x380));
const mk=(a,b)=>{const o={};a.split(' ').forEach((k,i)=>o[k]=b.split(' ')[i]);return o};
const C=mk('क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ळ','k kh g gh ṅ c ch j jh ñ ṭ ṭh ḍ ḍh ṇ t th d dh n p ph b bh m y r l v ś ṣ s h ḷ');
const V=mk('अ आ इ ई उ ऊ ऋ ॠ ए ऐ ओ औ','a ā i ī u ū ṛ ṝ e ai o au');
const M=mk('ा ि ी ु ू ृ े ै ो ौ','ā i ī u ū ṛ e ai o au');
const P=mk('ं ः ँ ऽ । ॥ ॐ','ṃ ḥ ṃ \' | || oṃ');
const toEn=s=>{let o='';const a=[...s.replace(/[\u0951-\u0954]/g,'')];
for(let i=0;i<a.length;i++){const c=a[i],n=a[i+1];
if(C[c]){o+=C[c];if(n==='\u094D')i++;else if(M[n]!==undefined){o+=M[n];i++}else o+='a'}
else if(V[c]!==undefined)o+=V[c];else if(P[c]!==undefined)o+=P[c];else if(c>='\u0966'&&c<='\u096F')o+=c.charCodeAt(0)-0x966;else o+=c}return o};
Object.assign(V,{'ऎ':'e','ऒ':'o'});Object.assign(M,{'ॆ':'e','ॊ':'o'});
const toDv=s=>s.replace(/[\u0C81-\u0CE3\u0CE6-\u0CEF]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x380));
const toIn=(s,off,om)=>s.replace(/ॐ/g,om).replace(/[\u0951-\u0954]/g,'').replace(/[\u0901-\u0963\u0966-\u096F]/g,c=>String.fromCharCode(c.charCodeAt(0)+off));
const TC=mk('क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ळ','க க² க³ க⁴ ங ச ச² ஜ ஜ² ஞ ட ட² ட³ ட⁴ ண த த² த³ த⁴ ந ப ப² ப³ ப⁴ ம ய ர ல வ ஶ ஷ ஸ ஹ ள');
const TV=mk('अ आ इ ई उ ऊ ऋ ए ऐ ओ औ','அ ஆ இ ஈ உ ஊ ரு ஏ ஐ ஓ ஔ');
const TM=mk('ा ि ी ु ू ृ े ै ो ौ','ா ி ீ ு ூ ு ே ை ோ ௌ');
const TP=mk('ं ः ँ ऽ । ॥ ॐ',"ம் ஃ ம் ' । ॥ ஓம்");
const toTa=s=>{let o='';const a=[...s.replace(/[\u0951-\u0954]/g,'')];
for(let i=0;i<a.length;i++){const c=a[i],n=a[i+1],v=TC[c];
if(v){const b=v.replace(/[²³⁴]/,''),u=(v.match(/[²³⁴]/)||[''])[0];
if(n==='\u094D'){o+=b+'்'+u;i++}else if(TM[n]!==undefined){o+=b+TM[n]+u;i++}else o+=b+u}
else if(TV[c]!==undefined)o+=TV[c];else if(TP[c]!==undefined)o+=TP[c];
else if(c>='\u0966'&&c<='\u096F')o+=String.fromCharCode(c.charCodeAt(0)+0x280);else o+=c}return o};
const conv=(s,lg)=>{if(lg==='kn'){if(S.script==='kn')return s;s=toDv(s)}const o=S.script;
return o==='kn'?toKn(s):o==='en'?toEn(s):o==='ta'?toTa(s):o==='te'?toIn(s,0x300,'ఓం'):o==='ml'?toIn(s,0x400,'ഓം'):s};
const cv=s=>conv(s,'kn');
const T={script:'ಲಿಪಿ / ಅನುವಾದ',mean:'ಅರ್ಥ',showM:'ಅರ್ಥ ತೋರಿಸಿ',hideM:'ಅರ್ಥ ಮರೆಮಾಡಿ',speed:'ವೇಗ',size:'ಅಕ್ಷರ ಗಾತ್ರ',lh:'ಸಾಲು ಅಂತರ',bold:'ದಪ್ಪ ಅಕ್ಷರ',wake:'ಪರದೆ ಆನ್ ಇರಲಿ',back:'ಹಿಂದೆ',play:'▶︎',pause:'❚❚',search:'ಹುಡುಕಿ',sch:'ಸ್ತೋತ್ರ ಅಥವಾ ಹಾಡು ಹುಡುಕಿ',stay:'ಇಲ್ಲ',leave:'ಹೌದು',leaveS:'ಈ ಸ್ತೋತ್ರದಿಂದ ಹೊರಬರಬೇಕೇ?',exit:'ಆಪ್ ಮುಚ್ಚಬೇಕೇ?',none:'ಯಾವುದೂ ಸಿಗಲಿಲ್ಲ',err:'ತೆರೆಯಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.',soon:'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ',th:'ಓದುವ ಥೀಮ್',th0:'ಸಾಮಾನ್ಯ',ths:'ಸೆಪಿಯಾ',thd:'ರಾತ್ರಿ',jt:'ಜಪ ಗುರಿ',jp:'ಜಪ',jdone:'ಜಪ ಪೂರ್ಣ',jr:'ಮರುಹೊಂದಿಸಿ',share:'Share',shtxt:'Bhakthi - stotras, bhajans, shlokas and panchanga app',copied:'Link copied',inst:'Install app',ihelp:'Open the browser menu and choose Add to Home screen',kn:'ಕನ್ನಡ',sa:'देवनागरी',en:'English',ta:'தமிழ்',te:'తెలుగు',ml:'മലയാളം',shl:'ಸ್ತೋತ್ರಗಳು',bg:'ಭಕ್ತಿಗೀತೆಗಳು',ctl:'ನಿಯಂತ್ರಣ',home:'ಹೋಮ್',pan:'ಪಂಚಾಂಗ',cal:'ಕ್ಯಾಲೆಂಡರ್',fav:'ಮೆಚ್ಚಿನವು',favT:'ಮೆಚ್ಚಿನವು ಮತ್ತು ಇತ್ತೀಚಿನವು',lastRead:'ಕೊನೆಯದಾಗಿ ಓದಿದ್ದು',resume:'ಮುಂದುವರಿಸಿ',mine:'ನನ್ನ ಮೆಚ್ಚಿನವುಗಳು',recent:'ಇತ್ತೀಚಿನವು',verse:'ಪದ್ಯ',sank:'ಸಂಕ್ರಮಣ',hol:'ರಜಾದಿನಗಳು',hl:'ಮುಖ್ಯಾಂಶಗಳು & ಹಬ್ಬಗಳು',empty:'ಇನ್ನೂ ಯಾವುದೂ ಇಲ್ಲ',about:'About & Contact',srcL:'ಮೂಲ:',close:'Close'};
const L={'l-script':'script','l-mean':'mean','l-speed':'speed','l-size':'size','l-lh':'lh','l-bold':'bold','l-wake':'wake','l-th':'th','l-jt':'jt',jr:'jr',shr:'share',inst:'inst',abt:'about',abc:'close',srch:'search',stay:'stay',leave:'leave',ctl:'ctl'};
Object.entries(L).forEach(([i,k])=>$('#'+i).textContent=T[k]);
$$('[data-s]').forEach(b=>b.textContent=T[b.dataset.s]);$$('[data-t]').forEach(b=>b.textContent=T['th'+b.dataset.t]);$$('[data-tab]').forEach(b=>b.querySelector('span').textContent=T[b.dataset.tab]);
$('#q').placeholder=T.sch;[1,3,11,21,108].forEach(n=>$('#jt').add(new Option(n,n)));
const CN={t:'ಪ್ರತಿಪದೆ ದ್ವಿತೀಯ ತೃತೀಯ ಚತುರ್ಥಿ ಪಂಚಮಿ ಷಷ್ಠಿ ಸಪ್ತಮಿ ಅಷ್ಟಮಿ ನವಮಿ ದಶಮಿ ಏಕಾದಶಿ ದ್ವಾದಶಿ ತ್ರಯೋದಶಿ ಚತುರ್ದಶಿ'.split(' '),
n:'ಅಶ್ವಿನಿ ಭರಣಿ ಕೃತ್ತಿಕಾ ರೋಹಿಣಿ ಮೃಗಶಿರಾ ಆರ್ದ್ರಾ ಪುನರ್ವಸು ಪುಷ್ಯ ಆಶ್ಲೇಷಾ ಮಘಾ ಪೂರ್ವಫಲ್ಗುಣಿ ಉತ್ತರಫಲ್ಗುಣಿ ಹಸ್ತ ಚಿತ್ರಾ ಸ್ವಾತಿ ವಿಶಾಖಾ ಅನುರಾಧಾ ಜ್ಯೇಷ್ಠಾ ಮೂಲಾ ಪೂರ್ವಾಷಾಢಾ ಉತ್ತರಾಷಾಢಾ ಶ್ರವಣ ಧನಿಷ್ಠಾ ಶತಭಿಷಾ ಪೂರ್ವಾಭಾದ್ರ ಉತ್ತರಾಭಾದ್ರ ರೇವತಿ'.split(' '),
y:'ವಿಷ್ಕಂಭ ಪ್ರೀತಿ ಆಯುಷ್ಮಾನ್ ಸೌಭಾಗ್ಯ ಶೋಭನ ಅತಿಗಂಡ ಸುಕರ್ಮ ಧೃತಿ ಶೂಲ ಗಂಡ ವೃದ್ಧಿ ಧ್ರುವ ವ್ಯಾಘಾತ ಹರ್ಷಣ ವಜ್ರ ಸಿದ್ಧಿ ವ್ಯತೀಪಾತ ವರೀಯಾನ್ ಪರಿಘ ಶಿವ ಸಿದ್ಧ ಸಾಧ್ಯ ಶುಭ ಶುಕ್ಲ ಬ್ರಹ್ಮ ಐಂದ್ರ ವೈಧೃತಿ'.split(' '),
k:'ಬವ ಬಾಲವ ಕೌಲವ ತೈತಿಲ ಗರಜ ವಣಿಜ ವಿಷ್ಟಿ ಶಕುನಿ ಚತುಷ್ಪಾದ ನಾಗ ಕಿಂಸ್ತುಘ್ನ'.split(' '),
r:'ಮೇಷ ವೃಷಭ ಮಿಥುನ ಕರ್ಕ ಸಿಂಹ ಕನ್ಯಾ ತುಲಾ ವೃಶ್ಚಿಕ ಧನು ಮಕರ ಕುಂಭ ಮೀನ'.split(' '),
w:'ರವಿ ಸೋಮ ಮಂಗಳ ಬುಧ ಗುರು ಶುಕ್ರ ಶನಿ'.split(' '),
ms:'ಚೈತ್ರ ವೈಶಾಖ ಜ್ಯೇಷ್ಠ ಆಷಾಢ ಶ್ರಾವಣ ಭಾದ್ರಪದ ಆಶ್ವಯುಜ ಕಾರ್ತಿಕ ಮಾರ್ಗಶಿರ ಪುಷ್ಯ ಮಾಘ ಫಾಲ್ಗುಣ'.split(' '),
ru:'ಶಿಶಿರ ವಸಂತ ಗ್ರೀಷ್ಮ ವರ್ಷಾ ಶರದ್ ಹೇಮಂತ'.split(' '),
m:'ಜನವರಿ ಫೆಬ್ರವರಿ ಮಾರ್ಚ್ ಏಪ್ರಿಲ್ ಮೇ ಜೂನ್ ಜುಲೈ ಆಗಸ್ಟ್ ಸೆಪ್ಟೆಂಬರ್ ಅಕ್ಟೋಬರ್ ನವೆಂಬರ್ ಡಿಸೆಂಬರ್'.split(' ')};
const MSH=['ಜ','ಫೆ','ಮಾ','ಏ','ಮೇ','ಜೂ','ಜು','ಆ','ಸೆ','ಅ','ನ','ಡಿ'];
const DEIM=['vishnu','saraswati','eshwara','rama','narasimha','gayatri','vitthala','krishna','ganesha','devi','devaranama','bhagavadgite'];
let view='home',from='home',dei=[],idx=[],cur=null,data=null,ld='all',play=0,last=0,acc=0,leaving=0,dMode='',calM=1,calDay=null,panT='p',panM=1,MC={},HD=null,SK=null;
const tabOf={home:'home',list:'home',reader:'home',pan:'pan',cal:'cal',fav:'fav'};
const dn=d=>S.script==='en'?d.en:cv(d.kn);
const ttl=e=>S.script==='kn'?e.kn:S.script==='en'?(e.title||toEn(toDv(e.kn))):cv(e.kn);
const heart=()=>cur&&S.fav.includes(cur.id);
function apply(){const r=document.documentElement.style;r.setProperty('--fs',S.size+'px');r.setProperty('--lh',S.lh);
document.body.classList.toggle('b',!!S.bold);$$('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===S.script));
$('#mean').classList.toggle('on',!!S.meaning);$('#mean').textContent=S.meaning?T.hideM:T.showM;
$('#speed').value=S.speed;$('#size').value=S.size;$('#lh').value=S.lh;$('#bold').checked=!!S.bold;$('#wake').checked=!!S.wake;
$$('.rd').forEach(e=>e.hidden=view!=='reader');$$('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===S.th));
document.body.classList.remove('r-s','r-d');if(view==='reader'&&S.th!=='0')document.body.classList.add('r-'+S.th);
$('#jt').value=S.jt;$('#spv').textContent=(S.speed/30).toFixed(1)+'x';fx();
if(cur){const n=S.jc[cur.id]||0;$('#jp').textContent=n>=S.jt?T.jdone:T.jp+' '+n+' / '+S.jt;$('#hrt').textContent=heart()?'♥︎':'♡︎'}save()}
$$('[data-s]').forEach(b=>b.onclick=()=>{S.script=b.dataset.s;apply();render()});
$('#mean').onclick=()=>{S.meaning=+!S.meaning;apply();drawV()};
$('#speed').oninput=e=>{S.speed=+e.target.value;if(cur)S.sp[cur.id]=S.speed;apply()};
$('#size').oninput=e=>{S.size=+e.target.value;apply()};$('#lh').oninput=e=>{S.lh=+e.target.value;apply()};
$('#bold').onchange=e=>{S.bold=+e.target.checked;apply()};$('#wake').onchange=e=>{S.wake=+e.target.checked;apply();wl()};
$$('[data-t]').forEach(b=>b.onclick=()=>{S.th=b.dataset.t;apply()});
$('#jt').onchange=e=>{S.jt=+e.target.value;apply()};$('#jr').onclick=()=>{if(cur){S.jc[cur.id]=0;apply()}};
$('#jp').onclick=()=>{if(!cur)return;const n=S.jc[cur.id]||0;if(n>=S.jt)S.jc[cur.id]=0;else{S.jc[cur.id]=n+1;if(n+1>=S.jt&&navigator.vibrate)navigator.vibrate([200,100,200])}apply()};
$('#hrt').onclick=()=>{const i=S.fav.indexOf(cur.id);i<0?S.fav.push(cur.id):S.fav.splice(i,1);apply()};
const openMenu=e=>{e.stopPropagation();$('#menu').hidden=!$('#menu').hidden};$('#more').onclick=openMenu;$('#ctl').onclick=openMenu;
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').hidden=true});
const stp=d=>{S.speed=Math.max(3,Math.min(120,S.speed+d));if(cur)S.sp[cur.id]=S.speed;apply()};$('#spm').onclick=()=>stp(-3);$('#spp').onclick=()=>stp(3);
$('#shr').onclick=async()=>{const u=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:'Bhakthi',text:T.shtxt,url:u});else{await navigator.clipboard.writeText(u);alert(T.copied)}}catch(e){}};
let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
if(matchMedia('(display-mode: standalone)').matches)$('#inst').hidden=true;
$('#inst').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null}else alert(T.ihelp)};
// navigation
function show(v){if(v!=='reader')setPlay(0);view=v;if(v==='reader'&&S.snd&&!src)droneSet(1);document.documentElement.style.overscrollBehaviorY=document.body.style.overscrollBehaviorY=v==='home'?'auto':'contain';$$('main').forEach(m=>m.hidden=m.id!==v);$('#bar').hidden=v!=='reader';
$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tabOf[v]));document.body.classList.toggle('home',v==='home');
if(view!=='reader'){droneSet(0);cur=null;data=null}scrollTo(0,0);render();apply();wl()}
function render(){const t=$('#title');$('#back').hidden=!(view==='list'||view==='reader'||(view==='cal'&&calDay));
if(view==='home'){t.textContent=cv('ಭಕ್ತಿ');drawHome()}else if(view==='list')drawList();else if(view==='reader')drawV();
else if(view==='pan'){t.textContent=cv(T.pan);drawPan()}else if(view==='cal'){t.textContent=cv(T.cal);drawCal()}else{t.textContent=cv(T.favT);drawFav()}}
$$('#tabs button').forEach(b=>b.onclick=()=>{calDay=null;if(view===b.dataset.tab)return;history.pushState({l:1},'');show(b.dataset.tab)});
$('#back').onclick=()=>history.back();
// home, list
function drawHome(){today();const g=$('#grid');g.textContent='';dei.forEach(d=>{const b=el('button','tile');const i=el('img');i.src='images/'+d.id+'.jpg';i.alt='';i.onerror=()=>i.remove();b.append(i,el('span','',dn(d)));b.onclick=()=>openL(d.id);g.append(b)})}
$('#srch').onclick=()=>openL('all');
function openL(d){ld=d;$('#q').value='';history.pushState({l:1},'');show('list');if(d==='all')$('#q').focus()}
function drawList(){const d=dei.find(x=>x.id===ld);$('#title').textContent=ld==='all'?T.search:dn(d);
const q=$('#q').value.trim().toLowerCase(),box=$('#items');box.textContent='';
const l=idx.filter(e=>(ld==='all'||e.deity===ld)&&(!q||[e.title,e.kn,toEn(toDv(e.kn)),(dei.find(x=>x.id===e.deity)||{}).kn,(dei.find(x=>x.id===e.deity)||{}).en].join(' ').toLowerCase().includes(q)));
if(!l.length)box.append(el('p','em',(ld!=='all'&&!q)?T.soon:T.none));
[['s',T.shl],['b',T.bg]].forEach(([k,n])=>{const g=l.filter(e=>e.type===k);if(!g.length)return;box.append(el('h2','',n),el('div','orn'));
g.forEach(e=>{const b=el('button','it');b.append(el('i',k==='s'?'ic om':'ic',k==='s'?'ॐ':'✿'),el('span','',ttl(e)),el('i','ch','›'));b.onclick=()=>openS(e);box.append(b)})})}
$('#q').oninput=drawList;
// reader
async function openS(e,v0){try{data=await(await fetch('stotras/'+e.file)).json()}catch(x){alert(T.err);return}
from=view==='reader'?'home':view;cur=e;S.speed=S.sp[e.id]||S.speed;S.rec=[e.id,...S.rec.filter(x=>x!==e.id)].slice(0,8);S.last={id:e.id,v:v0||0};
history.pushState({r:1},'');show('reader');const b=S.bm[e.id];if(v0||b!=null)setTimeout(()=>{const v=b!=null?$('.v[data-i="'+b+'"]'):$$('.v')[v0];if(v){$$('.v.cur').forEach(x=>x.classList.remove('cur'));v.classList.add('cur');jump(v)}},80)}
function jump(v){acc=0;scrollTo({top:v.offsetTop-innerHeight*.33,behavior:play?'auto':'smooth'})}
// looping Om (shlokas) / tanpura (bhajans) and the completion bell
let ac,src,dn_=0,bufs={};function actx(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac}
async function snd(n,loop,vol){actx();bufs[n]=bufs[n]||await ac.decodeAudioData(await(await fetch('audio/'+n+'.mp3')).arrayBuffer());const s=ac.createBufferSource();s.buffer=bufs[n];s.loop=loop;const g=ac.createGain();g.gain.value=vol;s.connect(g);g.connect(ac.destination);return s}
function droneSet(on){const k=++dn_;if(src){src.stop();src=null}if(on)snd('tanpura',true,.55).then(s=>{if(k===dn_){src=s;s.start()}}).catch(()=>{})}
function spk(){const b=$('#spk');if(b){b.textContent=S.snd?'🔊':'🔇';b.setAttribute('aria-pressed',!!S.snd)}}
addEventListener('click',()=>{if(S.snd)actx()},true);document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
function done(){if(!S.snd)return;snd('bell',false,.55).then(s=>s.start()).catch(()=>{});navigator.vibrate&&navigator.vibrate(200)}

function drawV(){if(!data)return;$('#title').textContent=ttl(cur);const box=$('#verses');box.textContent='';
body(box);$$('.src').forEach(x=>x.remove());if(data.src){const p=el('p','src');p.append(T.srcL+' '+data.src+' ');if(data.srcurl){const a=el('a','','kn.wikisource.org');a.href=data.srcurl;a.target='_blank';a.rel='noopener';p.append(a)}$('#reader').append(p)}}
const PM=/(॥|\|\||।|\|)\s*(ಪ|प)\s*(॥|\|\||।|\||$)/m,NM=/(?:॥|\|\|)\s*([೦-೯०-९0-9]+)\s*(?:॥|\|\|)\s*$/;
const isH=(x,one)=>{x=x.trim();return x.length<60&&!/[।|]$/.test(x.replace(/(॥|\|\|)$/,''))&&(/^[॥|\s]*(ಅಥ|ಇತಿ|अथ|इति)\s/.test(x)||/^(॥|\|\|)[^।॥|0-9೦-೯०-९]+(॥|\|\|)$/.test(x)||(one&&x.length<36&&!/[॥|।]/.test(x)))};
function body(box){const bh=cur.type==='b',pv=bh&&data.verses.find(v=>PM.test(v.t));
const add=(v,lab,cls)=>{const d=el('div','v'+(cls||'')),p=el('p','t'),lg=v.l!==undefined?v.l:data.lang;if(lab)d.append(el('span','lab',cv(lab==='ಪ'?'ಪ ಪಲ್ಲವಿ':'ಚರಣ '+lab)));
const L=v.t.split('\n');L.forEach((x,k)=>{p.append(el(v.h||(!bh&&isH(x,L.length===1))?'b':'span','',conv(x,lg)));if(k<L.length-1)p.append('\n')});
if(v.r>1)p.append(el('span','rp',' (x'+v.r+')'));d.append(p);if(S.meaning&&v.m)d.append(el('p','m',v.m));
d.onclick=()=>{const all=$$('.v'),i=all.indexOf(d);if(play&&!document.body.classList.contains('zen')){document.body.classList.add('zen')}else if(play){document.body.classList.remove('zen');return}
if(S.focus&&d.classList.contains('cur')){step(1);return}all.forEach(x=>x.classList.remove('cur'));d.classList.add('cur');jump(d)};
const vi=data.verses.indexOf(v);if(cls!==' rep'&&!v.h){d.dataset.i=vi;const m=el('button','bm'+(S.bm[cur.id]===vi?' sv':''));m.setAttribute('aria-label','bookmark');m.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
m.onclick=e=>{e.stopPropagation();const on=S.bm[cur.id]!==vi;$$('.bm').forEach(x=>x.classList.remove('sv'));if(on){S.bm[cur.id]=vi;m.classList.add('sv')}else delete S.bm[cur.id];save()};d.append(m);const w=el('button','bm wa');w.setAttribute('aria-label','share on WhatsApp');w.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7zM9 8c0 4 3 7 7 7"/></svg>';
w.onclick=e=>{e.stopPropagation();window.open('https://wa.me/?text='+encodeURIComponent('🙏 *'+cv(cur.kn)+'*\n\n'+conv(v.t,lg)+'\n\n— ಭಕ್ತಿ'),'_blank')};d.append(w)}box.append(d)};
if(pv){const pin=el('div','pin');pin.style.top=$('header').offsetHeight+'px';pin.append(el('span','lab',cv('ಪ')),el('p','',conv(pv.t,data.lang)));box.append(pin)}
const dd=dei.find(x=>x.id===cur.deity);if(dd){const h=el('div','info'),im=el('img'),s=el('span');im.src='images/'+dd.id+'.jpg';im.alt='';im.onerror=()=>im.remove();s.append(el('b','',cv(cur.kn)),el('small','',dn(dd)));h.append(im,s);box.prepend(h)}
data.verses.forEach(v=>{const n=bh&&v.t.match(NM);add(v,v===pv?'ಪ':n?n[1]:'');if(pv&&S.rpt&&v!==pv)add(pv,'ಪ',' rep')});
if(S.focus){const f=$('.v');if(f)f.classList.add('cur')}
const act=el('div','acts');if(String(cur.id).startsWith('pl:'))return box.append(act);
if(data.unproofread||cur.unproofread)act.append(el('span','tag','unproofread'));
const rep=el('a','pill',cv('ತಪ್ಪು ತಿಳಿಸಿ'));rep.href='mailto:supermania.gamez@gmail.com?subject='+encodeURIComponent('Bhakthi mistake: '+cur.id)+'&body='+encodeURIComponent('Text id: '+cur.id+'\nTitle: '+cur.kn+'\nFile: '+cur.file+'\n\nMistake:\n');
const ad=el('button','pill',cv('＋ ಪೂಜೆಗೆ ಸೇರಿಸಿ'));ad.onclick=()=>{const k=S.pl.length>1?+prompt(S.pl.map((p,i)=>(i+1)+'. '+p.n).join('\n'),'1')-1:0;const p=S.pl[k];if(!p)return;p.ids.push(cur.id);save();ad.textContent='✓ '+cv(p.n)};
act.append(ad,rep);box.append(act)}
// A- / A+ on the reading bar
[['A−',-2],['A+',2]].forEach(([n,k])=>{const b=el('button','fz',n);b.onclick=()=>{S.size=Math.max(18,Math.min(44,S.size+k));apply()};$('#ctl').before(b)});
{[['⏮',-1],['⏭',1]].forEach(([n,k])=>{const b=el('button','nx',n);b.setAttribute('aria-label',k<0?'previous verse':'next verse');b.onclick=()=>step(k);k<0?$('#play').before(b):$('#play').after(b)});
{const b=el('button','nx');b.id='spk';b.setAttribute('aria-label','sound');b.onclick=()=>{S.snd=S.snd?0:1;save();actx();droneSet(S.snd);spk()};$('#play').nextSibling.after(b);spk()}
const two=el('div','r2');two.append(...$$('#bar .fz'),seg());const three=el('div','r2');three.innerHTML='<input id="pg" type="range" max="1000" aria-label="position"><small id="tm"></small>';$('#bar').append(two,three);
$('#pg').oninput=e=>scrollTo(0,e.target.value/1000*(document.body.scrollHeight-innerHeight));addEventListener('scroll',()=>{if(view==='reader')prog()},{passive:true})}
// settings rows, focus, pause on touch
let held=0,ht;const rd=$('#reader');rd.addEventListener('touchstart',()=>{clearTimeout(ht);held=1},{passive:true});
['touchend','touchcancel'].forEach(n=>rd.addEventListener(n,e=>{if(!e.touches.length)ht=setTimeout(()=>held=0,2000)}));
const sw2=(k,label)=>{const d=el('div','row rd'),i=el('input');i.type='checkbox';i.id=k;i.onchange=()=>{S[k]=+i.checked;apply();drawV()};d.append(el('b','',label),i);$('#jp').parentNode.before(d)};
sw2('focus','ಒಂದೊಂದೇ ಶ್ಲೋಕ');sw2('rpt','ಪಲ್ಲವಿ ಪುನರಾವರ್ತನೆ');
function fx(){$('#focus').checked=!!S.focus;$('#rpt').checked=!!S.rpt;document.body.classList.toggle('focus',view==='reader'&&!!S.focus);if(String(cur&&cur.id).startsWith('pl:'))$('#hrt').hidden=true;else $('#hrt').hidden=false}
// pooja playlists
async function openP(p){const es=p.ids.map(id=>idx.find(e=>e.id===id)).filter(Boolean);if(!es.length)return;const vs=[];
try{for(const e of es){const d=await(await fetch('stotras/'+e.file)).json();vs.push({t:e.kn,l:'kn',h:1},...d.verses.map(v=>({...v,l:d.lang||null})))}}catch(x){alert(T.err);return}
from=view;data={verses:vs};cur={id:'pl:'+p.n,kn:p.n,type:'s'};history.pushState({r:1},'');show('reader')}
function drawPl(b){b.append(el('h2','',cv('ಪೂಜೆ ಪಟ್ಟಿಗಳು')),el('div','orn'));const re=()=>{save();drawFav()};
S.pl.forEach((p,k)=>{const c=el('div','card'),go=el('button','pill','▶ '+cv(p.n));go.onclick=()=>openP(p);c.append(go);
p.ids.forEach((id,i)=>{const e=idx.find(x=>x.id===id);if(!e)return;const r=el('div','plr'),u=el('button','','↑'),x=el('button','','✕');u.onclick=()=>{if(i){p.ids.splice(i-1,0,...p.ids.splice(i,1));re()}};x.onclick=()=>{p.ids.splice(i,1);re()};r.append(el('span','',ttl(e)),u,x);c.append(r)});
if(!p.ids.length)c.append(el('p','em',cv('ಪಠ್ಯದ ಕೆಳಗಿನ ＋ ಒತ್ತಿ ಸೇರಿಸಿ')));b.append(c)});
const n=el('button','pill',cv('＋ ಹೊಸ ಪಟ್ಟಿ'));n.onclick=()=>{const v=(prompt(cv('ಪಟ್ಟಿಯ ಹೆಸರು'))||'').trim();if(v){S.pl.push({n:v,ids:[]});re()}};b.append(n)}
// deity of the day (Sunday first) and upcoming festivals
const WD=['navagraha','eshwara','ganesha','vishnu','raghavendra','lakshmi','anjaneya'];
function today(){$('#hx')&&$('#hx').remove();const x=el('div');x.id='hx';$('#grid').before(x);x.append(seg());const d=dei.find(q=>q.id===WD[new Date().getDay()]);
if(d){const b=el('button','dod'),im=el('img'),t=el('span');im.src='images/'+d.id+'.jpg';im.alt='';im.onerror=()=>im.remove();t.append(el('b','',dn(d)),el('small','',cv('ಸ್ತೋತ್ರಗಳು ಮತ್ತು ಭಕ್ತಿಗೀತೆಗಳು')),el('em','',cv('ಮುಂದುವರಿಸಿ')));b.append(im,t);b.onclick=()=>openL(d.id);x.append(b)}
const f=el('div');x.append(f,el('h2','',cv('ದೇವರು ಮತ್ತು ಸೇವೆಗಳು')));upcoming(f)}
async function upcoming(box){await loadAll();const now=new Date();now.setHours(0,0,0,0);const l=[];
for(let m=1;m<=12&&l.length<5;m++){if(new Date(2027,m,0)<now)continue;const D=await getM(m);if(!D)break;const E=evs(m,D.days);Object.keys(E).map(Number).sort((p,q)=>p-q).forEach(d=>{const dt=new Date(2027,m-1,d);if(dt>=now&&l.length<5)l.push({m,d,dt,t:E[d].join(', ')})})}
if(!l.length)return;const c=el('div','fest');l.forEach(x=>{const n=Math.round((x.dt-now)/864e5),r=el('button','fc');r.append(el('em','',cv(x.d+' '+CN.m[x.m-1])),el('b','',cv(x.t)),el('small','',cv(n===0?'ಇಂದು':n===1?'ನಾಳೆ':n+' ದಿನಗಳ ನಂತರ')));r.onclick=()=>{calM=x.m;calDay=null;history.pushState({l:1},'');show('cal')};c.append(r)});box.append(el('h2','',cv('ಮುಂಬರುವ ಹಬ್ಬಗಳು / ಏಕಾದಶಿ')),c)}
// save everything for offline use
const ob=el('button','wide','Download all for offline'),or=el('div','row');or.append(ob);$('#abt').parentNode.before(or);
ob.onclick=async()=>{if(!window.caches)return;const c=await caches.open('bhakthi-data'),m=[...Array(12)].map((_,i)=>'calendar/panchanga/2027-'+String(i+1).padStart(2,'0')+'.json');
const must=['stotras/index.json',...idx.map(e=>'stotras/'+e.file),...m,'calendar/sankramana/2027.json','calendar/rajadinagalu/2027.json'],opt=[...dei.map(d=>'images/'+d.id+'.jpg'),...DEIM.map(d=>'images/'+d+'.jpg'),'assets/arch.png','audio/tanpura.mp3','audio/bell.mp3'];
let n=0,bad=0;const all=[...must,...opt];for(const u of all){try{await c.add(u)}catch(x){if(must.includes(u))bad++}ob.textContent=++n+' / '+all.length}ob.textContent=bad?bad+' failed, tap to retry':'Saved for offline ✓'};
function prog(){const m=document.body.scrollHeight-innerHeight,y=Math.max(0,Math.min(scrollY,m)),f=s=>{s=Math.round(s/(S.speed*.4));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};$('#pg').value=m>0?y/m*1000:0;$('#tm').textContent=f(y)+' / '+f(Math.max(0,m));
const p=$('.pin'),v=$('#verses .v');if(p&&v){const q=$$('.v').find(x=>x.querySelector('.lab'));p.classList.toggle('on',!!q&&q.getBoundingClientRect().bottom<60)}}
function seg(){const d=el('div','seg');[['kn','ಕನ್ನಡ'],['sa','देवनागरी'],['en','EN']].forEach(([k,n])=>{const b=el('button',S.script===k?'sel':'',n);b.onclick=()=>{$('[data-s="'+k+'"]').click();$$('.seg button').forEach(x=>x.classList.toggle('sel',x.textContent===n));if(view==='home')drawHome()};d.append(b)});return d}
function mark(){const e=document.elementFromPoint(innerWidth/2,innerHeight*.4),v=e&&e.closest('.v');
if(v&&!v.classList.contains('cur')){$$('.v.cur').forEach(x=>x.classList.remove('cur'));v.classList.add('cur');if(cur){S.last={id:cur.id,v:$$('.v').indexOf(v)};save()}}}
function tick(t){if(!play)return;if(held){last=t;requestAnimationFrame(tick);return}acc+=S.speed*.4*(t-last)/1000;last=t;const px=Math.floor(acc);if(px){scrollBy(0,px);acc-=px}$('#verses').style.transform='translate3d(0,'+-acc+'px,0)';
if(innerHeight+scrollY>=document.body.scrollHeight-2){setPlay(0);done();return}if(t-mt>200){mt=t;mark()}requestAnimationFrame(tick)}
let mt=0;function setPlay(on){play=on;if(on)actx();else $('#verses').style.transform='';document.body.classList.toggle('zen',!!on&&view==='reader');wl();$('#play').textContent=on?T.pause:T.play;$('#play').classList.toggle('on',!!on);if(on){last=performance.now();requestAnimationFrame(tick)}}
$('#play').onclick=()=>setPlay(+!play);
function step(d){const vs=$$('.v');let i=vs.findIndex(v=>v.classList.contains('cur'));if(i<0)i=0;else i=Math.max(0,Math.min(vs.length-1,i+d));
vs.forEach(v=>v.classList.remove('cur'));vs[i].classList.add('cur');if(cur){S.last={id:cur.id,v:i};save()}scrollTo({top:vs[i].offsetTop-130,behavior:'smooth'})}

let lock=null;async function wl(){try{if(lock){await lock.release();lock=null}if(view==='reader'&&play&&S.wake&&navigator.wakeLock)lock=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wl()});
// favourites
function row(e,fav){const b=el('button','it');b.append(el('i','ic',fav?'♥︎':(e.type==='s'?'ॐ':'✿')),el('span','',ttl(e)),el('i','ch','›'));b.onclick=()=>openS(e);return b}
function drawFav(){const b=$('#fav');b.textContent='';const find=id=>idx.find(e=>e.id===id);
drawPl(b);b.append(el('h2','',T.lastRead),el('div','orn'));const L0=S.last&&find(S.last.id);
if(L0){const c=el('div','card');const dd=dei.find(x=>x.id===L0.deity);c.append(el('b','',ttl(L0)),el('small','',(L0.type==='s'?T.shl:T.bg)+' • '+(dd?dn(dd):'')),el('small','',T.verse+' '+((S.last.v||0)+1)));
const r=el('button','pill',T.resume);r.onclick=()=>openS(L0,S.last.v);c.append(r);b.append(c)}else b.append(el('p','em',T.empty));
S.rec.filter(id=>!L0||id!==L0.id).map(find).filter(Boolean).slice(0,5).forEach(e=>b.append(row(e)));
b.append(el('h2','',T.mine),el('div','orn'));const f=S.fav.map(find).filter(Boolean);if(!f.length)b.append(el('p','em',T.empty));f.forEach(e=>b.append(row(e,1)))}
// back button popup
function ask(q,mode){dMode=mode;$('#dq').textContent=q;$('#dlg').hidden=false}
addEventListener('popstate',()=>{if(leaving)return;if(!$('#about').hidden){$('#about').hidden=true;return}if(view==='reader')ask(T.leaveS,'r');else if(view==='cal'&&calDay){calDay=null;render()}else if(view!=='home')show('home');else ask(T.exit,'h')});
$('#stay').onclick=()=>{$('#dlg').hidden=true;history.pushState(dMode==='r'?{r:1}:{g:1},'')};
$('#leave').onclick=()=>{$('#dlg').hidden=true;if(dMode==='r')show(from==='reader'?'home':from);else{leaving=1;history.back()}};
// calendar helpers
const getJ=async p=>{try{return await(await fetch('calendar/'+p)).json()}catch(e){return null}};
const getM=async m=>MC[m]||(MC[m]=await getJ('panchanga/2027-'+String(m).padStart(2,'0')+'.json'));
const wd=(m,d)=>new Date(2027,m-1,d).getDay(),f2=t=>String(t).replace(':','.');
const tn=i=>i===15?'ಹುಣ್ಣಿಮೆ':i===30?'ಅಮಾವಾಸ್ಯೆ':(i<15?'ಶು. ':'ಕೃ. ')+CN.t[(i-1)%15];
const tp=tm=>{const h=+tm.slice(0,2);return h<4||h>=19?'ರಾತ್ರಿ':h<12?'ಬೆಳಿಗ್ಗೆ':h<16?'ಮಧ್ಯಾಹ್ನ':'ಸಾಯಂಕಾಲ'};
const SKN={9:'ಮಕರ ಸಂಕ್ರಾಂತಿ ಪುಣ್ಯಕಾಲ',0:'ಸೌರ ಯುಗಾದಿ',3:'ದಕ್ಷಿಣಾಯನ ಆರಂಭ'};
async function loadAll(){if(!HD)HD=await getJ('rajadinagalu/2027.json')||[];if(!SK)SK=await getJ('sankramana/2027.json')||[]}
const evs=(m,days)=>{const o={};const add=(d,t)=>(o[d]=o[d]||[]).push(t);
(HD||[]).filter(x=>+x.dt.slice(5,7)===m).forEach(x=>add(+x.dt.slice(8),x.kn));
(SK||[]).filter(x=>+x.dt.slice(5,7)===m).forEach(x=>add(+x.dt.slice(8),CN.r[x.r]+' ಸಂಕ್ರಮಣ'));
days.forEach(x=>{const t=x.t[0];if(t===11||t===26)add(x.d,'ಏಕಾದಶಿ');else if(t===30)add(x.d,'ಅಮಾವಾಸ್ಯೆ');else if(t===15)add(x.d,'ಹುಣ್ಣಿಮೆ')});return o};
// calendar tab
async function drawCal(){const b=$('#cal');await loadAll();const D=await getM(calM);if(!D){b.textContent=T.err;return}if(calDay)return drawDay(D);
b.textContent='';const st=el('div','strip');CN.m.forEach((n,i)=>{const x=el('button',i+1===calM?'on':'',cv(n)+' 2027');x.onclick=()=>{calM=i+1;drawCal()};st.append(x)});b.append(st);{const on=st.querySelector('.on');if(on)st.scrollLeft=on.offsetLeft-st.clientWidth/2+on.clientWidth/2}
const di=dei.find(x=>x.id===DEIM[calM-1]);const bn=el('div','arch');const im=el('img','dei');im.src='images/'+DEIM[calM-1]+'.jpg';im.alt='';im.onerror=()=>im.remove();const fr=el('img','frame');fr.src='assets/arch.png';fr.alt='';
const first=D.days[0],lastD=D.days[D.days.length-1];const ml=CN.ms[first.ms]===CN.ms[lastD.ms]?CN.ms[first.ms]:CN.ms[first.ms]+' - '+CN.ms[lastD.ms];
bn.append(im,fr);b.append(bn,el('div','cap',cv(CN.m[calM-1])+' 2027 | '+cv(ml)+' | ಶಕ '+(first.sh?1949:1948)));
const g=el('div','grid7');CN.w.forEach(w=>g.append(el('div','wh',cv(w))));for(let i=0;i<first.w;i++)g.append(el('div','cell e'));
const E=evs(calM,D.days);D.days.forEach(x=>{const c=el('button','cell'+(E[x.d]?' fe':''));c.append(el('b','',x.d),el('small','',cv(x.t[0]===15||x.t[0]===30?tn(x.t[0]):(x.t[0]===11||x.t[0]===26?'ಏಕಾದಶಿ':tn(x.t[0])))));if(E[x.d])c.append(el('i','dot'));
c.onclick=()=>{calDay=x;history.pushState({l:1},'');render()};g.append(c)});b.append(g);
b.append(el('h2','',cv(T.hl)),el('div','orn'));const bx=el('div','hlr');const gl=t=>/ಏಕಾದಶಿ/.test(t)?'ॐ':/ಅಮಾವಾಸ್ಯೆ/.test(t)?'☾':/ಹುಣ್ಣಿಮೆ/.test(t)?'○':'✿';Object.keys(E).sort((p,q)=>p-q).forEach(d=>E[d].forEach(t=>{const c=el('div','hc');c.append(el('i','',gl(t)),el('b','',cv(t)),el('small','',d+' '+cv(MSH[calM-1])+' • '+cv(CN.w[wd(calM,d)])));bx.append(c)}));b.append(bx)}
function drawDay(D){const b=$('#cal'),x=calDay;b.textContent='';const m=calM,di=dei.find(q=>q.id===DEIM[m-1]);
const E=evs(m,D.days)[x.d];const c=el('div','card dcard');const l=el('div','dl');l.append(el('span','',cv(CN.w[x.w]+'ವಾರ')),el('b','big',x.d),el('span','',cv(CN.m[m-1])));
const r=el('div','dr');r.append(el('b','',cv((x.ad?'ಅಧಿಕ ':'')+CN.ms[x.ms])),el('span','',cv(tn(x.t[0]))),el('span','',cv('ಕಲಿಯುಗ ವರ್ಷ '+(x.sh?5129:5128))));c.append(l,r);b.append(c);
if(E)b.append(el('div','ban2',cv(E.join(', '))));
const R=[['ಸೂರ್ಯೋದಯ','ಬೆಳಗ್ಗೆ '+f2(x.sr)],['ಸೂರ್ಯಾಸ್ತ','ಸಾಯಂಕಾಲ '+f2(x.ss)],['ಶಕ ಸಂವತ್','ಶ್ರೀ ಶಾಲಿವಾಹನ ಶಕೆ '+(x.sh?1949:1948)+', '+(x.sh?'ಪ್ಲವಂಗ':'ಪರಾಭವ')+' ನಾಮ ಸಂವತ್ಸರ'],['ಅಯನ',x.ay?'ದಕ್ಷಿಣಾಯನ':'ಉತ್ತರಾಯಣ'],['ಋತು','ಸೌರ '+CN.ru[x.ru]+' ಋತು'],['ಮಾಸ',(x.ad?'ಅಧಿಕ ':'')+CN.ms[x.ms]],['ಪಕ್ಷ',x.t[0]<=15?'ಶುಕ್ಲ':'ಕೃಷ್ಣ'],['ತಿಥಿ',(x.t[0]===15?'ಹುಣ್ಣಿಮೆ':x.t[0]===30?'ಅಮಾವಾಸ್ಯೆ':CN.t[(x.t[0]-1)%15])+' '+x.t[1]+' ವರೆಗೆ'],['ದಿನ',CN.w[x.w]+'ವಾರ'],['ನಕ್ಷತ್ರ',CN.n[x.n[0]]+' '+x.n[1]+' ವರೆಗೆ'],['ಯೋಗ',CN.y[x.y[0]]+' '+x.y[1]+' ವರೆಗೆ'],['ಪ್ರಥಮ ಕರಣ',CN.k[x.k[0]]+' '+x.k[1]+' ವರೆಗೆ'],['ದ್ವಿತೀಯ ಕರಣ',CN.k[x.k2[0]]+' '+x.k2[1]+' ವರೆಗೆ'],['ಚಂದ್ರ ರಾಶಿ',CN.r[x.r]+(x.rc?' → '+CN.r[x.rc[0]]+' '+x.rc[1]:'')]];
R.forEach(([k,v])=>{const q=el('div','kv');q.append(el('b','',cv(k)),el('span','',cv(v)));b.append(q)});
const nv=el('div','nav2');const pv=el('button','pill','‹ '+cv('ಹಿಂದಿನ ದಿನ')),nx=el('button','pill',cv('ಮುಂದಿನ ದಿನ')+' ›');
const go=async d=>{let i=D.days.indexOf(x)+d;if(i<0&&m>1){calM--;const P=await getM(calM);calDay=P.days[P.days.length-1]}else if(i>=D.days.length&&m<12){calM++;calDay=(await getM(calM)).days[0]}else if(i>=0&&i<D.days.length)calDay=D.days[i];drawCal()};
pv.onclick=()=>go(-1);nx.onclick=()=>go(1);nv.append(pv,nx);b.append(nv)}
// panchanga tab
async function drawPan(){const b=$('#pan');await loadAll();b.textContent='';const pl=el('div','pills');[['p',T.pan],['s',T.sank],['h',T.hol]].forEach(([k,n])=>{const x=el('button',k===panT?'on':'',cv(n));x.onclick=()=>{panT=k;drawPan()};pl.append(x)});b.append(pl);
if(panT==='p'){const sel=el('select');sel.id='pm';CN.m.forEach((n,i)=>sel.add(new Option(cv(n)+' 2027',i+1)));sel.value=panM;sel.onchange=()=>{panM=+sel.value;drawPan()};b.append(sel);
const D=await getM(panM);if(!D){b.append(el('p','em',T.err));return}
D.days.forEach(x=>{const c=el('div','dc');c.append((()=>{const q=el('div','bd');q.append(el('b','',x.d),el('small','',cv(CN.w[x.w])));return q})());const g=el('div','dg');
[['ತಿಥಿ',tn(x.t[0])+' '+x.t[1]],['ನಕ್ಷತ್ರ',CN.n[x.n[0]]+' '+x.n[1]],['ಯೋಗ',CN.y[x.y[0]]+' '+x.y[1]],['ಕರಣ',CN.k[x.k[0]]+' '+x.k[1]],['ಚಂದ್ರ ರಾಶಿ',CN.r[x.r]]].forEach(([k,v])=>{const q=el('div');q.append(el('small','',cv(k)),el('span','',cv(v)));g.append(q)});c.append(g);
c.onclick=()=>{calM=panM;calDay=x;history.pushState({l:1},'');show('cal')};b.append(c)})}
else if(panT==='s'){SK.forEach(x=>{const c=el('div','rc');const mo=+x.dt.slice(5,7),d=+x.dt.slice(8);c.append(el('div','gb',cv(d+' '+MSH[mo-1])),(()=>{const q=el('div','tx');q.append(el('b','',cv(CN.r[x.r]+' ಸಂಕ್ರಮಣ')));if(SKN[x.r]!==undefined)q.append(el('small','',cv(SKN[x.r])));return q})(),(()=>{const q=el('div','rt');q.append(el('span','pl',cv(tp(x.tm)+' '+x.tm)),el('small','',cv(CN.w[wd(mo,d)]+'ವಾರ')));return q})());b.append(c)})}
else{let pm=0;HD.forEach(x=>{const mo=+x.dt.slice(5,7),d=+x.dt.slice(8);if(mo!==pm){pm=mo;b.append(el('h3','',cv(CN.m[mo-1])))}
const c=el('div','rc');c.append(el('div','gb',cv(d+' '+MSH[mo-1])),(()=>{const q=el('div','tx');q.append(el('b','',cv(x.kn)));return q})(),(()=>{const q=el('div','rt');q.append(el('span','pl',cv(CN.w[wd(mo,d)]+'ವಾರ')));return q})());b.append(c)})}}

const AB=[['ಭಕ್ತಿ','ಸ್ತೋತ್ರ, ಭಜನೆ, ಶ್ಲೋಕ ಮತ್ತು ಪಂಚಾಂಗದ ಆಪ್. ಸೂಪರ್‌ಮೇನಿಯಾ ಆಪ್ಸ್ (Supermania Apps) ನಿಂದ ಭಕ್ತಿಯಿಂದ ರಚಿಸಲಾಗಿದೆ.'],
['ಕೃತಜ್ಞತೆ',['ಭಜನೆಗಳು: ಶ್ರೀ ಗಾಯತ್ರೀ ದೇವಸ್ಥಾನ, ಪಿಲಿಂಗಾಲು, ಕಡಬೆಟ್ಟು ಇವರ ಭಜನಾ ಪುಸ್ತಕ (2018).','ಸ್ತೋತ್ರ ಮತ್ತು ಶ್ಲೋಕಗಳು: ಪರಂಪರೆಯಿಂದ ಬಂದ ಸಾರ್ವಜನಿಕ ಕೃತಿಗಳು. ವಿಕಿಸೋರ್ಸ್ (CC BY-SA 4.0) ನಿಂದ ತಂದ ಪಠ್ಯಗಳ ಕೆಳಗೆ ಮೂಲವನ್ನು ತೋರಿಸಲಾಗುತ್ತದೆ.','ಪಂಚಾಂಗ: ಬೆಂಗಳೂರಿಗೆ ಖಗೋಳ ಲೆಕ್ಕಾಚಾರದಿಂದ ತಯಾರಿಸಲಾಗಿದೆ (ಲಾಹಿರಿ ಅಯನಾಂಶ).','ರಜಾದಿನಗಳು: ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಸಾರ್ವತ್ರಿಕ ರಜೆಗಳ ಪಟ್ಟಿ.']],
['ಗಮನಿಸಿ','ಹಬ್ಬ ಮತ್ತು ವ್ರತಗಳ ದಿನಾಂಕಗಳಿಗೆ ನಿಮ್ಮ ಮನೆಯ ಪಂಚಾಂಗವನ್ನೂ ನೋಡಿ. ಪಠ್ಯದಲ್ಲಿ ತಪ್ಪು ಕಂಡರೆ ದಯವಿಟ್ಟು ತಿಳಿಸಿ.'],['ಸಂಪರ್ಕ','mail']];
function openAbout(){const b=$('#abody');b.textContent='';AB.forEach(([h,c],i)=>{b.append(el(i?'h2':'h2','',h));
if(Array.isArray(c)){const u=el('ul');c.forEach(x=>u.append(el('li','',x)));b.append(u)}
else if(c==='mail'){const p=el('p');const a=el('a','','supermania.gamez@gmail.com');a.href='mailto:supermania.gamez@gmail.com?subject=Bhakthi';p.append(a);b.append(p)}
else b.append(el('p','',c))});$('#menu').hidden=true;history.pushState({a:1},'');$('#about').hidden=false}
$('#abt').onclick=openAbout;$('#abc').onclick=()=>history.back();
let sw=null;const swipe=(id,fn)=>{const n=$(id);n.addEventListener('touchstart',e=>{const t=e.changedTouches[0];sw={x:t.clientX,y:t.clientY,s:!!e.target.closest('.strip,.tw')}},{passive:true});
n.addEventListener('touchend',e=>{if(!sw||sw.s)return;const t=e.changedTouches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y;sw=null;if(Math.abs(dx)>60&&Math.abs(dy)<50)fn(dx<0?1:-1)},{passive:true})};
swipe('#cal',d=>{if(calDay){const b=$$('#cal .nav2 button')[d>0?1:0];if(b)b.click()}else{calM=Math.max(1,Math.min(12,calM+d));drawCal()}});
swipe('#pan',d=>{if(panT==='p'){panM=Math.max(1,Math.min(12,panM+d));drawPan()}});
// start
history.replaceState({h:1},'');history.pushState({g:1},'');
fetch('stotras/index.json').then(r=>r.json()).then(j=>{idx=j.stotras;dei=j.deities;render()}).catch(()=>{$('#grid').textContent=T.err});
apply();show('home');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});
})();
