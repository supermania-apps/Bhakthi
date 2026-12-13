(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let S={script:'kn',size:26,lh:1.9,bold:0,wake:1,speed:30,meaning:0,fav:[],sp:{},jt:108,jc:{},rec:[],th:'0'};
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
const ttl=e=>S.script==='kn'?e.kn:S.script==='en'?(e.title||toEn(toDv(e.kn))):conv(e.kn,'kn');
const T={script:'ಲಿಪಿ / ಅನುವಾದ',mean:'ಅರ್ಥ',showM:'ಅರ್ಥ ತೋರಿಸಿ',hideM:'ಅರ್ಥ ಮರೆಮಾಡಿ',speed:'ವೇಗ',size:'ಅಕ್ಷರ ಗಾತ್ರ',lh:'ಸಾಲು ಅಂತರ',bold:'ದಪ್ಪ ಅಕ್ಷರ',wake:'ಪರದೆ ಆನ್ ಇರಲಿ',fav:'ಮೆಚ್ಚಿನದು',add:'ಸೇರಿಸಿ',del:'ತೆಗೆಯಿರಿ',back:'ಹಿಂದೆ',prev:'ಹಿಂದಿನ ಪದ್ಯ',next:'ಮುಂದಿನ ಪದ್ಯ',play:'ಪ್ರಾರಂಭ',pause:'ನಿಲ್ಲಿಸಿ',search:'ಹುಡುಕಿ',favs:'ಮೆಚ್ಚಿನವು',stay:'ಇಲ್ಲ',leave:'ಹೌದು',leaveS:'ಈ ಸ್ತೋತ್ರದಿಂದ ಹೊರಬರಬೇಕೇ?',exit:'ಆಪ್ ಮುಚ್ಚಬೇಕೇ?',none:'ಯಾವುದೂ ಸಿಗಲಿಲ್ಲ',err:'ತೆರೆಯಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.',kn:'ಕನ್ನಡ',sa:'देवनागरी',en:'English',ta:'தமிழ்',te:'తెలుగు',ml:'മലയാളം',share:'ಹಂಚಿಕೊಳ್ಳಿ',shtxt:'ಭಕ್ತಿ — ಸ್ತೋತ್ರ, ಭಜನೆ ಮತ್ತು ಶ್ಲೋಕಗಳ ಆಪ್',copied:'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',shl:'ಶ್ಲೋಕಗಳು',bg:'ಭಕ್ತಿಗೀತೆಗಳು',inst:'ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',ihelp:'ಬ್ರೌಸರ್ ಮೆನು ತೆರೆದು "Add to Home screen" ಆಯ್ಕೆ ಮಾಡಿ',rec:'ಇತ್ತೀಚಿನವು',soon:'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ',th:'ಓದುವ ಥೀಮ್',th0:'ಸಾಮಾನ್ಯ',ths:'ಸೆಪಿಯಾ',thd:'ರಾತ್ರಿ',jt:'ಜಪ ಗುರಿ',jp:'ಜಪ',jdone:'ಜಪ ಪೂರ್ಣ',jr:'ಮರುಹೊಂದಿಸಿ',spm:'ವೇಗ −',spp:'ವೇಗ +'};
const L={'l-script':'script','l-mean':'mean','l-speed':'speed','l-size':'size','l-lh':'lh','l-bold':'bold','l-wake':'wake','l-fav':'fav','l-th':'th','l-jt':'jt',jr:'jr',spm:'spm',spp:'spp',back:'back',prev:'prev',next:'next',stay:'stay',leave:'leave'};
Object.entries(L).forEach(([i,k])=>$('#'+i).textContent=T[k]);$$('[data-s]').forEach(b=>b.textContent=T[b.dataset.s]);$('#q').placeholder=T.search;$$('[data-t]').forEach(b=>b.textContent=T['th'+b.dataset.t]);[1,3,11,21,108].forEach(n=>$('#jt').add(new Option(n,n)));
let view='home',ld='all',dei=[],idx=[],cur=null,data=null,play=0,last=0,acc=0,inR=0,leaving=0,dMode='';
// settings
function apply(){const r=document.documentElement.style;r.setProperty('--fs',S.size+'px');r.setProperty('--lh',S.lh);
document.body.classList.toggle('b',!!S.bold);
$$('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===S.script));
$('#mean').classList.toggle('on',!!S.meaning);$('#mean').textContent=S.meaning?T.hideM:T.showM;
$('#speed').value=S.speed;$('#size').value=S.size;$('#lh').value=S.lh;$('#bold').checked=!!S.bold;$('#wake').checked=!!S.wake;
$('#fav').textContent=cur&&S.fav.includes(cur.id)?T.del:T.add;$$('.rd').forEach(e=>e.hidden=!inR);$$('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===S.th));document.body.classList.remove('r-s','r-d');if(inR&&S.th!=='0')document.body.classList.add('r-'+S.th);$('#jt').value=S.jt;if(cur){const n=S.jc[cur.id]||0;$('#jp').textContent=n>=S.jt?T.jdone:T.jp+' '+n+' / '+S.jt}save()}
$$('[data-s]').forEach(b=>b.onclick=()=>{S.script=b.dataset.s;apply();render()});
$('#mean').onclick=()=>{S.meaning=+!S.meaning;apply();drawV()};
$('#speed').oninput=e=>{S.speed=+e.target.value;if(cur)S.sp[cur.id]=S.speed;apply()};
$('#size').oninput=e=>{S.size=+e.target.value;apply()};$('#lh').oninput=e=>{S.lh=+e.target.value;apply()};
$('#bold').onchange=e=>{S.bold=+e.target.checked;apply()};
$('#wake').onchange=e=>{S.wake=+e.target.checked;apply();wl()};
$('#fav').onclick=()=>{const i=S.fav.indexOf(cur.id);i<0?S.fav.push(cur.id):S.fav.splice(i,1);apply()};
$('#more').onclick=e=>{e.stopPropagation();$('#menu').hidden=!$('#menu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').hidden=true});
// home, list
const dn=d=>S.script==='en'?d.en:conv(d.kn,'kn');
function show(v){view=v;inR=v==='reader';$('#home').hidden=v!=='home';$('#cal').hidden=v!=='cal';$('#list').hidden=v!=='list';$('#reader').hidden=!inR;$('#bar').hidden=!inR;$('#back').hidden=v==='home';
document.body.classList.toggle('home',v==='home');if(v!=='reader'){setPlay(0);cur=null;data=null}scrollTo(0,0);apply();render();wl()}
function render(){if(view==='home')drawHome();else if(view==='list')drawList();else if(view==='cal')drawCal();else drawV()}
function tile(label,img,fn){const b=document.createElement('button');b.className='tile';if(img){const i=document.createElement('img');i.src=img;i.alt='';i.onerror=()=>i.remove();b.append(i)}
const s=document.createElement('span');s.textContent=label;b.append(s);b.onclick=fn;return b}
function drawHome(){$('#title').textContent='';$('#calb').textContent=conv('ಪಂಚಾಂಗ','kn');const g=$('#grid');g.textContent='';
$('#favb').hidden=!S.fav.length;$('#recb').hidden=!S.rec.length;
dei.forEach(d=>g.append(tile(dn(d),'images/'+d.id+'.jpg',()=>openL(d.id))))}
function openL(d){ld=d;$('#q').value='';history.pushState({l:1},'');show('list');if(d==='all')$('#q').focus()}
function drawList(){const d=dei.find(x=>x.id===ld);$('#title').textContent=ld==='all'?T.search:ld==='fav'?T.favs:ld==='rec'?T.rec:dn(d);
const q=$('#q').value.trim().toLowerCase(),box=$('#items');box.textContent='';
const l=idx.filter(e=>(ld==='all'||(ld==='fav'?S.fav.includes(e.id):ld==='rec'?S.rec.includes(e.id):e.deity===ld))&&(!q||[e.title,e.kn,toEn(toDv(e.kn)),(dei.find(x=>x.id===e.deity)||{}).kn,(dei.find(x=>x.id===e.deity)||{}).en].join(' ').toLowerCase().includes(q)));
if(!l.length){const p=document.createElement('p');p.className='em';p.textContent=(ld!=='all'&&ld!=='fav'&&ld!=='rec'&&!q)?T.soon:T.none;box.append(p)}
[['s',T.shl],['b',T.bg]].forEach(([k,n])=>{const g=l.filter(e=>e.type===k);if(!g.length)return;const h=document.createElement('h2');h.textContent=n;box.append(h);
g.forEach(e=>{const b=document.createElement('button');b.className='it';b.textContent=ttl(e);b.onclick=()=>openS(e);box.append(b)})})}
$('#q').oninput=drawList;
// reader
async function openS(e){try{const r=await fetch('stotras/'+e.file);data=await r.json()}catch(x){alert(T.err);return}
cur=e;S.speed=S.sp[e.id]||S.speed;S.rec=[e.id,...S.rec.filter(x=>x!==e.id)].slice(0,5);history.pushState({r:1},'');show('reader')}
function drawV(){if(!data)return;$('#title').textContent=ttl(cur);const box=$('#verses');box.textContent='';
data.verses.forEach(v=>{const d=document.createElement('div');d.className='v';const p=document.createElement('p');p.className='t';p.textContent=conv(v.t,data.lang);
if(v.r>1){const s=document.createElement('span');s.className='rp';s.textContent=' (x'+v.r+')';p.append(s)}d.append(p);
if(S.meaning&&v.m){const m=document.createElement('p');m.className='m';m.textContent=v.m;d.append(m)}
d.onclick=()=>{$$('.v.cur').forEach(x=>x.classList.remove('cur'));d.classList.add('cur')};box.append(d)})}
function closeR(){show('list')}
// auto-scroll and verse stepping
function mark(){const el=document.elementFromPoint(innerWidth/2,innerHeight*.4),v=el&&el.closest('.v');
if(v&&!v.classList.contains('cur')){$$('.v.cur').forEach(x=>x.classList.remove('cur'));v.classList.add('cur')}}
function tick(t){if(!play)return;acc+=S.speed*(t-last)/1000;last=t;const px=Math.floor(acc);if(px){scrollBy(0,px);acc-=px}
if(innerHeight+scrollY>=document.body.scrollHeight-2)setPlay(0);mark();requestAnimationFrame(tick)}
function setPlay(on){play=on;$('#play').textContent=on?T.pause:T.play;$('#play').classList.toggle('on',!!on);if(on){last=performance.now();requestAnimationFrame(tick)}}
$('#play').onclick=()=>setPlay(+!play);
function step(d){const vs=$$('.v');let i=vs.findIndex(v=>v.classList.contains('cur'));if(i<0)i=0;else i=Math.max(0,Math.min(vs.length-1,i+d));
vs.forEach(v=>v.classList.remove('cur'));vs[i].classList.add('cur');scrollTo({top:vs[i].offsetTop-innerHeight*.25,behavior:'smooth'})}
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
// keep screen awake
let lock=null;async function wl(){try{if(lock){await lock.release();lock=null}if(inR&&S.wake&&navigator.wakeLock)lock=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wl()});
// back button popup
function ask(q,mode){dMode=mode;$('#dq').textContent=q;$('#dlg').hidden=false}
$('#back').onclick=()=>history.back();
addEventListener('popstate',()=>{if(leaving)return;if(view==='reader')ask(T.leaveS,'r');else if(view==='list'||view==='cal')show('home');else ask(T.exit,'h')});
$('#stay').onclick=()=>{$('#dlg').hidden=true;history.pushState(dMode==='r'?{r:1}:{g:1},'')};
$('#leave').onclick=()=>{$('#dlg').hidden=true;if(dMode==='r')closeR();else{leaving=1;history.back()}};
const CN={t:'ಪ್ರತಿಪದೆ ದ್ವಿತೀಯ ತೃತೀಯ ಚತುರ್ಥಿ ಪಂಚಮಿ ಷಷ್ಠಿ ಸಪ್ತಮಿ ಅಷ್ಟಮಿ ನವಮಿ ದಶಮಿ ಏಕಾದಶಿ ದ್ವಾದಶಿ ತ್ರಯೋದಶಿ ಚತುರ್ದಶಿ'.split(' '),
n:'ಅಶ್ವಿನಿ ಭರಣಿ ಕೃತ್ತಿಕಾ ರೋಹಿಣಿ ಮೃಗಶಿರಾ ಆರ್ದ್ರಾ ಪುನರ್ವಸು ಪುಷ್ಯ ಆಶ್ಲೇಷಾ ಮಘಾ ಪೂರ್ವಫಲ್ಗುಣಿ ಉತ್ತರಫಲ್ಗುಣಿ ಹಸ್ತ ಚಿತ್ರಾ ಸ್ವಾತಿ ವಿಶಾಖಾ ಅನುರಾಧಾ ಜ್ಯೇಷ್ಠಾ ಮೂಲಾ ಪೂರ್ವಾಷಾಢಾ ಉತ್ತರಾಷಾಢಾ ಶ್ರವಣ ಧನಿಷ್ಠಾ ಶತಭಿಷಾ ಪೂರ್ವಾಭಾದ್ರ ಉತ್ತರಾಭಾದ್ರ ರೇವತಿ'.split(' '),
y:'ವಿಷ್ಕಂಭ ಪ್ರೀತಿ ಆಯುಷ್ಮಾನ್ ಸೌಭಾಗ್ಯ ಶೋಭನ ಅತಿಗಂಡ ಸುಕರ್ಮ ಧೃತಿ ಶೂಲ ಗಂಡ ವೃದ್ಧಿ ಧ್ರುವ ವ್ಯಾಘಾತ ಹರ್ಷಣ ವಜ್ರ ಸಿದ್ಧಿ ವ್ಯತೀಪಾತ ವರೀಯಾನ್ ಪರಿಘ ಶಿವ ಸಿದ್ಧ ಸಾಧ್ಯ ಶುಭ ಶುಕ್ಲ ಬ್ರಹ್ಮ ಐಂದ್ರ ವೈಧೃತಿ'.split(' '),
k:'ಬವ ಬಾಲವ ಕೌಲವ ತೈತಿಲ ಗರಜ ವಣಿಜ ವಿಷ್ಟಿ ಶಕುನಿ ಚತುಷ್ಪಾದ ನಾಗ ಕಿಂಸ್ತುಘ್ನ'.split(' '),
r:'ಮೇಷ ವೃಷಭ ಮಿಥುನ ಕರ್ಕ ಸಿಂಹ ಕನ್ಯಾ ತುಲಾ ವೃಶ್ಚಿಕ ಧನು ಮಕರ ಕುಂಭ ಮೀನ'.split(' '),
w:'ರವಿ ಸೋಮ ಮಂಗಳ ಬುಧ ಗುರು ಶುಕ್ರ ಶನಿ'.split(' '),
m:'ಜನವರಿ ಫೆಬ್ರವರಿ ಮಾರ್ಚ್ ಏಪ್ರಿಲ್ ಮೇ ಜೂನ್ ಜುಲೈ ಆಗಸ್ಟ್ ಸೆಪ್ಟೆಂಬರ್ ಅಕ್ಟೋಬರ್ ನವೆಂಬರ್ ಡಿಸೆಂಬರ್'.split(' ')};
const cv=s=>conv(s,'kn'),tn=i=>i===15?'ಹುಣ್ಣಿಮೆ':i===30?'ಅಮಾವಾಸ್ಯೆ':(i<15?'ಶು. ':'ಕೃ. ')+CN.t[(i-1)%15];
let calT='p';
const getJ=async p=>{try{return await(await fetch('calendar/'+p)).json()}catch(e){return null}};
async function drawCal(){$('#title').textContent=cv('ಪಂಚಾಂಗ');
$$('[data-c]').forEach(b=>{b.textContent=cv({p:'ಪಂಚಾಂಗ',s:'ಸಂಕ್ರಮಣ',h:'ರಜಾದಿನಗಳು'}[b.dataset.c]);b.classList.toggle('on',b.dataset.c===calT)});
const sel=$('#cm'),cur=sel.value||'1';sel.textContent='';CN.m.forEach((n,i)=>sel.add(new Option(cv(n)+' 2027',i+1)));sel.value=cur;sel.hidden=calT==='s';
const m=+cur,b=$('#cbody');b.textContent='';
if(calT==='p'){const d=await getJ('panchanga/2027-'+String(m).padStart(2,'0')+'.json');if(!d){b.textContent=T.err;return}
const c=(a,k)=>cv(CN[k][a[0]])+'<br><small>'+a[1]+'</small>';
b.innerHTML='<p class="nt">'+cv('ಬೆಂಗಳೂರು · ಸಮಯ ಗಂಟೆ.ನಿಮಿಷ (24 ಕ್ಕಿಂತ ಹೆಚ್ಚು = ಮರುದಿನ ಬೆಳಗ್ಗೆ)')+'</p><div class="tw"><table><tr><th>'+['ದಿನ','ತಿಥಿ','ನಕ್ಷತ್ರ','ಯೋಗ','ಕರಣ','ಚಂದ್ರ ರಾಶಿ'].map(cv).join('</th><th>')+'</th></tr>'+d.days.map(x=>'<tr><td>'+x.d+'<br><small>'+cv(CN.w[x.w])+'</small></td><td>'+cv(tn(x.t[0]))+'<br><small>'+x.t[1]+'</small></td><td>'+c(x.n,'n')+'</td><td>'+c(x.y,'y')+'</td><td>'+c(x.k,'k')+'</td><td>'+cv(CN.r[x.r])+'</td></tr>').join('')+'</table></div>'}
else{const d=await getJ(calT==='s'?'sankramana/2027.json':'rajadinagalu/2027.json');if(!d){b.textContent=T.err;return}
const dm=x=>+x.dt.slice(8)+' '+cv(CN.m[+x.dt.slice(5,7)-1]);
b.innerHTML=(calT==='s'?d.map(x=>'<div class="cs"><b>'+dm(x)+'</b><span>'+cv(CN.r[x.r]+' ಸಂಕ್ರಮಣ'+(x.r===9?' (ಮಕರ ಸಂಕ್ರಾಂತಿ)':''))+'</span><span>'+x.tm+'</span></div>'):d.filter(x=>+x.dt.slice(5,7)===m).map(x=>'<div class="cs"><b>'+dm(x)+'</b><span>'+cv(x.kn)+'</span></div>')).join('')||'<p class="em">'+T.none+'</p>'}}
$$('[data-c]').forEach(b=>b.onclick=()=>{calT=b.dataset.c;drawCal()});$('#cm').onchange=drawCal;
$('#calb').onclick=()=>{history.pushState({l:1},'');show('cal')};
let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
const inst=$('#inst');inst.textContent=T.inst;if(matchMedia('(display-mode: standalone)').matches)inst.hidden=true;
inst.onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null}else alert(T.ihelp)};
addEventListener('appinstalled',()=>inst.hidden=true);
$('#srch').textContent=T.search;$('#srch').onclick=()=>openL('all');$('#favb').textContent=T.favs;$('#favb').onclick=()=>openL('fav');$('#recb').textContent=T.rec;$('#recb').onclick=()=>openL('rec');
$$('[data-t]').forEach(b=>b.onclick=()=>{S.th=b.dataset.t;apply()});
$('#jt').onchange=e=>{S.jt=+e.target.value;apply()};$('#jr').onclick=()=>{if(cur){S.jc[cur.id]=0;apply()}};
$('#jp').onclick=()=>{if(!cur)return;const n=S.jc[cur.id]||0;if(n>=S.jt)S.jc[cur.id]=0;else{S.jc[cur.id]=n+1;if(n+1>=S.jt&&navigator.vibrate)navigator.vibrate([200,100,200])}apply()};
$('#shr').textContent=T.share;$('#shr').onclick=async()=>{const u=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:'Bhakthi',text:T.shtxt,url:u});else{await navigator.clipboard.writeText(u);alert(T.copied)}}catch(e){}};
const stp=d=>{S.speed=Math.max(5,Math.min(120,S.speed+d));if(cur)S.sp[cur.id]=S.speed;apply()};$('#spm').onclick=()=>stp(-5);$('#spp').onclick=()=>stp(5);
// start
history.replaceState({h:1},'');history.pushState({g:1},'');
fetch('stotras/index.json').then(r=>r.json()).then(j=>{idx=j.stotras;dei=j.deities;render()}).catch(()=>{$('#grid').textContent=T.err});
apply();show('home');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});
})();
