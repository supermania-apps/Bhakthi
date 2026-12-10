(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let S={script:'kn',size:26,lh:1.9,bold:0,wake:1,speed:30,meaning:0,fav:[],sp:{}};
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
else if(V[c]!==undefined)o+=V[c];else if(P[c]!==undefined)o+=P[c];else o+=c}return o};
const conv=s=>S.script==='kn'?toKn(s):S.script==='en'?toEn(s):s;
const ttl=e=>S.script==='kn'?e.kn:S.script==='sa'?e.dv:e.title;
let idx=[],cur=null,data=null,play=0,last=0,acc=0,inR=0,leaving=0,dMode='';
// settings
function apply(){const r=document.documentElement.style;r.setProperty('--fs',S.size+'px');r.setProperty('--lh',S.lh);
document.body.classList.toggle('b',!!S.bold);
$$('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===S.script));
$('#mean').classList.toggle('on',!!S.meaning);$('#mean').textContent=S.meaning?'Hide meaning':'Show meaning';
$('#speed').value=S.speed;$('#size').value=S.size;$('#lh').value=S.lh;$('#bold').checked=!!S.bold;$('#wake').checked=!!S.wake;
$('#fav').textContent=cur&&S.fav.includes(cur.id)?'Remove':'Add';$$('.rd').forEach(e=>e.hidden=!inR);save()}
$$('[data-s]').forEach(b=>b.onclick=()=>{S.script=b.dataset.s;apply();inR?drawV():drawList()});
$('#mean').onclick=()=>{S.meaning=+!S.meaning;apply();drawV()};
$('#speed').oninput=e=>{S.speed=+e.target.value;if(cur)S.sp[cur.id]=S.speed;apply()};
$('#size').oninput=e=>{S.size=+e.target.value;apply()};$('#lh').oninput=e=>{S.lh=+e.target.value;apply()};
$('#bold').onchange=e=>{S.bold=+e.target.checked;apply()};
$('#wake').onchange=e=>{S.wake=+e.target.checked;apply();wl()};
$('#fav').onclick=()=>{const i=S.fav.indexOf(cur.id);i<0?S.fav.push(cur.id):S.fav.splice(i,1);apply()};
$('#more').onclick=e=>{e.stopPropagation();$('#menu').hidden=!$('#menu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').hidden=true});
// list
function drawList(){$('#title').textContent=S.script==='kn'?'ಸ್ತೋತ್ರಗಳು':S.script==='sa'?'स्तोत्राणि':'Stotras';
const q=$('#q').value.trim().toLowerCase(),box=$('#items');box.textContent='';
const ok=e=>!q||[e.title,e.kn,e.dv].join(' ').toLowerCase().includes(q);
const groups=[];const fav=idx.filter(e=>S.fav.includes(e.id)&&ok(e));if(fav.length)groups.push(['Favourites',fav]);
idx.filter(ok).forEach(e=>{let g=groups.find(x=>x[0]===e.group&&x[0]!=='Favourites');if(!g)groups.push(g=[e.group,[]]);g[1].push(e)});
groups.forEach(([n,l])=>{const h=document.createElement('h2');h.textContent=n;box.append(h);
l.forEach(e=>{const b=document.createElement('button');b.className='it';b.textContent=ttl(e);b.onclick=()=>openS(e);box.append(b)})})}
$('#q').oninput=drawList;
// reader
async function openS(e){try{const r=await fetch('stotras/'+e.file);data=await r.json()}catch(x){alert('Could not load. Check your connection.');return}
cur=e;inR=1;S.speed=S.sp[e.id]||S.speed;history.pushState({r:1},'');
$('#list').hidden=true;$('#reader').hidden=false;$('#bar').hidden=false;$('#back').hidden=false;scrollTo(0,0);apply();drawV();wl()}
function drawV(){if(!data)return;$('#title').textContent=ttl(cur);const box=$('#verses');box.textContent='';
data.verses.forEach(v=>{const d=document.createElement('div');d.className='v';const p=document.createElement('p');p.className='t';p.textContent=conv(v.t);
if(v.r>1){const s=document.createElement('span');s.className='rp';s.textContent=' (x'+v.r+')';p.append(s)}d.append(p);
if(S.meaning&&v.m){const m=document.createElement('p');m.className='m';m.textContent=v.m;d.append(m)}
d.onclick=()=>{$$('.v.cur').forEach(x=>x.classList.remove('cur'));d.classList.add('cur')};box.append(d)})}
function closeR(){setPlay(0);inR=0;data=null;cur=null;$('#reader').hidden=true;$('#bar').hidden=true;$('#back').hidden=true;$('#list').hidden=false;apply();drawList();wl()}
// auto-scroll and verse stepping
function mark(){const el=document.elementFromPoint(innerWidth/2,innerHeight*.4),v=el&&el.closest('.v');
if(v&&!v.classList.contains('cur')){$$('.v.cur').forEach(x=>x.classList.remove('cur'));v.classList.add('cur')}}
function tick(t){if(!play)return;acc+=S.speed*(t-last)/1000;last=t;const px=Math.floor(acc);if(px){scrollBy(0,px);acc-=px}
if(innerHeight+scrollY>=document.body.scrollHeight-2)setPlay(0);mark();requestAnimationFrame(tick)}
function setPlay(on){play=on;$('#play').textContent=on?'Pause':'Play';$('#play').classList.toggle('on',!!on);if(on){last=performance.now();requestAnimationFrame(tick)}}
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
addEventListener('popstate',()=>{if(leaving)return;ask(inR?'Leave this stotra?':'Exit app?',inR?'r':'h')});
$('#stay').onclick=()=>{$('#dlg').hidden=true;history.pushState(dMode==='r'?{r:1}:{g:1},'')};
$('#leave').onclick=()=>{$('#dlg').hidden=true;if(dMode==='r')closeR();else{leaving=1;history.back()}};
// start
history.replaceState({h:1},'');history.pushState({g:1},'');
fetch('stotras/index.json').then(r=>r.json()).then(j=>{idx=j;drawList()}).catch(()=>{$('#items').textContent='Could not load the list. Check your connection.'});
apply();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});
})();
