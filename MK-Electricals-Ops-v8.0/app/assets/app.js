(function(){
'use strict';
/* ---------- utils ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const today=()=>dkey(Date.now());
const fTime=t=>new Date(t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
const fDate=t=>new Date(t).toLocaleDateString([], {day:'numeric',month:'short'});
const fDT=t=>fDate(t)+', '+fTime(t);
const fDur=ms=>{const m=Math.max(0,Math.round(ms/60000));return Math.floor(m/60)+'h '+pad(m%60)+'m'};
const ago=t=>{const m=Math.round((Date.now()-t)/60000);if(m<1)return 'just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+' h ago';return fDate(t)};
const hav=(a,b,c,d)=>{const R=6371000,r=x=>x*Math.PI/180,dl=r(c-a),dn=r(d-b);const x=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};

/* ---------- icons ---------- */
const P={bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',clip:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',more:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',rupee:'<path d="M7 5h10M7 9.5h10"/><path d="M7 5h3.5a4 4 0 010 8H7l8 7"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 4.7a3.5 3.5 0 010 6.6M18 14.8c2.2.6 3.5 2.3 3.5 5"/>',bell:'<path d="M6 16V11a6 6 0 1112 0v5l2 2H4z"/><path d="M10 21h4"/>',back:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',box:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',tool:'<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',id:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6.5 16c.6-1.5 1.700-2 2.500-2s1.900.5 2.500 2M14 10h4M14 14h3"/>',bld:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',truck:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',shield:'<path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z"/><path d="M8.5 12l2.500 2.500 4.500-5"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',share:'<path d="M12 16V4M7 9l5-5 5 5M5 14v6h14v-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',chev:'<path d="M9 6l6 6-6 6"/>',locate:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>'};
const ic=(n,s)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${s?` style="width:${s}px;height:${s}px"`:''}>${P[n]||''}</svg>`;

/* ---------- password hashing (salted, iterated SHA-256) ---------- */
const sha256=(()=>{const pr=[];for(let n=2;pr.length<64;n++){if(pr.every(p=>n%p))pr.push(n)}
const fr=x=>Math.floor((x-Math.floor(x))*4294967296)>>>0;
const K=pr.map(p=>fr(Math.cbrt(p))),H0=pr.slice(0,8).map(p=>fr(Math.sqrt(p)));
const rr=(x,n)=>(x>>>n)|(x<<(32-n));
return s=>{const b=new TextEncoder().encode(s),l=b.length,n=((l+9+63)>>6)<<6,m=new Uint8Array(n);m.set(b);m[l]=128;
const dv=new DataView(m.buffer);dv.setUint32(n-8,Math.floor(l/536870912));dv.setUint32(n-4,(l<<3)>>>0);
let h=H0.slice();const w=new Uint32Array(64);
for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(c,17)^rr(c,19)^(c>>>10)))>>>0}
let [a,b2,c,d,e,f,g,hh]=h;
for(let i=0;i<64;i++){const t1=(hh+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+w[i])>>>0;const t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b2)^(a&c)^(b2&c)))>>>0;hh=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b2;b2=a;a=(t1+t2)>>>0}
h=[h[0]+a,h[1]+b2,h[2]+c,h[3]+d,h[4]+e,h[5]+f,h[6]+g,h[7]+hh].map(x=>x>>>0)}
return h.map(x=>x.toString(16).padStart(8,'0')).join('')}})();
const newSalt=()=>{try{const a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return uid()+uid()}};
const hashPw=(salt,pw)=>{let h=sha256(salt+'|'+pw);for(let i=0;i<999;i++)h=sha256(h+salt+pw);return h};
const pwOk=(u,pw)=>!!(u&&u.ph&&u.salt)&&hashPw(u.salt,pw)===u.ph;
/* any user carrying a plain 'pass' (new account, password change, old backup) is converted to salt+hash */
function migratePw(){let ch=0;(DB&&DB.users||[]).forEach(u=>{if(typeof u.pass==='string'){u.salt=newSalt();u.ph=hashPw(u.salt,u.pass);delete u.pass;ch=1}});return ch}

/* ---------- data layer (single place to swap for a server later) ---------- */
const KEY='mk_ops_v1';
let DB;
function blank(){return{users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'owner123',mustChange:true,phone:'',photo:'',joined:Date.now()}],sites:[],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],bills:[],rates:[],parties:[],expenses:[],cfg:[],pos:{},sess:null,seq:0}}
function load(){try{DB=JSON.parse(localStorage.getItem(KEY))}catch(e){DB=null}if(!DB||!DB.users)DB=blank();DB.bills=DB.bills||[];DB.rates=DB.rates||[];DB.parties=DB.parties||[];DB.expenses=DB.expenses||[];DB.journals=DB.journals||[];DB.amcs=DB.amcs||[];DB.bankCleared=DB.bankCleared||{};DB.cfg=DB.cfg||[];if(migratePw())save()}
function save(){migratePw();try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('Storage full — remove some photos')}cloudPush()}
const me=()=>DB.sess&&DB.users.find(u=>u.id===DB.sess);
const isOwner=()=>{const u=me();return u&&u.role==='owner'};
const userBy=id=>DB.users.find(u=>u.id===id);
const siteBy=id=>DB.sites.find(s=>s.id===id);
const uName=id=>(userBy(id)||{name:'—'}).name;
const sName=id=>(siteBy(id)||{name:'—'}).name;
const emps=()=>DB.users.filter(u=>u.role==='employee'&&!u.removed);
function notify(kind,title,body,to){DB.notifs.unshift({id:uid(),ts:Date.now(),kind,title,body,to:to||'owner',read:false});if(DB.notifs.length>150)DB.notifs.length=150;}
const openAtt=u=>DB.att.find(a=>a.uid===u&&!a.out);
const myNotifs=()=>DB.notifs.filter(n=>n.to===(isOwner()?'owner':DB.sess));
const unread=()=>myNotifs().filter(n=>!n.read).length;
function sweepOverdue(){let ch=false;const t=today();DB.tools.forEach(x=>{if(!x.ret&&x.by&&x.by<t&&!x.warned){x.warned=1;ch=true;notify('alert','Tool return overdue',`${x.type} ${x.tag} issued to ${uName(x.uid)} · due ${x.by}`);notify('alert','Tool return overdue',`${x.type} ${x.tag} was due ${x.by}`,x.uid)}});if(ch)save()}

/* ---------- ui state ---------- */
const S={f:{},tab:{},busy:0};
let toastT;
function toast(m){const o=$('.toast');if(o)o.remove();const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);clearTimeout(toastT);toastT=setTimeout(()=>e.remove(),2600)}
function modal(html){closeModal();const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="sheet">${html}</div>`;m.addEventListener('click',e=>{if(e.target===m)closeModal()});document.body.appendChild(m)}
function closeModal(){const m=$('.modal');if(m)m.remove()}
function confirmBox(title,body,okLabel,fn){modal(`<h3>${esc(title)}</h3><p>${esc(body)}</p><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="doConfirm">${esc(okLabel||'OK')}</button></div>`);S.confirmFn=fn}
function copyText(t){const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove()}
function shareText(title,text){if(window.Android&&Android.share){try{Android.share(title,text);return}catch(e){}}copyText(text);toast('Copied to clipboard')}
function resizeImg(file,max,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};im.onerror=()=>toast('Could not read that image');im.src=r.result};r.readAsDataURL(file)}
function pickImage(max,cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{if(i.files[0])resizeImg(i.files[0],max,cb)};i.click()}

/* ---------- layout helpers ---------- */
const top=(title,opts)=>{opts=opts||{};return `<div class="top">${opts.noBack?'':`<button class="ib" data-a="back" aria-label="Back">${ic('back')}</button>`}<h2>${esc(title)}</h2>${opts.right||''}</div>`};
const screen=(inner,foot,nav,cls)=>`<div class="scr ${cls||''}">${inner.top||''}<div class="body">${inner.body}</div>${foot?`<div class="foot">${foot}</div>`:''}${nav||''}</div>`;
const navBar=()=>{const o=isOwner(),r=(S.r&&S.r.name)||'home';
  const items=o?[['home','home','Home'],['tasks','check','Tasks'],['bills','bill','Accounting'],['staff','users','Staff'],['more','more','More']]:[['home','home','Home'],['tasks','check','My Tasks'],['att','pin','Check in'],['me','user','Profile']];
  const map=o?{home:'home',tasks:'tasks',assign:'tasks',update:'tasks',bills:'bills',bill:'bills',rates:'bills',parties:'bills',gstverify:'bills',gstreport:'bills',payments:'bills',ledger:'bills',expenses:'bills',staff:'staff',newemp:'staff',idcard:'staff'}:{home:'home',tasks:'tasks',update:'tasks',att:'att',me:'me',idcard:'me'};
  const cur=map[r]||(o?'more':'home');
  return `<div class="nav">${items.map(i=>`<button class="${cur===i[0]?'on':''}" data-a="tab" data-v="${i[0]}" aria-label="${i[2]}">${ic(i[1])}<span>${i[2]}</span></button>`).join('')}</div>`};
const empty=(i,t,s)=>`<div class="empty"><div class="orb">${ic(i)}</div><h3>${esc(t)}</h3><p>${esc(s)}</p></div>`;
const seg=(n,opts,cur)=>`<div class="seg">${opts.map(o=>`<button class="${o[0]===cur?'on':''}" data-a="seg" data-n="${n}" data-v="${esc(o[0])}">${esc(o[1])}</button>`).join('')}</div>`;
const tabs=(n,opts,def)=>seg('tab:'+n,opts,S.tab[n]||def);
const chips=(n,opts,def)=>{const c=S.tab[n]||def;return `<div class="chips">${opts.map(o=>`<button class="chip ${o[0]===c?'on':''}" data-a="tabset" data-n="${n}" data-v="${esc(o[0])}">${esc(o[1])}</button>`).join('')}</div>`};
const opt=(arr,sel,ph)=>`<option value="">${esc(ph)}</option>`+arr.map(a=>`<option value="${esc(a[0])}"${a[0]===sel?' selected':''}>${esc(a[1])}</option>`).join('');
const siteOpts=sel=>opt(DB.sites.map(s=>[s.id,s.name]),sel,'Select a site');
const empOpts=sel=>opt(emps().map(u=>[u.id,u.name+' ('+u.id+')']),sel,'Select employee');
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
function field(id,label,ph,type,extra){return `<label class="l" for="${id}">${label}</label><input class="in" id="${id}" type="${type||'text'}" placeholder="${esc(ph||'')}" ${extra||''}>`}

/* ---------- router ---------- */
function route(){const h=(location.hash||'#/').slice(2).split('?');return{name:h[0]||'',q:new URLSearchParams(h[1]||'')}}
const TABS=new Set(['home','att','sites','reports','me','update']);
function go(p){const h='#/'+p;if(location.hash===h){softRender();return}S.dir=TABS.has(String(p).split('?')[0])?'tab':'fwd';location.hash=h}
function render(){
  const r=route();const u=me();
  const pub=['','splash','login'];
  if(!u&&!pub.includes(r.name)){return location.replace('#/login')}
  if(u&&(r.name===''||r.name==='login'||r.name==='splash')){return location.replace('#/home')}
  if(u&&u.mustChange&&r.name!=='pw'){return location.replace('#/pw')}
  const prev=S.r&&S.r.name,same=prev===r.name,dir=S.soft||same?'none':(S.dir||(TABS.has(r.name)&&TABS.has(prev)?'tab':'back'));
  S.soft=0;S.dir='';
  const f=V[r.name]||V.notfound;S.r=r;
  const html=f(r.q);
  const FIN_ROUTES=new Set(['bills','bill','parties','ledger','payments','expenses','gstverify','gstreport','rates']);
  const cls=(dir==='none'?'no-anim':dir==='fwd'?'anim-fwd':dir==='back'?'anim-back':'anim-tab')+(FIN_ROUTES.has(r.name)?' fin':'');
  $('#app').innerHTML=html.replace('class="scr','class="scr '+cls);
  const a=$('#app');a.scrollTop=0;
  mapsInit();if(S.after){const fn=S.after;S.after=null;fn()}
}
window.addEventListener('hashchange',render);

/* ---------- views ---------- */
const V={};
/* --- v8.0 Anti-Scam Cryptographic ID Seal, Celebration Burst & Interactive Photo Cropper --- */
function idVerifyCode(u){
  if(!u)return 'MKV-0000-0000';
  const raw=`${String(u.id||'').toUpperCase()}|${String(u.name||'').trim().toUpperCase()}|${u.joined||0}|27AYCPS8856Q1Z9|MKE-AUTH-V54`;
  let h1=0x811c9dc5,h2=0x9e3779b9;
  for(let i=0;i<raw.length;i++){const c=raw.charCodeAt(i);h1=Math.imul(h1^c,0x01000193)>>>0;h2=Math.imul(h2^(c+i*17),0x85ebca6b)>>>0}
  const s1=(h1>>>0).toString(36).toUpperCase().padStart(4,'0').slice(-4);
  const s2=(h2>>>0).toString(36).toUpperCase().padStart(4,'0').slice(-4);
  return `MKV-${s1}-${s2}`;
}
function idQrPayload(u){
  return `https://mkelectricals.in/verify?id=${encodeURIComponent(u.id||'')}&sig=${encodeURIComponent(idVerifyCode(u))}&gst=27AYCPS8856Q1Z9`;
}
function verifyIdInput(rawId,rawSig){
  let id=String(rawId||'').trim(),sig=String(rawSig||'').trim().toUpperCase();
  if(/verify\?/i.test(id)||id.includes('sig=')){
    try{const qs=id.includes('?')?id.split('?')[1]:id;const sp=new URLSearchParams(qs);id=sp.get('id')||id;sig=(sp.get('sig')||sig).toUpperCase()}catch(e){}
  }
  const u=DB.users.find(x=>String(x.id||'').toUpperCase()===id.toUpperCase());
  if(!u)return {ok:false,reason:'Employee ID not found in M.K. Electricals active records.'};
  if(u.removed)return {ok:false,u,reason:'This Staff ID has been REVOKED / deactivated by M.K. Electricals.'};
  const expected=idVerifyCode(u);
  if(sig&&sig!==expected)return {ok:false,u,reason:'Security seal mismatch — possible forged or tampered ID card.'};
  if(!sig)return {ok:true,u,sig:expected,warn:'Verified by ID only. Enter or scan the MKV security code for full anti-forgery check.'};
  return {ok:true,u,sig:expected};
}
function sparkBurst(){
  try{if(typeof document==='undefined'||!document.body)return;
    const cols=['#1D4ED8','#059669','#F59E0B','#3B82F6','#10B981'];
    const wrap=document.createElement('div');wrap.className='spark-wrap';
    for(let i=0;i<18;i++){const d=document.createElement('i');const ang=(Math.PI*2*i)/18,dist=46+Math.random()*54;
      d.style.cssText=`background:${cols[i%cols.length]};--tx:${(Math.cos(ang)*dist).toFixed(1)}px;--ty:${(Math.sin(ang)*dist-24).toFixed(1)}px;--rot:${Math.round(Math.random()*360)}deg`;
      wrap.appendChild(d)}
    document.body.appendChild(wrap);setTimeout(()=>wrap.remove(),820);
  }catch(e){}
}
function openPhotoCropper(dataUrl,onDone){
  if(!dataUrl)return toast('No photo to crop');
  S.crop={src:dataUrl,zoom:1,x:0,y:0,rot:0,cb:onDone};
  modal(`<h3>Crop Staff Photo</h3><p>Drag photo to center face, adjust zoom, or rotate 90°.</p>
  <div class="crop-stage" id="cropStage"><img id="cropImg" src="${dataUrl}" draggable="false"><div class="crop-grid"></div></div>
  <div class="row" style="gap:10px;align-items:center;margin:10px 0"><span class="sub" style="font-size:12px">Zoom</span><input type="range" id="cropZoom" min="1" max="3" step="0.05" value="1" style="flex:1" data-a="cropZoom"><button class="btn ghost sm" data-a="cropRot">↻ 90°</button></div>
  <div class="row" style="gap:8px"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="cropApply">Apply Crop</button></div>`);
  setTimeout(()=>{
    const st=$('#cropStage'),im=$('#cropImg');if(!st||!im||!st.addEventListener)return;
    const upd=()=>{const c=S.crop;if(c&&im)im.style.transform=`translate(${c.x}px,${c.y}px) scale(${c.zoom}) rotate(${c.rot}deg)`};
    let drag=false,sx=0,sy=0,ox=0,oy=0;
    const dn=e=>{drag=true;const p=e.touches?e.touches[0]:e;sx=p.clientX;sy=p.clientY;ox=S.crop.x;oy=S.crop.y};
    const mv=e=>{if(!drag||!S.crop)return;if(e.cancelable)e.preventDefault();const p=e.touches?e.touches[0]:e;S.crop.x=Math.max(-140,Math.min(140,ox+(p.clientX-sx)));S.crop.y=Math.max(-140,Math.min(140,oy+(p.clientY-sy)));upd()};
    const up=()=>{drag=false};
    st.addEventListener('pointerdown',dn);st.addEventListener('pointermove',mv);window.addEventListener('pointerup',up,{once:false});
    st.addEventListener('touchstart',dn,{passive:true});st.addEventListener('touchmove',mv,{passive:false});st.addEventListener('touchend',up);
    upd();
  },30);
}
V.notfound=()=>screen({top:top('Not found'),body:empty('list','Page not found','Go back and try again.')});
V['']=V.splash=()=>{
  setTimeout(()=>{if(!me()&&(route().name===''||route().name==='splash'))location.replace('#/login')},1300);
  return `<div class="scr" style="align-items:center;justify-content:center"><div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div class="mk-logo-tile lg"><img src="assets/logo.png" alt="M.K. Electricals"></div><div style="font-size:20px;font-weight:900;letter-spacing:1px;color:var(--tx)">M.K. ELECTRICALS</div></div><div class="eyebrow" style="color:var(--mut);margin-top:22px">Site operations app</div><div style="width:180px;height:3px;background:rgba(255,255,255,.1);border-radius:3px;margin-top:22px;overflow:hidden"><div style="height:100%;width:100%;background:var(--red);animation:ld 1.2s ease forwards"></div></div><style>@keyframes ld{from{transform:translateX(-100%)}to{transform:none}}</style></div>`};

V.login=()=>{const m=S.f.lrole||'employee';
  return `<div class="scr auth"><div class="body"><div style="display:flex;flex-direction:column;align-items:center;gap:8px;margin:8px 0 6px"><div class="mk-logo-tile md"><img src="assets/logo.png" alt="M.K. Electricals"></div><div style="font-size:18px;font-weight:900;letter-spacing:.9px;color:var(--tx)">M.K. ELECTRICALS</div></div><div class="eyebrow" style="text-align:center;color:var(--mut);margin-bottom:26px">Site operations app</div>
  <h1 style="font-size:30px">Welcome back</h1><p class="sub" style="margin:4px 0 18px">Sign in to continue</p>
  ${seg('lrole',[['employee','Employee'],['owner','Owner']],m)}
  ${field('lid',m==='owner'?'Owner ID':'Employee ID',m==='owner'?'Enter owner ID':'Enter your ID','text','autocapitalize="off" autocomplete="username"')}
  ${field('lpw','Password','Enter your password','password','autocomplete="current-password"')}
  <div class="err" id="lerr"></div>
  <button class="btn" data-a="login" style="margin-top:6px">Login</button>
  <a class="lk" data-a="forgot">Forgot password?</a>
  ${DB.users.length===1&&DB.users[0].mustChange&&m==='owner'?'<p class="sub" style="text-align:center;margin-top:18px">First time? Owner ID <b style="color:var(--tx)">owner</b> · password <b style="color:var(--tx)">owner123</b>.<br>You will be asked to set a new password.</p>':''}
  </div></div>`};

V.pw=()=>screen({top:top('Set new password',{noBack:1}),body:`<p class="sub">Choose a password you'll remember. At least 6 characters.</p>${field('np1','New password','New password','password')}${field('np2','Confirm password','Repeat password','password')}<div class="err" id="perr"></div>`},`<button class="btn" data-a="setpw">Save password</button>`);

function homeEmp(){const u=me(),o=openAtt(u.id),my=DB.tasks.filter(t=>t.uid===u.id&&t.status!=='done');
  const E4=(i,t,d,r)=>`<button class="act" data-a="go" data-v="${r}"><span class="ic">${ic(i,24)}</span><b>${t}</b><span>${d}</span></button>`;
  return screen({body:`<div class="brand-hd"><div class="mk-logo-tile sm"><img src="assets/logo.png" alt="MK"></div><div class="brand-txt"><b>M.K. ELECTRICALS</b><span><i class="live-dot${cOn()?'':' off'}"></i>${greet()}, ${esc(u.name)}</span></div><button class="ib" data-a="go" data-v="notifs" aria-label="Notifications">${ic('bell')}${unread()?'<i class="dot"></i>':''}</button></div>
  <div class="hero"><div class="eyebrow">Today</div><div class="big" style="margin:6px 0 2px">${o?'Checked in':'Not checked in'}</div><div style="opacity:.85;font-size:13px;margin-bottom:14px">${o?`${esc(sName(o.siteId))} · since ${fTime(o.in)}`:'Choose a site to begin your day'}</div><button class="btn" data-a="go" data-v="att">${o?'Check out':'Check in'}</button></div>
  <div class="grid">${E4('check','My Tasks',my.length?my.length+' to do':'Nothing pending','tasks')}${E4('clip','Site Survey','Count points in a room','boq')}${E4('box','Materials','Ask for material','mats')}${E4('tool','Tools','Tools you are holding','tools')}</div>`},'',navBar())}
function homeOwner(){const u=me(),liveAtt=DB.att.filter(x=>!x.out),on=liveAtt.length,ot=DB.tasks.filter(t=>t.status!=='done').length,pa=DB.appr.filter(x=>x.status==='pending').length;
  const od=DB.tasks.filter(t=>t.status!=='done'&&t.due&&new Date(String(t.due).replace(' ','T')).getTime()<Date.now()).length;
  const dtLab=new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
  const A4=(i,t,d,a,v,cl='')=>`<button class="act ${cl}" data-a="${a}" data-v="${v}"><span class="ic">${ic(i,24)}</span><b>${t}</b><span>${d}</span></button>`;
  const need=[pa?[pa+' request'+(pa>1?'s':'')+' waiting for your approval','approvals','shield']:null,od?[od+' task'+(od>1?'s are':' is')+' overdue','tasks','check']:null].filter(Boolean);
  return screen({body:`
  <div class="ops-hero">
    <div class="brand-hd hero-fit" style="padding:0;gap:8px"><div class="mk-logo-tile xs"><img src="assets/logo.png" alt="MK"></div><div class="brand-txt" style="min-width:0"><b style="color:#fff;font-size:14.5px;letter-spacing:.2px;white-space:nowrap">M.K. ELECTRICALS</b><span style="color:rgba(255,255,255,.82);font-size:11px"><i class="live-dot${cOn()?'':' off'}"></i>${dtLab} · ${cOn()?'Online':'Local'}</span></div><button class="ib sm" style="width:34px;height:34px;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18)" data-a="go" data-v="notifs" aria-label="Notifications">${ic('bell',17)}${unread()?'<i class="dot"></i>':''}</button><button class="ib sm" style="width:34px;height:34px;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18)" data-a="go" data-v="me" aria-label="Profile">${ic('user',17)}</button></div>
    <div class="ops-kpis">
      <button class="ops-k ok" data-a="go" data-v="track"><b>${on}</b><span>On Site</span></button>
      <button class="ops-k" data-a="go" data-v="sites"><b>${DB.sites.length}</b><span>Sites</span></button>
      <button class="ops-k" data-a="go" data-v="tasks"><b>${ot}</b><span>Tasks</span></button>
      <button class="ops-k${pa?' hot':''}" data-a="go" data-v="approvals"><b>${pa}</b><span>Approvals</span></button>
    </div>
  </div>
  ${liveAtt.length?`<div class="eyebrow" style="margin:2px 2px 8px">On Site Right Now (${liveAtt.length})</div><div class="crew-strip">${liveAtt.map(a=>`<button class="crew-pill" data-a="go" data-v="track"><span class="crew-av">${esc(mIni(uName(a.uid)))}</span><div><b>${esc(uName(a.uid))}</b><span>${esc(sName(a.siteId))} · ${fDur(Date.now()-a.in)}</span></div></button>`).join('')}</div>`:''}
  <div class="eyebrow" style="margin:2px 2px 10px">Operations &amp; Accounting</div>
  <div class="grid">${A4('bill','Accounting','Invoices, POs, Ledger & GST','go','bills','c-blue')}${A4('check','Give a Task','Assign work to staff','go','assign','c-green')}${A4('clip','Site Survey','Room-by-room BOQ points','go','boq','c-amber')}${A4('pin','Live Staff Map','GPS locations & routes','go','track','c-indigo')}</div>
  <button class="bcast-card" data-a="teamBroadcast"><span class="ic">${ic('bell',20)}</span><div style="flex:1"><b>Send Team Alert</b><span>Broadcast a real notification to all staff</span></div>${ic('chev',18)}</button>
  ${need.length?`<div class="eyebrow" style="margin:4px 2px 8px">Needs your attention</div><div class="card" style="padding:4px 14px">${need.map(n=>`<div class="li" data-a="go" data-v="${n[1]}"><div class="ic">${ic(n[2])}</div><div class="t"><b>${n[0]}</b></div>${ic('chev',18)}</div>`).join('')}</div>`:''}
  <button class="more-link" data-a="tab" data-v="more">${ic('more',20)}<span>Staff, sites, materials, tools, reports…</span>${ic('chev',18)}</button>`},'',navBar())}
V.home=()=>isOwner()?homeOwner():homeEmp();
const moreSearchHtml=q=>{q=String(q||'').trim().toLowerCase();if(q.length<2)return '';
  const hits=[];
  DB.sites.filter(s=>s.name.toLowerCase().includes(q)).slice(0,4).forEach(s=>hits.push(['bld',s.name,'Site · '+(s.addr||'Pune'),'sites']));
  partyList().filter(p=>p.name.toLowerCase().includes(q)||(p.cgstin||'').toLowerCase().includes(q)).slice(0,4).forEach(p=>hits.push(['users',p.name,'Party · '+(p.cgstin||'No GSTIN'),'ledger?p='+encodeURIComponent(p.name)]));
  DB.bills.filter(b=>(b.client||'').toLowerCase().includes(q)||(b.invNo||'').toLowerCase().includes(q)).slice(0,4).forEach(b=>hits.push(['bill',b.client||'Bill',(b.invNo||b.date)+' · ₹ '+inr(billCalc(b).grand),'bill?id='+b.id]));
  DB.rates.filter(r=>r.n.toLowerCase().includes(q)).slice(0,4).forEach(r=>hits.push(['rupee',r.n,'Rate · ₹ '+inr(r.r)+' / '+r.u,'rates']));
  if(!hits.length)return '<div class="card" style="padding:12px 14px;margin-top:8px"><div class="sub">No matching sites, parties, bills or rates.</div></div>';
  return `<div class="card" style="padding:4px 14px;margin-top:8px">${hits.map(h=>`<div class="li" data-a="go" data-v="${h[3]}"><div class="ic">${ic(h[0],18)}</div><div class="t"><b>${esc(h[1])}</b><span>${esc(h[2])}</span></div>${ic('chev',18)}</div>`).join('')}</div>`};
V.more=()=>{if(!isOwner())return V.home();seedRates();const u=me(),pa=DB.appr.filter(x=>x.status==='pending').length;
  const Rw=(i,t,d,r,b)=>`<div class="li" data-a="go" data-v="${r}"><div class="ic">${ic(i)}</div><div class="t"><b>${t}</b><span>${d}</span></div>${b?`<span class="bd2">${b}</span>`:''}${ic('chev',18)}</div>`;
  const G=(h,rows)=>`<div class="eyebrow" style="margin:16px 2px 8px">${h}</div><div class="card" style="padding:4px 14px">${rows.join('')}</div>`;
  const qt=(i,t,s,a,v,cls='')=>`<button class="mq-tile ${cls}" data-a="${a}"${v?` data-v="${v}"`:''}><span class="ic">${ic(i,20)}</span><b>${t}</b><span>${s}</span></button>`;
  return screen({top:top('More',{noBack:1}),body:`
  <div class="exec-banner" data-a="go" data-v="me"><div class="exec-av">${u.photo?`<img src="${u.photo}">`:esc(mIni(u.name))}</div><div class="exec-t"><b>${esc(u.name)}</b><span>Profile, password, APK share &amp; cloud backup</span></div>${ic('chev',18)}</div>
  <div style="margin:10px 0 4px"><input class="in" id="moreq" data-a="moreQ" placeholder="Quick search sites, parties, bills, rates…" style="height:42px"></div>
  <div id="mqres"></div>
  <div class="eyebrow" style="margin:14px 2px 8px">Quick Tools</div>
  <div class="more-grid">
    ${qt('dl','Client Rate List','73-item editable PDF','clientRlModal','','blue')}
    ${qt('zap','Load &amp; Wire Calc','Meter, Inverter &amp; Wire','go','calc','amber')}
    ${qt('shield','GSTIN Verify','Official GSTN lookup','go','gstverify','green')}
    ${qt('shield','Verify Staff ID','Anti-scam QR & seal check','go','verify','navy')}
  </div>`
  +G('People &amp; Field',[Rw('users','Staff','Add, edit or issue ID cards','staff',DB.users.filter(x=>!x.removed).length),Rw('pin','Live Map','Where everyone is right now','track'),Rw('chart','Attendance &amp; Reports','Hours worked, tasks &amp; PDF','reports'),Rw('rupee','Payroll, Hazri &amp; Kharchi','Monthly wages, advances &amp; Salary Slip PDF','payroll')])
  +G('Work &amp; Sites',[Rw('check','Tasks','Every task you have given','tasks'),Rw('shield','Requests to Approve','Tasks &amp; materials waiting','approvals',pa),Rw('bld','Sites','Locations &amp; geofence pins','sites',DB.sites.length),Rw('clip','Site Survey (BOQ)','Unified Nos, Wire &amp; MCB tables','boq')])
  +G('Stock &amp; Store',[Rw('box','Materials','What is in stock','mats'),Rw('tool','Tools','Who is holding which tool','tools'),Rw('truck','Send Material to Site','Dispatch from the store','dispatch'),Rw('box','Give Material to Staff','Issue to one person','issuemat')])
  +G('Accounting &amp; GST',[Rw('bill','Bills &amp; GST Invoices','Invoices, POs, Quotations &amp; CN','bills',DB.bills.length),Rw('users','Parties &amp; Ledger','Saved clients, GSTIN &amp; balances','parties'),Rw('rupee','Rate Card &amp; Inventory','Rates, HSN/SAC &amp; stock qty','rates',DB.rates.length),Rw('rupee','Payments Received','Categorised by client &amp; mode','payments'),Rw('box','Expenses &amp; P&amp;L','Purchase bills, ITC &amp; net profit','expenses'),Rw('dl','GST Summary (GSTR-1)','Monthly tax breakup &amp; CA export','gstreport')])},'',navBar())};

/* --- Electrical Load, Wire Size & MCB Calculator --- */
function calcElec(val,unit,ph,pf){
  const v=Math.max(0,+val||0),w=unit==='kw'?v*1000:unit==='hp'?v*746:v,p=Math.max(.5,Math.min(1,+pf||.85));
  const amps=ph==='3'?(w/(1.732*415*p)):(w/(230*p));
  const wire=amps<=10?'1.0 sq.mm':amps<=16?'1.5 sq.mm':amps<=24?'2.5 sq.mm':amps<=32?'4.0 sq.mm':amps<=45?'6.0 sq.mm':amps<=63?'10.0 sq.mm':amps<=85?'16.0 sq.mm':'25.0 sq.mm+';
  const mcb=amps<=6?'6A':amps<=10?'10A':amps<=16?'16A':amps<=20?'20A':amps<=25?'25A':amps<=32?'32A':amps<=40?'40A':amps<=63?'63A':'100A MCCB';
  const cond=amps<=16?'20 mm PVC':amps<=32?'25 mm PVC':'32 mm Heavy PVC';
  return {w:Math.round(w),amps:amps.toFixed(1),wire,mcb:(ph==='3'?'TPN ':'SP/DP ')+mcb,cond};
}
const METER_ITEMS=[
  ['LED Light Point',15],['Ceiling Fan',75],['6A Plug / Socket',100],['16A Power Plug',1000],
  ['1.5 Ton Split AC',1800],['1.0 Ton Split AC',1200],['2.0 Ton Split AC',2400],['Water Geyser',2000],
  ['Refrigerator',250],['Microwave / OTG',1500],['Washing Machine',1000],['Induction / Chimney',1800],
  ['Water Pump (1 HP)',746],['Computer / Office Workstation',250]
];
const INV_ITEMS=[
  ['LED Light Point',15],['Ceiling Fan',75],['Wi-Fi Router / Modem',15],['LED TV',120],
  ['Laptop / Desktop PC',150],['CCTV DVR + Cameras',45],['Refrigerator (Inverter)',250],['6A Socket (Misc)',100]
];
function calcMeterSpec(totW,dfPct){
  const df=Math.max(50,Math.min(100,+dfPct||80))/100;
  const connKw=totW/1000,demKw=connKw*df;
  const sancKw=demKw<=0?0:(demKw<=1?1:Math.ceil(demKw*2)/2);
  const threePh=sancKw>7.5;
  const phase=threePh?'3-Phase (415V)':'1-Phase (230V)';
  const amps=threePh?(sancKw*1000/(1.732*415*0.85)):(sancKw*1000/(230*0.85));
  const cable=threePh?(amps<=25?'10 sq.mm 4C Armoured':amps<=45?'16 sq.mm 4C Armoured':amps<=70?'25 sq.mm 4C Armoured':'35 sq.mm 4C Armoured')
    :(amps<=25?'6 sq.mm 2C Cu/Al':amps<=40?'10 sq.mm 2C Cu/Al':'16 sq.mm 2C Armoured');
  const mcb=threePh?(amps<=25?'32A TPN MCB + 40A RCCB':amps<=40?'40A TPN MCB + 63A RCCB':amps<=63?'63A TPN MCB + 63A RCCB':'100A 4P MCCB')
    :(amps<=25?'32A DP MCB + 40A RCCB':amps<=40?'40A DP MCB + 40A RCCB':'63A DP MCB + 63A RCCB');
  return {totW,connKw:connKw.toFixed(2),demKw:demKw.toFixed(2),sancKw:sancKw.toFixed(1),threePh,phase,amps:amps.toFixed(1),cable,mcb};
}
function calcInvSpec(totW,hrs){
  const h=Math.max(1,+hrs||3);
  const reqVa=totW>0?Math.ceil((totW/0.8)*1.25):0;
  const sizes=[700,900,1100,1500,2000,3000,5000,7500,10000];
  const invVa=reqVa===0?0:(sizes.find(s=>s>=reqVa)||Math.ceil(reqVa/1000)*1000);
  const invLab=invVa>=2000?(invVa/1000)+' kVA':(invVa+' VA');
  const bats=invVa<=1100?1:invVa<=2000?2:invVa<=3000?4:invVa<=5000?4:8;
  const sysV=bats*12;
  // Battery Ah needed = (totW * hrs) / (sysV * 0.85 eff * 0.80 DoD)
  const rawAh=totW>0?(totW*h)/(sysV*0.85*0.80):0;
  const ahSizes=[100,150,180,200,220];
  const batAh=rawAh===0?0:(ahSizes.find(a=>a>=rawAh)||220);
  const estHrs=totW>0?((batAh*sysV*0.85*0.80)/totW).toFixed(1):'0.0';
  const wire=invVa<=1100?'1.5 sq.mm Cu (16A SP MCB)':invVa<=2000?'2.5 sq.mm Cu (20A DP MCB)':'4.0 sq.mm Cu (32A DP MCB)';
  return {totW,reqVa,invVa,invLab,bats,sysV,batAh,estHrs,wire};
}
function pdfMeterLoadSheet(o){const g=gstCfg(),NAV=[.06,.09,.16],LT=[.95,.97,1],WHT=[1,1,1];
  return pdfMake('METER LOAD · '+String(o.client||'SITE').toUpperCase(),c=>{const{T,R,L,F,ML,MR,PW,CW,RED,BLK,GRY}=c;
  c.blank();c.noFoot=0;F(0,0,PW,78,NAV);
  T(ML,28,g.coName||'M.K. ELECTRICALS','B',17,WHT);
  T(ML,42,c.fit(CO.addr,320,'H',7.5),'H',7.5,[.85,.91,.99]);
  T(ML,54,'GSTIN: '+(g.gstin||'27AYCPS8856Q1Z9')+'  |  Ph: +91 9822535401','H',7.5,[.85,.91,.99]);
  T(PW-MR,28,'CONNECTED LOAD SHEET','B',11.5,[1,.88,.55],'r');
  T(PW-MR,43,'MSEDCL METER PERMISSION','B',8.5,WHT,'r');
  T(PW-MR,57,'Date: '+o.date,'H',8,[.85,.91,.99],'r');
  c.y=94;
  F(ML,c.y,CW,38,LT);R(ML,c.y,CW,38,.6);
  T(ML+10,c.y+15,'APPLICANT / CLIENT: '+String(o.client||'—').toUpperCase(),'B',9.5,BLK);
  T(ML+10,c.y+29,'SITE ADDRESS: '+c.fit(String(o.addr||'Pune'),CW-24,'H',8.5),'H',8.5,GRY);
  c.y+=50;
  c.table([{w:28,al:'r'},{al:'l'},{w:52,al:'r'},{w:68,al:'r'},{w:78,al:'r'}],['SR.','APPLIANCE / POINT','QTY','WATT / UNIT','TOTAL WATTS'],
    [...o.rows.map((r,i)=>[i+1,r[0],r[1],r[2]+' W',r[3]+' W']),{cells:['','TOTAL CONNECTED LOAD','','',o.spec.totW+' W ('+o.spec.connKw+' kW)'],bold:1}]);
  c.y+=14;c.need(96);T(ML+4,c.y+8,'MSEDCL SANCTION & EQUIPMENT RECOMMENDATION','B',9.5,RED);c.y+=14;
  c.table([{w:190,al:'l'},{al:'l'}],['PARAMETER','RECOMMENDED SPECIFICATION'],[
    ['Total Connected Load',`${o.spec.totW} W (${o.spec.connKw} kW)`],
    [`Demand Load (Diversity ${o.df}%)`,`${o.spec.demKw} kW`],
    ['Recommended Sanctioned Load',`${o.spec.sancKw} kW`],
    ['Required Connection Type',o.spec.phase],
    ['Estimated Full Load Current',`${o.spec.amps} Amps`],
    ['Recommended Main Service Cable',o.spec.cable],
    ['Recommended Main Switchgear',o.spec.mcb]
  ]);
  c.y+=34;L(ML+4,c.y+24,ML+165,c.y+24,.5,BLK);T(ML+4,c.y+36,'Client / Applicant Signature','B',8,GRY);
  L(PW-MR-175,c.y+24,PW-MR-4,c.y+24,.5,BLK);T(PW-MR-4,c.y+36,'For M.K. ELECTRICALS (Licensed Contractor)','B',8,BLK,'r')})}

V.calc=()=>{const ct=S.tab.ct||'wire';
  const st=S.f.calc||(S.f.calc={v:'2000',u:'w',ph:'1',pf:'0.85',len:'20'});
  const ms=S.f.mload||(S.f.mload={client:'',addr:'',df:'80',q:{0:10,1:4,2:6,4:1,7:1},extra:0});
  const is=S.f.iload||(S.f.iload={hrs:'3',q:{0:6,1:3,2:1,3:1},extra:0});
  let body=tabs('ct',[['wire','Wire & MCB'],['meter','Meter Load'],['inv','Inverter Load']],'wire');
  if(ct==='wire'){
    const r=calcElec(st.v,st.u,st.ph,st.pf);
    const mcbNum=parseInt(String(r.mcb).replace(/[^0-9]/g,''))||16;
    const pct=Math.min(100,Math.round((parseFloat(r.amps)/mcbNum)*100));
    const arcCol=pct>85?'#DC2626':pct>65?'#F59E0B':'#059669';
    const dash=Math.round((pct/100)*157);
    const pre=(l,v,u,ph)=>`<button class="chip" data-a="calcPre" data-v="${v}:${u}:${ph}">${l}</button>`;
    body+=`<div class="card" style="text-align:center;padding:16px 14px 12px">
      <svg width="168" height="96" viewBox="0 0 168 96" style="overflow:visible">
        <path d="M 18 84 A 66 66 0 0 1 150 84" fill="none" stroke="#E2E8F0" stroke-width="12" stroke-linecap="round"/>
        <path id="cr_arc" d="M 18 84 A 66 66 0 0 1 150 84" fill="none" stroke="${arcCol}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${dash} 210" style="transition:stroke-dasharray .38s cubic-bezier(.22,1,.36,1),stroke .3s"/>
        <text x="84" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#0F172A" id="cr_a">${r.amps} A</text>
        <text x="84" y="82" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" id="cr_pct">${pct}% of ${r.mcb}</text>
      </svg>
    </div>
    <div class="card">
      <div class="eyebrow" style="margin-bottom:8px">Quick Presets</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
        ${pre('1.5T AC (1.8kW)','1.8','kw','1')}${pre('Geyser (2kW)','2','kw','1')}${pre('Office DB (5kW)','5','kw','1')}${pre('3-Ph DB (15kW)','15','kw','3')}${pre('3 HP Motor','3','hp','3')}
      </div>
      <div class="row" style="gap:8px;margin-bottom:10px">
        <div style="flex:1"><label class="l" style="margin-top:0">Load Value</label><input class="in" id="cv" inputmode="decimal" value="${esc(st.v)}" data-a="calcIn" data-f="v"></div>
        <div style="width:104px"><label class="l" style="margin-top:0">Unit</label><select class="in" data-a="calcIn" data-f="u"><option value="w"${st.u==='w'?' selected':''}>Watts</option><option value="kw"${st.u==='kw'?' selected':''}>kW</option><option value="hp"${st.u==='hp'?' selected':''}>HP</option></select></div>
      </div>
      <div class="row" style="gap:8px">
        <div style="flex:1"><label class="l" style="margin-top:0">Supply Phase</label><select class="in" data-a="calcIn" data-f="ph"><option value="1"${st.ph==='1'?' selected':''}>1-Phase (230V)</option><option value="3"${st.ph==='3'?' selected':''}>3-Phase (415V)</option></select></div>
        <div style="width:110px"><label class="l" style="margin-top:0">Power Factor</label><input class="in" inputmode="decimal" value="${esc(st.pf)}" data-a="calcIn" data-f="pf"></div>
      </div>
    </div>
    <div class="calc-res">
      <div class="calc-box hi"><span>LOAD CURRENT</span><b id="cr_a2">${r.amps} A</b><small id="cr_w2">${r.w} W total</small></div>
      <div class="calc-box"><span>COPPER WIRE</span><b id="cr_w">${r.wire}</b><small>IS 694 FRLS Cu</small></div>
      <div class="calc-box"><span>MCB / BREAKER</span><b id="cr_m">${r.mcb}</b><small>C-Curve / Inductive</small></div>
      <div class="calc-box"><span>CONDUIT PIPE</span><b id="cr_c">${r.cond}</b><small>ISI Medium/Heavy</small></div>
    </div>`;
  } else if(ct==='meter'){
    const totW=METER_ITEMS.reduce((a,it,i)=>a+(+(ms.q[i]||0)*it[1]),0)+Math.max(0,+ms.extra||0);
    const sp=calcMeterSpec(totW,ms.df);
    body+=`<div class="calc-res" style="margin-top:0;margin-bottom:12px">
      <div class="calc-box hi"><span>SANCTIONED LOAD</span><b>${sp.sancKw} kW</b><small>Connected: ${sp.connKw} kW (${sp.totW} W)</small></div>
      <div class="calc-box"><span>CONNECTION TYPE</span><b style="font-size:17px;color:${sp.threePh?'#DC2626':'#059669'}">${sp.phase}</b><small>Est. ${sp.amps} Amps</small></div>
      <div class="calc-box"><span>MAIN CABLE</span><b style="font-size:14px">${sp.cable}</b><small>Service main</small></div>
      <div class="calc-box"><span>MAIN SWITCHGEAR</span><b style="font-size:13.5px">${sp.mcb}</b><small>Distribution board</small></div>
    </div>
    <div class="card" style="padding:12px 14px">
      <div class="row" style="gap:8px;margin-bottom:8px">
        <div style="flex:1"><label class="l" style="margin-top:0">Diversity Factor</label><select class="in" data-a="mLoadF" data-f="df" style="height:38px"><option value="100"${ms.df==='100'?' selected':''}>100% (Full Load)</option><option value="90"${ms.df==='90'?' selected':''}>90% (Commercial)</option><option value="80"${ms.df==='80'?' selected':''}>80% (Residential)</option><option value="70"${ms.df==='70'?' selected':''}>70% (Large Flat)</option></select></div>
        <div style="width:120px"><label class="l" style="margin-top:0">Extra Watts</label><input class="in" inputmode="numeric" placeholder="0" value="${ms.extra||''}" data-a="mLoadF" data-f="extra" style="height:38px;text-align:right"></div>
      </div>
      <div class="row" style="gap:8px">
        <input class="in" placeholder="Client / Site Name (for PDF)" value="${esc(ms.client||'')}" data-a="mLoadF" data-f="client" style="flex:1;height:38px">
        <button class="btn sm" style="flex:none;padding:0 12px" data-a="meterPdf">${ic('dl',15)} Load PDF</button>
      </div>
    </div>
    <div class="eyebrow" style="margin:6px 2px 8px">Connected Appliances &amp; Points</div>
    ${METER_ITEMS.map((it,i)=>{const q=+(ms.q[i]||0);return `<div class="cnt-sm${q?' active':''}"><div class="nm">${esc(it[0])}<span>${it[1]} W each · ${q*it[1]} W</span></div><div class="c"><button type="button" data-a="mStep" data-v="${i}:-1">−</button><span class="cnt-val">${q}</span><button type="button" class="p" data-a="mStep" data-v="${i}:1">+</button></div></div>`}).join('')}`;
  } else {
    const totW=INV_ITEMS.reduce((a,it,i)=>a+(+(is.q[i]||0)*it[1]),0)+Math.max(0,+is.extra||0);
    const iv=calcInvSpec(totW,is.hrs);
    body+=`<div class="calc-res" style="margin-top:0;margin-bottom:12px">
      <div class="calc-box hi"><span>INVERTER SIZE</span><b>${iv.invLab}</b><small>${iv.totW} W backup load</small></div>
      <div class="calc-box"><span>BATTERY BANK</span><b style="font-size:17px;color:#1D4ED8">${iv.bats} × ${iv.batAh} Ah</b><small>${iv.sysV}V Tubular · ~${iv.estHrs} hrs</small></div>
      <div class="calc-box"><span>INVERTER WIRE</span><b style="font-size:13.5px">${iv.wire}</b><small>Dedicated phase line</small></div>
      <div class="calc-box"><span>HALF-LOAD BACKUP</span><b>~${(parseFloat(iv.estHrs)*2).toFixed(1)} hrs</b><small>At 50% running load</small></div>
    </div>
    <div class="card" style="padding:12px 14px">
      <div class="row" style="gap:8px;align-items:flex-end">
        <div style="flex:1"><label class="l" style="margin-top:0">Target Backup Hours</label><select class="in" data-a="iLoadF" data-f="hrs" style="height:38px">${[2,3,4,6,8].map(h=>`<option value="${h}"${String(is.hrs)===String(h)?' selected':''}>${h} Hours</option>`).join('')}</select></div>
        <div style="width:110px"><label class="l" style="margin-top:0">Extra Watts</label><input class="in" inputmode="numeric" placeholder="0" value="${is.extra||''}" data-a="iLoadF" data-f="extra" style="height:38px;text-align:right"></div>
        <button class="btn sm" style="flex:none;padding:0 12px;height:38px" data-a="shareInvCalc">${ic('share',15)} Share</button>
      </div>
    </div>
    <div class="eyebrow" style="margin:6px 2px 8px">Appliances on Inverter Backup</div>
    ${INV_ITEMS.map((it,i)=>{const q=+(is.q[i]||0);return `<div class="cnt-sm${q?' active':''}"><div class="nm">${esc(it[0])}<span>${it[1]} W each · ${q*it[1]} W</span></div><div class="c"><button type="button" data-a="iStep" data-v="${i}:-1">−</button><span class="cnt-val">${q}</span><button type="button" class="p" data-a="iStep" data-v="${i}:1">+</button></div></div>`}).join('')}`;
  }
  return screen({top:top('Load, Meter & Inverter'),body})};

/* --- Anti-Scam Live Staff ID Verifier --- */
V.verify=q=>{
  const pid=q&&q.get('id')||S.f.vid||'';const psig=q&&q.get('sig')||S.f.vsig||'';
  const res=S.f.vres||((q&&q.get('id'))?verifyIdInput(pid,psig):null);
  return screen({top:top('Verify Staff ID'),body:`
  <div class="card">
    <div class="eyebrow" style="margin-bottom:6px">Anti-Scam Gate Pass Check</div>
    <p class="sub" style="margin-bottom:12px">Scan a Staff ID QR code or enter the Employee ID &amp; Security Seal to verify authenticity against live M.K. Electricals records.</p>
    <div class="row" style="gap:8px;margin-bottom:10px">
      <div style="flex:1"><label class="l" style="margin-top:0">Employee ID or QR Link</label><input class="in" id="ver_id" placeholder="e.g. MK003" value="${esc(pid)}"></div>
      <div style="flex:1"><label class="l" style="margin-top:0">Security Seal (MKV)</label><input class="in" id="ver_sig" placeholder="MKV-XXXX-XXXX" value="${esc(psig)}"></div>
    </div>
    <div class="row" style="gap:8px">
      <button class="btn ghost" style="flex:1" data-a="scanIdQr">${ic('cam',18)} Scan QR</button>
      <button class="btn" style="flex:1.2" data-a="runIdVerify">${ic('shield',18)} Verify Now</button>
    </div>
    <div id="qrCamWrap" style="display:none;margin-top:12px"></div>
  </div>
  ${res?`<div class="ver-card ${res.ok?'ok':'bad'}">
    <div class="ver-ico">${res.ok?'✓':'✕'}</div>
    <h3>${res.ok?'VERIFIED M.K. ELECTRICALS STAFF':'INVALID / UNVERIFIED ID'}</h3>
    ${res.ok&&res.u?`<p>${esc(res.u.name)} · <b>${esc(res.u.id)}</b> (${esc(res.u.title||'Staff')})</p>
      <div class="ver-pill">Security Seal: <b>${esc(res.sig)}</b></div>
      ${res.warn?`<p style="font-size:11.5px;margin-top:6px;opacity:.85">${esc(res.warn)}</p>`:''}
      <div class="ver-meta">Status: <b>${openAtt(res.u.id)?'ON DUTY · '+esc(sName(openAtt(res.u.id).siteId)):'Active Employee'}</b></div>`
    :`<p>${esc(res.reason||'Do not grant site access.')}</p><div class="ver-pill">ANTI-SCAM ALERT · DO NOT ACCEPT</div>`}
  </div>`:''}`})};

/* --- attendance --- */
V.att=q=>{const u=me();const o=openAtt(u.id);const sid=S.f.attSite||(o&&o.siteId)||u.siteId||'';const site=siteBy(sid);const pos=S.pos;
  let d=null;if(site&&pos&&site.lat!=null)d=hav(pos.lat,pos.lng,site.lat,site.lng);
  const inside=d!=null&&d<=site.radius;const qc=pos?(pos.acc<=30?'g':pos.acc<=75?'f':'w'):'';const weak=qc==='w';
  if(!o&&site&&site.lat!=null&&!pos&&!S.locating&&S.autoTried!==sid){S.autoTried=sid;S.after=()=>locate()}
  const st=o?{c:'ok',i:'check',t:'On site · '+esc(sName(o.siteId)),s:'Since '+fTime(o.in)+' · '+fDur(Date.now()-o.in)}
   :!site?{c:'',i:'pin',t:'Choose a site',s:'Pick where you are working today'}
   :site.lat==null?{c:'warn',i:'pin',t:'Site has no GPS pin',s:'Ask the owner to set the site location'}
   :S.locating?{c:'load',i:'locate',t:'Finding your location…',s:'Stay outside or near a window for a better signal'}
   :!pos?{c:'',i:'locate',t:'Location needed',s:'Tap “Get my location” to continue'}
   :weak?{c:'warn',i:'locate',t:'Weak GPS signal',s:'Move to open sky, then refresh (±'+Math.round(pos.acc)+' m)'}
   :inside?{c:'ok',i:'check',t:'You’re at '+esc(site.name),s:'Inside the site boundary — ready to check in'}
   :{c:'bad',i:'pin',t:Math.round(d)+' m from '+esc(site.name),s:'Move closer — the boundary is '+site.radius+' m'};
  const mine=DB.att.filter(a=>a.uid===u.id).sort((a,b)=>b.in-a.in).slice(0,8);
  const tg=a=>a.far?'<span class="tag warn">Outside</span>':a.ver===false?'<span class="tag warn">Unverified</span>':a.ver?'<span class="tag ok">Verified</span>':'';
  return screen({top:top('Attendance',{right:`<span class="pill">${o?'Active':'Inactive'}</span>`}),body:`
  <div class="stat ${st.c}"><span class="rg">${ic(st.i)}</span><div><b>${st.t}</b><span class="s">${st.s}</span></div></div>
  ${o&&!isOwner()?`<div class="stat ok" style="padding:10px 14px"><span class="rg">${ic('locate',18)}</span><div><b>Live GPS sharing ON</b><span class="s">${nat('startTracking')?'Visible in your phone status bar · auto-updates every ~15 s':'Keep app open while on shift'}${pos?' · ±'+Math.round(pos.acc)+' m':''}</span></div></div>`:''}
  ${o?'':`<select class="in" id="attSite" data-a="attSite" style="margin-bottom:12px">${siteOpts(sid)}</select>`}
  ${mapSvg(site,pos,null,{k:'att'+sid,l:'voyager'})}
  <div class="row" style="margin-bottom:12px"><div class="card metric" style="margin:0"><span class="sub">GPS signal</span><b><span class="sig ${qc}"><i class="on"></i><i class="${qc==='g'||qc==='f'?'on':''}"></i><i class="${qc==='g'?'on':''}"></i></span><span style="font-size:17px">${pos?'±'+Math.round(pos.acc)+' m':'—'}</span></b></div><div class="card metric" style="margin:0"><span class="sub">${site?'Distance / radius':'Site radius'}</span><b style="font-size:16px;white-space:nowrap">${site?(d!=null?Math.round(d)+' / ':'')+site.radius+' m':'—'}</b></div></div>
  <div class="row" style="gap:8px;margin-bottom:12px"><button class="btn ghost sm" style="flex:1" data-a="locate">${ic('locate',16)} ${S.locating?'Locating…':(pos?'Refresh GPS':'Get GPS')}</button>${!o&&site?`<button class="btn ghost sm" style="flex:1" data-a="codeCheckin" data-v="${site.id}">${ic('shield',16)} Site Code</button>`:''}</div>
  ${mine.length?`<div class="eyebrow" style="margin:6px 0">Recent</div><div class="card" style="padding:4px 14px">${mine.map(a=>`<div class="li"><div class="t"><b>${fDate(a.in)} · ${esc(sName(a.siteId))}</b><span>${fTime(a.in)} → ${a.out?fTime(a.out)+' ('+fDur(a.out-a.in)+')':'on site'}</span></div>${tg(a)}</div>`).join('')}</div>`:'<p class="sub" style="text-align:center">No attendance recorded yet.</p>'}`},
  o?`<button class="btn red" data-a="checkout">Check out</button>`:`<button class="btn" data-a="checkin">Check in</button>`,navBar('att'))};

/* --- tasks --- */
const TASK_TPLS=[
  ['Wall Chasing & Conduiting',['Mark point levels with client/architect','Chase walls & lay 25mm PVC conduit','Fix modular metal boxes plumb & flush','Clear debris from work area']],
  ['Wire & Cable Pulling',['Pull Polycab/RR FR wires phase-wise','Color-code R/Y/B, Neutral & Green Earth','Leave 200mm service loops at switch boxes','Label all circuits at DB end']],
  ['DB Dressing & MCB',['Install SPN/TPN DB level & secure','Dress phase, neutral & earth bars cleanly','Install RCCB/ELCB + circuit MCBs','Test trip button & label circuit chart']],
  ['Switch & Fitting Fixing',['Fix modular switches, sockets & regulators','Mount LED lights, fans & profiles','Check polarity & fan regulator speed','Wipe plates & test every point']],
  ['Earthing & Testing',['Install copper earth plate/rod & strip','Check earth resistance & continuity','Megger insulation test all circuits','Joint handover sign-off with client']],
  ['Fault Troubleshooting',['Isolate main supply & lock out DB','Locate earth leakage / short circuit','Replace faulty MCB / wire / socket','Load test & restore power safely']]
];
V.tasks=()=>{const o=isOwner();const f=S.tab.tk||'open';const qy=String(S.f.tkq||'').trim().toLowerCase();
  let L=DB.tasks.filter(t=>o||t.uid===DB.sess);
  L=L.filter(t=>(f==='all'||(f==='open'?t.status!=='done':t.status==='done'))&&(!qy||t.title.toLowerCase().includes(qy)||uName(t.uid).toLowerCase().includes(qy)||sName(t.siteId).toLowerCase().includes(qy))).sort((a,b)=>b.ts-a.ts);
  const pr={urgent:'bad',high:'bad',medium:'warn',low:'mut'};
  const now=Date.now();
  return screen({top:top(o?'Tasks':'My Tasks'),body:chips('tk',[['open','Open'],['done','Done'],['all','All']],'open')
  +`<input class="in" id="tkq" data-a="tkq" placeholder="Search tasks, staff or site…" value="${esc(S.f.tkq||'')}" style="height:40px;margin-bottom:10px">`
  +(L.length?`<div class="card" style="padding:4px 14px">${L.map(t=>{
    const od=t.status!=='done'&&t.due&&new Date(String(t.due).replace(' ','T')).getTime()<now;
    const cl=Array.isArray(t.chk)?t.chk:[],cd=cl.filter(x=>x.d).length;
    return `<div class="li tk-p-${esc(t.priority||'medium')}" data-a="go" data-v="${o?'assign?id='+t.id:'update?task='+t.id}" ${o?`data-ctx="task:${t.id}"`:''}><div class="ic">${ic('check')}</div><div class="t"><b>${esc(t.title)}</b><span>${o?esc(uName(t.uid))+' · ':''}${esc(sName(t.siteId))}${t.due?' · due '+esc(t.due):''}${cl.length?` · ${cd}/${cl.length} steps`:''}</span>${cl.length?`<div class="tk-bar"><i style="width:${Math.round((cd/cl.length)*100)}%"></i></div>`:''}</div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="tag ${t.status==='done'?'ok':pr[t.priority]||'mut'}">${t.status==='done'?'Done':t.status==='review'?'In review':esc(t.priority==='urgent'?'URGENT':(t.priority||'task'))}</span>${od?'<span class="tag bad" style="font-size:9.5px;padding:2px 6px">Overdue</span>':''}</div></div>`;
  }).join('')}</div>`:empty('check','No tasks',o?'Assign a task to a team member.':'Tasks assigned to you will show up here.'))},o?`<button class="btn" data-a="go" data-v="assign">${ic('plus',20)} Give a task</button>`:'',navBar())};

V.assign=q=>{const ex=q&&q.get('id')?DB.tasks.find(t=>t.id===q.get('id')):null,f=S.f;
  if(f.tedit!==(ex?ex.id:'new')){f.tedit=ex?ex.id:'new';f.tprio=ex?ex.priority||'medium':'medium';f.tchk=ex&&Array.isArray(ex.chk)?ex.chk.map(x=>({...x})):[];f.tt=ex?ex.title:'';f.tu=ex?ex.uid:'';f.ts=ex?ex.siteId:'';const dd=ex&&ex.due?String(ex.due).split(' '):['',''];f.td=dd[0]||'';f.tm=dd[1]||'';f.tdt=ex?ex.details||'':''}
  const chk=f.tchk||[];
  return screen({top:top(ex?'Edit Task':'Assign Task',{right:ex?`<button class="ib" data-a="shareTask" data-v="${ex.id}" aria-label="Share on WhatsApp">${ic('share',18)}</button>`:''}),body:`
  ${!ex?`<div class="eyebrow" style="margin:0 2px 6px">Quick Electrical Templates</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${TASK_TPLS.map((tp,i)=>`<button class="chip" data-a="taskTpl" data-v="${i}">${esc(tp[0])}</button>`).join('')}</div>`:''}
  ${field('tt','Task title','What needs to be done?','text',f.tt?`value="${esc(f.tt)}"`:'')}
  <label class="l">Assign to</label><select class="in" id="tu">${empOpts(f.tu||'')}</select>
  <label class="l">Site</label><select class="in" id="ts">${siteOpts(f.ts||'')}</select>
  <label class="l">Priority</label>${seg('tprio',[['low','Low'],['medium','Medium'],['high','High'],['urgent','Urgent']],f.tprio||'medium')}
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
    <button class="chip" data-a="taskDue" data-v="0">Today 6 PM</button>
    <button class="chip" data-a="taskDue" data-v="1">Tomorrow</button>
    <button class="chip" data-a="taskDue" data-v="3">+3 Days</button>
  </div>
  <div class="row"><div>${field('td','Due date','','date',f.td?`value="${esc(f.td)}"`:'')}</div><div>${field('tm','Due time','','time',f.tm?`value="${esc(f.tm)}"`:'')}</div></div>
  <div class="eyebrow" style="margin:14px 2px 6px">Site Checklist / Sub-tasks (${chk.filter(x=>x.d).length}/${chk.length})</div>
  <div class="card" style="padding:10px 12px">
    ${chk.length?chk.map((c,i)=>`<div class="chk-row"><button class="chk-box${c.d?' on':''}" data-a="chkTog" data-v="${i}">${c.d?'✓':''}</button><span class="${c.d?'done':''}" style="flex:1;font-size:13px">${esc(c.t)}</span><button class="ib" style="width:28px;height:28px" data-a="chkDel" data-v="${i}">${ic('x',14)}</button></div>`).join(''):'<div class="sub" style="margin-bottom:6px">No checklist steps yet — tap a template above or add steps below.</div>'}
    <div class="row" style="gap:6px;margin-top:6px"><input class="in" id="newChk" placeholder="Add step e.g. Test earthing…" style="flex:1;height:38px"><button class="btn ghost sm" data-a="chkAdd">+ Add</button></div>
  </div>
  <label class="l">Details &amp; Material Notes</label><textarea class="in" id="tdt" placeholder="Add room details, cable gauge, or special instructions">${esc(f.tdt||'')}</textarea>`},
  ex?`<button class="btn ghost" style="flex:.35" data-a="delTask" data-v="${ex.id}">${ic('trash',20)}</button><button class="btn ghost" style="flex:.65" data-a="shareTask" data-v="${ex.id}">${ic('share',16)} WhatsApp</button><button class="btn" data-a="saveTaskEdit" data-v="${ex.id}">Save changes</button>`:`<button class="btn" data-a="saveTask">Assign task</button>`)};

V.update=q=>{const u=me();const mine=DB.tasks.filter(t=>t.uid===u.id&&t.status!=='done');const tid=q.get('task')||S.f.utask||'';const st=S.f.ustat||'progress';const ph=S.f.uph||[];
  return screen({top:top('Daily Update'),body:`<label class="l">Task</label><select class="in" id="ut" data-a="utask">${opt(mine.map(t=>[t.id,t.title]),tid,mine.length?'Select task':'No open tasks')}</select>
  <label class="l">Status</label>${seg('ustat',[['pending','Pending'],['progress','In progress'],['done','Done']],st)}
  <label class="l">Notes</label><textarea class="in" id="un" placeholder="What was done today?">${esc(S.f.unotes||'')}</textarea>
  <button class="drop" data-a="addPhoto">${ic('cam',26)}<b>Add site photos</b>Tap to upload or take a photo</button>
  <div class="photos">${ph.map(p=>`<img src="${p}">`).join('')}</div>
  ${st==='done'?'<p class="sub" style="margin-top:12px">Marking a task Done sends it to the owner for approval.</p>':''}`},`<button class="btn" data-a="saveUpdate">Submit update</button>`,navBar('update'))};

/* --- materials --- */
V.mats=()=>{const o=isOwner();const f=S.tab.mt||'issued';const qy=(S.f.mq||'').toLowerCase();
  let L=DB.mats.filter(m=>o||m.uid===DB.sess);const ci=L.filter(m=>!m.ret).length,cr=L.filter(m=>m.ret).length;
  L=L.filter(m=>(f==='issued'?!m.ret:m.ret)&&(!qy||m.name.toLowerCase().includes(qy))).sort((a,b)=>b.ts-a.ts);
  return screen({top:top('Materials'),body:tabs('mt',[['issued','Issued ('+ci+')'],['returned','Returned ('+cr+')']],'issued')+`<input class="in" id="mq" data-a="mq" placeholder="Search materials" value="${esc(S.f.mq||'')}" style="margin-bottom:12px">`+(L.length?`<div class="card" style="padding:4px 14px">${L.map(m=>`<div class="li"><div class="ic">${ic('box')}</div><div class="t"><b>${esc(m.name)} · ${m.qty} ${esc(m.unit)}</b><span>${esc(uName(m.uid))} · ${esc(sName(m.siteId))} · ${fDT(m.ts)}${m.ret?' · returned '+m.retQty+' '+esc(m.unit):''}</span></div>${!m.ret&&m.returnable&&o?`<button class="btn sm ghost" data-a="retMat" data-v="${m.id}">Return</button>`:m.returnable&&!m.ret?'<span class="tag warn">Returnable</span>':''}</div>`).join('')}</div>`:empty('box',f==='issued'?'No materials issued':'Nothing returned yet','Issue materials to a site or team member and log what comes back.'))},
  `<button class="btn" data-a="go" data-v="issuemat">${ic('plus',20)} ${o?'Issue Material':'Request Material'}</button>`,'')};

const MAT_PRESETS=[['25mm PVC Pipe','pcs'],['25mm PVC Bend','pcs'],['25mm Saddle','box'],['8M Metal Box','pcs'],['6M Metal Box','pcs'],['4M Metal Box','pcs'],['3M Metal Box','pcs'],['1.0 sqmm Polycab FR Wire','coil'],['1.5 sqmm Polycab FR Wire','coil'],['2.5 sqmm Polycab FR Wire','coil'],['4.0 sqmm Polycab FR Wire','coil'],['CAT6 LAN Cable','box'],['PVC Insulation Tape','roll'],['POP Bag','kg'],['Fasteners','pcs'],['32A MCB','pcs'],['40A 4P RCCB','pcs']];
const matCatalog=()=>{const seen=new Set(),out=[];const add=(n,u)=>{const k=String(n||'').trim().toLowerCase();if(!k||seen.has(k))return;seen.add(k);out.push([n.trim(),u||'pcs'])};
  MAT_PRESETS.forEach(a=>add(a[0],a[1]));
  (DB.mats||[]).forEach(m=>add(m.name,m.unit));
  (DB.rates||[]).forEach(r=>add(r.n,r.u==='Nos'?'pcs':r.u==='Mtr'?'m':'pcs'));
  return out};
V.issuemat=()=>{const o=isOwner();return screen({top:top(o?'Give Material to Staff':'Request Material'),body:`
  <div class="eyebrow" style="margin:0 2px 6px">Quick-Pick Common Materials</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${MAT_PRESETS.slice(0,8).map(a=>`<button class="chip" data-a="matPick" data-n="${esc(a[0])}" data-u="${esc(a[1])}">${esc(a[0])}</button>`).join('')}</div>
  <label class="l" style="margin-top:0">Material</label>
  <input class="in" id="mn" data-a="matAc" placeholder="Type 2 letters or tap a quick-pick above…" autocomplete="off">
  <div id="matDrop"></div>
  <div class="row"><div>${field('mqty','Quantity','0','number','inputmode="decimal" min="0"')}</div><div><label class="l">Unit</label><select class="in" id="mu">${opt(['pcs','m','box','kg','roll','set','coil','ltr'].map(x=>[x,x]),'pcs','Select unit')}</select></div></div>
  ${o?`<label class="l">Issue to</label><select class="in" id="mw">${empOpts('')}</select>`:''}
  <label class="l">Site</label><select class="in" id="ms">${siteOpts(me().siteId||'')}</select>
  <div class="card sw" style="margin-top:16px"><div><b>Returnable item</b><div class="sub">Track leftovers when the job ends</div></div><button class="tg on" id="mret" data-a="tg" aria-label="Returnable"></button></div>
  ${o?'':'<p class="sub">Your request goes to the owner for approval.</p>'}`},`<button class="btn" data-a="saveMat">${o?'Issue Material':'Send request'}</button>`)};

/* --- tools --- */
const TOOLS=['Grinder','Drill','Hammer','Breaker','Amp Meter','Multimeter'];
V.tools=()=>{const o=isOwner();const f=S.tab.tl||'issued';const tf=S.tab.tlf||'All';let L=DB.tools.filter(t=>o||t.uid===DB.sess);const ci=L.filter(t=>!t.ret).length,cr=L.filter(t=>t.ret).length;
  L=L.filter(t=>(f==='issued'?!t.ret:t.ret)&&(tf==='All'||t.type===tf)).sort((a,b)=>b.ts-a.ts);const td=today();
  return screen({top:top('Tools'),body:tabs('tl',[['issued','Issued ('+ci+')'],['returned','Returned ('+cr+')']],'issued')+chips('tlf',['All',...TOOLS].map(x=>[x,x]),'All')+(L.length?`<div class="card" style="padding:4px 14px">${L.map(t=>`<div class="li"><div class="ic">${ic('tool')}</div><div class="t"><b>${esc(t.type)} · ${esc(t.tag)}</b><span>${esc(uName(t.uid))} · ${esc(sName(t.siteId))}${t.by?' · return by '+esc(t.by):''}${t.ret?' · returned '+fDT(t.ret):''}</span></div>${!t.ret?(o?`<button class="btn sm ghost" data-a="retTool" data-v="${t.id}">Return</button>`:''):''}${!t.ret&&t.by&&t.by<td?'<span class="tag bad">Overdue</span>':''}</div>`).join('')}</div>`:empty('tool',f==='issued'?'No tools issued yet':'No returns yet','Issue a tool or meter to a team member and track it until it is returned.'))},
  `<button class="btn" data-a="go" data-v="issuetool">${ic('plus',20)} ${o?'Issue Tool / Meter':'Request Tool'}</button>`)};

V.issuetool=()=>{const o=isOwner();const t=S.f.ttype||'';return screen({top:top(o?'Issue Tool / Meter':'Request Tool'),body:`<div class="eyebrow" style="margin:4px 0 8px">Tool type</div><div class="grid" style="gap:10px">${TOOLS.map(x=>`<button class="tile" style="min-height:54px;font-size:14px;${t===x?'border-color:var(--acc);background:#EFF6FF':''}" data-a="tooltype" data-v="${x}">${x}</button>`).join('')}</div>
  ${o?field('ttag','Tool / meter ID','Serial or tag number')+`<label class="l">Issue to</label><select class="in" id="tw">${empOpts('')}</select>`:''}
  <label class="l">Site</label><select class="in" id="tsite">${siteOpts(me().siteId||'')}</select>
  ${field('tby','Return by','','date')}${o?'':'<p class="sub" style="margin-top:12px">Your request goes to the owner for approval.</p>'}`},`<button class="btn" data-a="saveTool">${o?'Issue Tool':'Send request'}</button>`)};

/* --- BOQ / survey --- */
const PTS=[['light','Light points'],['fan','Fan points'],['sw','Switches'],['sock','Sockets'],['ac','AC points'],['tv','TV / data points']];
V.boq=()=>{const sid=S.f.bsite||me().siteId||(DB.sites[0]&&DB.sites[0].id)||'';const L=DB.surveys.filter(s=>s.siteId===sid);
  const corePts=L.reduce((a,s)=>a+PTS.reduce((b,p)=>b+(s.c[p[0]]||0),0),0);
  let nosEx=0,wireTot=0,mcbTot=0;
  L.forEach(s=>(s.x||[]).filter(i=>+i.q>0).forEach(i=>{const k=boqCat(i.n,i.u);if(k==='mcb')mcbTot+=+i.q;else if(k==='wire')wireTot+=+i.q;else nosEx+=+i.q}));
  const allNos=corePts+nosEx;
  return screen({top:top('Site Survey',{right:sid&&L.length?`<button class="ib" data-a="boqExport" aria-label="Export">${ic('share')}</button>`:''}),body:`<label class="l" style="margin-top:0">Site</label><select class="in" id="bs" data-a="bsite">${siteOpts(sid)}</select><div style="height:12px"></div>
  ${sid&&L.length?`<div class="card"><div class="eyebrow">Site Survey Summary · ${L.length} Room${L.length===1?'':'s'}</div>
    <div class="boq-sum-grid">
      <div class="boq-kpi"><b>${allNos}</b><span>Points (Nos)</span></div>
      <div class="boq-kpi"><b>${wireTot}</b><span>Wire / Cable</span></div>
      <div class="boq-kpi"><b>${mcbTot}</b><span>MCB / DB</span></div>
    </div></div>
  <div class="card" style="padding:4px 14px">${L.map(s=>`<div class="li" data-a="go" data-v="room?id=${s.id}"><div class="ic">${ic('list')}</div><div class="t"><b>${esc(s.room)}</b><span>${PTS.filter(p=>s.c[p[0]]).map(p=>s.c[p[0]]+' '+p[1].split(' ')[0].toLowerCase()).join(' · ')||((s.x||[]).length?'':'No points')}${(s.x||[]).length?((PTS.some(p=>s.c[p[0]])?' · ':'')+'+'+s.x.length+' other item'+(s.x.length>1?'s':'')):''}</span></div>${ic('chev',18)}</div>`).join('')}</div>`:empty('list',sid?'No rooms added':'Pick a site','Add a room, then record Nos points, wire running &amp; MCB/DB items.')}`},
  sid?`${isOwner()&&L.length?`<button class="btn ghost" style="flex:.7" data-a="newBill" data-v="${sid}">Make bill</button>`:''}<button class="btn" data-a="go" data-v="room?site=${sid}">${ic('plus',20)} Add Room / Survey</button>`:'')};
const boqCat=(n,u)=>{const s=String(n||'').toLowerCase(),un=String(u||'').toLowerCase();
  if(/mcb|rccb|rcbo|elmcb|\bdb\b|submain|main line|tpn|earthing|erthing|patti/.test(s))return 'mcb';
  if(un==='rft'||un==='mtr'||un==='rmt'||/running|cable|wire|conduit|condut|profile/.test(s))return 'wire';
  return 'pts'};
const CORE_NOS=new Set(['LIGHT POINT','FAN POINT','SWITCH PLATE FIXING','6AMP PLUG POINT','A/C POINT','TV / DATA POINT']);
const PTS_META={light:['LIGHT POINT','Nos'],fan:['FAN POINT','Nos'],sw:['SWITCH BOARD / PLATE','Nos'],sock:['6AMP / 16AMP SOCKET POINT','Nos'],ac:['A/C POINT','Nos'],tv:['TV / DATA POINT','Nos']};
V.room=q=>{seedRates();const ex=q.get('id')&&DB.surveys.find(s=>s.id===q.get('id'));if(!S.f.rc||S.f.rid!==(ex?ex.id:'new'+q.get('site'))){S.f.rid=ex?ex.id:'new'+q.get('site');S.f.rc=ex?{...ex.c}:{};S.f.rname=ex?ex.room:'';S.f.rx=ex?(ex.x||[]).map(i=>({...i})):[];S.f.rmq=''}
  const c=S.f.rc,rx=S.f.rx||[],rtab=S.tab.rm||'pts',rq=String(S.f.rmq||'').trim().toLowerCase();
  const rxQty=nm=>{const f=rx.find(x=>String(x.n||'').toUpperCase()===nm.toUpperCase());return f?(+f.q||0):0};
  const nosRates=DB.rates.filter(r=>String(r.n||'').trim()&&!CORE_NOS.has(r.n.toUpperCase())&&boqCat(r.n,r.u)==='pts'&&String(r.u||'').toLowerCase()==='nos');
  const wireRates=DB.rates.filter(r=>String(r.n||'').trim()&&boqCat(r.n,r.u)==='wire');
  const mcbRates=DB.rates.filter(r=>String(r.n||'').trim()&&boqCat(r.n,r.u)==='mcb');
  const coreSum=Object.values(c).reduce((a,b)=>a+b,0);
  const nosExSum=rx.filter(x=>boqCat(x.n,x.u)==='pts').reduce((a,x)=>a+(+x.q||0),0);
  const tot=coreSum+nosExSum;
  const matchQ=s=>!rq||String(s||'').toLowerCase().includes(rq);
  const coreRow=(p)=>{const meta=PTS_META[p[0]]||[p[1].toUpperCase(),'Nos'];if(!matchQ(p[1]+' '+meta[0]))return '';
    const v=c[p[0]]||0;
    return `<div class="cnt-sm${v?' active':''}"><div class="nm">${esc(meta[0])}<span>${esc(p[1])} · Nos</span></div><div class="c"><button type="button" data-a="cnt" data-v="${p[0]}:-1">−</button><span class="cnt-val" id="c_${p[0]}" data-a="cntDirect" data-v="${p[0]}">${v}</span><button type="button" class="p" data-a="cnt" data-v="${p[0]}:1">+</button></div></div>`};
  const stepRow=(r)=>{if(!matchQ(r.n))return '';const v=rxQty(r.n);
    return `<div class="cnt-sm${v?' active':''}"><div class="nm">${esc(r.n)}<span>${esc(r.u)} · ₹ ${inr(r.r)}</span></div><div class="c"><button type="button" data-a="rxStep" data-n="${esc(r.n)}" data-u="${esc(r.u)}" data-d="-1">−</button><span class="cnt-val" data-a="rxDirect" data-n="${esc(r.n)}" data-u="${esc(r.u)}">${v}</span><button type="button" class="p" data-a="rxStep" data-n="${esc(r.n)}" data-u="${esc(r.u)}" data-d="1">+</button></div></div>`};
  return screen({top:top('Room Survey'),body:`<div class="card" style="display:flex;align-items:center;gap:10px"><div style="flex:1"><div class="sub">Room / Area</div><input class="in" id="rn" placeholder="Room name e.g. Master bedroom" value="${esc(S.f.rname)}" style="height:42px;margin-top:6px" data-a="rname"></div><div style="text-align:right"><b style="font-size:26px;color:var(--acc)" id="rtot">${tot}</b><div class="sub">Nos total</div></div></div>
  ${(()=>{const wCnt=rx.filter(x=>+x.q>0&&boqCat(x.n,x.u)==='wire').length,mCnt=rx.filter(x=>+x.q>0&&boqCat(x.n,x.u)==='mcb').length;return tabs('rm',[['pts',tot?`Points (Nos) · ${tot}`:'Points (Nos)'],['wire',wCnt?`Wire & Cable (${wCnt})`:'Wire & Cable'],['mcb',mCnt?`MCB / DB (${mCnt})`:'MCB / DB']],'pts')})()}
  <input class="in" id="rmq" data-a="rmq" placeholder="Filter items in this table…" value="${esc(S.f.rmq||'')}" style="height:38px;margin-bottom:10px">
  ${rtab==='pts'?`<div class="eyebrow" style="margin:2px 2px 8px">All Points &amp; Fittings (Nos)</div>${PTS.map(coreRow).join('')}${nosRates.map(stepRow).join('')}`:''}
  ${rtab==='wire'?`<div class="eyebrow" style="margin:2px 2px 8px">Wire &amp; Cable Running (Rft / Mtr)</div>${wireRates.filter(r=>matchQ(r.n)).map(r=>{const v=rxQty(r.n);return `<div class="cnt-sm${v?' active':''}"><div class="nm">${esc(r.n)}<span>${esc(r.u)} · ₹ ${inr(r.r)}</span></div><input class="in" inputmode="decimal" placeholder="0" value="${v||''}" data-a="rxSet" data-n="${esc(r.n)}" data-u="${esc(r.u)}" style="width:82px;height:36px;text-align:right"></div>`}).join('')}`:''}
  ${rtab==='mcb'?`<div class="eyebrow" style="margin:2px 2px 8px">MCBs, DBs &amp; Mainline Wiring</div>${mcbRates.map(stepRow).join('')}`:''}
  <div class="eyebrow" style="margin:18px 0 8px">Other items</div>${rx.map((it,i)=>rxHtml(it,i)).join('')}<button class="btn ghost" style="margin:6px 0 10px" data-a="rxAdd">${ic('plus',18)} Add item (wire, MCB, DB…)</button><p class="sub">Items with quantity 0 are not saved.</p>`},
  `${ex?`<button class="btn ghost" style="flex:.4" data-a="delRoom" data-v="${ex.id}">${ic('trash',20)}</button>`:''}<button class="btn" data-a="saveRoom" data-v="${ex?ex.id:''}" data-s="${esc(ex?ex.siteId:q.get('site')||'')}">Save room</button>`)};

/* --- ID card + staff --- */
function qrSvg(t){try{const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return ''}}
V.idcard=q=>{const u=userBy(q.get('uid')||DB.sess)||me();const s=siteBy(u.siteId);const own=u.id===DB.sess;
  const oa=openAtt(u.id),held=DB.tools.filter(t=>!t.ret&&t.uid===u.id),openT=DB.tasks.filter(t=>t.uid===u.id&&t.status!=='done');
  const validStr=new Date((u.joined||Date.now())+365*864e5).toLocaleDateString([], {month:'short',year:'numeric'});
  const seal=idVerifyCode(u),qrData=idQrPayload(u);
  const g=gstCfg();
  S.after=()=>{const sc=$('#idScene'),fl=$('#idFlipCard');if(!sc||!fl||!sc.addEventListener)return;
    sc.addEventListener('pointermove',e=>{if(fl.classList.contains('flipped'))return;const r=sc.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;fl.style.transform=`rotateY(${(px*12).toFixed(1)}deg) rotateX(${(-py*10).toFixed(1)}deg)`});
    sc.addEventListener('pointerleave',()=>{if(!fl.classList.contains('flipped'))fl.style.transform=''});
  };
  return screen({top:top(own?'My ID Card':'Staff Gate Pass & ID',{right:`<button class="ib" data-a="idPdf" data-v="${u.id}" aria-label="Download ID PDF">${ic('dl',18)}</button>`}),body:`
  <div class="idc-scene" id="idScene" data-a="idFlip">
    <div class="idc-flip" id="idFlipCard">
      <div class="idc-face idc-front">
        <div class="idc-slot"></div>
        <div class="idc-banner">
          <div style="display:flex;align-items:center;gap:9px"><div class="mk-logo-tile xs"><img src="assets/logo.png" alt="MK"></div><div style="text-align:left"><div style="font-size:14px;font-weight:900;letter-spacing:.8px;color:#fff">M.K. ELECTRICALS</div>
            <div style="font-size:9px;font-weight:600;letter-spacing:.4px;color:rgba(255,255,255,.78);margin-top:2px">LICENSED ELECTRICAL CONTRACTORS · PUNE</div></div></div>
          <span class="idc-status ${oa?'on':''}"><i class="live-ring"></i>${oa?'ON DUTY':(u.role==='owner'?'DIRECTOR':'ACTIVE')}</span>
        </div>
        <div class="idc-holo"></div>
        <div class="idc-body">
          <div class="idc-toprow">
            <div class="idc-photo"><div class="idc-photo-in">${u.photo?`<img src="${u.photo}">`:`<span>${esc(mIni(u.name))}</span>`}</div><i class="idc-chk">✓</i></div>
            <div class="idc-info">
              <div class="idc-name">${esc(u.name)}</div>
              <div class="idc-role">${esc(u.title||(u.role==='owner'?'Proprietor / Director':'Electrical Technician'))}</div>
              <div class="idc-empid">ID · <b>${esc(u.id)}</b>${u.blood?` &nbsp;|&nbsp; <span style="color:#DC2626">Blood: ${esc(u.blood)}</span>`:''}</div>
              <div class="idc-seal-chip">SEAL · ${esc(seal)}</div>
            </div>
          </div>
          <div class="idc-mid">
            <div class="idc-meta">
              <div><span>JOINED</span><b>${fDate(u.joined)}</b></div>
              <div><span>VALID THRU</span><b>${validStr}</b></div>
              <div><span>PHONE</span><b>${esc(u.phone||'+91 9822535401')}</b></div>
            </div>
            <div style="text-align:center;flex:none">
              <div class="idc-qr">${qrSvg(qrData)}</div>
              <div style="font-size:8.5px;font-weight:700;color:#475569;margin-top:4px;letter-spacing:.4px">SCAN TO VERIFY</div>
            </div>
          </div>
          <div class="idc-hint">Tap card to flip for Verification &amp; Emergency Details ↻</div>
        </div>
      </div>
      <div class="idc-face idc-back">
        <div class="idc-slot"></div>
        <div class="idc-banner" style="padding:14px 16px">
          <div style="text-align:left"><div style="font-size:12px;font-weight:800;letter-spacing:.8px;color:#F59E0B">OFFICIAL SITE GATE PASS</div><div style="font-size:10px;color:rgba(255,255,255,.78)">CRYPTOGRAPHICALLY SIGNED · ${esc(seal)}</div></div>
          <span class="idc-status">${esc(u.id)}</span>
        </div>
        <div class="idc-holo"></div>
        <div class="idc-back-body">
          <div class="idc-kv"><span>GSTIN</span><b>${esc(g.gstin||'27AYCPS8856Q1Z9')}</b></div>
          <div class="idc-kv"><span>OFFICE</span><b>${esc(CO.addr)}</b></div>
          <div class="idc-kv"><span>EMERGENCY</span><b>${esc(u.emg||u.phone||'Call Office Helpline')}</b></div>
          <div class="idc-kv"><span>24×7 VERIFY</span><b>+91 9822535401 / 7028505801</b></div>
          <div class="idc-sig"><div><span>Issuing Authority</span><b>For M.K. ELECTRICALS</b></div><div class="idc-seal">VERIFIED</div></div>
          <div class="idc-foot">If found, please return to M.K. Electricals, Dhankwadi, Pune 411043. Tap card to flip back ↺</div>
        </div>
      </div>
    </div>
  </div>
  <div class="row" style="gap:8px;margin:12px 0 8px">
    ${u.phone?`<a class="btn ghost sm" style="flex:1;text-decoration:none" href="tel:${esc(u.phone)}">Call staff</a>`:''}
    <a class="btn ghost sm" style="flex:1;text-decoration:none" href="tel:+919822535401">Call office</a>
    <button class="btn ghost sm" style="flex:1" data-a="idShare" data-v="${u.id}">Share ID</button>
    <button class="btn sm" style="flex:1" data-a="idPdf" data-v="${u.id}">ID PDF</button>
  </div>
  <div class="row" style="gap:8px;margin:0 0 14px">
    <button class="btn ghost sm" style="flex:1" data-a="verifyThisId" data-v="${u.id}">${ic('shield',15)} Verify Pass</button>
    ${(isOwner()||own)&&u.photo?`<button class="btn ghost sm" style="flex:1" data-a="cropIdPhoto" data-v="${u.id}">${ic('edit',15)} Crop Photo</button>`:''}
  </div>
  <div class="card"><div class="eyebrow">Live Site Clearance</div>
    <div class="row" style="justify-content:space-between;padding:6px 0"><span class="sub">Duty status</span><b>${oa?'On site · '+esc(sName(oa.siteId))+' ('+fDur(Date.now()-oa.in)+')':'Off duty'}</b></div>
    <div class="row" style="justify-content:space-between;padding:6px 0"><span class="sub">Open tasks</span><b>${openT.length}</b></div>
    <div class="row" style="justify-content:space-between;padding:6px 0"><span class="sub">Company tools held</span><b>${held.length?held.map(t=>esc(t.type+' '+t.tag)).join(', '):'None'}</b></div>
  </div>`},
  `<button class="btn ghost" data-a="idPdf" data-v="${u.id}">${ic('dl',18)} PDF</button>${own?`<button class="btn" data-a="idPhoto">${ic('cam',18)} Update photo</button>`:`<button class="btn" data-a="go" data-v="newemp?id=${u.id}">${ic('edit',18)} Edit details</button>`}`)};

V.staff=()=>{const f=S.tab.sf||'all';const qy=(S.f.sq||'').toLowerCase();let L=emps().filter(u=>(!qy||u.name.toLowerCase().includes(qy)||u.id.toLowerCase().includes(qy)));
  if(f==='on')L=L.filter(u=>openAtt(u.id));if(f==='off')L=L.filter(u=>!openAtt(u.id));
  return screen({top:top('Staff',{right:`<button class="ib" data-a="go" data-v="newemp">${ic('plus')}</button>`}),body:`<input class="in" id="sq" data-a="sq" placeholder="Search staff" value="${esc(S.f.sq||'')}" style="margin-bottom:12px">`+chips('sf',[['all','All'],['on','On site'],['off','Off site']],'all')+(L.length?`<div class="card" style="padding:4px 14px">${L.map(u=>`<div class="li" data-a="go" data-v="idcard?uid=${u.id}" data-ctx="emp:${u.id}"><div class="avatar" style="width:42px;height:42px;border-style:solid;border-color:rgba(255,255,255,.15)">${u.photo?`<img src="${u.photo}">`:ic('user',20)}</div><div class="t"><b>${esc(u.name)}</b><span>${esc(u.title||'Staff')} · ${esc(u.id)}${u.siteId?' · '+esc(sName(u.siteId)):''}</span></div><span class="tag ${openAtt(u.id)?'ok':'mut'}">${openAtt(u.id)?'On site':'Off'}</span><button class="ib" data-a="go" data-v="newemp?id=${u.id}" style="width:34px;height:34px;margin-left:6px" aria-label="Edit">${ic('edit',16)}</button></div>`).join('')}</div>`:empty('users','No staff yet','Create an Employee ID to add your first team member.'))},
  `<button class="btn" data-a="go" data-v="newemp">${ic('plus',20)} Create Employee ID</button>`,navBar())};

const ROLES=['Electrician','Senior Electrician','Helper','Supervisor','Site Engineer','Technician'];
function nextId(){let n;do{DB.seq=(DB.seq||0)+1;n='MK'+String(DB.seq).padStart(3,'0')}while(userBy(n));return n}
function genPw(){const c='abcdefghjkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<7;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
V.newemp=q=>{const ex=q&&q.get('id')?userBy(q.get('id')):null;if(S.f.eedit!==(ex?ex.id:'new')){S.f.eedit=ex?ex.id:'new';S.f.ephoto=ex?ex.photo||'':''}if(ex&&!S.after)S.after=()=>{$('#en').value=ex.name;$('#ep').value=ex.phone||'';if($('#ebl'))$('#ebl').value=ex.blood||'';if($('#eem'))$('#eem').value=ex.emg||'';const j=$('#ej');if(j&&ex.joined)j.value=new Date(ex.joined).toISOString().slice(0,10);$('#er').value=ex.title||'';$('#es').value=ex.siteId||''};const ph=S.f.ephoto;return screen({top:top(ex?'Edit Employee':'Create Employee ID'),body:`<div class="card photo"><button class="avatar" data-a="empPhoto">${ph?`<img src="${ph}">`:ic('cam',30)}</button><div><b>Profile photo</b><div class="sub" style="margin:2px 0 8px">Shown on the digital ID card.</div><div class="row" style="gap:6px"><button class="btn sm" data-a="empPhoto">Upload photo</button>${ph?'<button class="btn ghost sm" data-a="cropEmpPhoto">Crop</button>':''}</div></div></div>
  <div class="eyebrow" style="margin:10px 0 0">Employee details</div>${field('en','Full name','Enter full name')}
  <div class="row"><div><label class="l">Role</label><select class="in" id="er">${opt(ROLES.map(r=>[r,r]),'','Select role')}</select></div><div>${field('ej','Joining date','','date')}</div></div>
  ${field('ep','Phone number','Enter phone number','tel','inputmode="tel"')}
  <div class="row"><div>${field('ebl','Blood group (optional)','e.g. O+')}</div><div>${field('eem','Emergency contact','Phone / name')}</div></div>
  <label class="l">Assigned site</label><select class="in" id="es">${siteOpts('')}</select>
  ${ex?`<p class="sub" style="margin-top:16px">Login ID: <b>${esc(ex.id)}</b>. Staff change their own password from Profile → Change password. To give access back after deleting someone, create a new ID.</p>`:`<div class="eyebrow" style="margin:18px 0 0">Login credentials</div>
  <label class="l">Employee ID (username)</label><div class="row" style="gap:8px"><input class="in" id="eid" placeholder="Auto-generated" readonly style="flex:1"><button class="btn ghost sm" style="height:50px;color:var(--acc)" data-a="genId">Generate</button></div>
  <label class="l">Temporary password</label><div class="row" style="gap:8px"><input class="in" id="epw" placeholder="Auto-generated" readonly style="flex:1"><button class="btn ghost sm" style="height:50px;color:var(--acc)" data-a="genPw">Generate</button></div>
  <label class="sw" style="margin-top:16px;justify-content:flex-start;gap:10px"><input type="checkbox" id="echg" checked style="width:20px;height:20px;accent-color:#FFB84D"> Ask to change password at first login</label>`}`},ex?`<button class="btn ghost" style="flex:.4" data-a="delEmp" data-v="${esc(ex.id)}">${ic('trash',20)}</button><button class="btn" data-a="saveEmpEdit" data-v="${esc(ex.id)}">Save changes</button>`:`<button class="btn" data-a="saveEmp">Create Employee ID</button>`)};

/* --- sites --- */
V.sites=()=>{const L=DB.sites;return screen({top:top('Sites',{right:`<button class="ib" data-a="go" data-v="addsite">${ic('plus')}</button>`,noBack:1}),body:L.length?`<div class="card" style="padding:4px 14px">${L.map(s=>{const n=DB.att.filter(a=>!a.out&&a.siteId===s.id).length;const t=DB.tasks.filter(x=>x.siteId===s.id&&x.status!=='done').length;return `<div class="li" data-a="go" data-v="addsite?id=${s.id}"><div class="ic">${ic('bld')}</div><div class="t"><b>${esc(s.name)}</b><span>${esc(s.addr||'GPS location')} · ${s.radius} m · ${esc(s.sup?uName(s.sup):'no supervisor')}</span></div><div style="text-align:right"><span class="tag ${n?'ok':'mut'}">${n} on site</span><div class="sub" style="font-size:11px;margin-top:3px">${t} open tasks</div></div></div>`}).join('')}</div>`:empty('bld','No sites yet','Add your first site with its GPS location to enable geofenced attendance.')},`<button class="btn" data-a="go" data-v="addsite">${ic('plus',20)} Add site</button>`,navBar('sites'))};

V.addsite=q=>{const ex=q.get('id')&&siteBy(q.get('id'));if(S.f.sid!==(ex?ex.id:'new')){S.f.sid=ex?ex.id:'new';S.f.sgps=ex?{lat:ex.lat,lng:ex.lng}:null;S.f.srad=ex?ex.radius:100}
  const g=S.f.sgps;return screen({top:top(ex?'Edit Site':'Add Site'),body:`${field('sn','Site name','Enter site name','text',`value="${esc(ex?ex.name:'')}"`)}
  <label class="l">Location</label><div class="row" style="gap:8px"><input class="in" id="sa" placeholder="Address or area" value="${esc(ex?ex.addr:'')}" style="flex:1"><button class="btn ghost sm" style="height:50px;color:var(--acc)" data-a="siteGps">Use GPS</button></div>
  <p class="sub" id="sgps" style="margin:8px 0 12px">${g?`Pinned at ${g.lat.toFixed(5)}, ${g.lng.toFixed(5)}`:'Stand at the site and tap Use GPS to pin its centre.'}</p>
  ${mapSvg(g?{lat:g.lat,lng:g.lng,radius:S.f.srad}:{lat:0,lng:0,radius:S.f.srad},null,null,{pick:1,k:'form'+S.f.sid})}
  <label class="l">Geofence radius: <b id="radv" style="color:var(--tx)">${S.f.srad} m</b></label><input type="range" id="srad" min="50" max="500" step="10" value="${S.f.srad}" data-a="srad"><div class="row sub" style="font-size:12px"><span>50 m</span><span style="text-align:right">500 m</span></div>
  <label class="l">Site supervisor</label><select class="in" id="ssup">${opt(emps().map(u=>[u.id,u.name]),ex?ex.sup:'','Select supervisor')}</select>
  ${ex?`<div class="card" style="margin-top:12px;padding:12px 14px"><div class="row" style="justify-content:space-between;align-items:center"><div><div class="eyebrow">Indoor Check-In Site Code</div><b style="font-size:20px;letter-spacing:2px">${esc(siteCodeOf(ex))}</b><div class="sub" style="font-size:11.5px">Share with staff when indoor GPS is weak</div></div><button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="shareSiteCode" data-v="${ex.id}">Share</button></div></div>`:''}`},
  `${ex?`<button class="btn ghost" style="flex:.4" data-a="delSite" data-v="${ex.id}">${ic('trash',20)}</button>`:''}<button class="btn" data-a="saveSite" data-v="${ex?ex.id:''}">Save site</button>`)};

/* --- tracking --- */
V.track=()=>{const m=S.tab.tm||'map',f=S.tab.tf||'all';const rows=emps().map(u=>{const o=openAtt(u.id);const last=DB.att.filter(a=>a.uid===u.id).sort((a,b)=>b.in-a.in)[0];const disp=DB.disp.find(d=>d.date===today()&&d.uids.includes(u.id));const st=o?'on':(disp&&!o)?'travel':'off';const pos=DB.pos[u.id];const asite=siteBy((o&&o.siteId)||u.siteId);const dist=pos&&asite&&asite.lat!=null?Math.round(hav(pos.lat,pos.lng,asite.lat,asite.lng)):null;return{u,o,last,st,pos,asite,dist}}).filter(r=>f==='all'||(f==='on'?r.st==='on':f==='travel'?r.st==='travel':r.st==='off'));
  const on=DB.att.filter(a=>!a.out).length;const site=siteBy(S.f.tsite)||DB.sites[0];
  const pins=rows.filter(r=>r.pos).map(r=>({id:r.u.id,lat:r.pos.lat,lng:r.pos.lng,acc:r.pos.acc,n:r.u.name,s:(r.o?sName(r.o.siteId):'Off site')+(r.dist!=null?' ('+(r.dist<=((r.asite&&r.asite.radius)||200)?'inside site':r.dist+' m away')+')':'')+' · '+ago(r.pos.ts)+(r.pos.acc?' · ±'+Math.round(r.pos.acc)+' m':''),on:r.st==='on'&&Date.now()-r.pos.ts<600000}));
  const lab={on:['ok','On site'],travel:['warn','Travelling'],off:['mut','Offline']};
  const freshTag=p=>{if(!p)return '';const age=Date.now()-p.ts;return age<120000?' · Live':age<600000?' · '+ago(p.ts):' · Stale ('+ago(p.ts)+')'};
  if(m==='list'){
    return screen({top:top('Live Map',{right:`<button class="ib sm" data-a="trackRefresh" aria-label="Refresh map" style="margin-right:6px">${ic('locate',16)}</button><span class="pill live-pill">● ${on} live</span>`}),body:
    `<div class="row" style="gap:8px;align-items:center;margin-bottom:8px">${site?`<select class="in" data-a="tsite" style="flex:1;height:40px">${siteOpts(site.id).replace('<option value="">Select a site</option>','')}</select>`:''}<div class="map-view-tog"><button data-a="tabset" data-n="tm" data-v="map">Map</button><button class="on" data-a="tabset" data-n="tm" data-v="list">List</button></div></div>`
    +chips('tf',[['all','All'],['on','On site'],['travel','Travelling'],['off','Offline']],'all')
    +(rows.length?`<div class="card" style="padding:4px 14px">${rows.map(r=>`<div class="li" ${r.pos?`data-a="focusStaff" data-v="${r.u.id}"`:''}><div class="map-av ${r.st}">${esc(mIni(r.u.name))}</div><div class="t"><b>${esc(r.u.name)}</b><span>${r.o?esc(sName(r.o.siteId))+' · since '+fTime(r.o.in):r.last?'Last seen '+ago(r.last.out||r.last.in):'No activity yet'}${r.pos?' · GPS '+ago(r.pos.ts)+(r.pos.acc?' (±'+Math.round(r.pos.acc)+' m)':''):''}${r.dist!=null?' · '+r.dist+' m from site':''}${freshTag(r.pos)}</span></div><span class="tag ${lab[r.st][0]}">${lab[r.st][1]}</span></div>`).join('')}</div>`:empty('users',on?'No staff match':'No one is on site','Staff appear here once they check in.'))},'');
  }
  const sheetOpen=!!S.f.msheet;
  return `<div class="scr map-full">
    <div class="map-canvas-wrap">${site||pins.length?mapSvg(site,null,pins,{all:1,full:1,l:'voyager',k:'track'+(S.f.tsite||''),focus:S.f.tsite,focusPin:S.f.tpin}):empty('pin','No sites to show','Add a site to see staff on the map.')}</div>
    <div class="map-float-top">
      <div class="map-glass-bar">
        <button class="ib sm" data-a="back" aria-label="Back">${ic('back',18)}</button>
        <div style="flex:1;min-width:0">${site?`<select class="map-site-sel" data-a="tsite">${siteOpts(site.id).replace('<option value="">Select a site</option>','')}</select>`:'<b>Live Map</b>'}</div>
        <button class="ib sm" data-a="trackRefresh" aria-label="Refresh map">${ic('locate',16)}</button>
        <span class="pill live-pill">● ${on}</span>
        <div class="map-view-tog sm"><button class="on" data-a="tabset" data-n="tm" data-v="map">Map</button><button data-a="tabset" data-n="tm" data-v="list">List</button></div>
      </div>
      <div class="map-float-chips">${[['all','All'],['on','On site'],['travel','Travelling'],['off','Offline']].map(x=>`<button class="mchip${f===x[0]?' on':''}" data-a="tabset" data-n="tf" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
    </div>
    <div class="map-sheet${sheetOpen?' open':''}" id="mapSheet">
      <div class="map-sheet-hd" data-a="togMapSheet"><i class="sheet-bar"></i><div class="row" style="justify-content:space-between;align-items:center;width:100%"><b>Team (${rows.length})</b><span class="sub" style="font-size:11px">Auto-refreshes every 5 s · ${sheetOpen?'Tap to collapse':'Tap to expand'}</span></div></div>
      ${!sheetOpen&&rows.length?`<div class="map-quick-strip">${rows.map(r=>`<button class="mq-staff ${r.st}" ${r.pos?`data-a="focusStaff" data-v="${r.u.id}"`:''}><span class="dot"></span><b>${esc(String(r.u.name||'').split(' ')[0])}</b><small>${r.o?esc(sName(r.o.siteId)):lab[r.st][1]}</small></button>`).join('')}</div>`:''}
      <div class="map-sheet-list">${rows.length?rows.map(r=>`<div class="li" ${r.pos?`data-a="focusStaff" data-v="${r.u.id}"`:''}><div class="map-av ${r.st}">${esc(mIni(r.u.name))}</div><div class="t"><b>${esc(r.u.name)}</b><span>${r.o?esc(sName(r.o.siteId))+' · since '+fTime(r.o.in):r.last?'Last seen '+ago(r.last.out||r.last.in):'No activity yet'}${r.pos?' · GPS '+ago(r.pos.ts)+(r.pos.acc?' (±'+Math.round(r.pos.acc)+' m)':''):''}${r.dist!=null?' · '+r.dist+' m from site':''}${freshTag(r.pos)}</span></div><span class="tag ${lab[r.st][0]}">${lab[r.st][1]}</span></div>`).join(''):'<p class="sub" style="text-align:center;padding:12px 0">No staff match this filter.</p>'}</div>
    </div>
  </div>`};

/* --- approvals / notifications / dispatch --- */
V.approvals=()=>{const f=S.tab.ap||'pending',c=S.tab.apc||'all';const cnt=s=>DB.appr.filter(a=>a.status===s).length;const L=DB.appr.filter(a=>a.status===f&&(c==='all'||a.type===c)).sort((a,b)=>b.ts-a.ts);
  return screen({top:top('Requests to approve',{right:`<span class="pill">${cnt('pending')} pending</span>`}),body:tabs('ap',[['pending','Pending'],['approved','Approved'],['rejected','Rejected']],'pending')+chips('apc',[['all','All'],['Materials','Materials'],['Tools','Tools'],['Tasks','Tasks']],'all')+(L.length?L.map(a=>`<div class="card"><div class="li" style="padding-top:0"><div class="ic">${ic('users')}</div><div class="t"><b>${esc(uName(a.uid))}</b><span>${esc(a.type)} request · ${esc(sName(a.siteId))}</span></div><span class="pill">${fTime(a.ts)}</span></div><div class="card" style="background:rgba(255,255,255,.04);margin:0 0 12px;display:flex;gap:10px;align-items:center"><span style="color:var(--acc)">${ic(a.type==='Tools'?'tool':a.type==='Tasks'?'check':'box',22)}</span><div><b>${esc(a.item)}</b>${a.qty?`<div class="sub">Quantity: ${esc(a.qty)}</div>`:''}${a.note?`<div class="sub">${esc(a.note)}</div>`:''}</div></div>${f==='pending'?`<div class="row"><button class="btn ghost sm" data-a="decide" data-v="${a.id}:rejected">Reject</button><button class="btn sm" data-a="decide" data-v="${a.id}:approved">Approve</button></div>`:''}</div>`).join(''):empty('shield',f==='pending'?'Nothing to approve':'Nothing here','Requests from your team appear here as cards like the one above.'))},'')};

V.notifs=()=>{const f=S.tab.nf||'all';const L=myNotifs().filter(n=>f==='all'||(f==='alerts'?n.kind==='alert':n.kind==='update'));
  return screen({top:top('Notifications',{right:`<button class="btn ghost sm" data-a="readAll">Mark all read</button>`}),body:tabs('nf',[['all','All'],['alerts','Alerts'],['updates','Updates']],'all')+(L.length?`<div class="card" style="padding:4px 14px">${L.slice(0,80).map(n=>`<div class="li"><div class="ic">${ic(n.kind==='alert'?'pin':'check')}</div><div class="t"><b>${esc(n.title)}</b><span>${esc(n.body)} · ${ago(n.ts)}</span></div>${n.read?'':'<i style="width:9px;height:9px;border-radius:50%;background:var(--acc);flex:none"></i>'}</div>`).join('')}</div>`:empty('bell','You\'re all caught up','Geofence alerts, overdue tools and task updates show up here.'))},'')};

V.dispatch=()=>{const sel=S.f.dsel||[];return screen({top:top('Send Material to Site'),body:`<label class="l" style="margin-top:0">Destination site</label><select class="in" id="dsite">${siteOpts('')}</select>
  <label class="l">Team members</label><div class="card" style="padding:4px 14px">${emps().length?emps().map(u=>`<label class="li" style="cursor:pointer"><input type="checkbox" data-a="dsel" value="${u.id}" ${sel.includes(u.id)?'checked':''} style="width:20px;height:20px;accent-color:#FFB84D"><div class="t"><b>${esc(u.name)}</b><span>${esc(u.title||'Staff')}</span></div></label>`).join(''):'<p class="sub" style="padding:12px 0">No staff added yet.</p>'}</div>
  <div class="row"><div>${field('dd','Date','','date',`value="${today()}"`)}</div><div>${field('dt','Report by','','time','value="09:00"')}</div></div>
  <label class="l">Materials to Dispatch (optional)</label>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">${['25mm Pipe × 10','8M Metal Box × 5','2.5sqmm Coil × 2','PVC Tape × 5'].map(x=>`<button class="chip" data-a="dispMat" data-v="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div>
  <input class="in" id="dmats" placeholder="e.g. 25mm Pipe × 10, 2.5sqmm Coil × 2">
  <label class="l">Instructions</label><textarea class="in" id="di" placeholder="Scope, tools to carry, safety notes"></textarea>`},`<button class="btn" data-a="saveDisp">${ic('truck',20)} Dispatch Team &amp; Material</button>`)};

/* --- reports --- */
function reportData(rng){const n=rng==='today'?1:rng==='week'?7:30;const d0=new Date();d0.setHours(0,0,0,0);const start=d0.getTime()-(n-1)*864e5;const inr=t=>t>=start;
  const att=DB.att.filter(a=>inr(a.in));const days=new Set(att.map(a=>a.uid+a.in.toString().slice(0,0)+dkey(a.in))).size;const E=emps().length;
  const rate=E?Math.min(100,Math.round(days/(E*n)*100)):null;
  const done=DB.tasks.filter(t=>t.status==='done'&&t.doneTs&&inr(t.doneTs)).length;const mats=DB.mats.filter(m=>inr(m.ts)).length;const tools=DB.tools.filter(t=>!t.ret).length;
  const hrs=att.filter(a=>a.out).reduce((s,a)=>s+(a.out-a.in),0);
  let bars=[];if(rng==='month'){for(let w=3;w>=0;w--){const a=d0.getTime()-(w*7+6)*864e5,b=a+7*864e5;bars.push(['W'+(4-w),new Set(DB.att.filter(x=>x.in>=a&&x.in<b).map(x=>x.uid+dkey(x.in))).size])}}
  else{for(let i=6;i>=0;i--){const a=d0.getTime()-i*864e5;bars.push([['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(a).getDay()],new Set(DB.att.filter(x=>x.in>=a&&x.in<a+864e5).map(x=>x.uid)).size])}}
  return{n,start,att,rate,done,mats,tools,hrs,bars}}
V.reports=()=>{const r=S.tab.rp||'week';const d=reportData(r);const mx=Math.max(1,...d.bars.map(b=>b[1]));
  return screen({top:top('Reports',{noBack:1}),body:tabs('rp',[['today','Today'],['week','Week'],['month','Month']],'week')+`<div class="grid"><div class="card metric"><span class="sub">Attendance rate</span><b>${d.rate==null?'—':d.rate+'%'}</b></div><div class="card metric"><span class="sub">Tasks done</span><b>${d.done}</b></div><div class="card metric"><span class="sub">Materials issued</span><b>${d.mats}</b></div><div class="card metric"><span class="sub">Tools out</span><b>${d.tools}</b></div></div>
  <div class="card"><div class="sw"><b>Attendance trend</b><span class="eyebrow" style="font-size:10px">${r==='month'?'Weekly':'Daily'} · check-ins</span></div><div class="bars">${d.bars.map(b=>`<div><span style="color:var(--tx)">${b[1]||''}</span><i style="height:${Math.round(b[1]/mx*80)}%"></i>${b[0]}</div>`).join('')}</div>${d.bars.every(b=>!b[1])?'<p class="sub" style="text-align:center;margin-top:8px">No data yet</p>':''}</div>
  <div class="card"><div class="sw"><span class="sub">Total hours worked</span><b>${fDur(d.hrs)}</b></div></div>`},`<button class="btn" data-a="export">${ic('dl',20)} Export report</button>`,navBar('reports'))};

/* --- profile --- */
V.me=()=>{const u=me();return screen({top:top('Profile',{noBack:1}),body:`<div class="exec-banner lg"><div class="exec-av lg">${u.photo?`<img src="${u.photo}">`:esc(mIni(u.name))}</div><div class="exec-t"><b style="font-size:19px">${esc(u.name)}</b><span>${esc(u.title||'Owner')} · ${esc(u.id)}${u.phone?' · '+esc(u.phone):''}</span></div></div>
  <div class="card" style="padding:4px 14px"><div class="li" data-a="go" data-v="idcard"><div class="ic">${ic('id')}</div><div class="t"><b>My ID Card</b></div>${ic('chev',18)}</div><div class="li" data-a="shareApk"><div class="ic">${ic('share')}</div><div class="t"><b>Share APK with Team</b><span>Send this installed app directly on WhatsApp</span></div>${ic('chev',18)}</div><div class="li" data-a="go" data-v="pw"><div class="ic">${ic('lock')}</div><div class="t"><b>Change password</b></div>${ic('chev',18)}</div><div class="li" data-a="testNotif"><div class="ic">${ic('bell')}</div><div class="t"><b>Test real notification</b><span>Verify pop-up alerts on this phone</span></div>${ic('chev',18)}</div>
  ${nat('openBatterySettings')?`<div class="li" data-a="fixBattery"><div class="ic">${ic('shield')}</div><div class="t"><b>Keep GPS &amp; alerts alive</b><span>Disable Android battery restriction for this app</span></div>${ic('chev',18)}</div>`:''}
  ${isOwner()?`<div class="li" data-a="${cOn()?'syncnow':'goOnline'}"><div class="ic">${ic('share')}</div><div class="t"><b>${cOn()?'Online · Sync now':'Go online'}</b><span>${cOn()?'Shared with all staff phones':'Share data so staff can sign in on their own phones'}</span></div>${ic('chev',18)}</div><div class="li" data-a="gstSetup"><div class="ic">${ic('bill')}</div><div class="t"><b>GST &amp; Bank details</b><span>${gstCfg().gstin?'GSTIN '+esc(gstCfg().gstin):'Set up GSTIN, SAC &amp; bank details'}</span></div>${ic('chev',18)}</div><div class="li" data-a="pdfSetup"><div class="ic">${ic('dl')}</div><div class="t"><b>PDF sharing</b><span>${pdfUrl()?'Google Drive connected':'Set up Google Drive (free)'}</span></div>${ic('chev',18)}</div><div class="li" data-a="driveBackup"><div class="ic">${ic('shield')}</div><div class="t"><b>Auto cloud backup (Drive)</b><span>${pdfUrl()?'Back up all data to Google Drive now':'Connect Google Drive in PDF sharing first'}</span></div>${ic('chev',18)}</div><div class="li" data-a="backupHub"><div class="ic">${ic('dl')}</div><div class="t"><b>Back up data &amp; restore</b><span>Export or restore JSON backup file</span></div>${ic('chev',18)}</div>`:''}</div>
  <p class="sub" style="text-align:center;margin:8px 0 14px">${cOn()?'Online · shared with your team':'Data is stored on this device'} · v8.0</p>`},`<button class="btn red" data-a="logout">Sign out</button>`,navBar('me'))};
V.pw2=V.pw;

/* ---------- actions ---------- */
const A={};
A.backupHub=()=>modal(`<h3>Manual Backup &amp; Restore</h3><p>Google Drive auto-backup is recommended. Use these options to export or restore a JSON backup manually.</p><div class="ctx-list"><button class="ctx-row primary" data-a="backup"><span class="ci">${ic('dl',18)}</span><span style="flex:1">Export / Share JSON Backup</span>${ic('chev',16)}</button><button class="ctx-row" data-a="restore"><span class="ci">${ic('share',18)}</span><span style="flex:1">Restore from Backup</span>${ic('chev',16)}</button></div>`);
A.shareApk=()=>{if(nat('shareOwnApk')){toast('Preparing signed APK to share…');window.Android.shareOwnApk()}else toast('Open inside the Android app to share the APK file')};
A.teamBroadcast=()=>modal(`<h3>Send Team Alert</h3><p>Sends a real notification to every active staff member.</p><div class="fl">Alert title</div><input class="in" id="bct" value="Site Notice · M.K. Electricals" style="margin-bottom:8px"><div class="fl">Message</div><textarea class="in" id="bcm" placeholder="e.g. Report to Kharadi site by 9:00 AM with 2.5sqmm Polycab coils" style="height:86px;margin-bottom:14px"></textarea><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="doBroadcast">Send to All</button></div>`);
A.doBroadcast=()=>{const t=val('bct')||'Site Notice',m=val('bcm');if(!m)return toast('Enter a message first');const E=emps();if(!E.length)return toast('No staff added yet');E.forEach(u=>notify('alert',t,m,u.id));save();closeModal();toast(`Alert sent to ${E.length} staff member${E.length===1?'':'s'}`)};
A.go=e=>{const v=e.dataset.v;go(v==='update'&&!isOwner()?'update':v)};
A.tab=e=>{location.replace('#/'+e.dataset.v)};
A.back=()=>{if(history.length>1)history.back();else go('home')};
A.closeModal=closeModal;
A.doConfirm=()=>{const f=S.confirmFn;closeModal();if(f)f()};
A.seg=e=>{const n=e.dataset.n,v=e.dataset.v;if(n.startsWith('tab:')){S.tab[n.slice(4)]=v;render();return}S.f[n]=v;[...e.parentNode.children].forEach(b=>b.classList.toggle('on',b===e));if(n==='lrole'){const l=$('#lid');if(l)l.placeholder=v==='owner'?'Enter owner ID':'Enter your ID'}if(n==='lrole')render()};
A.tabset=e=>{S.tab[e.dataset.n]=e.dataset.v;render()};
A.tg=e=>e.classList.toggle('on');
A.forgot=()=>modal('<h3>Forgot password?</h3><p>Ask the owner to reset it. The owner can create a new Employee ID with a fresh temporary password from Staff → Create Employee ID. Owners who forgot their password must reinstall the app (data is stored on this device).</p><button class="btn" data-a="closeModal">OK</button>');
A.login=()=>{const id=val('lid').toLowerCase(),pw=$('#lpw').value;const m=S.f.lrole||'employee';const F=(DB.fails=DB.fails||{})[id]||{n:0,until:0};if(F.until>Date.now()){$('#lerr').textContent='Too many attempts. Try again in '+Math.ceil((F.until-Date.now())/1000)+' s.';return}
  const u=DB.users.find(x=>x.id.toLowerCase()===id&&!x.removed&&pwOk(x,pw)&&((m==='owner')===(x.role==='owner')));
  if(!u){if(id&&pw&&id.length<=40){F.n++;if(F.n>=5)F.until=Date.now()+Math.min(300,30*Math.pow(2,F.n-5))*1000;DB.fails[id]=F;save()}$('#lerr').textContent=id&&pw?'Incorrect ID or password for '+m+' login.':'Enter your ID and password.';return}
  delete DB.fails[id];DB.sess=u.id;save();location.replace('#/home');render()};
A.logout=()=>confirmBox('Sign out?','You can sign back in any time.','Sign out',()=>{cLogout();DB.sess=null;save();S.f={};S.tab={};location.replace('#/login');render()});
A.setpw=()=>{const a=val('np1'),b=val('np2');const er=$('#perr');if(a.length<6)return er.textContent='Use at least 6 characters.';if(a!==b)return er.textContent='Passwords do not match.';const u=me();if(pwOk(u,a))return er.textContent='Choose a different password.';u.pass=a;u.mustChange=false;save();toast('Password updated');location.replace('#/home')};

A.attSite=e=>{S.f.attSite=e.value;S.pos=null;render()};
function locate(cb){if(!navigator.geolocation){toast('Location is not available on this device');return cb&&cb(null)}S.locating=1;if(S.r.name==='att')render();
  navigator.geolocation.getCurrentPosition(p=>{S.locating=0;S.pos={lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy||0,ts:Date.now()};if(DB.sess)DB.pos[DB.sess]={lat:S.pos.lat,lng:S.pos.lng,ts:Date.now()},save(),pushPos(S.pos);if(cb)cb(S.pos);else if(S.r.name==='att')render()},
  er=>{S.locating=0;toast(er.code===1?'Location permission denied — enable it in Settings':'Could not get location. Try outdoors.');if(S.r.name==='att')render();if(cb)cb(null)},{enableHighAccuracy:true,timeout:20000,maximumAge:0})}
A.locate=()=>locate();
A.checkin=()=>{const u=me();if(S.locating)return toast('Still finding your location…');if(openAtt(u.id))return toast('You are already checked in');const sid=S.f.attSite||u.siteId;const site=siteBy(sid);if(!site)return toast('Select a site first');if(site.lat==null)return toast('This site has no GPS pin yet — ask the owner');
  const doIn=p=>{if(!p)return;const d=hav(p.lat,p.lng,site.lat,site.lng);const far=d>site.radius,weak=(p.acc||0)>75;const run=()=>{if(openAtt(u.id))return;DB.att.push({id:uid(),uid:u.id,siteId:sid,in:srvNow(),out:null,lat:p.lat,lng:p.lng,acc:p.acc,dist:Math.round(d),far,ver:!far&&!weak});if(far)notify('alert','Checked in outside boundary',`${u.name} checked in ${Math.round(d)} m from ${site.name}`);else if(weak)notify('alert','Check-in not verified',`${u.name} at ${site.name} · GPS accuracy ±${Math.round(p.acc)} m`);else notify('update','Checked in',`${u.name} at ${site.name}`);save();trackStart();toast('Checked in');render()};
    if(far||weak)confirmBox(far?'Outside site boundary':'Weak GPS signal',`You are about ${Math.round(d)} m from ${site.name} (limit ${site.radius} m).${p.acc>50?' GPS accuracy is only ±'+Math.round(p.acc)+' m — try stepping outside first.':''} Check in anyway? The owner will be alerted.`,'Check in anyway',run);else run()};
  locate(doIn)};
A.checkout=()=>{const u=me();const o=openAtt(u.id);if(!o)return;const site=siteBy(o.siteId);const fin=p=>{o.out=srvNow();if(p){o.outLat=p.lat;o.outLng=p.lng}notify('update','Checked out',`${u.name} left ${site?site.name:'site'} · ${fDur(o.out-o.in)}`);save();trackStop();toast('Checked out · '+fDur(o.out-o.in));render()};locate(p=>fin(p))};

A.utask=e=>{S.f.utask=e.value};
A.addPhoto=()=>pickImage(900,d=>{(S.f.uph=S.f.uph||[]).push(d);S.f.unotes=val('un');S.f.utask=val('ut');render()});
A.saveUpdate=()=>{const tid=val('ut');const t=DB.tasks.find(x=>x.id===tid);if(!t)return toast('Select a task');const st=S.f.ustat||'progress';const notes=val('un');if(!notes&&!(S.f.uph||[]).length&&st!=='done')return toast('Add a note or photo');
  (t.updates=t.updates||[]).push({ts:Date.now(),status:st,notes,photos:S.f.uph||[]});
  if(st==='done'){t.status='review';DB.appr.push({id:uid(),type:'Tasks',uid:t.uid,siteId:t.siteId,item:t.title,note:notes,ts:Date.now(),status:'pending',ref:t.id});notify('update','Task ready for approval',`${me().name} marked "${t.title}" done`)}else{t.status=st;notify('update','Task update',`${me().name}: ${t.title} — ${st==='progress'?'in progress':st}`)}
  S.f.uph=[];S.f.unotes='';S.f.utask='';save();toast(st==='done'?'Sent for approval':'Update submitted');go('home')};
const snapTaskForm=()=>{S.f.tt=val('tt');S.f.tu=val('tu');S.f.ts=val('ts');S.f.td=val('td');S.f.tm=val('tm');S.f.tdt=val('tdt')};
A.tkq=e=>{S.f.tkq=e.value;const p=e.selectionStart;render();const n=$('#tkq');if(n){n.focus();n.setSelectionRange(p,p)}};
A.taskTpl=e=>{snapTaskForm();const tp=TASK_TPLS[+e.dataset.v];if(!tp)return;S.f.tt=tp[0];S.f.tchk=tp[1].map(x=>({t:x,d:false}));render()};
A.taskDue=e=>{snapTaskForm();const days=+e.dataset.v||0;const dt=new Date(Date.now()+days*864e5);S.f.td=dt.toISOString().slice(0,10);S.f.tm='18:00';render()};
A.chkAdd=()=>{snapTaskForm();const v=val('newChk');if(!v)return toast('Enter a checklist step');(S.f.tchk||(S.f.tchk=[])).push({t:v,d:false});render()};
A.chkTog=e=>{snapTaskForm();const c=(S.f.tchk||[])[+e.dataset.v];if(c){c.d=!c.d;render()}};
A.chkDel=e=>{snapTaskForm();(S.f.tchk||[]).splice(+e.dataset.v,1);render()};
A.shareTask=e=>{const t=DB.tasks.find(x=>x.id===e.dataset.v);if(!t)return;const cl=Array.isArray(t.chk)&&t.chk.length?'\nChecklist:\n'+t.chk.map(c=>(c.d?'[✓] ':'[ ] ')+c.t).join('\n'):'';
  shareText('Task · '+t.title,`M.K. ELECTRICALS — SITE TASK\nTask: ${t.title}\nAssigned to: ${uName(t.uid)}\nSite: ${sName(t.siteId)}\nPriority: ${String(t.priority||'medium').toUpperCase()}${t.due?'\nDue: '+t.due:''}${cl}${t.details?'\nNotes: '+t.details:''}`)};
A.saveTask=()=>{const t=val('tt'),w=val('tu'),s=val('ts');if(!t||!w||!s)return toast('Title, employee and site are required');
  const pr=S.f.tprio||'medium',chk=(S.f.tchk||[]).filter(c=>c.t).map(c=>({...c}));
  DB.tasks.push({id:uid(),title:t,uid:w,siteId:s,priority:pr,due:val('td')+(val('tm')?' '+val('tm'):''),details:val('tdt'),chk,status:'pending',ts:Date.now()});
  notify(pr==='urgent'?'alert':'update',pr==='urgent'?'URGENT Task Assigned':'New task assigned',t,w);S.f.tedit=null;save();toast('Task assigned');go('tasks')};

A.saveTaskEdit=e=>{const t=DB.tasks.find(x=>x.id===e.dataset.v);if(!t)return;const n=val('tt'),w=val('tu'),sd=val('ts');if(!n||!w||!sd)return toast('Title, employee and site are required');
  const due=val('td')+(val('tm')?' '+val('tm'):''),pr=S.f.tprio||t.priority,d=val('tdt'),old=t.uid,chk=(S.f.tchk||[]).filter(c=>c.t).map(c=>({...c}));
  const changed=n!==t.title||sd!==t.siteId||pr!==t.priority||due!==(t.due||'')||d!==(t.details||'')||JSON.stringify(chk)!==JSON.stringify(t.chk||[]);
  t.title=n;t.siteId=sd;t.priority=pr;t.due=due;t.details=d;t.uid=w;t.chk=chk;
  if(w!==old){notify('update','Task reassigned',`"${n}" is now assigned to ${uName(w)}`,old);notify(pr==='urgent'?'alert':'update',pr==='urgent'?'URGENT Task Assigned':'New task assigned',n,w)}else if(changed)notify('update','Task updated',n,w);
  DB.appr.forEach(a=>{if(a.ref===t.id&&a.status==='pending'){a.uid=w;a.item=n;a.siteId=sd}});
  S.f.tedit=null;save();toast('Task updated');go('tasks')};
A.delTask=e=>{const t=DB.tasks.find(x=>x.id===e.dataset.v);if(!t)return;confirmBox('Delete this task?',`"${t.title}" will be removed for ${uName(t.uid)}. This cannot be undone.`,'Delete',()=>{DB.tasks=DB.tasks.filter(x=>x.id!==t.id);DB.appr=DB.appr.filter(a=>!(a.ref===t.id&&a.status==='pending'));notify('update','Task removed',t.title,t.uid);S.f.tedit=null;save();toast('Task deleted');go('tasks')})};
A.mq=e=>{S.f.mq=e.value;const p=e.selectionStart;render();const n=$('#mq');if(n){n.focus();n.setSelectionRange(p,p)}};
A.sq=e=>{S.f.sq=e.value;const p=e.selectionStart;render();const n=$('#sq');if(n){n.focus();n.setSelectionRange(p,p)}};
A.retMat=e=>{const m=DB.mats.find(x=>x.id===e.dataset.v);if(!m)return;modal(`<h3>Return ${esc(m.name)}</h3><p>Issued ${m.qty} ${esc(m.unit)}. How many came back?</p><input class="in" id="rq" type="number" value="${m.qty}" min="0" style="margin-bottom:14px"><button class="btn" data-a="doRetMat" data-v="${m.id}">Confirm return</button>`)};
A.doRetMat=e=>{const m=DB.mats.find(x=>x.id===e.dataset.v);const q=parseFloat($('#rq').value);if(isNaN(q)||q<0)return toast('Enter a valid quantity');m.ret=Date.now();m.retQty=q;closeModal();save();toast('Return logged');render()};
A.saveMat=()=>{const o=isOwner();const n=val('mn'),q=parseFloat(val('mqty')),u=$('#mu').value,w=o?val('mw'):DB.sess,s=val('ms');if(!n||!(q>0)||!u||!w||!s)return toast('Fill material, quantity, unit'+(o?', employee':'')+' and site');
  const ret=$('#mret').classList.contains('on');
  if(o){DB.mats.push({id:uid(),name:n,qty:q,unit:u,uid:w,siteId:s,returnable:ret,ts:Date.now()});notify('update','Material issued',`${n} × ${q} ${u}`,w);toast('Material issued')}
  else{DB.appr.push({id:uid(),type:'Materials',uid:w,siteId:s,item:n,qty:q+' '+u,ts:Date.now(),status:'pending',ret});notify('update','Material request',`${me().name} requested ${n} × ${q} ${u}`);toast('Request sent')}
  save();go('mats')};

A.tooltype=e=>{S.f.ttype=e.dataset.v;S.f.ttag=val('ttag');render()};
A.saveTool=()=>{const o=isOwner();const t=S.f.ttype,tag=o?val('ttag'):'',w=o?val('tw'):DB.sess,s=val('tsite');if(!t||!w||!s||(o&&!tag))return toast('Choose a tool type'+(o?', tag, employee':'')+' and site');
  if(o&&DB.tools.some(x=>!x.ret&&x.tag.toLowerCase()===tag.toLowerCase()))return toast('That tool is already issued');
  if(o){DB.tools.push({id:uid(),type:t,tag,uid:w,siteId:s,by:val('tby'),ts:Date.now()});notify('update','Tool issued',`${t} ${tag}`,w);toast('Tool issued')}
  else{DB.appr.push({id:uid(),type:'Tools',uid:w,siteId:s,item:t,note:val('tby')?'Return by '+val('tby'):'',by:val('tby'),ts:Date.now(),status:'pending'});notify('update','Tool request',`${me().name} requested a ${t}`);toast('Request sent')}
  S.f.ttype='';save();go('tools')};
A.retTool=e=>{const t=DB.tools.find(x=>x.id===e.dataset.v);if(t){t.ret=Date.now();notify('update','Tool returned',`${t.type} ${t.tag} returned by ${uName(t.uid)}`);save();toast('Tool returned');render()}};

A.bsite=e=>{S.f.bsite=e.value;render()};
A.cnt=(e,ev,mult)=>{const[k,d]=e.dataset.v.split(':');const c=S.f.rc;c[k]=Math.max(0,(c[k]||0)+parseInt(d)*(mult||1));const row=e.closest&&e.closest('.cnt-sm');if(row&&row.classList)row.classList.toggle('active',c[k]>0);const el=$('#c_'+k);if(el){el.textContent=c[k];if(el.classList){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}}const rt=$('#rtot');if(rt){const ns=(S.f.rx||[]).filter(x=>boqCat(x.n,x.u)==='pts').reduce((a,x)=>a+(+x.q||0),0);rt.textContent=Object.values(c).reduce((a,b)=>a+b,0)+ns}};
A.idFlip=()=>{const el=$('#idFlipCard');if(!el)return;el.style.transform='';el.classList.toggle('flipped')};
A.verifyThisId=e=>{const u=userBy(e.dataset.v);if(!u)return;sparkBurst();go('verify?id='+encodeURIComponent(u.id)+'&sig='+encodeURIComponent(idVerifyCode(u)))};
A.runIdVerify=()=>{const id=val('ver_id'),sig=val('ver_sig');if(!id)return toast('Enter Employee ID or paste QR link');S.f.vid=id;S.f.vsig=sig;S.f.vres=verifyIdInput(id,sig);if(S.f.vres.ok)sparkBurst();render()};
A.scanIdQr=async()=>{const wrap=$('#qrCamWrap');if(!wrap)return;
  if(typeof navigator==='undefined'||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){return toast('Camera scan requires HTTPS/APK — paste QR link or enter ID & Seal above')}
  wrap.style.display='block';wrap.innerHTML='<video id="qrVid" autoplay playsinline style="width:100%;border-radius:14px;max-height:240px;object-fit:cover;background:#0F172A"></video><div class="sub" style="text-align:center;margin-top:6px">Point camera at M.K. Electricals ID QR code…</div>';
  try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const vid=$('#qrVid');vid.srcObject=stream;
    if(typeof BarcodeDetector!=='undefined'){const det=new BarcodeDetector({formats:['qr_code']});
      const tick=async()=>{if(!$('#qrVid')){stream.getTracks().forEach(t=>t.stop());return}
        try{const codes=await det.detect(vid);if(codes.length){stream.getTracks().forEach(t=>t.stop());S.f.vid=codes[0].rawValue;S.f.vsig='';S.f.vres=verifyIdInput(codes[0].rawValue,'');if(S.f.vres.ok)sparkBurst();render();return}}catch(e){}
        requestAnimationFrame(tick)};tick();
    }else{toast('Camera ready — enter ID & Seal shown under QR to verify')}
  }catch(err){wrap.style.display='none';toast('Camera permission denied — enter ID & Seal manually')}
};
A.cropZoom=t=>{if(!S.crop)return;S.crop.zoom=parseFloat(t.value)||1;const im=$('#cropImg');if(im)im.style.transform=`translate(${S.crop.x}px,${S.crop.y}px) scale(${S.crop.zoom}) rotate(${S.crop.rot}deg)`};
A.cropRot=()=>{if(!S.crop)return;S.crop.rot=(S.crop.rot+90)%360;const im=$('#cropImg');if(im)im.style.transform=`translate(${S.crop.x}px,${S.crop.y}px) scale(${S.crop.zoom}) rotate(${S.crop.rot}deg)`};
A.cropApply=()=>{const c=S.crop;if(!c)return;
  try{const im=new Image();im.onload=()=>{const cw=240,ch=276,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const ctx=cv.getContext('2d');ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,cw,ch);
    ctx.save();ctx.translate(cw/2+c.x*(cw/210),ch/2+c.y*(ch/240));ctx.rotate(c.rot*Math.PI/180);
    const baseScale=Math.max(cw/im.width,ch/im.height)*c.zoom;ctx.scale(baseScale,baseScale);ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore();
    const out=cv.toDataURL('image/jpeg',.86);const cb=c.cb;S.crop=null;closeModal();if(cb)cb(out)};im.src=c.src;
  }catch(e){const cb=c.cb;const fallback=c.src;S.crop=null;closeModal();if(cb)cb(fallback)}
};
A.moreQ=t=>{const el=$('#mqres');if(el)el.innerHTML=moreSearchHtml(t.value)};
A.rmq=t=>{S.f.rmq=t.value;softRender()};
A.calcIn=t=>{const st=S.f.calc||(S.f.calc={v:'2000',u:'w',ph:'1',pf:'0.85'});st[t.dataset.f]=t.value;const r=calcElec(st.v,st.u,st.ph,st.pf);const s=(id,v)=>{const e=$('#'+id);if(e)e.textContent=v};s('cr_a',r.amps+' A');s('cr_a2',r.amps+' A');s('cr_w2',r.w+' W total');s('cr_w',r.wire);s('cr_m',r.mcb);s('cr_c',r.cond);const mcbNum=parseInt(String(r.mcb).replace(/[^0-9]/g,''))||16;const pct=Math.min(100,Math.round((parseFloat(r.amps)/mcbNum)*100));s('cr_pct',pct+'% of '+r.mcb);const arc=$('#cr_arc');if(arc){arc.setAttribute('stroke-dasharray',Math.round((pct/100)*157)+' 210');arc.setAttribute('stroke',pct>85?'#DC2626':pct>65?'#F59E0B':'#059669')}};
A.calcPre=e=>{const[v,u,ph]=e.dataset.v.split(':');S.f.calc={v,u,ph,pf:'0.85'};render()};
A.mStep=e=>{const[i,d]=e.dataset.v.split(':').map(Number);const ms=S.f.mload||(S.f.mload={client:'',addr:'',df:'80',q:{},extra:0});ms.q[i]=Math.max(0,+(ms.q[i]||0)+d);softRender()};
A.mLoadF=t=>{const ms=S.f.mload||(S.f.mload={client:'',addr:'',df:'80',q:{},extra:0});ms[t.dataset.f]=t.value;if(t.dataset.f==='df'||t.dataset.f==='extra')softRender()};
A.meterPdf=()=>{const ms=S.f.mload||{client:'',addr:'',df:'80',q:{},extra:0};
  const rows=[];METER_ITEMS.forEach((it,i)=>{const q=+(ms.q[i]||0);if(q>0)rows.push([it[0],q,it[1],q*it[1]])});
  if(+ms.extra>0)rows.push(['Additional / Custom Load',1,+ms.extra,+ms.extra]);
  if(!rows.length)return toast('Add at least one appliance or point first');
  const totW=rows.reduce((a,r)=>a+r[3],0),sp=calcMeterSpec(totW,ms.df);
  sharePdf(pdfMeterLoadSheet({client:ms.client||'Client',addr:ms.addr||'Pune',date:dstr(Date.now()),df:ms.df||'80',rows,spec:sp}),'docs','MeterLoad-'+(ms.client||'Site'),'MSEDCL Connected Load Sheet',`M.K. Electricals — Connected Load Sheet (${sp.sancKw} kW · ${sp.phase})`)};
A.iStep=e=>{const[i,d]=e.dataset.v.split(':').map(Number);const is=S.f.iload||(S.f.iload={hrs:'3',q:{},extra:0});is.q[i]=Math.max(0,+(is.q[i]||0)+d);softRender()};
A.iLoadF=t=>{const is=S.f.iload||(S.f.iload={hrs:'3',q:{},extra:0});is[t.dataset.f]=t.value;softRender()};
A.shareInvCalc=()=>{const is=S.f.iload||{hrs:'3',q:{},extra:0};const totW=INV_ITEMS.reduce((a,it,i)=>a+(+(is.q[i]||0)*it[1]),0)+Math.max(0,+is.extra||0);if(!totW)return toast('Add backup appliances first');
  const iv=calcInvSpec(totW,is.hrs);
  shareText('M.K. Electricals — Inverter Sizing',`M.K. ELECTRICALS — INVERTER BACKUP SIZING\nBackup Load: ${iv.totW} W\nRecommended Inverter: ${iv.invLab}\nBattery Bank: ${iv.bats} × ${iv.batAh} Ah (${iv.sysV}V Tubular)\nEstimated Backup: ~${iv.estHrs} hrs (full load) / ~${(parseFloat(iv.estHrs)*2).toFixed(1)} hrs (50% load)\nInverter Wiring: ${iv.wire}\n— M.K. Electricals, Pune (+91 9822535401)`)};
A.rname=e=>{S.f.rname=e.value};
A.saveRoom=e=>{const n=val('rn');if(!n)return toast('Enter a room name');const id=e.dataset.v,s=e.dataset.s;if(!s)return toast('No site selected');
  const xs=(S.f.rx||[]).filter(i=>i.n&&+i.q>0).map(i=>({n:i.n,q:+i.q,u:i.u||'Nos'}));if(id){const r=DB.surveys.find(x=>x.id===id);r.room=n;r.c={...S.f.rc};r.x=xs;r.ts=Date.now()}else DB.surveys.push({id:uid(),siteId:s,room:n,c:{...S.f.rc},x:xs,ts:Date.now(),by:DB.sess});
  S.f.bsite=s;S.f.rc=null;S.f.rx=null;save();toast('Room saved');history.back()};
A.delRoom=e=>confirmBox('Delete this room?','This removes its survey points.','Delete',()=>{DB.surveys=DB.surveys.filter(x=>x.id!==e.dataset.v);S.f.rc=null;save();history.back()});
A.boqExport=()=>{const sid=S.f.bsite||me().siteId||DB.sites[0].id;const L=DB.surveys.filter(s=>s.siteId===sid);const cols=PTS.filter(p=>L.some(s=>s.c[p[0]]));let t=`BOQ / Survey — ${sName(sid)}\n`;
  if(cols.length){t+=['Room',...cols.map(p=>p[1])].join(',')+'\n';L.forEach(s=>t+=[`"${s.room}"`,...cols.map(p=>s.c[p[0]]||'')].join(',')+'\n');t+=['TOTAL',...cols.map(p=>L.reduce((a,s)=>a+(s.c[p[0]]||0),0))].join(',')}
  const xl=[];L.forEach(s=>(s.x||[]).forEach(i=>xl.push([`"${s.room}"`,`"${i.n}"`,i.q,i.u])));if(xl.length)t+=(cols.length?'\n\n':'')+'Other items\nRoom,Item,Qty,Unit\n'+xl.map(r=>r.join(',')).join('\n');
  S.exportText=t;modal(`<h3>BOQ summary</h3><pre>${esc(t)}</pre><div class="row"><button class="btn ghost" data-a="closeModal">Close</button><button class="btn ghost" data-a="shareExport" data-v="BOQ — ${esc(sName(sid))}">Text</button><button class="btn" data-a="boqPdf">PDF</button></div>`)};
A.shareExport=e=>{shareText(e.dataset.v||'Report',S.exportText)};

A.shareId=e=>{const u=userBy(e.dataset.v);shareText('MK Electricals ID',`MK Electricals — ${u.name}\nID: ${u.id}\nRole: ${u.title||'Staff'}\nSite: ${sName(u.siteId)}`)};
A.idPhoto=()=>pickImage(320,d=>{me().photo=d;save();render()});
const saveEmpDraft=d=>{S.f.ephoto=d;['en','ep','ej'].forEach(k=>S.f['e_'+k]=val(k));S.f.e_r=($('#er')||{}).value||'';S.f.e_s=($('#es')||{}).value||'';S.f.e_id=($('#eid')||{}).value||'';S.f.e_pw=($('#epw')||{}).value||'';S.after=()=>{['en','ep','ej'].forEach(k=>{const n=$('#'+k);if(n)n.value=S.f['e_'+k]||''});if($('#er'))$('#er').value=S.f.e_r||'';if($('#es'))$('#es').value=S.f.e_s||'';if($('#eid'))$('#eid').value=S.f.e_id||'';if($('#epw'))$('#epw').value=S.f.e_pw||''};render()};
A.empPhoto=()=>pickImage(720,d=>openPhotoCropper(d,cropped=>saveEmpDraft(cropped)));
A.cropEmpPhoto=()=>openPhotoCropper(S.f.ephoto,cropped=>saveEmpDraft(cropped));
A.cropIdPhoto=e=>{const u=userBy(e.dataset.v);if(!u||!u.photo)return toast('Upload a photo first');openPhotoCropper(u.photo,cropped=>{u.photo=cropped;save();toast('Photo cropped & updated');render()})};
A.genId=()=>{$('#eid').value='MK'+String((DB.seq||0)+1).padStart(3,'0');while(userBy($('#eid').value))$('#eid').value='MK'+String(Math.floor(Math.random()*900+100))};
A.genPw=()=>{$('#epw').value=genPw()};
A.saveEmp=()=>{const n=val('en'),r=$('#er').value,id=val('eid'),pw=val('epw');if(!n||!r)return toast('Enter full name and role');if(!id||!pw)return toast('Generate an ID and a password');if(userBy(id))return toast('That ID already exists — generate another');
  const j=val('ej');const u={id,name:n,role:'employee',title:r,phone:val('ep'),siteId:$('#es').value,pass:pw,uid:S.newUid||undefined,mustChange:$('#echg').checked,photo:S.f.ephoto||'',joined:j?new Date(j).getTime():Date.now()};DB.users.push(u);if(+id.slice(2)>(DB.seq||0)&&!isNaN(+id.slice(2)))DB.seq=+id.slice(2);save();S.f.ephoto='';
  modal(`<h3>Employee created</h3><p>Share these login details with ${esc(n)}:</p><pre>ID: ${esc(id)}\nPassword: ${esc(pw)}</pre><div class="row"><button class="btn ghost" data-a="credShare" data-v="${esc(n)}|${esc(id)}|${esc(pw)}">Share</button><button class="btn" data-a="credDone">Done</button></div>`)};
A.credShare=e=>{const[n,id,pw]=e.dataset.v.split('|');shareText('MK Electricals login',`MK Electricals login for ${n}\nEmployee ID: ${id}\nPassword: ${pw}`)};
A.credDone=()=>{closeModal();go('staff')};

A.siteGps=()=>{toast('Getting GPS…');locate(p=>{if(!p)return;S.f.sgps={lat:p.lat,lng:p.lng};const n=$('#sn').value,a=$('#sa').value,s=$('#ssup').value;S.after=()=>{$('#sn').value=n;$('#sa').value=a;$('#ssup').value=s};render()})};
A.srad=e=>{S.f.srad=+e.value;$('#radv').textContent=e.value+' m'};
A.saveSite=e=>{const n=val('sn');if(!n)return toast('Enter a site name');const g=S.f.sgps;if(!g)return toast('Tap Use GPS to pin the site location');const id=e.dataset.v;const d={name:n,addr:val('sa'),lat:g.lat,lng:g.lng,radius:S.f.srad||100,sup:$('#ssup').value};
  if(id)Object.assign(siteBy(id),d);else DB.sites.push({id:uid(),...d});S.f.sid=null;save();toast('Site saved');history.back()};
A.delSite=e=>confirmBox('Delete site?','Tasks and records that reference it will show "—".','Delete',()=>{DB.sites=DB.sites.filter(s=>s.id!==e.dataset.v);S.f.sid=null;save();history.back()});
A.tsite=e=>{S.f.tsite=e.value;render()};
A.dsel=e=>{S.f.dsel=[...document.querySelectorAll('[data-a=dsel]:checked')].map(x=>x.value)};
A.dispMat=e=>{const el=$('#dmats');if(!el)return;el.value=(el.value?el.value+', ':'')+e.dataset.v};
A.saveDisp=()=>{const s=val('dsite'),u=S.f.dsel||[];if(!s||!u.length)return toast('Choose a site and at least one team member');const ms=val('dmats'),d={id:uid(),siteId:s,uids:u,date:val('dd')||today(),time:val('dt'),mats:ms,instr:val('di'),ts:Date.now()};DB.disp.push(d);u.forEach(x=>notify('update','Dispatched to '+sName(s),`Report by ${d.time||'—'} on ${d.date}.${ms?' Carry: '+ms+'.':''} ${d.instr}`,x));S.f.dsel=[];save();toast('Team & materials dispatched');go('home')};
A.decide=e=>{const[id,st]=e.dataset.v.split(':');const a=DB.appr.find(x=>x.id===id);if(!a)return;a.status=st;const ok=st==='approved';
  if(a.type==='Materials'&&ok){const[q,u]=(a.qty||'1 pcs').split(' ');DB.mats.push({id:uid(),name:a.item,qty:parseFloat(q),unit:u||'pcs',uid:a.uid,siteId:a.siteId,returnable:a.ret!==false,ts:Date.now()})}
  if(a.type==='Tools'&&ok){modal(`<h3>Tool approved</h3><p>Enter the tool's tag / serial number to issue it to ${esc(uName(a.uid))}.</p><input class="in" id="atag" placeholder="Serial or tag number" style="margin-bottom:14px"><button class="btn" data-a="finTool" data-v="${a.id}">Issue tool</button>`);a.status='pending';return}
  if(a.type==='Tasks'){const t=DB.tasks.find(x=>x.id===a.ref);if(t){if(ok){t.status='done';t.doneTs=Date.now()}else t.status='progress'}}
  notify('update',`Request ${st}`,`${a.type}: ${a.item}`,a.uid);save();toast(ok?'Approved':'Rejected');render()};
A.finTool=e=>{const a=DB.appr.find(x=>x.id===e.dataset.v);const tag=val('atag');if(!tag)return toast('Enter a tag');DB.tools.push({id:uid(),type:a.item,tag,uid:a.uid,siteId:a.siteId,by:a.by||'',ts:Date.now()});a.status='approved';notify('update','Tool approved',`${a.item} ${tag}`,a.uid);closeModal();save();toast('Tool issued');render()};
A.readAll=()=>{myNotifs().forEach(n=>n.read=true);save();render()};
A.export=()=>{const r=S.tab.rp||'week';const d=reportData(r);let t=`MK Electricals report — ${r} (from ${dkey(d.start)})\nAttendance rate: ${d.rate==null?'n/a':d.rate+'%'}\nTasks done: ${d.done}\nMaterials issued: ${d.mats}\nTools out: ${d.tools}\nHours worked: ${fDur(d.hrs)}\n\nDate,Employee,Site,In,Out,Hours,Outside boundary\n`;
  d.att.sort((a,b)=>a.in-b.in).forEach(a=>t+=[dkey(a.in),`"${uName(a.uid)}"`,`"${sName(a.siteId)}"`,fTime(a.in),a.out?fTime(a.out):'',a.out?((a.out-a.in)/36e5).toFixed(2):'',a.far?'yes':'no'].join(',')+'\n');
  S.exportText=t;modal(`<h3>Report</h3><pre>${esc(t)}</pre><div class="row"><button class="btn ghost" data-a="closeModal">Close</button><button class="btn ghost" data-a="shareExport" data-v="MK Electricals report">Text</button><button class="btn" data-a="reportPdf">PDF</button></div>`)};
A.backup=()=>{S.exportText=JSON.stringify(DB);modal(`<h3>Back up</h3><p>Share or copy this text and keep it safe. Photos are included, so it may be long.</p><div class="row"><button class="btn ghost" data-a="closeModal">Close</button><button class="btn" data-a="shareExport" data-v="MK Electricals backup">Share / Copy</button></div>`)};
A.restore=()=>modal(`<h3>Restore backup</h3><p>Paste the backup text. This replaces all data on this device.</p><textarea class="in" id="rtxt" style="margin-bottom:14px"></textarea><button class="btn" data-a="doRestore">Restore</button>`);
A.doRestore=()=>{try{const d=JSON.parse($('#rtxt').value);if(!Array.isArray(d.users)||!Array.isArray(d.sites)||!d.users.some(u=>u&&u.role==='owner'))throw 0;DB=Object.assign(blank(),d);['att','tasks','mats','tools','surveys','disp','appr','notifs','bills','rates','parties','expenses','cfg'].forEach(k=>{if(!Array.isArray(DB[k]))DB[k]=[]});if(!DB.pos||typeof DB.pos!=='object')DB.pos={};DB.sess=(DB.users.find(u=>u.role==='owner')||{}).id;save();closeModal();toast('Restored');go('home')}catch(e){toast('That is not a valid backup')}};
A.hint=()=>{};

/* ---------- cloud: Firebase web API (sign-in + realtime database) ---------- */
const CFG={key:'AIzaSyBUBOuLocoDmDdwz1ll439SfESqSg2r1Qk',db:'https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app',dom:'@mkops.app'};
const CK='mk_cloud_v1',SK='mk_sync_v1',COLLS=['users','sites','att','tasks','mats','tools','surveys','disp','appr','notifs','bills','rates','parties','expenses','cfg'],OWN=['bills','rates','parties','expenses'];
let CS=null,SN={},syncing=0,pushT=0,trackW=null,lastPos=0,seenNotifs=null;
try{CS=JSON.parse(localStorage.getItem(CK));SN=JSON.parse(localStorage.getItem(SK))||{}}catch(e){CS=null;SN={}}
const cOn=()=>!!(CS&&CS.rt);
const mail=id=>String(id).trim().toLowerCase().replace(/[^a-z0-9._-]/g,'_')+CFG.dom;
const cSave=()=>{try{CS?localStorage.setItem(CK,JSON.stringify(CS)):localStorage.removeItem(CK);localStorage.setItem(SK,JSON.stringify(SN))}catch(e){}};
const srvNow=()=>Date.now()+(S.off||0);
const nat=f=>!!(window.Android&&typeof window.Android[f]==='function');
function natSession(){if(nat('setSession')&&CS){try{Android.setSession(JSON.stringify({uid:CS.uid,rt:CS.rt,key:CFG.key,db:CFG.db,user:DB.sess||'',owner:isOwner()}))}catch(e){}}}
const typing=()=>{const e=document.activeElement;return !!(e&&/INPUT|SELECT|TEXTAREA/.test(e.tagName||''))};
async function jf(url,method,body){const r=await fetch(url,{method:method||'GET',headers:body!==undefined?{'Content-Type':'application/json'}:undefined,body:body!==undefined?JSON.stringify(body):undefined});let j=null;try{j=await r.json()}catch(e){}if(!r.ok){const m=j&&j.error;const e=new Error((m&&(m.message||m))||('HTTP '+r.status));e.status=r.status;throw e}return j}
const idk=(p,b)=>jf('https://identitytoolkit.googleapis.com/v1/accounts:'+p+'?key='+CFG.key,'POST',b);
function setSes(r){CS={uid:r.localId,rt:r.refreshToken,idt:r.idToken,exp:Date.now()+(+r.expiresIn||3600)*1000};cSave()}
async function tok(){if(!CS)throw new Error('signed out');if(Date.now()<CS.exp-60000)return CS.idt;
  const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+CFG.key,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(CS.rt)});
  const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error('session expired');e.status=r.status;throw e}
  CS.idt=j.id_token;CS.rt=j.refresh_token||CS.rt;CS.exp=Date.now()+(+j.expires_in||3600)*1000;cSave();return CS.idt}
const dbu=async p=>CFG.db+'/'+p+'.json?auth='+encodeURIComponent(await tok());
const dbGet=async p=>jf(await dbu(p));
const dbPut=async(p,v)=>jf(await dbu(p),'PUT',v);
const dbDel=async p=>jf(await dbu(p),'DELETE');
/* what goes online: no passwords, no photos (photos stay on the phone that took them); sorted keys so comparisons are stable */
const isData=v=>typeof v==='string'&&v.startsWith('data:');
function strip(x){if(Array.isArray(x)){const a=x.filter(v=>v!=null&&!isData(v)).map(strip);return a.length?a:undefined}
  if(x&&typeof x==='object'){const o={};let n=0;Object.keys(x).sort().forEach(k=>{if(k==='pass'||k==='ph'||k==='salt')return;const v=strip(x[k]);if(v!==undefined){o[k]=v;n++}});return n?o:undefined}
  return isData(x)||x===null?undefined:x}
const ser=r=>JSON.stringify(strip(r));
function keepLocal(l,r){const o=Object.assign({},r);if(l){['pass','ph','salt'].forEach(k=>{if(l[k]!==undefined)o[k]=l[k]});for(const k in l)if((isData(l[k])||(Array.isArray(l[k])&&l[k].some(isData)))&&o[k]===undefined)o[k]=l[k]}return o}
async function syncNow(){if(!cOn()||syncing)return 0;syncing=1;let ch=0;
  try{const R=(await dbGet('d'))||{},RO=isOwner()?((await dbGet('o'))||{}):{};const ops={},NS={},NEW={};
    COLLS.forEach(c=>{const own=OWN.includes(c);if(own&&!isOwner()){NS[c]=SN[c]||{};return}const L={};(DB[c]||[]).forEach(r=>{if(r&&r.id!=null)L[r.id]=r});const Rm=(own?RO:R)[c]||{},Sn=SN[c]||{},out=[],ns={};let cc=0;
      new Set([...Object.keys(L),...Object.keys(Rm)]).forEach(id=>{const l=L[id],r=Rm[id],ls=l?ser(l):undefined,rs=r?ser(r):undefined,sn=Sn[id],p=`${own?'o':'d'}/${c}/${id}`;let keep=l,fin;
        if(l&&!r){if(sn===undefined||ls!==sn){ops[p]=strip(l);fin=ls}else{keep=null;cc=1}}
        else if(!l&&r){if(sn===undefined||rs!==sn){keep=keepLocal(null,r);fin=rs;cc=1}else{ops[p]=null;if(c==='users'){try{const u=JSON.parse(sn).uid;if(u)ops['members/'+u]=null}catch(e){}}}}
        else if(ls===rs)fin=ls;
        else if(sn!==undefined&&ls!==sn){ops[p]=strip(l);fin=ls}
        else{keep=keepLocal(l,r);fin=rs;cc=1}
        if(keep)out.push(keep);if(fin!==undefined)ns[id]=fin});
      NS[c]=ns;if(cc){ch=1;if(c==='notifs')out.sort((a,b)=>(b.ts||0)-(a.ts||0));NEW[c]=out}});
    const ks=Object.keys(ops);
    const bad=new Set();
    if(ks.length){try{await jf(await dbu(''),'PATCH',ops)}catch(e){if(!e.status||e.status>=500)throw e;for(const k of ks){try{ops[k]===null?await dbDel(k):await dbPut(k,ops[k])}catch(e2){if(!e2.status||e2.status>=500)throw e2;bad.add(k)}}}}
    bad.forEach(k=>{const m=/^[do]\/(\w+)\/(.+)$/.exec(k);if(m&&NS[m[1]])delete NS[m[1]][m[2]]});
    const hadSeen=seenNotifs!==null;if(!seenNotifs)seenNotifs=new Set((DB.notifs||[]).map(n=>n.id));
    Object.assign(DB,NEW);SN=NS;cSave();
    if(NEW.notifs){const meTo=isOwner()?'owner':DB.sess;const fresh=hadSeen?NEW.notifs.filter(n=>n&&n.id&&!seenNotifs.has(n.id)&&!n.read&&n.to===meTo):[];
      NEW.notifs.forEach(n=>{if(n&&n.id)seenNotifs.add(n.id)});
      if(fresh.length&&nat('notifyNow')){try{if(fresh.length>3)Android.notifyNow(fresh.length+' new alerts','Tap to open M.K. Electricals');else fresh.forEach(n=>Android.notifyNow(String(n.title||'M.K. Electricals'),String(n.body||'')))}catch(e){}}}
    if(ch){let mx=DB.seq||0;DB.users.forEach(u=>{const n=+String(u.id).slice(2);if(!isNaN(n)&&n>mx)mx=n});DB.seq=mx;save()}
  }catch(e){ch=0;if(e.status===401&&CS&&!isOwner())checkAccess()}finally{syncing=0}
  return ch}
const cloudPush=()=>{if(!cOn()||syncing)return;clearTimeout(pushT);pushT=setTimeout(syncNow,1500)};
async function pullPos(){if(!cOn()||!isOwner())return 0;try{const P=await dbGet('pos');if(!P)return 0;let ch=0;DB.users.forEach(u=>{const p=u.uid&&P[u.uid];if(p&&p.ts&&(!DB.pos[u.id]||DB.pos[u.id].ts!==p.ts)){DB.pos[u.id]={lat:p.lat,lng:p.lng,acc:p.acc,ts:p.ts};ch=1}});return ch}catch(e){return 0}}
function pushPos(p){if(!cOn()||isOwner())return;const t=Date.now();if(t-lastPos<8000)return;lastPos=t;dbPut('pos/'+CS.uid,{lat:p.lat,lng:p.lng,acc:p.acc||0,ts:{'.sv':'timestamp'}}).then(r=>{if(r&&r.ts)S.off=r.ts-Date.now()}).catch(()=>{})}
async function clock(){if(!cOn())return;try{const t=await dbPut('pos/'+CS.uid+'/ping',{'.sv':'timestamp'});if(typeof t==='number')S.off=t-Date.now()}catch(e){}}
function trackStart(){if(!cOn()||isOwner())return;if(nat('startTracking')){try{Android.startTracking(JSON.stringify({uid:CS.uid,rt:CS.rt,key:CFG.key,db:CFG.db,name:(me()||{}).name||''}));return}catch(e){}}if(trackW!=null||!navigator.geolocation)return;
  trackW=navigator.geolocation.watchPosition(p=>{const q={lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy||0};if(DB.sess)DB.pos[DB.sess]={lat:q.lat,lng:q.lng,acc:q.acc,ts:Date.now()};pushPos(q)},()=>{},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})}
function trackStop(){if(nat('stopTracking')){try{Android.stopTracking()}catch(e){}}if(trackW!=null){try{navigator.geolocation.clearWatch(trackW)}catch(e){}trackW=null}}
window.__nativePos=(lat,lng,acc,ts)=>{S.pos={lat:+lat,lng:+lng,acc:+acc||0,ts:+ts||Date.now()};if(DB.sess)DB.pos[DB.sess]=Object.assign({},S.pos);if(S.r&&!typing()&&!$('.modal')&&['att','track'].includes(S.r.name))softRender()};
A.testNotif=()=>{if(nat('testNotification')){try{Android.testNotification();toast('Test notification sent — check your notification bar');return}catch(e){}}toast('Real pop-up notifications require the v3.2 Android app')};
function cLogout(){trackStop();if(nat('clearSession')){try{Android.clearSession()}catch(e){}}CS=null;cSave()}
function forceOut(m){cLogout();DB.sess=null;save();location.replace('#/login');render();toast(m)}
async function checkAccess(){try{const m=await dbGet('members/'+CS.uid);if(m!==true)forceOut('Your access was removed')}catch(e){}}
function softRender(){const b=$('.body'),st=b?b.scrollTop:0;S.soft=1;render();const nb=$('.body');if(nb)nb.scrollTop=st}
const siteCodeOf=s=>{if(!s)return'';if(s.code)return s.code;let h=0;const str=String(s.id||s.name||'MK');for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))%900000;return String(100000+Math.abs(h)).slice(0,6)};
A.shareSiteCode=e=>{const s=siteBy(e.dataset.v);if(!s)return;shareText('Site Code — '+s.name,`M.K. ELECTRICALS — INDOOR CHECK-IN CODE\nSite: ${s.name}\nCode: ${siteCodeOf(s)}\nUse Attendance → Site Code when indoor GPS is weak.`)};
A.codeCheckin=e=>{const sid=e.dataset.v;modal(`<h3>Indoor Site Code Check-In</h3><p>Enter the 6-digit Site Code for <b>${esc(sName(sid))}</b> (get it from the owner if indoor GPS is weak).</p><input class="in" id="scin" inputmode="numeric" placeholder="6-digit code" style="margin-bottom:14px;letter-spacing:2px;font-weight:700"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="doCodeCheckin" data-v="${sid}">Check in</button></div>`)};
A.doCodeCheckin=e=>{const s=siteBy(e.dataset.v),got=val('scin');if(!s)return;if(got!==siteCodeOf(s))return toast('Incorrect Site Code');const u=me();if(openAtt(u.id))return closeModal();
  DB.att.push({id:uid(),uid:u.id,siteId:s.id,in:srvNow(),ver:true,byCode:true,far:false,acc:0});save();closeModal();if(cOn()&&!isOwner())trackStart();toast('Checked in via Site Code');render()};
A.fixBattery=()=>{if(nat('openBatterySettings')){try{Android.openBatterySettings();toast('Allow Unrestricted battery for reliable GPS & alerts');return}catch(e){}}toast('Open Android Settings → Apps → MK Electricals Ops → Battery → Unrestricted')};
async function runDriveBackup(silent){if(!pdfUrl()||!cOn()||!isOwner()){if(!silent)toast('Connect Google Drive in Profile → PDF sharing first');return}
  try{if(!silent)toast('Backing up to Google Drive…');const nm='MK-Electricals-Backup-'+today()+'.json';
    await driveCall({action:'backup',name:nm,json:JSON.stringify(DB)});
    try{localStorage.setItem('mk_last_bkp',today())}catch(e){}
    if(!silent)toast('Backup saved to Google Drive · '+nm)}
  catch(e){if(!silent)toast('Backup failed: '+(e.message||'Check Drive script'))}}
A.driveBackup=()=>runDriveBackup(false);
function cloudBoot(){if(cOn()){natSession();syncNow();clock();if(me()&&!isOwner()&&openAtt(DB.sess))trackStart();if(isOwner()&&pdfUrl()){try{if(localStorage.getItem('mk_last_bkp')!==today())setTimeout(()=>runDriveBackup(true),8000)}catch(e){}}}
  setInterval(async()=>{if(me()&&me().removed){forceOut('Your access was removed');return}if(!cOn()||document.hidden)return;const a=await syncNow(),b=await pullPos();if((a||b)&&S.r&&!typing()&&!$('.modal')&&['home','track','tasks','approvals','notifs','att'].includes(S.r.name))softRender()},15000);
  setInterval(async()=>{if(!cOn()||!isOwner()||document.hidden||!S.r||S.r.name!=='track'||typing()||$('.modal'))return;if(await pullPos())softRender()},5000)}
A.trackRefresh=async()=>{toast('Updating live GPS…');if(await pullPos())softRender();toast('Live map updated')};
A.focusStaff=e=>{const uid=e.dataset.v,p=DB.pos[uid];if(!p)return toast('No GPS location yet');S.f.tpin=uid;S.tab.tm='map';S.mv=S.mv||{};S.mv['track'+(S.f.tsite||'')]={lat:p.lat,lng:p.lng,z:17,l:(S.mv['track'+(S.f.tsite||'')]||{}).l||'street'};softRender()};
A.navLoc=e=>{const[a,b]=String(e.dataset.v).split('|');window.open(`https://www.google.com/maps/dir/?api=1&destination=${a},${b}`,'_blank')};
/* first sign-in on a phone: take the shared data (never keep the local demo owner), or let the owner seed an empty cloud */
async function adopt(m){const R=(await dbGet('d'))||{};const has=R.users&&Object.keys(R.users).length;
  if(!has){if(m!=='owner')throw Object.assign(new Error('Nothing is online yet. Ask the owner to go online first.'),{app:1});const o=DB.users.find(x=>x.role==='owner');if(!o)throw Object.assign(new Error('No owner data on this phone.'),{app:1});o.uid=CS.uid;DB.cloudOnce=true;SN={};cSave();save();await syncNow();return o}
  if(!DB.cloudOnce){COLLS.forEach(c=>DB[c]=[]);DB.pos={};SN={};DB.cloudOnce=true}
  await syncNow();return DB.users.find(x=>x.uid===CS.uid)}
A.login=async()=>{const id=val('lid').toLowerCase(),pw=$('#lpw').value,m=S.f.lrole||'employee',er=$('#lerr');
  if(!id||!pw){er.textContent='Enter your ID and password.';return}
  const F=(DB.fails=DB.fails||{})[id]||{n:0,until:0};if(F.until>Date.now()){er.textContent='Too many attempts. Try again in '+Math.ceil((F.until-Date.now())/1000)+' s.';return}
  if(S.busy)return;S.busy=1;er.textContent='Signing in…';let u=null,msg='';
  try{try{setSes(await idk('signInWithPassword',{email:mail(id),password:pw,returnSecureToken:true}));u=await adopt(m);
      if(u&&u.removed){u=null;cLogout();msg='This account has been removed.'}
      if(u&&(m==='owner')!==(u.role==='owner')){u=null;cLogout();msg='Wrong login type — switch between Owner and Employee.'}
      if(u){u.pass=pw}}
    catch(e){if(e.app){msg=e.message;cLogout()}
      else if(!e.status||e.status>=500){CS=null;cSave();u=DB.users.find(x=>x.id.toLowerCase()===id&&!x.removed&&pwOk(x,pw)&&((m==='owner')===(x.role==='owner')))||null;if(!u)msg=DB.cloudOnce?'No internet and no saved login for this ID on this phone.':''}
      else if(!DB.cloudOnce){u=DB.users.find(x=>x.id.toLowerCase()===id&&!x.removed&&pwOk(x,pw)&&((m==='owner')===(x.role==='owner')))||null}}
  }finally{S.busy=0}
  if(!u){if(!msg&&id.length<=40){F.n++;if(F.n>=5)F.until=Date.now()+Math.min(300,30*Math.pow(2,F.n-5))*1000;DB.fails[id]=F;save()}
    er.textContent=msg||'Incorrect ID or password for '+m+' login.';return}
  delete DB.fails[id];DB.sess=u.id;save();location.replace('#/home');render();natSession();if(cOn()){clock();if(!isOwner()&&openAtt(u.id))trackStart();syncNow()}};
{const o=A.setpw;A.setpw=async()=>{if(cOn()){const a=val('np1'),b=val('np2'),er=$('#perr');if(a.length<6||a!==b||pwOk(me(),a))return o();try{setSes(await idk('update',{idToken:await tok(),password:a,returnSecureToken:true}))}catch(e){er.textContent='Could not reach the server. Check your internet and try again.';return}}o()}}
{const o=A.saveEmp;A.saveEmp=async()=>{if(!cOn())return o();const n=val('en'),r=$('#er').value,id=val('eid'),pw=val('epw');if(!n||!r||!id||!pw||userBy(id))return o();
  try{const s=await idk('signUp',{email:mail(id),password:pw,returnSecureToken:true});await dbPut('members/'+s.localId,true);S.newUid=s.localId}
  catch(e){toast(e.message==='EMAIL_EXISTS'?'That ID already exists online — generate another':e.status?'Could not create the online account ('+e.message+')':'No internet — connect and try again');return}
  o();S.newUid=null}}
A.goOnline=()=>modal(`<h3>Go online</h3><p>Confirm your owner password. This creates the shared online account and uploads your data so staff can sign in on their own phones.</p><input class="in" id="gpw" type="password" placeholder="Owner password" style="margin-bottom:14px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="doGoOnline">Go online</button></div>`);
A.doGoOnline=async()=>{const pw=($('#gpw')||{}).value||'',o=me();if(!o||!pwOk(o,pw))return toast('Incorrect owner password');toast('Connecting…');
  try{let s;try{s=await idk('signUp',{email:mail(o.id),password:pw,returnSecureToken:true})}catch(e){if(e.message!=='EMAIL_EXISTS')throw e;s=await idk('signInWithPassword',{email:mail(o.id),password:pw,returnSecureToken:true})}
    setSes(s);const cur=await dbGet('meta/ownerUid');if(cur&&cur!==s.localId){CS=null;cSave();return toast('Another owner account already exists online')}
    if(!cur)await dbPut('meta/ownerUid',s.localId);
    o.uid=s.localId;DB.cloudOnce=true;SN={};cSave();save();await syncNow();clock();natSession();closeModal();toast('Online — data uploaded');render()}
  catch(e){CS=null;cSave();toast(e.status?'Could not connect ('+e.message+')':'No internet — try again')}};
A.syncnow=async()=>{toast('Syncing…');await syncNow();await pullPos();toast('Synced');render()};

/* ---------- map: real slippy map (OpenStreetMap street / Esri satellite tiles) ---------- */
const TILE={voyager:{u:(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`,a:'© Esri · World Street Map'},dark:{u:(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`,a:'© Esri · Dark Fleet Map'},street:{u:(z,x,y)=>`https://tile.openstreetmap.org/${z}/${x}/${y}.png`,a:'© OpenStreetMap contributors'},sat:{u:(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,a:'Imagery © Esri, Maxar, Earthstar Geographics'}};
const mWx=(g,z)=>(g+180)/360*256*2**z;
const mWy=(t,z)=>{const s=Math.sin(Math.max(-85.05,Math.min(85.05,t))*Math.PI/180);return(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*256*2**z};
const mLg=(x,z)=>x/(256*2**z)*360-180;
const mLt=(y,z)=>{const n=Math.PI-2*Math.PI*y/(256*2**z);return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)))};
const mIni=n=>String(n||'?').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
function mapSvg(site,pos,pins,o){o=o||{};const has=x=>x&&x.lat!=null&&!(x.lat===0&&x.lng===0);
  const sites=(o.all?DB.sites.filter(has):has(site)?[site]:[]).map(s=>({lat:s.lat,lng:s.lng,r:s.radius||100,n:s.name||''}));
  const p=(pins||[]).map(x=>({lat:x.lat,lng:x.lng,on:!!x.on,n:x.n||'',s:x.s||'',a:x.acc||0}));
  const m=has(pos)?{lat:pos.lat,lng:pos.lng,a:pos.acc||0}:null;
  if(!sites.length&&!p.length&&!m&&!o.pick)return `<div class="rmap empty"><span>No location yet. Tap “Use GPS” to pin the site.</span></div>`;
  const f=o.focus&&has(siteBy(o.focus))?siteBy(o.focus):null;
  const C={k:o.k||'m',l:o.l||'street',full:o.full?1:0,s:sites,p,m,pick:o.pick?1:0,f:f?{lat:f.lat,lng:f.lng,r:f.radius||100}:null,d:o.pick&&S.pos?{lat:S.pos.lat,lng:S.pos.lng}:null};
  return `<div class="rmap${o.full?' full':''}" data-cfg="${encodeURIComponent(JSON.stringify(C))}" style="height:${o.full?'100%':(o.all?440:250)+'px'}"></div>${o.all?'<div class="rinfo"></div>':''}`}
function mapsInit(){document.querySelectorAll('.rmap').forEach(el=>{if(el.dataset&&el.dataset.cfg)rmap(el,JSON.parse(decodeURIComponent(el.dataset.cfg)))})}
function rmap(el,C){const V=S.mv||(S.mv={}),key=C.k,mk=(c)=>{const e=document.createElement('div');e.className=c;return e};
  const rt=mk('rt'),ro=mk('ro'),rl=mk('rl'),rk=mk('rk'),rc=mk('rc'),ra=mk('ra');
  rk.innerHTML='<button data-m="voyager">Clean</button><button data-m="dark">Dark</button><button data-m="sat">Satellite</button>';rc.innerHTML='<button data-m="in">+</button><button data-m="out">−</button><button data-m="fit">◎</button>';
  [rt,ro,rl,rk,rc,ra].forEach(x=>el.appendChild(x));
  const W=()=>el.clientWidth||340,H=()=>el.clientHeight||240;let st=V[key];const nx=el.nextElementSibling,info=nx&&nx.className==='rinfo'?nx:null;
  const fit=()=>{const pts=[],circ=(s,k)=>{const d=s.r*k/111320,e=d/Math.cos(s.lat*Math.PI/180);pts.push([s.lat+d,s.lng+e],[s.lat-d,s.lng-e])};
    if(C.f)circ(C.f,2);else C.s.forEach(s=>circ(s,1.8));if(!C.f)C.p.forEach(p=>pts.push([p.lat,p.lng]));if(C.m)pts.push([C.m.lat,C.m.lng]);
    const l=(st&&st.l)||C.l||'street';if(!pts.length){const d=C.d||{lat:20.6,lng:78.9};st={lat:d.lat,lng:d.lng,z:C.d?17:4,l};return}
    const la=pts.map(a=>a[0]),ln=pts.map(a=>a[1]),a=Math.min(...la),b=Math.max(...la),c=Math.min(...ln),d=Math.max(...ln);
    const dx=Math.max(mWx(d,0)-mWx(c,0),1e-9),dy=Math.max(mWy(a,0)-mWy(b,0),1e-9);
    st={lat:(a+b)/2,lng:(c+d)/2,z:Math.max(3,Math.min(17,Math.log2(Math.min(W()*.78/dx,H()*.78/dy)))),l}};
  if(!st)fit();V[key]=st;
  const tiles={};let ok=0,bad=0,lastTap=0;
  function draw(){V[key]=st;const w=W(),h=H(),L=TILE[st.l]||TILE.street,zt=Math.max(3,Math.min(19,Math.round(st.z))),k=2**(st.z-zt),wx=mWx(st.lng,zt),wy=mWy(st.lat,zt),n=2**zt;
    const x0=Math.floor((wx-w/2/k)/256),x1=Math.floor((wx+w/2/k)/256),y0=Math.max(0,Math.floor((wy-h/2/k)/256)),y1=Math.min(n-1,Math.floor((wy+h/2/k)/256)),need={};
    for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const id=st.l+'/'+zt+'/'+tx+'/'+ty;need[id]=1;let im=tiles[id];
      if(!im){im=document.createElement('img');const u=L.u(zt,((tx%n)+n)%n,ty);im.src=u;im.onload=()=>{ok++;if(typeof caches!=='undefined'&&navigator.onLine)caches.open('mk-tiles-v1').then(c=>c.match(u).then(m=>{if(!m)c.add(u).catch(()=>{})})).catch(()=>{})};im.onerror=()=>{if(typeof caches!=='undefined'){caches.open('mk-tiles-v1').then(c=>c.match(u)).then(r=>r?r.blob():null).then(bl=>{if(bl){im.src=URL.createObjectURL(bl);ok++}else{bad++;if(!ok&&bad>2)ra.textContent='No internet — map tiles unavailable · '+L.a}}).catch(()=>{bad++;if(!ok&&bad>2)ra.textContent='No internet — map tiles unavailable · '+L.a})}else{bad++;if(!ok&&bad>2)ra.textContent='No internet — map tiles unavailable · '+L.a}};rt.appendChild(im);tiles[id]=im}
      const s=im.style;s.left=Math.round(w/2+(tx*256-wx)*k)+'px';s.top=Math.round(h/2+(ty*256-wy)*k)+'px';s.width=s.height=(Math.ceil(256*k)+1)+'px'}
    Object.keys(tiles).forEach(id=>{if(!need[id]){tiles[id].remove();delete tiles[id]}});
    const px=(la,lo)=>[w/2+(mWx(lo,zt)-wx)*k,h/2+(mWy(la,zt)-wy)*k],mp=la=>156543.03392*Math.cos(la*Math.PI/180)/2**st.z,f1=v=>v.toFixed(1);let sv='',hl='';
    C.s.forEach(s=>{const[x,y]=px(s.lat,s.lng);sv+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s.r/mp(s.lat))}" fill="rgba(255,184,77,.09)" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="6 5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>`;hl+=`<div class="rs${st.z<14.2?' mini':''}" style="left:${f1(x)}px;top:${f1(y)}px"><i></i><span>${esc(s.n)}</span></div>`});
    if(C.m){const[x,y]=px(C.m.lat,C.m.lng);sv+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(8,C.m.a/mp(C.m.lat)))}" fill="rgba(79,163,255,.18)"/>`;hl+=`<div class="rme" style="left:${f1(x)}px;top:${f1(y)}px"></div>`}
    C.p.forEach((p,i)=>{const[x,y]=px(p.lat,p.lng);if(p.a>0)sv+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.min(60,Math.max(10,p.a/mp(p.lat))))}" fill="${p.on?'rgba(5,150,105,.16)':'rgba(100,116,139,.12)'}"/>`;hl+=`<div class="rp${p.on?' on':''}${C.sel===i?' sel':''}" data-i="${i}" style="left:${f1(x)}px;top:${f1(y)}px">${esc(mIni(p.n))}</div><div class="pin-lbl" style="left:${f1(x)}px;top:${f1(y)}px">${esc(String(p.n||'').split(' ')[0])}</div>`});
    ro.innerHTML=`<svg width="${w}" height="${h}">${sv}</svg>`;rl.innerHTML=hl;if(!(!ok&&bad>2))ra.textContent=L.a;
    if(el.classList)el.classList.toggle('dark-tiles',st.l==='dark');if(rk.children&&rk.children.length)Array.from(rk.children).forEach(b=>b.classList.toggle('on',b.dataset.m===st.l))}
  let animId=null;
  const stopAnim=()=>{if(animId&&typeof cancelAnimationFrame==='function'){cancelAnimationFrame(animId);animId=null}};
  const flyTo=(tLat,tLng,tZ,ms=460)=>{stopAnim();
    if(typeof requestAnimationFrame!=='function'){st.lat=tLat;st.lng=tLng;st.z=tZ;draw();return}
    const sLat=st.lat,sLng=st.lng,sZ=st.z,t0=performance.now();
    const step=now=>{const p=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-p,3);st.lat=sLat+(tLat-sLat)*e;st.lng=sLng+(tLng-sLng)*e;st.z=sZ+(tZ-sZ)*e;draw();if(p<1)animId=requestAnimationFrame(step);else animId=null};
    animId=requestAnimationFrame(step)};
  const pan=(dx,dy)=>{const x=mWx(st.lng,st.z)-dx,y=mWy(st.lat,st.z)-dy;st.lng=mLg(x,st.z);st.lat=mLt(y,st.z)};
  const zoom=dz=>{st.z=Math.max(3,Math.min(19,st.z+dz))};
  const sel=i=>{C.sel=i;const p=C.p[i];if(p&&C.full)flyTo(p.lat,p.lng,Math.max(st.z,16),420);else draw();
    if(info&&p)info.innerHTML=`<div class="card map-pin-card"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><div><b>${esc(p.n)}</b><div class="sub">${esc(p.s)}</div></div><div class="row" style="gap:6px;flex:none"><button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="navLoc" data-v="${p.lat}|${p.lng}">Navigate</button><button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="shareLoc" data-v="${p.lat}|${p.lng}|${esc(p.n)}">Share</button></div></div></div>`};
  const P={};
  el.addEventListener('pointerdown',e=>{const t=e.target&&e.target.closest&&e.target.closest('.rc,.rk');if(t)return;stopAnim();try{el.setPointerCapture(e.pointerId)}catch(x){}P[e.pointerId]={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,vx:0,vy:0,t:Date.now(),lt:Date.now(),tg:e.target}});
  el.addEventListener('pointermove',e=>{const p=P[e.pointerId];if(!p)return;const ids=Object.keys(P);const now=Date.now(),dt=Math.max(1,now-p.lt);
    if(ids.length===1){const dx=e.clientX-p.x,dy=e.clientY-p.y;pan(dx,dy);p.vx=dx/dt*16;p.vy=dy/dt*16}
    else if(ids.length===2){const o=P[ids.find(i=>+i!==e.pointerId)],d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);if(d0>10&&d1>10)zoom(Math.log2(d1/d0));pan((e.clientX-p.x)/2,(e.clientY-p.y)/2);p.vx=0;p.vy=0}
    p.x=e.clientX;p.y=e.clientY;p.lt=now;draw()});
  const up=e=>{const p=P[e.pointerId];if(!p)return;delete P[e.pointerId];
    const moved=Math.hypot(e.clientX-p.x0,e.clientY-p.y0);
    if(!Object.keys(P).length&&moved>10&&typeof requestAnimationFrame==='function'&&(Math.abs(p.vx)>1.5||Math.abs(p.vy)>1.5)){
      let vx=Math.max(-28,Math.min(28,p.vx)),vy=Math.max(-28,Math.min(28,p.vy));
      const glide=()=>{vx*=0.9;vy*=0.9;if(Math.hypot(vx,vy)<0.35){animId=null;return}pan(vx,vy);draw();animId=requestAnimationFrame(glide)};
      animId=requestAnimationFrame(glide);return;
    }
    if(Object.keys(P).length||moved>8||Date.now()-p.t>500)return;
    const pin=p.tg&&p.tg.closest&&p.tg.closest('.rp');if(pin){sel(+pin.dataset.i);return}
    if(C.pick){const r=el.getBoundingClientRect?el.getBoundingClientRect():{left:0,top:0},x=mWx(st.lng,st.z)+(e.clientX-r.left-W()/2),y=mWy(st.lat,st.z)+(e.clientY-r.top-H()/2);A.pickPin(mLt(y,st.z),mLg(x,st.z));return}
    const now=Date.now();if(now-lastTap<320){flyTo(st.lat,st.lng,Math.min(19,st.z+1),260)}lastTap=now};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>{delete P[e.pointerId]});
  el.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button');const m=b&&b.dataset&&b.dataset.m;if(!m)return;
    if(m==='in'){const nz=Math.min(19,Math.round(st.z)+1);if(C.full)flyTo(st.lat,st.lng,nz,240);else{st.z=nz;draw()}}
    else if(m==='out'){const nz=Math.max(3,Math.round(st.z)-1);if(C.full)flyTo(st.lat,st.lng,nz,240);else{st.z=nz;draw()}}
    else if(m==='fit'){fit();draw()}
    else{st.l=m;draw()}});
  draw()}
A.pickPin=(la,lo)=>{S.f.sgps={lat:la,lng:lo};const n=$('#sn').value,a=$('#sa').value,s=$('#ssup').value;S.after=()=>{$('#sn').value=n;$('#sa').value=a;$('#ssup').value=s};render()};
A.togMapSheet=()=>{S.f.msheet=!S.f.msheet;const el=$('#mapSheet');if(el)el.classList.toggle('open',!!S.f.msheet);else render()};
A.shareLoc=e=>{const[a,b,n]=String(e.dataset.v).split('|');shareText(n||'Location',`${n||'Location'}\nhttps://maps.google.com/?q=${a},${b}`)};
/* ---------- /map ---------- */

/* ---------- bills: money maths + PDF writer (no libraries) ---------- */
const CO={name:'M.K. ELECTRICALS',tag:'ELECTRICALS CONTRACTER',addr:'OFFICE NO 2 DATTAKRUPA BLD 20/2 KASHINATH PATIL NAGAR DHANKWADI PUNE 411043',mails:'Mail: mukesh@mkelectricals.in | mukeshmkelectricals@gmail.com',ph:'Ph:+91 9822535401',foot:'Computer generated document · M.K. Electricals, Pune · +91 9822535401 · mukesh@mkelectricals.in'};
const WH=[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584],WB=[278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584],WT=[250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611, 556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722, 722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500, 278, 778, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541];
const pwid=(s,f,z)=>{const t=f==='TR'?WT:(f==='B'||f==='BI')?WB:WH;let w=0;for(const ch of String(s)){const c=ch.charCodeAt(0);w+=ch==='₹'?600:(c>=32&&c<127?t[c-32]:556)}return w*z/1000};
const inr=n=>{n=Math.round(n);const s=String(Math.abs(n));let r=s.length>3?s.slice(-3):s,h=s.length>3?s.slice(0,-3):'';while(h.length>2){r=h.slice(-2)+','+r;h=h.slice(0,-2)}return(n<0?'-':'')+(h?h+',':'')+r};
const amt=i=>Math.max(0,Math.round((+i.q||0)*(+i.r||0)-(+i.disc||0)));
function billCalc(b){const st=(b.secs||[]).map(s=>(s.it||[]).reduce((a,i)=>a+amt(i),0)),total=st.reduce((a,x)=>a+x,0),dv=+b.disc||0,
  disc=Math.min(total,Math.max(0,Math.round(b.dtype==='amt'?dv:total*dv/100))),freight=Math.max(0,Math.round(+b.freight||0)),
  subNet=total-disc+freight,gpDef=+b.gstPct||0,
  net=b.taxIncl&&gpDef>0?Math.round(subNet/(1+gpDef/100)):subNet,
  base=b.gstBase!=null&&b.gstBase!==''?+b.gstBase:net;
  const hasItemGst=(b.secs||[]).some(s=>(s.it||[]).some(i=>i.gst!==''&&i.gst!=null));
  let rawGst=0;
  if(b.taxIncl&&gpDef>0){rawGst=subNet-net}
  else if(hasItemGst&&(b.gstBase==null||b.gstBase==='')){const ratio=total>0?(total-disc)/total:1;(b.secs||[]).forEach(s=>(s.it||[]).forEach(i=>{const gp=i.gst!==''&&i.gst!=null?+i.gst:gpDef;rawGst+=amt(i)*ratio*gp/100}));rawGst+=freight*gpDef/100}
  else rawGst=base*gpDef/100;
  const gst=Math.round(rawGst),rawGrand=net+rawGst,grand=Math.round(rawGrand),roundOff=+(grand-rawGrand).toFixed(2),
  cgst=b.igst?0:Math.floor(gst/2),sgst=b.igst?0:gst-cgst,igst=b.igst?gst:0,halfPct=(+b.gstPct||0)/2,
  tds=Math.round(net*(+b.tdsPct||0)/100),adv=+b.adv||0,rec=(b.pay||[]).reduce((a,p)=>a+(+p.amt||0),0);return{st,total,disc,freight,net,base,gst,rawGst,roundOff,hasItemGst,cgst,sgst,igst,halfPct,grand,tds,adv,rec,paid:adv+rec,bal:grand-tds-adv-rec}}
const inrWords=n=>{n=Math.round(+n||0);if(n<=0)return 'Zero';const o=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],t=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'],
  two=x=>x<20?o[x]:t[Math.floor(x/10)]+(x%10?' '+o[x%10]:''),three=x=>(x>99?o[Math.floor(x/100)]+' Hundred'+(x%100?' ':''):'')+(x%100?two(x%100):'');let r='';const cr=Math.floor(n/1e7),la=Math.floor(n%1e7/1e5),th=Math.floor(n%1e5/1e3),rest=n%1e3;
  if(cr)r+=three(cr)+' Crore ';if(la)r+=two(la)+' Lakh ';if(th)r+=two(th)+' Thousand ';if(rest)r+=three(rest);return r.trim()};

function pdfMake(cont,build){
  const PW=595.28,PH=841.89,ML=40,MR=40,CW=PW-ML-MR,RH=14.5,BOT=790,RED=[.75,0,0],BLK=[0,0,0],BLU=[.12,.31,.47],PUR=[.44,.19,.63],GRY=[.35,.35,.35],WHT=[1,1,1];
  const FN={H:'F1',B:'F2',I:'F3',BI:'F4',TR:'F5'},pages=[],imgs=[],c={y:0,PW,PH,ML,MR,CW,RH,BOT,RED,BLK,BLU,PUR,GRY,WHT};let P=null;
  const col=k=>k.map(v=>v.toFixed(3)).join(' '),esc=s=>String(s).replace(/[\\()]/g,m=>'\\'+m).replace(/[^\x20-\x7e]/g,ch=>{const q=ch.charCodeAt(0);return q<256?'\\'+q.toString(8).padStart(3,'0'):'?'}),Y=v=>(PH-v).toFixed(2);
  const rupee=(x,top,z,k)=>{const a=top+z*.04,s=z*.72,m=(u,v)=>(x+u*s).toFixed(2)+' '+Y(a+(1-v)*s);P.push(`${col(k)} RG ${(z*.085).toFixed(2)} w 1 J 1 j ${m(.08,1)} m ${m(.40,1)} l ${m(.66,.99)} ${m(.66,.74)} ${m(.40,.62)} c ${m(.10,.62)} l S ${m(.04,.82)} m ${m(.72,.82)} l S ${m(.10,.62)} m ${m(.52,0)} l S`)};
  const T=(x,base,s,f,z,k,al)=>{s=String(s);const w=pwid(s,f,z);let px=al==='r'?x-w:al==='c'?x-w/2:x;const parts=s.split('₹');parts.forEach((p,i)=>{if(p){P.push(`BT /${FN[f]} ${z} Tf ${col(k)} rg ${px.toFixed(2)} ${Y(base)} Td (${esc(p)}) Tj ET`);px+=pwid(p,f,z)}if(i<parts.length-1){rupee(px+z*.04,base-z*.74,z,k);px+=z*.6}})};
  const R=(x,t,w,h,lw)=>P.push(`0 0 0 RG ${lw||.6} w ${x.toFixed(2)} ${Y(t+h)} ${w.toFixed(2)} ${h.toFixed(2)} re S`);
  const L=(x1,y1,x2,y2,lw,k)=>P.push(`${col(k||BLK)} RG ${lw} w ${x1.toFixed(2)} ${Y(y1)} m ${x2.toFixed(2)} ${Y(y2)} l S`);
  const F=(x,t,w,h,k)=>P.push(`${col(k)} rg ${x.toFixed(2)} ${Y(t+h)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  const IMG=(x,t,w,h,im)=>{let i=imgs.indexOf(im);if(i<0){imgs.push(im);i=imgs.length-1}const k=Math.max(w/im.w,h/im.h),iw=im.w*k,ih=im.h*k;P.push(`q ${x.toFixed(2)} ${Y(t+h)} ${w.toFixed(2)} ${h.toFixed(2)} re W n ${iw.toFixed(2)} 0 0 ${ih.toFixed(2)} ${(x+(w-iw)/2).toFixed(2)} ${(PH-(t+h/2+ih/2)).toFixed(2)} cm /Im${i} Do Q`)};
  const fit=(s,w,f,z)=>{s=String(s);if(pwid(s,f,z)<=w)return s;while(s.length>1&&pwid(s+'..',f,z)>w)s=s.slice(0,-1);return s+'..'};
  const dbl=t=>{L(ML,t,PW-MR,t,.9);L(ML,t+2.4,PW-MR,t+2.4,.4)};
  c.company=()=>{P=[];pages.push(P);T(PW/2,50,CO.name,'TR',38,RED,'c');dbl(60);T(PW/2,75,CO.tag,'H',8.5,BLK,'c');T(PW/2,89,CO.addr,'H',9,BLK,'c');
    const wm=pwid(CO.mails,'H',9),x0=PW/2-(wm+pwid(' | '+CO.ph,'H',9))/2;T(x0,103,CO.mails,'H',9,BLU);L(x0,104.6,x0+wm,104.6,.5,BLU);T(x0+wm,103,' | '+CO.ph,'H',9,BLK);dbl(110)};
  c.blank=()=>{P=[];pages.push(P);c.noFoot=1;c.y=30};
  c.next=()=>{P=[];pages.push(P);T(PW/2,40,CO.name,'TR',22,RED,'c');dbl(46);T(PW/2,60,CO.tag+' · '+cont,'H',8,GRY,'c');c.y=74};
  c.need=h=>{if(c.y+h>BOT)c.next()};
  c.row=(cx,cw,cells,bold,al,o)=>{o=o||{};for(let i=0;i<cw.length;i++)R(cx[i],c.y,cw[i],RH);const f=bold?'B':'H',bs=c.y+RH*.72;
    cells.forEach((v,i)=>{if(v===''||v==null)return;const f2=(o.fb&&i===0)?'B':f,t=(o.fit==='l'?al[i]==='l':o.fit===i)?fit(v,cw[i]-6,f2,9):v;T(al[i]==='l'?cx[i]+3:al[i]==='c'?cx[i]+cw[i]/2:cx[i]+cw[i]-3,bs,t,f2,9,BLK,al[i])});c.y+=RH};
  const wrap=(txt,maxW,f,z)=>{const out=[];String(txt==null?'':txt).split('\n').forEach(par=>{const ws=par.trim().split(/\s+/).filter(Boolean);if(!ws.length)return;let ln='';
    ws.forEach(w=>{const cand=ln?ln+' '+w:w;if(pwid(cand,f,z)<=maxW)ln=cand;else{if(ln)out.push(ln);if(pwid(w,f,z)<=maxW)ln=w;else{let cur='';for(const ch of w){if(pwid(cur+ch,f,z)<=maxW)cur+=ch;else{if(cur)out.push(cur);cur=ch}}ln=cur}}});if(ln)out.push(ln)});return out.length?out:['']};
  c.wrap=wrap;
  c.wrow=(cx,cw,cells,bold,al,opts)=>{opts=opts||{};const f=bold?'B':'H',z=opts.z||8.5,lh=z+3;
    const lines=cells.map((v,i)=>v===''||v==null?['']:wrap(v,cw[i]-7,(opts.fb&&i===0)?'B':f,z));
    const maxL=Math.max(1,...lines.map(a=>a.length)),h=Math.max(opts.minH||16,maxL*lh+6);
    if(opts.fill)F(cx[0],c.y,cx[cx.length-1]-cx[0],h,opts.fill);
    for(let i=0;i<cw.length;i++)R(cx[i],c.y,cw[i],h,.55);
    lines.forEach((lns,i)=>{if(cells[i]===''||cells[i]==null)return;const f2=(opts.fb&&i===0)?'B':f,kc=opts.col||BLK;
      lns.forEach((ln,li)=>{const px=al[i]==='l'?cx[i]+3.5:al[i]==='c'?cx[i]+cw[i]/2:cx[i]+cw[i]-3.5;T(px,c.y+z+3.5+li*lh,ln,f2,z,kc,al[i])})});
    c.y+=h;return h};
  c.table=(cols,head,rows)=>{const fx=cols.reduce((a,k)=>a+(k.w||0),0),fl=cols.filter(k=>!k.w).length,wf=(CW-fx)/Math.max(1,fl),cw=cols.map(k=>k.w||wf),cx=[ML],al=cols.map(k=>k.al||'l');cw.forEach((w,i)=>cx.push(cx[i]+w));
    const hdr=()=>c.wrow(cx,cw,head,1,al,{fill:[.92,.95,.98],z:8.2,minH:18});
    c.need(RH*3);hdr();
    rows.forEach((r,idx)=>{const cs=r.cells||r,isB=!!r.bold;
      const est=Math.max(1,...cs.map((v,i)=>v===''||v==null?1:wrap(v,cw[i]-7,isB?'B':'H',8.5).length))*11.5+6;
      if(c.y+est+4>BOT){c.next();hdr()}
      c.wrow(cx,cw,cs,isB,al,{fill:isB?[.95,.96,.98]:(idx%2?[.985,.99,.995]:null),z:8.5,minH:16})})};
  Object.assign(c,{T,R,L,F,IMG,fit,dbl});
  build(c);
  const n=pages.length;if(!c.noFoot)pages.forEach((pg,i)=>{P=pg;L(ML,801,PW-MR,801,.5,GRY);T(ML,813,CO.foot,'H',7,GRY);T(PW-MR,813,`Page ${i+1} of ${n}`,'H',7.5,GRY,'r')});else if(n>1)pages.forEach((pg,i)=>{P=pg;T(PW-28,PH-18,`Page ${i+1} of ${n}`,'H',7.5,GRY,'r')});
  const o=[];const add=s=>(o.push(s),o.length);add('<< /Type /Catalog /Pages 2 0 R >>');add('');
  ['Helvetica','Helvetica-Bold','Helvetica-Oblique','Helvetica-BoldOblique','Times-Roman'].forEach(f=>add(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`));
  const base=8+2*n,xo=imgs.length?` /XObject << ${imgs.map((_,i)=>`/Im${i} ${base+i} 0 R`).join(' ')} >>`:'',kids=[];
  pages.forEach(pg=>{const s=pg.join('\n'),cn=add(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`),p=add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R /F5 7 0 R >>${xo} >> /Contents ${cn} 0 R >>`);kids.push(p+' 0 R')});
  imgs.forEach(im=>add(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bin.length} >>\nstream\n${im.bin}\nendstream`));
  o[1]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${pages.length} >>`;
  let out='%PDF-1.4\n',off=[];o.forEach((s,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${s}\nendobj\n`});const xr=out.length;
  out+=`xref\n0 ${o.length+1}\n0000000000 65535 f \n`+off.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${o.length+1} /Root 1 0 R /Info << /Title (${esc(String(cont||'Document'))}) /Producer (M.K. Electricals app) >> >>\nstartxref\n${xr}\n%%EOF`;
  const u=new Uint8Array(out.length);for(let i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return u}
const printable=b=>Object.assign({},b,{secs:(b.secs||[]).map(s=>Object.assign({},s,{it:(s.it||[]).filter(i=>+i.q>0)})).filter(s=>s.it.length)});
const VMETA={gst:{doc:'TAX INVOICE',noLab:'Invoice No.',dtLab:'Invoice Date',partyLab:'Billing Address :',pre:'MKE',tag:'Tax Invoice',cls:'ok'},po:{doc:'PURCHASE ORDER',noLab:'P.O. No.',dtLab:'P.O. Date',partyLab:'Vendor / Supplier :',pre:'PO',tag:'PO',cls:'ok'},cn:{doc:'CREDIT NOTE',noLab:'Credit Note No.',dtLab:'Credit Date',partyLab:'Party Address :',pre:'CN',tag:'Credit Note',cls:'bad'},dn:{doc:'DEBIT NOTE',noLab:'Debit Note No.',dtLab:'Debit Date',partyLab:'Party Address :',pre:'DN',tag:'Debit Note',cls:'warn'},dc:{doc:'DELIVERY CHALLAN',noLab:'Challan No.',dtLab:'Challan Date',partyLab:'Consignee Address :',pre:'DC',tag:'Challan',cls:'mut'},qt:{doc:'QUOTATION',noLab:'Quote No.',dtLab:'Quote Date',partyLab:'Client / Buyer :',pre:'QT',tag:'Quotation',cls:'warn'},pi:{doc:'PROFORMA INVOICE',noLab:'Proforma No.',dtLab:'Proforma Date',partyLab:'Buyer Address :',pre:'PI',tag:'Proforma',cls:'ok'},'':{doc:'QUOTATION',noLab:'Quote No.',dtLab:'Date',partyLab:'Client :',pre:'QT',tag:'Quotation',cls:'mut'}};
const vMeta=k=>VMETA[k||'']||VMETA[''];
function pdfGstInvoice(b){b=printable(b);const vm=vMeta(b.kind),g=gstCfg(),cl=String(b.client||'').replace(/[,\s]+$/,'').toUpperCase(),calc=billCalc(b);
  const f2=v=>(+v||0).toFixed(2);
  const panOf=x=>{const s=String(x||'').trim().toUpperCase();return s.length>=12?s.slice(2,12):''};
  const myGstin=(g.gstin||'27AYCPS8856Q1Z9').toUpperCase(),myPan=(g.pan||panOf(myGstin)||'AYCPS8856Q').toUpperCase();
  const cGstin=String(b.cgstin||'').toUpperCase(),cPan=(b.cpan||panOf(cGstin)||'').toUpperCase();
  const invSac=b.sac||g.sac||'995461',half=calc.halfPct,isIg=!!b.igst;
  const rows=[];let sr=0;(b.secs||[]).forEach(s=>(s.it||[]).forEach(it=>{sr++;rows.push({sr,n:String(it.n||'').toUpperCase(),sac:it.sac||invSac,q:+it.q||0,u:String(it.u||'NOS').toUpperCase(),r:+it.r||0,disc:+it.disc||0,gst:it.gst!==''&&it.gst!=null?+it.gst:(+b.gstPct||0),amt:amt(it)})}));
  return pdfMake((b.invNo?'INV-'+b.invNo+' ':'')+cl,c=>{
    const{T,R,L,PW,PH,ML,MR,CW,BLK,GRY}=c;
    const M=28,W=PW-2*M,TOP=30,BTM=PH-36;
    const wrap=(txt,maxW,f,z)=>{const out=[];String(txt||'').split('\n').forEach(par=>{const ws=par.trim().split(/\s+/).filter(Boolean);if(!ws.length)return;let ln='';
      ws.forEach(w=>{const cand=ln?ln+' '+w:w;if(pwid(cand,f,z)<=maxW)ln=cand;else{if(ln)out.push(ln);ln=w}});if(ln)out.push(ln)});return out.length?out:['']};
    // Column widths matching KHARADI BILL.pdf: No | Description | HSN/SAC | Qty | Unit | Rate | Disc | Amount | S.GST | C.GST (or I.GST)
    const cw=isIg?[24,W-24-48-30-34-52-32-60-68,48,30,34,52,32,60,68]:[24,W-24-48-30-34-52-32-60-36-36,48,30,34,52,32,60,36,36];
    const cx=[M];cw.forEach((w,i)=>cx.push(cx[i]+w));
    const heads=isIg?['No','Description','HSN / SAC','Qty','Unit','Rate','Disc','Amount','I.GST']:['No','Description','HSN / SAC','Qty','Unit','Rate','Disc','Amount','S.GST','C.GST'];
    const drawFrame=()=>{c.P_NEW=1};
    const startPage=isFirst=>{
      // Create new page via c.company() trick? No, pdfMake manages pages internally via c.next(), so for page 1 we initialize via c.company() then clear? Wait: pdfMake's pages[] is private, so let's draw cleanly on a fresh page!
      c.next();
    };
    // We need a clean blank page without the red letterhead! Let's use c.blank() helper we'll add in pdfMake!
    const drawHeader=(first)=>{
      c.blank();
      T(PW-M,TOP-5,vm.doc,'B',10,BLK,'r');
      R(M,TOP,W,BTM-TOP,.8);
      if(first){
        T(PW/2,TOP+26,g.coName||'M.K.ELECTRICALS','TR',24,BLK,'c');
        T(PW/2,TOP+42,c.fit(g.coAddr||'20/2/1, K.P.NAGAR, DUTTA KRUPPA BUILDING, G FLOOR, DHANKAWADI, PUNE-411043',W-16,'B',8.5),'B',8.5,BLK,'c');
        T(PW/2,TOP+56,c.fit(g.coContact||'EMAIL : mukeshmkelectricals@gmail.com , PH 9822535401 , 7028505801',W-16,'B',8.5),'B',8.5,BLK,'c');
        const y1=TOP+74;L(M,y1,PW-M,y1,.7);
        const mid=M+Math.round(W*0.58),y2=y1+106;
        L(mid,y1,mid,y2,.7);L(M,y2,PW-M,y2,.7);
        // Left: Billing Address
        T(M+6,y1+12,vm.partyLab,'B',8.5,BLK);
        T(M+6,y1+26,c.fit('M/s. '+(b.client||'').toUpperCase(),mid-M-12,'B',10),'B',10,BLK);
        let ay=y1+39;wrap(String(b.addr||'').toUpperCase(),mid-M-14,'H',8.5).slice(0,3).forEach(ln=>{T(M+6,ay,ln,'H',8.5,BLK);ay+=11.5});
        T(M+6,y2-20,`PARTY'S GSTIN NO :  ${cGstin||'Unregistered / B2C'}`,'H',8.5,BLK);
        T(M+6,y2-8,`PARTY'S PAN NO   :  ${cPan||'-'}`,'H',8.5,BLK);
        // Right: Invoice metadata
        const rx=mid+8,vx=mid+86;
        [[vm.noLab,b.invNo||''],[vm.dtLab,String(b.date||'').replace(/-/g,'/')],b.kind==='cn'?['Orig. Inv No.',b.origInv||'']:['D.C.No.',b.dcNo||''],b.kind==='cn'?['Reason',b.reason||'']:['D.C.Date',b.dcDate||''],['P.O.No.',b.po||''],['P.O.Date',b.poDate||'']].forEach((kv,i)=>{
          const ry=y1+15+i*15.5;T(rx,ry,kv[0],'B',9.5,BLK);T(vx-6,ry,':','B',9.5,BLK);T(vx,ry,c.fit(String(kv[1]),PW-M-vx-4,'B',9.5),'B',9.5,BLK)});
        // Delivery Address strip
        const y3=y2+26;L(M,y3,PW-M,y3,.7);
        T(M+6,y2+11,'Delivery Address :','B',8,BLK);
        if(b.deliv)T(M+86,y2+11,c.fit(String(b.deliv).toUpperCase(),W-94,'H',8.5),'H',8.5,BLK);
        c.y=y3;
      }else{
        T(PW/2,TOP+18,(g.coName||'M.K.ELECTRICALS')+' — '+vm.doc+' '+(b.invNo||''),'B',10,BLK,'c');
        L(M,TOP+26,PW-M,TOP+26,.7);c.y=TOP+26;
      }
      // Table header row
      const th=19;L(M,c.y+th,PW-M,c.y+th,.7);
      for(let i=1;i<cx.length-1;i++)L(cx[i],c.y,cx[i],c.y+th,.7);
      heads.forEach((h,i)=>{const z=h==='HSN / SAC'?7.5:9;T(cx[i]+cw[i]/2,c.y+13,h,'B',z,BLK,'c')});
      c.y+=th;
      return c.y;
    };
    const SUM_H=230,SUM_Y=BTM-SUM_H;
    let tblTop=drawHeader(true);
    const closeCols=yEnd=>{for(let i=1;i<cx.length-1;i++)L(cx[i],tblTop,cx[i],yEnd,.6)};
    rows.forEach(r=>{
      const dLines=wrap(r.n,cw[1]-8,'H',8.5),rh=Math.max(18,dLines.length*11+7);
      if(c.y+rh>SUM_Y-6){closeCols(BTM);tblTop=drawHeader(false)}
      const y0=c.y+12;
      T(cx[0]+cw[0]-4,y0,String(r.sr),'H',8.5,BLK,'r');
      dLines.forEach((ln,i)=>T(cx[1]+4,y0+i*11,ln,'H',8.5,BLK));
      T(cx[2]+cw[2]/2,y0,r.sac,'H',8.5,BLK,'c');
      T(cx[3]+cw[3]-4,y0,String(r.q),'H',8.5,BLK,'r');
      T(cx[4]+4,y0,r.u,'H',8.5,BLK);
      T(cx[5]+cw[5]-4,y0,f2(r.r),'H',8.5,BLK,'r');
      T(cx[6]+cw[6]-4,y0,r.disc?f2(r.disc):'','H',8.5,BLK,'r');
      T(cx[7]+cw[7]-4,y0,f2(r.amt),'H',8.5,BLK,'r');
      if(isIg){T(cx[8]+cw[8]-4,y0,f2(r.gst),'H',8.5,BLK,'r')}
      else{T(cx[8]+cw[8]-4,y0,f2(r.gst/2),'H',8.5,BLK,'r');T(cx[9]+cw[9]-4,y0,f2(r.gst/2),'H',8.5,BLK,'r')}
      c.y+=rh;
    });
    if(c.y>SUM_Y){closeCols(BTM);tblTop=drawHeader(false)}
    closeCols(SUM_Y);
    // Bottom Summary & Certification block (SUM_Y to BTM)
    const mid=M+Math.round(W*0.56),yTerms=BTM-78,yBank=BTM-18;
    L(M,SUM_Y,PW-M,SUM_Y,.8);L(mid,SUM_Y,mid,yBank,.7);L(M,yTerms,PW-M,yTerms,.7);L(M,yBank,PW-M,yBank,.7);
    // Left certification + GST/PAN + tax breakdown
    let ly=SUM_Y+9;
    wrap('I / We hereby certify that my / our registration certificate under the GST Act, 2017 is in force on the date on which the sale of the goods/services specified in this Tax Invoice is made by me / us and that the transaction covered by this Tax Invoice has been effected by me / us and shall be accounted for in the turnover of sales while filing of return and the due tax, if any, payable on the sale has been paid or shall be paid.',mid-M-10,'H',6.5).forEach(ln=>{T(M+5,ly,ln,'H',6.5,BLK);ly+=7.8});
    ly+=2;
    wrap('Certified that the particulars given above are true and correct and the amount indicated represents the price actually charged and that there is no flow of additional consideration directly or indirectly from buyer.',mid-M-10,'B',6.5).forEach(ln=>{T(M+5,ly,ln,'B',6.5,BLK);ly+=7.8});
    ly+=5;T(M+5,ly,'GST NO.  '+myGstin,'B',8.5,BLK);ly+=11.5;T(M+5,ly,'PAN NO-  '+myPan,'B',8.5,BLK);
    ly+=13;
    const taxMsg=isIg?`I.GST ${f2(+b.gstPct||0)}% on ${f2(calc.base)} is ${f2(calc.igst)}`:`S.GST ${f2(half)}% on ${f2(calc.base)} is ${f2(calc.sgst)}, C.GST ${f2(half)}% on ${f2(calc.base)} is ${f2(calc.cgst)}`;
    wrap(taxMsg,mid-M-12,'B',8).forEach(ln=>{T(M+5,ly,ln,'B',8,BLK);ly+=10});
    // Right totals box
    const rCol=PW-M-90;
    let ry=SUM_Y;
    const rRow=(lab,val,bold,h)=>{L(mid,ry+h,PW-M,ry+h,.6);T(mid+22,ry+h*.72,lab,bold?'B':'H',bold?10:9,BLK);T(PW-M-6,ry+h*.72,val,bold?'B':'H',bold?10:9,BLK,'r');ry+=h};
    rRow('Gross Amount',f2(calc.total),1,19);
    if(calc.disc){rRow(b.dtype==='amt'?'Discount':`Discount (${+b.disc}%)`,'-'+f2(calc.disc),0,15);rRow('Taxable Value',f2(calc.net),1,16)}
    if(+b.gstPct||calc.hasItemGst){
      if(isIg){rRow('Total I.GST',f2(calc.igst),0,16)}
      else{rRow('Total S.GST',f2(calc.sgst),0,16);rRow('Total C.GST',f2(calc.cgst),0,16)}
    }
    if(Math.abs(calc.roundOff)>=0.01){rRow('Round Off',(calc.roundOff>0?'+':'')+f2(calc.roundOff),0,14)}
    const yNet=yTerms-54;
    L(mid,yNet,PW-M,yNet,.7);L(rCol,SUM_Y,rCol,yNet+19,.6);
    L(mid,yNet+19,PW-M,yNet+19,.7);
    T(mid+22,yNet+13.5,'Net Amount','B',10.5,BLK);T(PW-M-6,yNet+13.5,f2(calc.grand),'B',10.5,BLK,'r');
    let wy=yNet+30;
    wrap('Rs. '+inrWords(calc.grand)+' Only',PW-M-mid-12,'B',8.5).slice(0,2).forEach(ln=>{T(mid+8,wy,ln,'B',8.5,BLK);wy+=10.5});
    if(calc.paid){T(mid+8,yTerms-5,`Paid: Rs.${inr(calc.paid)}  |  ${calc.bal<0?'Excess':'Balance'}: Rs.${inr(Math.abs(calc.bal))}`,'B',7.5,GRY)}
    // Terms (bottom left)
    ['Goods once sold will not be taken back or exchanged.','Cheque return charges Rs.100.00 strictly.','Payments strictly within 15 days.','Our responsibility ceases after goods have left our premises.'].forEach((ln,i)=>T(M+5,yTerms+13+i*13,ln,'H',8,BLK));
    // Optional scannable UPI QR Code (when UPI ID is set in Profile -> GST & Bank)
    if(g.upi&&calc.grand>0&&b.kind==='gst'){
      const uqr=qrMatrix(`upi://pay?pa=${encodeURIComponent(g.upi)}&pn=${encodeURIComponent(g.coName||'M.K.ELECTRICALS')}&am=${calc.grand}&cu=INR&tn=${encodeURIComponent('Inv '+(b.invNo||''))}`);
      if(uqr){const n=uqr.length,qs=44,k=qs/n,qx=mid+8,qy=yTerms+8;c.F(qx-2,qy-2,qs+4,qs+4,[1,1,1]);for(let r=0;r<n;r++){let q=0;while(q<n){if(!uqr[r][q]){q++;continue}let e=q;while(e<n&&uqr[r][e])e++;c.F(qx+q*k,qy+r*k,(e-q)*k+.15,k+.15,BLK);q=e}}T(qx+qs/2,qy+qs+8,'SCAN TO PAY','B',5.5,BLK,'c')}
    }
    // Signature (bottom right)
    const sigX=g.upi&&calc.grand>0&&b.kind==='gst'?mid+62:mid+14;
    T(sigX,yTerms+15,'For  '+(g.coName||'M.K.ELECTRICALS'),'B',10,BLK);
    T(sigX+(PW-M-sigX)/2,yBank-8,'( Authorised Signature )','B',9.5,BLK,'c');
    // Bottom Bank Strip
    const bankTxt=`BANK : ${(g.bank||'STATE BANK OF INDIA').toUpperCase()} A/C NO ${g.acc||'30256163903'} IFSC ${(g.ifsc||'SBIN0005413').toUpperCase()}${g.branch?' BRANCH '+g.branch.toUpperCase():''}${g.upi?' | UPI '+g.upi:''}`;
    T(PW/2,BTM-5,c.fit(bankTxt,W-12,'B',8),'B',8,BLK,'c');
  })}
function pdfBill(b){if(b&&(b.kind==='gst'||b.kind==='qt'||b.kind==='po'||b.kind==='cn'||b.kind==='dn'||b.kind==='dc'||b.kind==='pi'))return pdfGstInvoice(b);b=printable(b);const cl=String(b.client||'').replace(/[,\s]+$/,'').toUpperCase();
  return pdfMake(cl,c=>{const{T,R,PW,ML,MR,CW,RH,BOT,RED,BLK,PUR,next,need}=c;
  const first=()=>{c.company();const d=String(b.date||'');T(ML+6,126,'To,','B',9.5,BLK);T(PW-MR-6,126,d,'BI',9.5,RED,'r');T(PW-MR-6-pwid(d,'BI',9.5)-5,126,'DATE:','I',9.5,BLK,'r');
    T(ML+26,142,String(b.client||'').toUpperCase(),'B',9.5,BLK);T(ML+26,155,String(b.addr||'').toUpperCase(),'B',9.5,BLK);c.y=170;
    String(b.title||'').split('\n').filter(Boolean).forEach(t=>{T(PW/2,c.y+8,t.toUpperCase(),'H',9.5,BLK,'c');c.y+=13});if(b.sub){T(PW/2,c.y+8,String(b.sub).toUpperCase(),'B',9.5,BLK,'c');c.y+=13}c.y+=8};
  const cw=[28,CW-28-44-42-52-70,44,42,52,70],cx=[ML];cw.forEach((w,i)=>cx.push(cx[i]+w));
  const row=(cells,bold)=>c.row(cx,cw,cells,bold,['r','l','r','l','r','r'],{fb:1,fit:1});
  const calc=billCalc(b);first();
  (b.secs||[]).forEach((s,si)=>{const its=s.it||[],lt=String.fromCharCode(65+si%26);need(14+RH*Math.min(3,its.length+1)+RH);
    T(ML+4,c.y+10,lt+')','B',9.5,BLK);T(ML+22,c.y+10,String(s.n||'').toUpperCase(),'B',9.5,RED);c.y+=14;
    const hdr=()=>row(['SR.','PARTICULAR','QTY','UNIT','RATE','AMOUNT'],1);hdr();
    its.forEach((it,i)=>{if(c.y+RH*2>BOT){next();hdr()}row([i+1,it.n,+it.q||0,it.u||'',+it.r||0,amt(it)])});
    need(RH);R(cx[4],c.y,cw[4],RH);R(cx[5],c.y,cw[5],RH);T(cx[4]+cw[4]-4,c.y+RH*.72,'TOTAL','B',9,BLK,'r');T(cx[5]+cw[5]-3,c.y+RH*.72,calc.st[si],'B',9.5,RED,'r');c.y+=RH+14});
  const rows=calc.st.length+1+(calc.disc?2:0)+(+b.gstPct?2:0)+(calc.adv?1:0)+(calc.rec?1:0)+(calc.paid?1:0);need(24+rows*RH+20);c.y+=8;
  const lw=206,aw=92,bw=lw+aw,bx=PW-MR-bw;T(bx+bw/2,c.y+8,'TOTAL SUMMARY','B',9.5,BLK,'c');c.y+=12;
  calc.st.forEach((v,i)=>{R(bx,c.y,lw,RH);R(bx+lw,c.y,aw,RH);T(bx+6,c.y+RH*.72,c.fit(String.fromCharCode(65+i%26)+')  '+String(b.secs[i].n||'').toUpperCase(),lw-12,'B',9),'B',9,BLK);T(bx+bw-5,c.y+RH*.72,v,'H',9.5,BLK,'r');c.y+=RH});
  const cell=(lab,lf,lz,lc,val,vf,vz,vc,h)=>{R(bx,c.y,lw,h);R(bx+lw,c.y,aw,h);T(bx+6,c.y+h*.74,lab,lf,lz,lc);T(bx+bw-5,c.y+h*.74,val,vf,vz,vc,'r');c.y+=h};
  const big=(lab,v,z,k)=>cell(lab,'BI',z-1,BLK,'₹ '+inr(v),'BI',z,k||BLK,17);
  big('TOTAL',calc.total,11,RED);
  if(calc.disc){cell(b.dtype==='amt'?'DISCOUNT':`DISCOUNT (${+b.disc}%)`,'B',8,PUR,'- ₹ '+inr(calc.disc),'B',9,BLK,15);big('NET AMOUNT',calc.net,9.5)}
  if(+b.gstPct){const gl=b.gstBase!=null&&b.gstBase!==''&&+b.gstBase!==calc.net?`${b.gstPct}% GST on only ₹ ${calc.base}`:`${b.gstPct}% GST`,gz=pwid(gl,'B',7.5)<=lw-12?7.5:6.5;cell(gl,'B',gz,PUR,'₹ '+inr(calc.gst),'B',9,BLK,15);big('G TOTAL',calc.grand,9.5)}
  if(calc.adv)big('ADVANCE',calc.adv,9.5);if(calc.rec)big('RECEIVED',calc.rec,9.5);if(calc.paid)big(calc.bal<0?'EXCESS RECEIVED':'BALANCE AMOUNT',Math.abs(calc.bal),12,RED);
  if((b.pay||[]).length){c.y+=16;c.need(70);T(ML+4,c.y+8,'PAYMENTS RECEIVED','B',9.5,RED);c.y+=14;c.table([{w:62,al:'l'},{w:64,al:'l'},{w:84,al:'l'},{al:'l'},{w:76,al:'r'}],['RECEIPT','DATE','MODE','REFERENCE','AMOUNT'],b.pay.map(p=>[p.no||'',p.date||'',p.mode||'',p.ref||'','₹ '+inr(p.amt)].map((v,i)=>i===4?String(v).replace('₹ ',''):v)))}})}
const pdfDateLine=(c,d)=>{c.T(c.PW-c.MR-6,126,d,'BI',9.5,c.RED,'r');c.T(c.PW-c.MR-6-pwid(d,'BI',9.5)-5,126,'DATE:','I',9.5,c.BLK,'r')};
function pdfSurvey(o){return pdfMake(String(o.site||'').toUpperCase(),c=>{const{T,ML,PW,RED,BLK,GRY}=c;c.company();pdfDateLine(c,o.date);
  T(ML+6,126,'SITE:','B',9.5,BLK);T(ML+38,126,String(o.site).toUpperCase(),'B',9.5,RED);T(PW/2,150,'BOQ / SITE SURVEY','B',12,BLK,'c');T(PW/2,164,'Unified Points (Nos), Wire Running, MCB / DB & Summary','H',8.5,GRY,'c');c.y=176;
  const W={light:44,fan:36,sw:56,sock:52,ac:34,tv:46},cols=PTS.filter(p=>o.rows.some(s=>s.c[p[0]])),sum=s=>cols.reduce((a,p)=>a+(s.c[p[0]]||0),0),tot=cols.map(p=>o.rows.reduce((a,s)=>a+(s.c[p[0]]||0),0)),pts=tot.reduce((a,x)=>a+x,0);
  const nosRows=[],xsWire=[],xsMcb=[];let totalXs=0;
  o.rows.forEach(s=>{
    PTS.forEach(p=>{const q=+s.c[p[0]]||0;if(q>0){const lbl=(PTS_META[p[0]]&&PTS_META[p[0]][0])||p[1].toUpperCase();nosRows.push([s.room,lbl,q,'Nos'])}});
    (s.x||[]).filter(i=>+i.q>0).forEach(i=>{totalXs++;const cat=boqCat(i.n,i.u),row=[s.room,i.n,+i.q,i.u||'Nos'];if(cat==='mcb')xsMcb.push(row);else if(cat==='wire')xsWire.push(row);else nosRows.push(row)});
  });
  const addTbl=(title,arr)=>{if(!arr.length)return;c.y+=12;c.need(60);T(ML+4,c.y+8,title,'B',9,RED);c.y+=14;
    const qSum=arr.reduce((a,r)=>a+(+r[2]||0),0);
    c.table([{w:26,al:'r'},{w:146,al:'l'},{al:'l'},{w:48,al:'r'},{w:40,al:'l'}],['SR.','ROOM / AREA','ITEM','QTY','UNIT'],[...arr.map((r,i)=>[i+1,...r]),{cells:['','','TOTAL',qSum,''],bold:1}])};
  addTbl('TABLE 1 — POINTS & FITTINGS (NOS)',nosRows);
  if(xsWire.length||xsMcb.length){c.y+=10;c.need(68);T(ML+4,c.y+8,'OTHER ITEMS — WIRE, CABLE, MCB & DB','B',9,BLK);c.y+=10}
  addTbl('TABLE 2 — WIRE & CABLE RUNNING (RFT / MTR)',xsWire);
  addTbl('TABLE 3 — MCBS, DBS & MAINLINE INSTALLATIONS',xsMcb);
  c.y+=14;c.need(85);T(ML+4,c.y+8,'SUMMARY OF ALL TABLES','B',9.5,RED);c.y+=14;
  const nosSum=nosRows.reduce((a,r)=>a+(+r[2]||0),0),wireSum=xsWire.reduce((a,r)=>a+(+r[2]||0),0),mcbSum=xsMcb.reduce((a,r)=>a+(+r[2]||0),0);
  c.table([{w:34,al:'r'},{al:'l'},{w:90,al:'r'},{w:60,al:'l'}],['SR.','CATEGORY','TOTAL QTY','UNIT'],[
    [1,'Table 1 — Points & Fittings (Nos)',nosSum,'Nos'],
    [2,'Table 2 — Wire & Cable Running',wireSum,'Rft / Mtr'],
    [3,'Table 3 — MCBs, DBs & Mainline Installations',mcbSum,'Nos / Rft']
  ]);
  if(cols.length){c.y+=10;c.need(56);T(ML+4,c.y+8,'ROOM-WISE CORE POINTS BREAKUP','B',8.5,BLK);c.y+=13;
    const mrows=o.rows.filter(s=>sum(s)>0).map((s,i)=>[i+1,s.room,...cols.map(p=>s.c[p[0]]||''),sum(s)]);mrows.push({cells:['','TOTAL',...tot,pts],bold:1});
    c.table([{w:26,al:'r'},{al:'l'},...cols.map(p=>({w:W[p[0]]||48,al:'r'})),{w:42,al:'r'}],['SR.','ROOM / AREA',...cols.map(p=>p[1].replace(' points','').replace('TV / data','TV/DATA').toUpperCase()),'TOTAL'],mrows)}
  c.y+=10;c.need(26);T(ML,c.y+8,`${o.rows.length} room${o.rows.length===1?'':'s'} surveyed${pts?' · '+pts+' points':''}${totalXs?' · '+totalXs+' other item'+(totalXs===1?'':'s'):''}`,'I',8.5,GRY)})}
function pdfReport(o){return pdfMake(o.title,c=>{const{T,R,ML,PW,CW,RH,RED,BLK,GRY}=c;c.company();pdfDateLine(c,o.date);T(PW/2,138,o.title,'B',12,BLK,'c');T(PW/2,153,o.period,'H',9.5,BLK,'c');c.y=168;
  const bw=CW/o.kpis.length;o.kpis.forEach((k,i)=>{R(ML+i*bw,c.y,bw,38);T(ML+i*bw+bw/2,c.y+13,String(k[0]).toUpperCase(),'H',7,GRY,'c');T(ML+i*bw+bw/2,c.y+30,k[1],'B',12,RED,'c')});c.y+=38+18;
  T(ML+4,c.y+8,'ATTENDANCE DETAIL','B',9.5,RED);c.y+=14;
  if(!o.rows.length){T(ML+4,c.y+10,'No attendance recorded in this period.','I',9,GRY);return}
  c.table([{w:58,al:'l'},{al:'l'},{al:'l'},{w:42,al:'r'},{w:42,al:'r'},{w:42,al:'r'},{w:62,al:'l'}],['DATE','EMPLOYEE','SITE','IN','OUT','HOURS','CHECK-IN'],o.rows);
  c.y+=8;c.need(20);T(ML+4,c.y+8,`${o.rows.length} attendance record${o.rows.length===1?'':'s'}`,'I',8.5,GRY)})}
function pdfIdCard(o){const g=gstCfg(),NAV=[.06,.09,.16],BLU=[.11,.31,.85],GLD=[.96,.62,.04],LT=[.95,.97,1];
  return pdfMake(o.name,c=>{const{T,R,L,F,IMG,fit,PW,ML,RED,BLK,GRY,WHT}=c;c.company();
  T(PW/2,138,'CORPORATE STAFF IDENTITY CARD & GATE PASS','B',11.5,NAV,'c');
  T(PW/2,150,'Standard CR80 Size (Front & Back) · Cut along outer border, fold & laminate','I',8,GRY,'c');
  const cw=242.6,ch=153,gap=18,x1=(PW-cw*2-gap)/2,x2=x1+cw+gap,t=172;
  // FRONT CARD
  F(x1,t,cw,ch,WHT);R(x1,t,cw,ch,.9);F(x1,t,cw,34,NAV);F(x1,t+34,cw,2.5,GLD);
  T(x1+10,t+16,g.coName||'M.K. ELECTRICALS','B',11.5,WHT);
  T(x1+10,t+27,'LICENSED ELECTRICAL CONTRACTORS · PUNE','H',5.8,[.8,.87,.98]);
  F(x1+cw-52,t+9,44,14,BLU);T(x1+cw-30,t+18.5,'VERIFIED','B',6,WHT,'c');
  const px=x1+10,py=t+44,pw=56,ph=70;
  if(o.photo)IMG(px,py,pw,ph,o.photo);else{F(px,py,pw,ph,BLU);T(px+pw/2,py+ph/2+9,mIni(o.name),'B',22,WHT,'c')}R(px,py,pw,ph,.7);
  const tx=x1+76;
  T(tx,t+53,fit(String(o.name).toUpperCase(),cw-84,'B',10.5),'B',10.5,NAV);
  T(tx,t+64,fit(String(o.role||'Staff'),cw-84,'H',8),'H',8,BLU);
  F(tx,t+69,62,13,LT);T(tx+4,t+78,'ID: '+o.id,'B',8,NAV);
  [['SITE',o.site],['PHONE',o.phone||'—'],['JOINED',o.joined],['VALID UNTIL',o.valid+(o.blood?' · '+o.blood:'')]].forEach((a,i)=>{
    T(tx,t+93+i*10.5,a[0],'H',5.5,GRY);T(tx+44,t+93+i*10.5,fit(String(a[1]),cw-76-44-48,'B',7),'B',7,BLK)});
  if(o.qr){const n=o.qr.length,s=42,k=s/n,qx=x1+cw-s-9,qy=t+89;F(qx-2,qy-2,s+4,s+4,WHT);R(qx-2,qy-2,s+4,s+4,.4);for(let r=0;r<n;r++){let q=0;while(q<n){if(!o.qr[r][q]){q++;continue}let e=q;while(e<n&&o.qr[r][e])e++;F(qx+q*k,qy+r*k,(e-q)*k+.15,k+.15,BLK);q=e}}}
  F(x1,t+ch-16,cw,16,LT);L(x1,t+ch-16,x1+cw,t+ch-16,.4,GRY);
  T(x1+cw/2,t+ch-5.5,'AUTHORISED SITE PERSONNEL · FRONT','B',5.8,NAV,'c');
  // BACK CARD
  F(x2,t,cw,ch,WHT);R(x2,t,cw,ch,.9);F(x2,t,cw,26,NAV);F(x2,t+26,cw,2.5,GLD);
  T(x2+cw/2,t+16.5,'OFFICIAL VERIFICATION & EMERGENCY DETAILS','B',7.5,GLD,'c');
  const bx=x2+12;let by=t+42;
  [['COMPANY',g.coName||'M.K. ELECTRICALS'],['SEAL / GSTIN',(o.seal?o.seal+' · ':'')+(g.gstin||'27AYCPS8856Q1Z9')],['OFFICE',fit(CO.addr,cw-68,'H',6.8)],['HELPLINE','+91 9822535401 / 7028505801'],['BLOOD / EMG',(o.blood||'—')+(o.phone?' · '+o.phone:'')]].forEach(kv=>{
    T(bx,by,kv[0],'B',6,GRY);T(bx+48,by,String(kv[1]),'B',7,BLK);by+=13.5});
  L(x2+cw-96,t+ch-34,x2+cw-12,t+ch-34,.5,BLK);
  T(x2+cw-54,t+ch-25,'Authorised Signatory','B',6.5,NAV,'c');
  T(x2+12,t+ch-25,'For M.K. ELECTRICALS','B',6.5,BLK);
  F(x2,t+ch-16,cw,16,LT);L(x2,t+ch-16,x2+cw,t+ch-16,.4,GRY);
  T(x2+cw/2,t+ch-5.5,'If found return to M.K. Electricals, Dhankwadi, Pune 411043','H',5.5,GRY,'c');
  T(PW/2,t+ch+24,'Valid only with matching QR code and active employment status in M.K. Electricals Ops.','I',8,GRY,'c')})}
function pdfReceipt(o){return pdfMake(String(o.client||'').replace(/[,\s]+$/,'').toUpperCase(),c=>{const{T,R,L,F,ML,MR,PW,CW,RH,RED,BLK,GRY,PUR}=c;c.company();F(ML,124,CW,24,[.02,.46,.32]);T(PW/2,140,'OFFICIAL PAYMENT RECEIPT','B',12,[1,1,1],'c');
  T(ML+6,172,'Receipt No:','B',9.5,BLK);T(ML+66,172,o.no,'B',9.5,RED);T(PW-MR-6,172,o.date,'BI',9.5,RED,'r');T(PW-MR-6-pwid(o.date,'BI',9.5)-5,172,'DATE:','I',9.5,BLK,'r');
  T(ML+6,200,'Received with thanks from','H',9.5,GRY);T(ML+6,217,String(o.client||'').toUpperCase(),'B',11.5,BLK);if(o.addr)T(ML+6,231,c.fit(String(o.addr).toUpperCase(),CW-12,'B',9),'B',9,GRY);
  R(ML,246,CW,52,.9);F(ML,246,150,52,[.97,.93,.93]);R(ML,246,150,52,.9);T(ML+75,277,'AMOUNT RECEIVED','B',8,GRY,'c');T(ML+166,280,'₹ '+inr(o.amt),'BI',22,RED);
  T(ML+6,316,'Amount in words','H',8.5,GRY);T(ML+6,331,c.fit(o.words,CW-12,'B',10.5),'B',10.5,BLK);c.y=346;
  const cw=[170,CW-170],cx=[ML,ML+170],kv=(k,v)=>c.row(cx,cw,[k,v],0,['l','l'],{fb:1,fit:'l'});
  kv('Payment mode',o.mode||'-');kv('Reference / cheque no.',o.ref||'-');kv('Towards',`${o.billTitle||'Bill'}${o.billDate?'  (bill dated '+o.billDate+')':''}`);
  c.y+=22;const lw=206,aw=92,bx=PW-MR-lw-aw;T(bx+(lw+aw)/2,c.y+8,'ACCOUNT STATEMENT','B',9.5,BLK,'c');c.y+=12;
  [['Bill amount (incl. GST)','₹ '+inr(o.grand)],['Received till date','₹ '+inr(o.received)],o.balance<0?['Excess received','₹ '+inr(-o.balance)]:['Balance due','₹ '+inr(o.balance)]].forEach((r,i)=>{const h=i===2?17:RH;R(bx,c.y,lw,h);R(bx+lw,c.y,aw,h);T(bx+6,c.y+h*.74,r[0],i===2?'BI':'B',i===2?10:9,BLK);T(bx+lw+aw-5,c.y+h*.74,r[1],i===2?'BI':'H',i===2?11:9.5,i===2?RED:BLK,'r');c.y+=h});
  c.y+=60;T(PW-MR-6,c.y,'For M.K. ELECTRICALS','B',9.5,BLK,'r');L(PW-MR-170,c.y+44,PW-MR,c.y+44,.6);T(PW-MR-6,c.y+57,'Authorised signatory','I',8.5,GRY,'r');
  if(/cheque/i.test(o.mode||''))T(ML+4,c.y+57,'Cheque payments are subject to realisation.','I',8,GRY)})}
function pdfLedger(o){const g=gstCfg(),NAV=[.11,.23,.48],LT=[.94,.96,.99],WHT=[1,1,1];
  return pdfMake('LEDGER · '+String(o.name||'').toUpperCase(),c=>{const{T,R,L,F,ML,MR,PW,PH,CW,RED,BLK,GRY,wrap}=c;
  // Distinct Navy-Blue Executive Statement Header (cleanly different from Tax Invoice & Estimate!)
  c.blank();c.noFoot=0;
  F(0,0,PW,82,NAV);
  T(ML,30,g.coName||'M.K. ELECTRICALS','B',18,WHT);
  T(ML,44,c.fit(g.coAddr||CO.addr,320,'H',7.5),'H',7.5,[.85,.91,.99]);
  T(ML,56,`GSTIN: ${g.gstin||'27AYCPS8856Q1Z9'}   |   PAN: ${g.pan||'AYCPS8856Q'}   |   Ph: +91 9822535401`,'H',7.5,[.85,.91,.99]);
  T(PW-MR,30,'STATEMENT OF ACCOUNT','B',12,[1,.88,.55],'r');
  T(PW-MR,44,'PARTY LEDGER','B',9.5,WHT,'r');
  T(PW-MR,58,'As on: '+o.date,'H',8,[.85,.91,.99],'r');

  // Two-column Party Account & Summary Box (multi-line wrapped, ZERO truncation!)
  const y0=96,lw=CW*0.58,rw=CW-lw-10,rx=ML+lw+10;
  const addrLines=o.addr?wrap(String(o.addr),lw-16,'H',8):[];
  const boxH=Math.max(76,46+addrLines.length*10.5+(o.cgstin?12:0));
  F(ML,y0,lw,boxH,LT);R(ML,y0,lw,boxH,.6);
  T(ML+8,y0+13,'ACCOUNT HOLDER / PARTY','B',7.2,NAV);
  T(ML+8,y0+26,c.fit(String(o.name||'').toUpperCase(),lw-16,'B',10.5),'B',10.5,BLK);
  let py=y0+38;
  if(o.cgstin){T(ML+8,py,'GSTIN: '+o.cgstin+(o.cpan?'   |   PAN: '+o.cpan:''),'B',8,BLK);py+=11.5}
  addrLines.forEach(ln=>{T(ML+8,py,ln,'H',8,GRY);py+=10.5});

  F(rx,y0,rw,boxH,[1,1,1]);R(rx,y0,rw,boxH,.6);
  F(rx,y0,rw,18,NAV);T(rx+rw/2,y0+12,'ACCOUNT SUMMARY','B',7.5,WHT,'c');
  const sRow=(y,k,v,b,kc)=>{T(rx+8,y,k,b?'B':'H',8,b?BLK:GRY);T(rx+rw-8,y,v,'B',b?9.5:8.5,kc||BLK,'r')};
  sRow(y0+31,'Opening Balance','₹ 0',0,GRY);
  sRow(y0+44,'Total Debit (Billed)','₹ '+inr(o.dr),0,BLK);
  sRow(y0+57,'Total Credit (Received)','₹ '+inr(o.cr),0,[.02,.52,.36]);
  L(rx+6,y0+62,rx+rw-6,y0+62,.5,GRY);
  sRow(y0+boxH-6,'Closing Balance',o.bal>=0?'₹ '+inr(o.bal)+' Dr':'₹ '+inr(-o.bal)+' Cr',1,o.bal>0?RED:[.02,.52,.36]);

  c.y=y0+boxH+14;
  if(!o.rows.length){T(ML+4,c.y+12,'No transactions recorded for this party.','I',9,GRY);return}

  // Full Industry-Standard Structured Ledger Columns with generous VCH NO. (94pt) + auto-wrapped Particulars!
  const cols=[{w:56,al:'l'},{w:56,al:'l'},{w:94,al:'l'},{al:'l'},{w:62,al:'r'},{w:62,al:'r'},{w:72,al:'r'}];
  const head=['DATE','VCH TYPE','VCH NO.','PARTICULARS','DEBIT ₹','CREDIT ₹','BALANCE'];
  const allRows=[...o.rows,{cells:['','','','TOTAL / CLOSING BALANCE',inr(o.dr),inr(o.cr),inr(Math.abs(o.bal))+(o.bal>=0?' Dr':' Cr')],bold:1}];
  c.table(cols,head,allRows);

  c.y+=12;c.need(72);
  T(ML+2,c.y+8,'Closing Balance in Words:','B',8,GRY);
  T(ML+112,c.y+8,c.fit('Rupees '+inrWords(Math.abs(o.bal))+' Only ('+(o.bal>=0?'Debit / Receivable':'Credit / Advance')+')',CW-114,'B',8.5),'B',8.5,BLK);
  c.y+=26;
  T(ML+2,c.y+28,'E. & O.E. · Please report any discrepancy within 7 days.','I',7.5,GRY);
  T(PW-MR-4,c.y+4,'For '+(g.coName||'M.K. ELECTRICALS'),'B',9,BLK,'r');
  L(PW-MR-150,c.y+32,PW-MR,c.y+32,.5,BLK);
  T(PW-MR-4,c.y+43,'Authorised Signatory','I',8,GRY,'r')})}
const RL73=[
["Light point 1sqmm X 2 wire With 25 mm pipe primary/Secondary",975],
["Fan point 1sqmm x 2 wire with 25mm pvc pipe",1100],
["Light point 1 sqmm X 4 wire for Automation",1800],
["Two way point 1 sqmm with 25mm pvc pipe",1800],
["Foot lamp point 1sqmm X 2 wire with 25mm pvc pipe",1050],
["Bell point 1sqmm X 2 wire with 25mm pvc pipe",1025],
["6Amp plug point 1.5 sqmm X 2 + 1 sqmm 1 earthing wire with 25mm pvc pipe",1450],
["6/16Amp plug point 2.5sqmm x 2+ 1.5 sqmm x1 earthing wire with 25mm pipe",2050],
["USB Charger point",750],
["A/C point 4 sqmm x 2 + 2.5sqmm x1 earthing wire with 25mm pvc pipe",2200],
["16 Amp power point 4sqmm x2 + 2.5sqmm x 1 earth wire with 25mm pvc pipe",2200],
["T.V Cable point RG-6 x 1 cable with 25mm pvc pipe",1050],
["Telephone point 2pair x 1 cable with 25mm pvc pipe",1050],
["Telephone point 4pair x 1cable with 25mm pvc pipe",1300],
["Speaker point .75 deccon cable 2 core x1 cable with 25mm pvc pipe",1050],
["Computer point cat 6 x1 cable with 25 mm pvc pipe",1200],
["Fastener Fixing",425],
["6-32 AMP M C B Fixing single pole with DB",700],
["32 Amp 2 Pole MCB Fixing",2600],
["40 Amp 4 Pole MCB Fixing",4500],
["40 Amp 3 pole MCB fixing",4200],
["40 Amp 4 Pole RCBO / ELMCB Fixing",8100],
["32 Amp 2 pole RCBO / ELMCB Fixing",4700],
["8Way VTPN DD DB",11750],
["1 sq mm x2 wire Running R.F.T with 25mm pvc pipe",37],
["Inverter 1.5 x 1 wire running R.F.T.",46],
["1.5 sq mm x 2 + 1sqmm x1 wire Running R.F.T with 25 mm pvc pipe",55],
["UPS 2.5 sqmm x2 + 1 sqmm x1 wire running R.F.T. with 25 mm pvc pipe",88],
["2.5 Sq mm x 2 + 1 sqmm x1 wire Running R.F.T with 25 mm pvc pipe",88],
["4 Sq mm x2 + 1 sqmm x1 wire Running R.F.T with 25mm pvc pipe",115],
["4 Sqmm x 4 + 1.5 sqmm x1 wire TPNE Running R.F.T with 25mm pvc pipe",210],
["6 sqmm x 4 + 2.5sqmm x1 wire TPNE Submain running rft with 25mm pvc pipe",320],
["10 Sqmm x 4 + 4sqmm x 1wire TPN main line running rft",850],
["16 Sqmm x 4 + 4sqmm x 1wire TPN main line running rft",1400],
["2 Pair Telephone wire x1 Running R.F.T with 25mm pvc pipe",47],
["R G 6 TV Cable x1 Running R.F.T with 25mm pvc pipe",55],
["Cat 6 Lan Cable x 1 Running R.F.T with 25mm pvc pipe",55],
["CCTV cat 6 cable x1 running R.F.T. with 25mm pvc pipe",55],
["Fitting Fixing only labour",175],
["LED Strip Fixing R.MTR only labour",175],
["Decorative Fan & light fitting Fixing",600],
["Chandelier fitting Above 2/3 light",3500],
["2 X 2 GI Earthing pit with charcoal, salt, chemical, funnel pipe (civil work not incl.)",12600],
["2 X 2 Copper Earthing pit with charcoal, salt, chemical, funnel pipe (civil work not incl.)",19425],
["76 MM Dia 2 Meter GI chemical pipe bore earthing",7350],
["76 mm Dia 3 Meter GI chemical pipe bore earthing",8925],
["76 mm Dia 1.5 Meter Copper Bonded chemical pipe bore earthing",8925],
["20 X 3 GI Patti running rft",70],
["8 WG Copper Earthing wire running rft",125],
["1.5 Sqmm 3 core CU Armour Cable running Rmt for Garden",225],
["2.5 Sqmm 3 core CU Armour cable Running RMT",285],
["4 Sqmm 4 core Cu Armour Cable Running RMT",610],
["6 Sqmm 4 Core CU Armour Cable running RMT",1050],
["10 Sqmm 4 Core CU Armour Cable running RMT",1675],
["16 Sqmm 4 Core CU Armour Cable running RMT",1975],
["25 Sqmm 4 Core Aluminium Armour cable running RMT",575],
["35 Sqmm 4 Core Aluminium Armour cable running RMT",695],
["50 Sqmm 4 Core Aluminium Armour cable running RMT",915],
["70 Sqmm 4 Core Aluminium Armour cable running RMT",1375],
["95 Sqmm 4 Core Aluminium Armour cable running RMT",1650],
["Optic fibre Cable running rft",48],
["10 Pair Telephone Armour cable running rft",225],
["1.5 Sqmm 3 core Submersible Cable rft",125],
["1sqmm 2core flexible cable rft",68],
["1.5sqmm 2core flexible cable rft",97],
["1sqmm 4core flexible cable rft",110],
["1.5sqmm 4core flexible cable rft",125],
["2.5 Sqmm 3 core Submersible Cable rft",170],
["2.5 Sqmm 2 core flexible cable rft",125],
["2.5 sqmm 3 core flexible cable rft",165],
["2.5 sqmm 4 core flexible cable rft",205],
["0.5 sqmm 4 core flexible cable rft (sensor)",85],
["25 mm PVC Conduiting supply & Installation RFT",50]
];
const RL_NOTES=[
  "1. Point Length Limit: Standard light, fan & plug point rates cover wiring up to 15 Rft per point; any length beyond 15 Rft will be billed at actuals as per running rate.",
  "2. Rate Validity & Material Variation: Rates are valid for 6 months from the date of issue. In case of major copper/cable market price fluctuation (>10%), revised rates will be mutually agreed prior to execution.",
  "3. Payment Terms: Advance 50% Start Work (mobilisation), 40% during Cabling & Conduiting stage, and Final payment 10% within 7 days of testing, commissioning & handover.",
  "4. Taxes (GST): All quoted rates are exclusive of taxes; applicable GST will be charged extra as per prevailing government norms on the final Tax Invoice.",
  "5. Material Quality & Brands: Only genuine ISI-marked materials of specified brands (Polycab FR / RR Kabel FR, Diamond MMS/LMS PVC conduit, D-Link LAN, Legrand / Hager / L&T MCBs) will be used with original manufacturer warranty.",
  "6. Workmanship Warranty & Testing: M.K. Electricals provides a 12-month workmanship warranty from handover against installation defects and will perform insulation, earthing & load testing in the client's presence before final billing.",
  "7. Joint Measurement & Actual Billing: Final billing will strictly reflect actual quantities executed on site, verified jointly by the client/architect and our site supervisor.",
  "8. Scope Exclusions: Rates exclude switch plates, modular metal boxes (unless specified), scaffolding above 12 ft, and all civil works (plastering, core cutting, painting, POP/false ceiling cutting).",
  "9. Speaker, AV & Custom Points: Speaker, audio-visual, automation, or non-standard points will be charged as per actual cable gauge and routing requirements with prior client approval.",
  "10. Extra Work & Revisions: Any additions, shifting of completed points, or design changes requested after conduiting/wiring will be executed only after written/WhatsApp approval and billed as per this rate list.",
  "11. Site Access & Storage: The client will ensure clear site access, temporary power/water during execution, and a safe lockable space for storing electrical materials on site.",
  "12. Safety & Cleanliness: All work will follow IS 732 / Indian Electricity Rules by trained technicians using proper safety gear, with electrical chasing debris cleared from work areas daily."
];
const clientRlCfg=()=>{const c=(DB.cfg||[]).find(x=>x.id==='ratelist');return{
  title:(c&&c.title)||'Rate list for electrical concealed wiring with polycab FR/ RR CABLE FR wire, Dimond MMS/ LMS PVC Conduit, lan cable Dlink, MCB LEGRAND, HAGER, L&T',
  sub:(c&&c.sub)||'(WITHOUT SWITCH PLATE & METAL BOX)',
  items:(c&&Array.isArray(c.items)&&c.items.length)?c.items:RL73.map(a=>({n:a[0],r:a[1]})),
  notes:(c&&Array.isArray(c.notes)&&c.notes.length)?c.notes:RL_NOTES.slice()
}};
function pdfClientRateList(o){const g=gstCfg();return pdfMake('RATE LIST · '+String(o.client||'').toUpperCase(),c=>{const{T,R,L,PW,PH,ML,MR,CW,RED,BLK,BLU,GRY,wrap}=c;
  const M=32,W=PW-2*M,cw=[28,W-28-64,64],cx=[M,M+28,M+W-64];
  const hdr=()=>{c.blank();c.noFoot=1;
    T(PW/2,44,CO.name,'TR',34,RED,'c');L(M,52,PW-M,52,.9);L(M,54.4,PW-M,54.4,.4);
    T(PW/2,67,CO.tag,'B',8.5,BLK,'c');
    T(PW/2,79,CO.addr,'H',8.5,BLK,'c');
    T(PW/2,91,'mukeshmkelectricals@gmail.com   7028505801,  9822535401','H',8.5,BLU,'c');
    T(PW/2,103,'GST NO '+(g.gstin||'27AYCPS8856Q1Z9'),'B',8.5,[.8,.45,0],'c');
    L(M,108,PW-M,108,.9);L(M,110.4,PW-M,110.4,.4);
    T(M+2,124,'TO,','B',9,BLK);T(PW-M-2,124,'DATE:  '+o.date,'B',9,BLK,'r');
    let ty=138;
    if(o.client){T(M+24,ty,o.client,'H',9.5,BLK);ty+=12}
    wrap(o.addr||'',W-48,'H',9).forEach(ln=>{if(ln){T(M+24,ty,ln,'H',9,BLK);ty+=11.5}});
    ty+=4;
    wrap(o.title,W-12,'B',9.5).forEach(ln=>{T(PW/2,ty,ln,'B',9.5,BLK,'c');ty+=12});
    if(o.sub){T(PW/2,ty,o.sub,'B',9.5,BLK,'c');ty+=12}
    c.y=ty+4;
  };
  const thdr=()=>{c.wrow(cx,cw,['Sr','Particular','Rate'],1,['r','l','r'],{fill:[.94,.96,.98],z:8.8,minH:16})};
  hdr();thdr();
  o.items.forEach((it,i)=>{
    const est=Math.max(1,wrap(it.n,cw[1]-7,'H',8.2).length)*10.8+5;
    if(c.y+est>PH-44){T(PW-M-2,PH-26,'PTO..','H',8.5,BLK,'r');c.blank();c.noFoot=1;c.y=36;thdr()}
    c.wrow(cx,cw,[i+1,it.n,it.r],0,['r','l','r'],{z:8.2,minH:14.2});
  });
  c.y+=14;
  if(c.y+90>PH-36){T(PW-M-2,PH-26,'PTO..','H',8.5,BLK,'r');c.blank();c.noFoot=1;c.y=36}
  T(M+2,c.y+8,'TERMS & CONDITIONS (NOTE)','B',9.5,RED);L(M,c.y+12,PW-M,c.y+12,.6,RED);c.y+=20;
  o.notes.forEach(ln=>{
    const ls=wrap(String(ln||''),W-8,'H',8.2);
    const bh=ls.length*10.5+3.5;
    if(c.y+bh>PH-36){T(PW-M-2,PH-26,'PTO..','H',8.5,BLK,'r');c.blank();c.noFoot=1;c.y=36;T(M+2,c.y+8,'TERMS & CONDITIONS (CONTD.)','B',9,RED);c.y+=18}
    ls.forEach((l,li)=>{T(M+4,c.y+6,l,li===0?'B':'H',8.2,BLK);c.y+=10.5});
    c.y+=3;
  });
  c.y+=18;
  if(c.y+42>PH-28){c.blank();c.noFoot=1;c.y=46}
  L(M+4,c.y+24,M+170,c.y+24,.5,BLK);T(M+4,c.y+35,'Client Acceptance & Signature','B',8,GRY);
  L(PW-M-170,c.y+24,PW-M-4,c.y+24,.5,BLK);T(PW-M-4,c.y+35,'For M.K. ELECTRICALS (Authorised Signatory)','B',8,BLK,'r');
})}
function pdfRateCard(o){return pdfMake('RATE CARD',c=>{const{T,PW,ML,RED,BLK,GRY}=c;c.company();pdfDateLine(c,o.date);T(PW/2,142,'RATE CARD','B',13,BLK,'c');T(PW/2,157,'Rates in ₹ per unit  ·  Nos = each,  Rft = running foot,  Mtr = metre','H',8.5,GRY,'c');c.y=172;
  c.table([{w:34,al:'r'},{al:'l'},{w:52,al:'l'},{w:72,al:'r'}],['SR.','ITEM','UNIT','RATE ₹'],o.rows);c.y+=10;c.need(30);T(ML,c.y+8,`${o.rows.length} item${o.rows.length===1?'':'s'}`,'I',8.5,GRY)})}
function jpgInfo(du){try{if(!/^data:image\/jpe?g;base64,/.test(du||''))return null;const bin=atob(du.split(',')[1]);let i=2;while(i<bin.length){if(bin.charCodeAt(i)!==255){i++;continue}const m=bin.charCodeAt(i+1);if(m===255){i++;continue}if(m===0xD8||m===0x01||(m>=0xD0&&m<=0xD7)){i+=2;continue}
  if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC){const h=bin.charCodeAt(i+5)*256+bin.charCodeAt(i+6),w=bin.charCodeAt(i+7)*256+bin.charCodeAt(i+8);return bin.charCodeAt(i+9)===3&&w&&h?{w,h,bin}:null}i+=2+bin.charCodeAt(i+2)*256+bin.charCodeAt(i+3)}}catch(e){}return null}
function qrMatrix(t){try{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount(),m=[];for(let r=0;r<n;r++){const row=[];for(let k=0;k<n;k++)row.push(q.isDark(r,k));m.push(row)}return m}catch(e){return null}}
/* ---------- /bills ---------- */

/* ---------- bills UI: bills, rate card, PDF share ---------- */
const SEED=[["1.5SQMM SUBMAIN RUNNING", "Rft", 46], ["10WAY WATERPROOF DB FIXING", "Nos", 5000], ["16AMP POWER POINT", "Nos", 1780], ["1SQMM 2C FLEXIBLE FROM DRIVER TO PROFILE", "Rft", 46], ["1SQMM 2C RUNNING FROM DRIVER TO PROFILE", "Rft", 46], ["1SQMM 4 CORE FLEXIBLE FOR CURTAIN", "Rft", 77], ["1SQMM LIGHTING RUNNING", "Rft", 33], ["1SQMM RUNNING", "Rft", 33], ["2.5SQMM RUNNING FOR A/C", "Rft", 72], ["2.5SQMM SUBMAIN RUNNING", "Rft", 72], ["32AMP 2P MCB FIXING", "Nos", 2363], ["32AMP 3P MCB FIXING", "Nos", 3675], ["40AMP 4 POLE RCCB WITH INCLOSER 300 MA", "Nos", 7500], ["40AMP 4P MCB FIXING", "Nos", 4200], ["4SQMM RUNNING FOR GEYSER", "Rft", 93], ["4SQMM SUBMAIN RUNNING", "Rft", 93], ["4SQMM TPN RUNNING FOR GEYSER", "Rft", 165], ["6-32AMP SP MCB FIXING", "Nos", 670], ["63AMP 4POLE MCB FIXING", "Nos", 4200], ["6AMP PLUG POINT", "Nos", 1000], ["6AMP PLUG POINT(2.5SQMM)", "Nos", 1550], ["8WAY WATERPROOF DB FIXING", "Nos", 4500], ["A/C POINT", "Nos", 1780], ["ALL SENSOR", "Nos", 550], ["BELL POINT", "Nos", 158], ["CAT 6 RUNNING WIFI", "Rft", 46], ["CAT6 RUNNING", "Rft", 46], ["CHANDELIER FIXING", "Nos", 3150], ["EXHAUST FAN POINT", "Nos", 780], ["FAN FITTING FIXING", "Nos", 300], ["FAN FIXING", "Nos", 300], ["FAN POINT", "Nos", 1000], ["FASTENER FIXING", "Nos", 365], ["FITTING FIXING", "Nos", 158], ["FITTING FIXING", "Rft", 158], ["FOOTLAMP POINT", "Nos", 790], ["L.E.D. PROFILE", "Mtr", 158], ["L.E.D. PROFILE", "Nos", 158], ["L.E.D. PROFILE FIXING", "Mtr", 158], ["LIGHT POINT", "Nos", 780], ["LIGHT POINT SHIFTING", "Nos", 780], ["RG6 TV CABLE RUNNING", "Rft", 46], ["SWITCH PLATE FIXING", "Nos", 1000], ["SWITCH PLATE FIXING", "Rft", 1000], ["TWO WAY POINT", "Nos", 1365], ["TWO WAY RUNNING", "Rft", 33], ["V.D.P CAT6 RUNNING X 2 NO", "Rft", 46]];
const BU=['Nos','Rft','Mtr','Sqft','Set','Lot'],BUCKET='mk-electricals-management.firebasestorage.app';
const dstr=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear()};
const billBy=id=>DB.bills.find(b=>b.id===id),nm=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isNaN(n)?0:n};
const rateOf=n=>{const r=DB.rates.find(x=>x.n.toUpperCase()===String(n).toUpperCase());return r?r.r:0};
function seedRates(){if(DB.rates.length)return;SEED.forEach(a=>DB.rates.push({id:uid(),n:a[0],u:a[1],r:a[2]}));save()}
const bsave=()=>{clearTimeout(S.bt);S.bt=setTimeout(save,500)};
const SURV={light:['LIGHT POINT','Nos'],fan:['FAN POINT','Nos'],sw:['SWITCH PLATE FIXING','Nos'],sock:['6AMP PLUG POINT','Nos'],ac:['A/C POINT','Nos'],tv:['TV / DATA POINT','Nos']};
const gstCfg=()=>Object.assign({coName:'M.K.ELECTRICALS',coAddr:'20/2/1, K.P.NAGAR, DUTTA KRUPPA BUILDING, G FLOOR, DHANKAWADI, PUNE-411043',coContact:'EMAIL : mukeshmkelectricals@gmail.com , PH 9822535401 , 7028505801',gstin:'27AYCPS8856Q1Z9',pan:'AYCPS8856Q',state:'Maharashtra',stateCode:'27',sac:'995461',prefix:'MKE',bank:'STATE BANK OF INDIA',acc:'30256163903',ifsc:'SBIN0005413',branch:'DHANKAWADI',upi:'',verifyKey:''},(DB.cfg||[]).find(c=>c.id==='gst')||{});
const finYear=t=>{const d=new Date(t||Date.now()),y=d.getFullYear(),m=d.getMonth();return m>=3?`${y}-${String(y+1).slice(-2)}`:`${y-1}-${String(y).slice(-2)}`};
const isNonPosting=k=>k==='po'||k==='qt'||k==='pi'||k==='dc';
const nextInvNo=(kind)=>{const g=gstCfg(),k=kind||'gst',pre=(k==='gst'?(g.prefix||'MKE'):(VMETA[k]&&VMETA[k].pre)||'DOC').toUpperCase(),mx=Math.max(0,...DB.bills.filter(b=>(b.kind||'gst')===k).map(b=>{const m=/(\d+)$/.exec(String(b.invNo||''));return m?+m[1]:0}));return `${pre}/${finYear()}/${String(mx+1).padStart(3,'0')}`};
const GST_STATES={'01':'Jammu & Kashmir','02':'Himachal Pradesh','03':'Punjab','04':'Chandigarh','05':'Uttarakhand','06':'Haryana','07':'Delhi','08':'Rajasthan','09':'Uttar Pradesh','10':'Bihar','11':'Sikkim','12':'Arunachal Pradesh','13':'Nagaland','14':'Manipur','15':'Mizoram','16':'Tripura','17':'Meghalaya','18':'Assam','19':'West Bengal','20':'Jharkhand','21':'Odisha','22':'Chhattisgarh','23':'Madhya Pradesh','24':'Gujarat','25':'Daman & Diu','26':'Dadra & Nagar Haveli','27':'Maharashtra','28':'Andhra Pradesh (Old)','29':'Karnataka','30':'Goa','31':'Lakshadweep','32':'Kerala','33':'Tamil Nadu','34':'Puducherry','35':'Andaman & Nicobar','36':'Telangana','37':'Andhra Pradesh','38':'Ladakh'};
const PAN_TYPES={C:'Company',P:'Individual / Proprietor',H:'HUF',F:'Partnership Firm',A:'AOP',T:'Trust',B:'BOI',L:'Local Authority',J:'Artificial Juridical Person',G:'Government',E:'LLP'};
function gstinCheck(raw){
  const s=String(raw||'').trim().toUpperCase();
  if(!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(s))return{ok:false,err:'GSTIN must be 15 characters (e.g. 27AYZPP1979J1Z9)'};
  const ch='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';let sum=0;
  for(let i=0;i<14;i++){const v=ch.indexOf(s[i]);if(v<0)return{ok:false,err:'Invalid character in GSTIN'};const p=v*(i%2===0?1:2);sum+=Math.floor(p/36)+(p%36)}
  const exp=ch[(36-(sum%36))%36];
  if(s[14]!==exp)return{ok:false,err:`Invalid GSTIN checksum (last character should be ${exp}, not ${s[14]})`};
  const sc=s.slice(0,2),st=GST_STATES[sc]||'Unknown State',pan=s.slice(2,12),etype=PAN_TYPES[pan[3]]||'Registered Entity';
  const mySc=gstCfg().stateCode||'27';
  return{ok:true,gstin:s,stateCode:sc,state:st,pos:`${st} (${sc})`,pan,etype,igst:sc!==mySc};
}
const partyList=()=>{const m=new Map(),byG=new Map();
  (DB.parties||[]).forEach(x=>{if(!x||!x.name)return;const k=x.name.trim().toLowerCase(),o={id:x.id,saved:true,name:x.name.trim(),trade:x.trade||'',addr:x.addr||'',deliv:x.deliv||'',cgstin:(x.cgstin||'').toUpperCase(),cpan:(x.cpan||'').toUpperCase(),pos:x.pos||'',status:x.status||'',etype:x.etype||'',regDate:x.regDate||'',bills:0,billed:0,paid:0,bal:0};
    m.set(k,o);if(o.cgstin)byG.set(o.cgstin,o)});
  DB.bills.slice().sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(b=>{const nm=String(b.client||'').trim(),bg=String(b.cgstin||'').trim().toUpperCase();if(!nm&&!bg)return;
    let prev=(bg&&byG.get(bg))||m.get(nm.toLowerCase());
    if(!prev){prev={id:'',saved:false,name:nm||bg,trade:'',addr:'',deliv:'',cgstin:bg,cpan:'',pos:'',status:'',etype:'',regDate:'',bills:0,billed:0,paid:0,bal:0};m.set(prev.name.toLowerCase(),prev);if(bg)byG.set(bg,prev)}
    const c=billCalc(b);if(b.addr&&!prev.addr)prev.addr=b.addr;if(b.deliv&&!prev.deliv)prev.deliv=b.deliv;if(bg&&!prev.cgstin){prev.cgstin=bg;byG.set(bg,prev)}if(b.cpan&&!prev.cpan)prev.cpan=b.cpan;if(b.pos&&!prev.pos)prev.pos=b.pos;
    if(b.draft||isNonPosting(b.kind)||b.converted)return;
    prev.bills++;
    if(b.kind==='cn'){prev.billed-=c.grand;prev.bal-=c.grand}
    else{prev.billed+=c.grand;prev.paid+=c.paid;prev.bal+=c.bal}});
  return Array.from(m.values()).sort((a,b)=>a.name.localeCompare(b.name))};
const findPartyByGstin=g=>{const s=String(g||'').trim().toUpperCase();if(!s)return null;return partyList().find(x=>x.cgstin===s)||null};
const itemCatalog=()=>{const seen=new Set(),out=[];DB.rates.forEach(r=>{if(!String(r.n||'').trim())return;const k=r.n.toUpperCase();seen.add(k);out.push({n:r.n,u:r.u||'Nos',r:+r.r||0,sac:r.sac||'',stock:r.stock!=null&&r.stock!==''?+r.stock:null,min:+r.min||0,id:r.id})});
  (DB.mats||[]).forEach(m=>{const k=String(m.name||'').trim().toUpperCase();if(!k||seen.has(k))return;seen.add(k);out.push({n:m.name,u:m.unit||'Nos',r:0,sac:'',stock:null,min:0,id:''})});return out.sort((a,b)=>a.n.localeCompare(b.n))};
const makeBillObj=(sid,kind)=>{const g=gstCfg(),k=kind||'',isV=k==='gst'||k==='qt'||k==='pi'||k==='dc'||k==='po'||k==='cn'||k==='dn';return{id:uid(),siteId:sid,kind:k,draft:true,invNo:isV?nextInvNo(k):'',cgstin:'',cpan:'',deliv:'',dcNo:'',dcDate:'',po:'',poDate:'',origInv:'',reason:'',pos:isV?`${g.state} (${g.stateCode})`:'',igst:false,sac:isV?g.sac:'',client:'',addr:'',date:dstr(Date.now()),title:k==='po'?'Purchase Order for electrical materials':k==='cn'?'Credit Note / Adjustment':k==='dn'?'Debit Note / Extra Charges':k==='dc'?'Delivery Challan for electrical materials':k==='pi'?'Proforma Invoice for electrical work':k==='qt'?'Quotation for electrical installation & work':k==='gst'?'Electrical installation & contracting work':'Estimation for electrical wiring',sub:'',secs:isV?[{n:'ITEMS',it:[]}]:[],gstPct:18,gstBase:'',adv:0,ts:Date.now()}};
A.newBill=e=>{seedRates();const sid=e.dataset.v||'',b=makeBillObj(sid,'');
  if(sid)DB.surveys.filter(s=>s.siteId===sid).forEach(s=>{const it=PTS.filter(p=>s.c[p[0]]).map(p=>({n:SURV[p[0]][0],q:s.c[p[0]],u:SURV[p[0]][1],r:rateOf(SURV[p[0]][0])}));(s.x||[]).forEach(i=>it.push({n:i.n,q:+i.q,u:i.u||'Nos',r:rateOf(i.n)}));b.secs.push({n:s.room,it})});
  DB.bills.push(b);save();go('bill?id='+b.id)};
A.newGstBill=()=>{seedRates();const b=makeBillObj('','gst');DB.bills.push(b);save();go('bill?id='+b.id)};
A.newVoucher=e=>{seedRates();const k=e.dataset.v||'gst',b=makeBillObj('',k);DB.bills.push(b);save();go('bill?id='+b.id)};
V.parties=()=>{if(!isOwner())return V.home();const qy=(S.f.pq||'').toLowerCase(),L=partyList().filter(x=>!qy||x.name.toLowerCase().includes(qy)||x.cgstin.toLowerCase().includes(qy));
  return screen({top:top('Parties & Ledger',{right:`<button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="go" data-v="gstverify">Verify GSTIN</button>`}),body:`<input class="in" id="pq" data-a="pq" placeholder="Search party name or GSTIN" value="${esc(S.f.pq||'')}" style="margin-bottom:8px"><p class="sub" style="margin:0 2px 10px">Tap any client to view their date-wise Party Ledger · Swipe or hold for actions.</p>`+(L.length?`<div class="card" style="padding:4px 14px">${L.map(x=>`<div class="li" data-a="go" data-v="ledger?name=${encodeURIComponent(x.name)}" data-ctx="party:${esc(x.name)}"><div class="ic">${ic('users')}</div><div class="t"><b>${esc(x.name)}${x.status==='Active'?' <span class="tag ok" style="font-size:9px;padding:1px 5px">Verified</span>':''}</b><span>${x.cgstin?esc(x.cgstin)+' · ':''}${x.bills} bill${x.bills===1?'':'s'} · Billed ₹ ${inr(x.billed)}</span></div><div style="text-align:right"><b style="color:${x.bal>0?'var(--acc)':'var(--ok)'}">₹ ${inr(Math.max(0,x.bal))}</b><div class="sub" style="font-size:10px">${x.bal>0?'Due':'Settled'}</div></div></div>`).join('')}</div>`:empty('users','No saved parties yet','Verify a customer GSTIN or create a bill to build your party books.'))},`<button class="btn ghost" style="flex:.9" data-a="go" data-v="gstverify">${ic('shield',18)} Verify GSTIN</button><button class="btn" data-a="newGstBill">${ic('plus',18)} GST Invoice</button>`,navBar('home'))};
window.__gstCaptcha=raw=>{try{const d=typeof raw==='string'?JSON.parse(raw):raw;if(d&&d.ok&&d.img){S.f.gvCapImg=d.img;S.f.gvCapErr='';softRender()}else{S.f.gvCapErr=(d&&d.error)||'Could not load captcha';softRender()}}catch(e){}};
A.loadGstCap=()=>{if(!nat('gstPortalCaptcha'))return;S.f.gvCapImg='';S.f.gvCapErr='Loading official GSTN captcha…';softRender();try{Android.gstPortalCaptcha()}catch(e){}};
A.doGstOfficial=()=>{const raw=val('gvin').toUpperCase(),cap=val('gvcap');S.f.gvIn=raw;const chk=gstinCheck(raw);if(!chk.ok){S.f.gvRes=chk;render();return}
  if(!cap)return toast('Enter the 6-digit captcha shown above');
  chk.isProp=(chk.pan&&chk.pan[3]==='P');S.f.gvRes=chk;toast('Verifying directly from Official GST Portal…');
  try{Android.gstPortalVerify(chk.gstin,cap)}catch(e){toast('Portal verify failed')}};
V.gstverify=q=>{if(!isOwner())return V.home();const pre=q&&q.get('g')?q.get('g').toUpperCase():(S.f.gvIn||'');const res=S.f.gvRes;
  const dup=res&&res.ok?findPartyByGstin(res.gstin):null;const hasPortal=nat('gstPortalCaptcha');
  if(hasPortal&&!S.f.gvCapImg&&!S.f.gvCapErr&&!S.after){S.after=()=>A.loadGstCap()}
  return screen({top:top('GSTIN Verification'),body:`<div class="card"><div class="fl" style="margin-top:0">Enter 15-character Customer GSTIN</div>
  <input class="in" id="gvin" placeholder="e.g. 27AYCPS8856Q1Z9" value="${esc(pre)}" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.6px;font-weight:600">
  ${hasPortal?`<div class="fl">Official GSTN Captcha (Free · Real Trade Name &amp; Address)</div>
  <div class="cap-row" style="justify-content:space-between">${S.f.gvCapImg?`<img class="cap-img" src="${S.f.gvCapImg}" alt="Captcha">`:`<span class="sub" style="font-size:12px;flex:1">${esc(S.f.gvCapErr||'Tap Refresh to load captcha')}</span>`}<button class="btn ghost sm" style="width:auto;padding:0 12px;height:40px" data-a="loadGstCap">Refresh</button></div><input class="in" id="gvcap" inputmode="numeric" placeholder="Enter 6-digit captcha code" style="height:44px;margin-bottom:8px;letter-spacing:2px;font-weight:700">
  <div class="row" style="gap:8px;margin-top:6px"><button class="btn" data-a="doGstOfficial">Verify (Official GSTN)</button><button class="btn ghost sm" style="width:auto;padding:0 12px;height:52px" data-a="doGstVerify">Quick Check</button></div>`:`<div class="row" style="gap:8px;margin-bottom:4px"><button class="btn" data-a="doGstVerify">Verify GSTIN</button></div>`}
  <p class="sub" style="font-size:11.5px;margin-top:8px">Official GSTN fetches real <b>Business Trade Name</b> (e.g. M.K. ELECTRICALS), Proprietor Name, Status &amp; full Registered Address — 100% free &amp; unlimited.</p></div>`
  +(res?(!res.ok?`<div class="stat bad"><span class="rg">${ic('x')}</span><div><b>Invalid GSTIN</b><span class="s">${esc(res.err)}</span></div></div>`:`
  ${dup?`<div class="stat warn"><span class="rg">${ic('shield')}</span><div><b>Already exists in your books</b><span class="s">${esc(dup.name)} · ${dup.bills} bill${dup.bills===1?'':'s'} · ${dup.bal>0?'Due ₹ '+inr(dup.bal):'Settled'}</span></div></div>`:`<div class="stat ok"><span class="rg">${ic('check')}</span><div><b>Valid GSTIN · Not in your books yet</b><span class="s">${res.live?'Verified live from GSTN':'Checksum & format verified'}${res.status?' · Status: '+esc(res.status):''}</span></div></div>`}
  <div class="card"><div class="eyebrow">Verified Details</div>
    <div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">GSTIN</span><b>${esc(res.gstin)}</b></div>
    <div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">PAN &amp; Type</span><b>${esc(res.pan)} · ${esc(res.etype)}</b></div>
    <div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">Place of Supply</span><b>${esc(res.pos)}</b></div>
    <div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">Applicable Tax</span><b>${res.igst?'I.GST (Inter-State)':'S.GST + C.GST (Intra-State)'}</b></div>
    ${res.regDate?`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">Registered on</span><b>${esc(res.regDate)}</b></div>`:''}
    ${res.legalName&&res.legalName!==res.tradeName?`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="sub">Proprietor / Legal Name</span><b>${esc(res.legalName)}</b></div>`:''}
    <div class="fl" style="margin-top:10px">Business / Trade Name (printed on invoices)</div><input class="in" id="gvname" placeholder="${res.isProp&&!res.tradeName?'Enter firm / trade name (e.g. M.K. ELECTRICALS)':'Enter or confirm business name'}" value="${esc(res.tradeName||(!res.isProp?res.legalName:'')||(dup&&dup.name)||'')}" style="margin-bottom:4px">
    ${res.isProp&&!res.tradeName&&res.legalName?`<p class="sub" style="font-size:11.5px;color:var(--acc);margin-bottom:8px">Note: GSTN lists proprietor "${esc(res.legalName)}" as Legal Name. Enter their firm/shop Trade Name above.</p>`:'<div style="height:6px"></div>'}
    <div class="fl">Principal Place of Business (Address)</div><textarea class="in" id="gvaddr" placeholder="Building, road, city, pincode" style="height:82px;margin-bottom:8px">${esc(res.addr||(dup&&dup.addr)||'')}</textarea>
    ${!res.live||!res.tradeName?`<div class="row" style="gap:8px;margin-top:4px"><a class="btn ghost sm" style="flex:1;text-decoration:none" target="_blank" href="https://services.gst.gov.in/services/searchtp">Verify on GST Portal</a>${pdfUrl()?'':`<button class="btn ghost sm" style="flex:1" data-a="pdfSetup">Connect Drive (Free)</button>`}</div>`:''}
  </div>
  ${dup?`<div class="card"><p class="sub" style="margin-bottom:10px"><b>${esc(dup.name)}</b> already exists in your books with GSTIN ${esc(res.gstin)}.</p><div class="row" style="gap:8px"><button class="btn ghost" data-a="gvSaveParty" data-v="update">Update details</button><button class="btn" data-a="gvNewBill">New GST Invoice</button></div></div>`:`<div class="card"><b style="display:block;margin-bottom:6px">Add to your Party List?</b><p class="sub" style="margin-bottom:10px">Save this verified customer so 2–3 letters autofill their GSTIN &amp; address on future bills.</p><div class="row" style="gap:8px"><button class="btn ghost" data-a="gvSaveParty" data-v="add">Add to Party List</button><button class="btn" data-a="gvSaveParty" data-v="bill">Add &amp; Make Invoice</button></div></div>`}`):'')},'',navBar('home'))};
window.__gstinResult=raw=>{try{const d=typeof raw==='string'?JSON.parse(raw):raw;const chk=S.f.gvRes;if(!chk||!d||d.gstin!==chk.gstin)return;
  if(d.ok&&(d.trade_name||d.legal_name||d.status)){chk.live=true;chk.tradeName=d.trade_name||'';chk.legalName=d.legal_name||'';chk.status=d.status||'Active';if(d.constitution)chk.etype=d.constitution;if(d.registration_date)chk.regDate=d.registration_date;chk.addr=d.address||'';toast(chk.tradeName?'Verified · '+chk.tradeName:'Verified live');render()}
  else{toast((d&&d.error)||'Checksum verified — refresh captcha and retry');if(nat('gstPortalCaptcha'))A.loadGstCap()}}catch(e){}};
A.doGstVerify=async()=>{const raw=val('gvin').toUpperCase();S.f.gvIn=raw;const chk=gstinCheck(raw);
  if(!chk.ok){S.f.gvRes=chk;render();return}
  chk.isProp=(chk.pan&&chk.pan[3]==='P');
  if(nat('lookupGstin')){S.f.gvRes=chk;render();toast('Fetching Business Trade Name…');try{Android.lookupGstin(chk.gstin);return}catch(e){}}
  if(pdfUrl()&&cOn()){toast('Verifying live (free)…');
    try{const d=await driveCall({action:'gstin',gstin:chk.gstin});
      if(d&&(d.trade_name||d.legal_name||d.status)){chk.live=true;chk.tradeName=d.trade_name||'';chk.legalName=d.legal_name||'';chk.status=d.status||'Active';if(d.constitution)chk.etype=d.constitution;if(d.registration_date)chk.regDate=d.registration_date;chk.addr=d.address||'';toast(chk.tradeName?'Verified live · '+chk.tradeName:'Verified live')}}
    catch(e){}}
  const key=(gstCfg().verifyKey||'').trim();
  if(!chk.live&&key){toast('Verifying live from GSTN…');
    try{const r=await fetch('https://www.gstinapi.in/v1/gstin/'+encodeURIComponent(chk.gstin),{headers:{'x-api-key':key}});
      const j=await r.json().catch(()=>({}));const d=j.data||j;
      if(r.ok&&(d.trade_name||d.legal_name||d.lgnm)){
        chk.live=true;chk.tradeName=d.trade_name||d.tradeNam||'';chk.legalName=d.legal_name||d.lgnm||'';chk.status=d.status||d.sts||'Active';chk.regDate=d.registration_date||d.rgdt||'';
        chk.addr=typeof d.address==='string'?d.address:(d.address&&d.address.full)||d.pradr||'';
        toast('Verified live from GSTN');
      }else{toast((j.error&&(j.error.message||j.error))||'Live API returned no record — showing checksum check')}}
    catch(e){toast('Offline — showing local checksum & books check')}}
  S.f.gvRes=chk;render()};
A.gvSaveParty=e=>{const res=S.f.gvRes;if(!res||!res.ok)return;const mode=e.dataset.v||'add',nm=val('gvname'),ad=val('gvaddr');
  if(!nm)return toast('Enter the customer legal / trade name first');
  let ex=(DB.parties||[]).find(x=>x.cgstin===res.gstin);
  const existingBooks=findPartyByGstin(res.gstin);
  if(mode==='add'&&existingBooks){toast('Already exists in your books: '+existingBooks.name);return}
  if(!ex){ex={id:uid(),cgstin:res.gstin};DB.parties.push(ex)}
  Object.assign(ex,{name:nm,addr:ad,cpan:res.pan,pos:res.pos,etype:res.etype,status:res.status||'Active',regDate:res.regDate||'',ts:Date.now()});
  save();
  if(mode==='bill'){const b=makeBillObj('','gst');b.client=nm;b.addr=ad;b.cgstin=res.gstin;b.cpan=res.pan;b.pos=res.pos;b.igst=res.igst;DB.bills.push(b);save();toast('Party added · Invoice ready');go('bill?id='+b.id);return}
  toast(mode==='update'?'Party updated in your books':'Added to Party List');render()};
A.gvNewBill=()=>{const res=S.f.gvRes;if(!res||!res.ok)return;const dup=findPartyByGstin(res.gstin);const b=makeBillObj('','gst');
  b.client=val('gvname')||(dup&&dup.name)||'';b.addr=val('gvaddr')||(dup&&dup.addr)||'';b.cgstin=res.gstin;b.cpan=res.pan;b.pos=res.pos;b.igst=res.igst;DB.bills.push(b);save();go('bill?id='+b.id)};
V.gstreport=()=>{if(!isOwner())return V.home();const f=S.tab.gr||'month',now=new Date(),ym=now.getFullYear()*12+now.getMonth(),fy=finYear(Date.now());
  const parseD=s=>{const m=/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/.exec(String(s||''));return m?new Date(+m[3],+m[2]-1,+m[1]):null};
  const allG=DB.bills.filter(b=>(b.kind==='gst'||b.kind==='dn'||b.kind==='cn')&&(!b.draft||billCalc(b).grand>0));
  const L=allG.filter(b=>{if(f==='all')return true;const d=parseD(b.date)||new Date(b.ts||Date.now());const k=d.getFullYear()*12+d.getMonth();
    if(f==='month')return k===ym;if(f==='prev')return k===ym-1;return finYear(d.getTime())===fy});
  let taxV=0,cg=0,sg=0,ig=0,gr=0,b2b=0,b2c=0;
  L.forEach(b=>{const c=billCalc(b),sgn=b.kind==='cn'?-1:1;taxV+=sgn*c.net;cg+=sgn*c.cgst;sg+=sgn*c.sgst;ig+=sgn*c.igst;gr+=sgn*c.grand;if(b.cgstin)b2b++;else b2c++});
  return screen({top:top('GST Summary (GSTR-1)'),body:chips('gr',[['month','This Month'],['prev','Last Month'],['fy','FY '+fy],['all','All']],'month')
  +`<div class="grid"><div class="card metric"><span class="sub">Taxable Value</span><b>₹ ${inr(taxV)}</b></div><div class="card metric"><span class="sub">Total GST</span><b style="color:var(--acc)">₹ ${inr(cg+sg+ig)}</b></div><div class="card metric"><span class="sub">C.GST + S.GST</span><b>₹ ${inr(cg)} + ₹ ${inr(sg)}</b></div><div class="card metric"><span class="sub">I.GST</span><b>₹ ${inr(ig)}</b></div></div>
  <div class="card"><div class="eyebrow" style="margin-bottom:6px">GSTR-3B Net Tax Summary</div>
    <div class="row" style="justify-content:space-between;padding:4px 0"><span class="sub">Output GST (Sales · ${b2b} B2B, ${b2c} B2C)</span><b>₹ ${inr(cg+sg+ig)}</b></div>
    ${(()=>{const itc=(DB.expenses||[]).reduce((a,x)=>a+(+x.gst||0),0),netPay=Math.max(0,(cg+sg+ig)-itc);return `<div class="row" style="justify-content:space-between;padding:4px 0"><span class="sub">Less: Input Tax Credit (ITC · Purchases)</span><b style="color:var(--ok)">- ₹ ${inr(itc)}</b></div><div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid var(--line);margin-top:4px"><b>Net GST Payable (Cash)</b><b style="color:var(--acc);font-size:16px">₹ ${inr(netPay)}</b></div>`})()}
  </div>
  ${(()=>{const hm={};L.forEach(b=>{const c=billCalc(b),defG=+b.gstPct||0,defS=b.sac||'995461';(b.secs||[]).forEach(s=>(s.it||[]).filter(i=>+i.q>0).forEach(i=>{const hs=i.sac||defS,a=amt(i),gp=i.gst!==''&&i.gst!=null?+i.gst:defG,g=Math.round(a*gp/100);if(!hm[hs])hm[hs]={q:0,tax:0,gst:0};hm[hs].q+=+i.q||0;hm[hs].tax+=a;hm[hs].gst+=g}))});const ks=Object.keys(hm);return ks.length?`<div class="card" style="padding:10px 14px"><div class="eyebrow" style="margin-bottom:6px">HSN / SAC Summary (${ks.length})</div>${ks.map(h=>`<div class="row" style="justify-content:space-between;padding:5px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px"><b>${esc(h)}</b><span class="sub">Taxable ₹ ${inr(hm[h].tax)}</span><b style="color:#1D4ED8">GST ₹ ${inr(hm[h].gst)}</b></div>`).join('')}</div>`:''})()}
  <div class="card"><div class="row" style="justify-content:space-between;padding:4px 0"><span class="sub">GST Invoices (${b2b} B2B · ${b2c} B2C)</span><b>${L.length}</b></div><div class="row" style="justify-content:space-between;padding:4px 0"><span class="sub">Grand Invoice Value</span><b>₹ ${inr(gr)}</b></div></div>`
  +(L.length?`<div class="card" style="padding:4px 14px">${L.map(b=>{const c=billCalc(b);return `<div class="li" data-a="go" data-v="bill?id=${b.id}" data-ctx="bill:${b.id}"><div class="ic">${ic('bill')}</div><div class="t"><b>${esc(b.invNo||'INV')} · ${esc(b.client||'Untitled')}</b><span>${esc(b.date)} · ${b.cgstin?esc(b.cgstin):'B2C'} · Tax ₹ ${inr(c.gst)}</span></div><b>₹ ${inr(c.grand)}</b></div>`}).join('')}</div>`:empty('bill','No GST invoices in this period','Create a GST Tax Invoice to see monthly GSTR-1 figures here.'))},
  `<button class="btn" data-a="gstCsv">${ic('share',18)} Share CA Summary (CSV)</button>`,navBar('home'))};
function shareCsvFile(fname,csv,title,note){
  if(window.Android&&Android.shareCsv){try{Android.shareCsv(fname,csv,title,note||title);return}catch(e){}}
  shareText(title,csv);
}
A.gstCsv=()=>{const L=DB.bills.filter(b=>b.kind==='gst');if(!L.length)return toast('No GST invoices to export');
  const lines=['Invoice No,Date,Party Name,GSTIN,Place of Supply,HSN/SAC,Taxable Value,CGST,SGST,IGST,Grand Total'];
  L.forEach(b=>{const c=billCalc(b);lines.push([b.invNo,b.date,`"${String(b.client||'').replace(/"/g,'""')}"`,b.cgstin||'B2C',`"${String(b.pos||'').replace(/"/g,'""')}"`,b.sac||'995461',c.net,c.cgst,c.sgst,c.igst,c.grand].join(','))});
  shareCsvFile('MKE-GSTR1-CA-Summary-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — GSTR-1 CA Summary','M.K. Electricals GSTR-1 CA Summary CSV (opens directly in Excel & accounting software)')};
A.pq=t=>{S.f.pq=t.value;const pos=t.selectionStart;render();const n=$('#pq');if(n){n.focus();n.setSelectionRange(pos,pos)}};
const parseDMY=s=>{const m=/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(String(s||'').trim());return m?new Date(+m[3],+m[2]-1,+m[1]).getTime():0};
function ledgerData(name){
  const nm=String(name||'').trim(),kl=nm.toLowerCase(),pt=partyList().find(x=>x.name.toLowerCase()===kl)||{name:nm,addr:'',cgstin:'',cpan:'',pos:''};
  const tx=[];
  DB.bills.forEach(b=>{
    if(b.draft||isNonPosting(b.kind)||b.converted)return;
    const match=String(b.client||'').trim().toLowerCase()===kl||(pt.cgstin&&String(b.cgstin||'').trim().toUpperCase()===pt.cgstin);
    if(!match)return;
    const c=billCalc(b),ts=parseDMY(b.date)||b.ts||0,vm=vMeta(b.kind);
    if(b.kind==='cn'){tx.push({ts,date:b.date||dstr(ts),type:'Credit Note',no:b.invNo||'CN',part:'Credit Note'+(b.origInv?' (agst '+b.origInv+')':''),dr:0,cr:c.grand,bid:b.id})}
    else{tx.push({ts,date:b.date||dstr(ts),type:vm.tag,no:b.invNo||'BILL',part:vm.tag+(b.title?' · '+b.title:''),dr:c.grand,cr:0,bid:b.id});
      if(c.tds)tx.push({ts:ts+0.5,date:b.date||dstr(ts),type:'TDS 194C',no:'TDS',part:`TDS deducted ${b.tdsPct}% u/s 194C (${b.invNo||'Bill'})`,dr:0,cr:c.tds,bid:b.id});
      if(+b.adv>0)tx.push({ts:ts+1,date:b.date||dstr(ts),type:'Receipt',no:'ADV',part:'Advance received',dr:0,cr:+b.adv,bid:b.id});
      (b.pay||[]).forEach((p,pi)=>{const pts=parseDMY(p.date)||ts+2+pi;tx.push({ts:pts,date:p.date||dstr(pts),type:'Receipt',no:p.no||'RCPT',part:'Receipt · '+(p.mode||'Payment')+(p.ref?' ('+p.ref+')':''),dr:0,cr:+p.amt||0,bid:b.id,pid:p.id})})}
  });
  tx.sort((a,b)=>a.ts-b.ts);
  let bal=0,dr=0,cr=0;
  tx.forEach(r=>{dr+=r.dr;cr+=r.cr;bal+=r.dr-r.cr;r.bal=bal});
  return{pt,tx,dr,cr,bal};
}
V.ledger=q=>{if(!isOwner())return V.home();const nm=q.get('name')||'';const d=ledgerData(nm),f=S.tab.lf||'all';
  const rows=d.tx.filter(r=>f==='all'||(f==='inv'?r.dr>0:r.cr>0));
  return screen({top:top('Party Ledger',{right:`<button class="btn ghost sm" style="height:32px;padding:0 10px;font-size:11.5px" data-a="partyBill" data-v="${esc(d.pt.name)}">+ Invoice</button>`}),body:`
  <div class="bcard"><b style="font-size:17px;display:block">${esc(d.pt.name||'Party')}</b>
    ${d.pt.cgstin?`<div class="sub" style="margin-top:2px">GSTIN: <b style="color:var(--tx)">${esc(d.pt.cgstin)}</b>${d.pt.cpan?' · PAN: '+esc(d.pt.cpan):''}</div>`:''}
    ${d.pt.addr?`<div class="sub" style="margin-top:2px">${esc(d.pt.addr)}</div>`:''}
  </div>
  <div class="acc-kpi"><div class="k"><span>Total Debit (Billed)</span><b>₹ ${inr(d.dr)}</b></div><div class="k ok"><span>Total Credit (Rcvd)</span><b>₹ ${inr(d.cr)}</b></div></div>
  <div class="bcard" style="padding:12px 14px"><div class="row" style="justify-content:space-between;align-items:center"><span class="sub">Closing Balance</span><b style="font-size:19px;color:${d.bal>0?'var(--acc)':'var(--ok)'}">₹ ${inr(Math.abs(d.bal))} ${d.bal>=0?'Dr (Due)':'Cr (Adv)'}</b></div></div>
  ${chips('lf',[['all','All Entries ('+d.tx.length+')'],['inv','Invoices (Dr)'],['pay','Receipts & CN (Cr)']],'all')}
  ${rows.length?`<div class="card" style="padding:4px 14px">${rows.map(r=>`<div class="li" data-a="go" data-v="bill?id=${r.bid}"><div class="ic" style="background:${r.dr?'rgba(255,184,77,.15)':'rgba(91,208,138,.15)'};color:${r.dr?'var(--acc)':'var(--ok)'}">${ic(r.dr?'bill':'rupee',18)}</div><div class="t"><b>${esc(r.type)} · ${esc(r.no)}</b><span>${esc(r.date)} · ${esc(r.part)}</span></div><div style="text-align:right"><b style="color:${r.dr?'var(--tx)':'var(--ok)'}">${r.dr?'+':'-'} ₹ ${inr(r.dr||r.cr)}</b><div class="sub" style="font-size:10.5px">Bal ₹ ${inr(Math.abs(r.bal))} ${r.bal>=0?'Dr':'Cr'}</div></div></div>`).join('')}</div>`:empty('bill','No ledger entries yet','Finalized invoices, credit notes, and receipts for this client will appear here date-wise.')}`},
  `${d.bal>0?`<button class="btn ghost" style="flex:.75" data-a="payRemind" data-v="${esc(d.pt.name)}">Remind</button>`:`<button class="btn ghost" style="flex:.75" data-a="ledgerText" data-v="${esc(d.pt.name)}">Text</button>`}<button class="btn" data-a="ledgerPdf" data-v="${esc(d.pt.name)}">${ic('dl',18)} Ledger PDF</button>`,navBar())};
A.ledgerPdf=e=>{const d=ledgerData(e.dataset.v);const rows=d.tx.map(r=>[r.date,r.type,r.no,r.part,r.dr?inr(r.dr):'',r.cr?inr(r.cr):'',inr(Math.abs(r.bal))+(r.bal>=0?' Dr':' Cr')]);
  sharePdf(pdfLedger({name:d.pt.name,cgstin:d.pt.cgstin,cpan:d.pt.cpan,addr:d.pt.addr,date:dstr(Date.now()),dr:d.dr,cr:d.cr,bal:d.bal,rows}),'docs','Ledger-'+d.pt.name,'Ledger — '+d.pt.name,`M.K. Electricals — Party Ledger for ${d.pt.name}\nClosing Balance: ₹ ${inr(Math.abs(d.bal))} ${d.bal>=0?'Dr':'Cr'}`)};
A.ledgerText=e=>{const d=ledgerData(e.dataset.v);const lines=[`M.K. ELECTRICALS — PARTY LEDGER`,`Party: ${d.pt.name}${d.pt.cgstin?' (GSTIN: '+d.pt.cgstin+')':''}`,`Total Billed (Dr): ₹ ${inr(d.dr)} · Received (Cr): ₹ ${inr(d.cr)}`,`Closing Balance: ₹ ${inr(Math.abs(d.bal))} ${d.bal>=0?'Dr (Due)':'Cr'}`,'',...d.tx.map(r=>`${r.date} | ${r.no} | ${r.type} | ${r.dr?'Dr ₹'+inr(r.dr):'Cr ₹'+inr(r.cr)} | Bal ₹${inr(Math.abs(r.bal))}${r.bal>=0?'Dr':'Cr'}`)];
  shareText('Ledger — '+d.pt.name,lines.join('\n'))};
A.partyBill=e=>{seedRates();const pt=partyList().find(x=>x.name===e.dataset.v);const b=makeBillObj('','gst');if(pt){b.client=pt.name;b.addr=pt.addr;b.deliv=pt.deliv;b.cgstin=pt.cgstin;b.cpan=pt.cpan;b.pos=pt.pos||b.pos;const sc=gstCfg().stateCode||'27';if(pt.cgstin&&/^\d{2}/.test(pt.cgstin))b.igst=pt.cgstin.slice(0,2)!==sc}DB.bills.push(b);save();go('bill?id='+b.id)};
V.bills=()=>{if(!isOwner())return V.home();seedRates();const f=S.tab.bf||'all',qy=(S.f.bq||'').trim().toLowerCase();
  const all=DB.bills.slice().sort((a,b)=>b.ts-a.ts);
  const drafts=all.filter(b=>b.draft),finalAll=all.filter(b=>!b.draft);
  const matchQ=b=>!qy||String(b.client||'').toLowerCase().includes(qy)||String(b.invNo||'').toLowerCase().includes(qy)||String(b.cgstin||'').toLowerCase().includes(qy);
  const L=all.filter(b=>{if(!matchQ(b))return false;if(f==='drafts')return !!b.draft;if(f==='all')return true;if(f==='quote')return !b.kind||b.kind==='qt';return b.kind===f});
  let sales=0,due=0,rcvd=0,taxSales=0;
  finalAll.forEach(b=>{if(isNonPosting(b.kind)||b.converted)return;const c=billCalc(b),sgn=b.kind==='cn'?-1:1;sales+=sgn*c.grand;taxSales+=sgn*c.net;if(b.kind==='cn'){due-=c.grand}else{rcvd+=c.paid;if(c.bal>0)due+=c.bal}});
  due=Math.max(0,due);
  const totExp=(DB.expenses||[]).reduce((a,x)=>a+(+x.amt||0),0),profit=taxSales-totExp,pCnt=partyList().length;
  const lastEntry=(all[0]&&all[0].date)||dstr(Date.now());
  const fyStart='1-Apr-'+String(finYear()).split('-')[0].slice(-2),fyEnd='31-Mar-'+String(finYear()).split('-')[1];
  return screen({top:top('Accounting',{noBack:1,right:`<button class="ib" data-a="goToModal" aria-label="Go To (Alt+G)">${ic('search')}</button>`}),body:`
  <div class="tp-ribbon">
    <div class="tp-brand">M.K. Electricals Ops <small>FY ${finYear()}</small></div>
    <button class="tp-rbtn" data-a="go" data-v="profile"><u>K</u>: Company</button>
    <button class="tp-rbtn" data-a="go" data-v="bulkimport"><u>Y</u>: Data</button>
    <button class="tp-rbtn" data-a="go" data-v="split"><u>Z</u>: Split</button>
    <button class="tp-goto" data-a="goToModal"><kbd>Alt+G</kbd> Go To</button>
    <button class="tp-rbtn" data-a="go" data-v="bulkimport"><u>O</u>: Import</button>
    <button class="tp-rbtn" data-a="go" data-v="gstreport"><u>E</u>: Export</button>
    <button class="tp-rbtn" data-a="go" data-v="batchprint"><u>P</u>: Print</button>
    <button class="tp-rbtn" data-a="go" data-v="gstverify"><u>F1</u>: GSTIN</button>
  </div>
  <div class="tp-canvas">
    <div class="tp-left">
      <div>
        <div class="tp-meta">
          <div><span>Current Period</span><b>${fyStart} to ${fyEnd}</b></div>
          <div><span>Current Date</span><b>${dstr(Date.now())}</b></div>
        </div>
        <table class="tp-co-tbl" style="margin-top:8px">
          <thead><tr><th>Name of Company</th><th class="r">Date of Last Entry</th></tr></thead>
          <tbody>
            <tr>
              <td>M.K. ELECTRICALS<small>GSTIN: ${esc(gstCfg().gstin||'27AYCPS8856Q1Z9')} · ${finalAll.length} finalised vouchers</small></td>
              <td class="r">${esc(lastEntry)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="tp-kpi-strip">
        <div class="tp-kpi-cell"><span>To Collect (Due)</span><b style="color:#B91C1C">₹ ${inr(due)}</b></div>
        <div class="tp-kpi-cell"><span>Total Billed</span><b>₹ ${inr(sales)}</b></div>
        <div class="tp-kpi-cell"><span>Collected</span><b style="color:#15803D">₹ ${inr(rcvd)}</b></div>
        <div class="tp-kpi-cell"><span>Est. Profit</span><b style="color:#1D4E89">₹ ${inr(profit)}</b></div>
      </div>
      <div class="row" style="gap:8px">
        <button class="btn sm" style="flex:1" data-a="newGstBill">${ic('plus',16)} Tax Invoice (F8)</button>
        <button class="btn ghost sm" style="flex:1" data-a="voucherSheet">${ic('more',15)} More Vouchers (F10)</button>
      </div>
    </div>
    <div class="tp-right">
      <div class="tp-gw-box" id="tpGwBox">
        <div class="tp-gw-hd">Gateway of Accounts</div>
        <div class="tp-gw-sec">Masters</div>
        <button class="tp-gw-item" data-a="go" data-v="parties"><span><em>C</em>reate / Party Ledger</span><small>${pCnt} parties</small></button>
        <button class="tp-gw-item" data-a="go" data-v="rates"><span><em>A</em>lter / Rate Card &amp; Stock</span><small>${DB.rates.length} items</small></button>
        <button class="tp-gw-item" data-a="go" data-v="gstverify"><span>C<em>h</em>art &amp; Verify GSTIN</span><small>GSTN</small></button>
        <div class="tp-gw-sec">Transactions</div>
        <button class="tp-gw-item active" data-a="voucherSheet"><span><em>V</em>ouchers (Sales, PO, CN/DN)</span><small>F8 / F10</small></button>
        <button class="tp-gw-item" data-a="go" data-v="daybook"><span>Day Boo<em>k</em></span><small>F4</small></button>
        <div class="tp-gw-sec">Utilities</div>
        <button class="tp-gw-item" data-a="go" data-v="journal"><span><em>J</em>ournal &amp; Contra (Dr/Cr)</span><small>F7</small></button>
        <button class="tp-gw-item" data-a="go" data-v="bankrecon"><span>Ba<em>n</em>k Reconciliation &amp; Cash</span><small>BRS</small></button>
        <button class="tp-gw-item" data-a="go" data-v="gstr2b"><span>GSTR-<em>2</em>A / 2B Auto-Match</span><small>ITC</small></button>
        <button class="tp-gw-item" data-a="go" data-v="amc"><span>A<em>M</em>C &amp; Maintenance Contracts</span><small>AMC</small></button>
        <button class="tp-gw-item" data-a="go" data-v="bulkimport"><span>Bulk CSV <em>I</em>mport</span><small>Alt+O</small></button>
        <button class="tp-gw-item" data-a="go" data-v="batchprint"><span>Batch Print &amp; Export</span><small>Alt+P</small></button>
        <div class="tp-gw-sec">Reports</div>
        <button class="tp-gw-item" data-a="go" data-v="finreports"><span><em>B</em>alance Sheet &amp; <em>P</em>&amp;L A/c</span><small>B / P</small></button>
        <button class="tp-gw-item" data-a="go" data-v="finreports" data-tab="stock"><span><em>S</em>tock Summary &amp; Trial Bal.</span><small>S</small></button>
        <button class="tp-gw-item" data-a="go" data-v="ratios"><span><em>R</em>atio Analysis &amp; Cash Flow</span><small>R</small></button>
        <button class="tp-gw-item" data-a="go" data-v="sitepl"><span>Site-Wise P&amp;L (<em>C</em>ost Centres)</span><small>Projects</small></button>
        <button class="tp-gw-item" data-a="go" data-v="outstanding"><span><em>O</em>utstanding · Ageing / Due</span><small>O</small></button>
        <button class="tp-gw-item" data-a="go" data-v="gstreport"><span><em>G</em>STR-1 &amp; GSTR-3B Reports</span><small>G</small></button>
        <button class="tp-gw-item" data-a="go" data-v="split"><span>Split Map + Books View</span><small>Dual</small></button>
        <div class="tp-gw-sec">Quit</div>
        <button class="tp-gw-item" data-a="go" data-v="home"><span><em>Q</em>uit to Home</span><small>Esc</small></button>
      </div>
    </div>
    <div class="tp-status" style="grid-column:1/-1">
      <span>M.K. Electricals Ops v8.0 · Gateway of Accounts</span>
      <span>↑/↓ Navigate · Enter Open · Alt+G Go To · F8 Sales · F4 Day Book</span>
    </div>
  </div>
  <div class="fkey-rail">
    <div class="fk-title">Function Keys</div>
    <button class="fkey-btn" data-a="go" data-v="daybook"><kbd>F2</kbd><span>Date / Period</span></button>
    <button class="fkey-btn" data-a="go" data-v="profile"><kbd>F3</kbd><span>Company</span></button>
    <div class="fk-sep"></div>
    <button class="fkey-btn" data-a="go" data-v="daybook"><kbd>F4</kbd><span>Day Book</span></button>
    <button class="fkey-btn" data-a="go" data-v="expenses"><kbd>F5</kbd><span>Payment</span></button>
    <button class="fkey-btn" data-a="go" data-v="payments"><kbd>F6</kbd><span>Receipt</span></button>
    <button class="fkey-btn" data-a="go" data-v="journal"><kbd>F7</kbd><span>Journal/Ctr</span></button>
    <button class="fkey-btn" data-a="newGstBill"><kbd>F8</kbd><span>Sales Inv</span></button>
    <button class="fkey-btn" data-a="vsPick" data-v="po"><kbd>F9</kbd><span>Purchase</span></button>
    <button class="fkey-btn" data-a="voucherSheet"><kbd>F10</kbd><span>Other Vch</span></button>
    <div class="fk-sep"></div>
    <button class="fkey-btn" data-a="vsPick" data-v="cn"><kbd>AF6</kbd><span>Credit Note</span></button>
    <button class="fkey-btn" data-a="vsPick" data-v="dn"><kbd>AF5</kbd><span>Debit Note</span></button>
    <button class="fkey-btn" data-a="vsPick" data-v="dc"><kbd>AF8</kbd><span>Challan</span></button>
    <div class="fk-sep"></div>
    <button class="fkey-btn" data-a="go" data-v="finreports"><kbd>B</kbd><span>Bal. Sheet</span></button>
    <button class="fkey-btn" data-a="go" data-v="sitepl"><kbd>C</kbd><span>Site P&amp;L</span></button>
    <button class="fkey-btn" data-a="go" data-v="gstr2b"><kbd>2B</kbd><span>GSTR-2B</span></button>
    <button class="fkey-btn" data-a="go" data-v="gstreport"><kbd>G</kbd><span>GSTR-1/3B</span></button>
    <button class="fkey-btn" data-a="go" data-v="profile"><kbd>F11</kbd><span>Features</span></button>
    <button class="fkey-btn" data-a="go" data-v="profile"><kbd>F12</kbd><span>Configure</span></button>
  </div>
    <input class="in" id="bq" data-a="bq" placeholder="Search invoice no., party, or GSTIN…" value="${esc(S.f.bq||'')}" style="height:42px;margin-bottom:10px">
  ${chips('bf',[['all','All ('+all.length+')'],['gst','Invoices'],['drafts','Drafts'+(drafts.length?' ('+drafts.length+')':'')],['quote','Quotation'],['po','PO'],['cn','Credit Note'],['dn','Debit Note'],['dc','Challan'],['pi','Proforma']],'all')}
  <div class="eyebrow" style="margin:2px 2px 8px">${f==='drafts'?'Saved Drafts':f==='gst'?'Tax Invoices Made Till Date':'Invoices & Vouchers Till Date'} (${L.length})</div>
  ${L.length?`<div class="card" style="padding:4px 14px">${L.map(b=>{const c=billCalc(b),vm=vMeta(b.kind);return `<div class="li" data-a="go" data-v="bill?id=${b.id}" data-ctx="bill:${b.id}"><div class="ic">${ic(b.kind==='po'?'truck':b.kind==='cn'?'dl':'bill')}</div><div class="t"><b>${esc(b.client||'Untitled')}${b.draft?' <span class="tag warn" style="font-size:9.5px;padding:1px 6px">Draft</span>':''}${b.kind?` <span class="tag ${vm.cls}" style="font-size:9.5px;padding:1px 6px">${vm.tag}</span>`:''}</b><span>${b.invNo?esc(b.invNo)+' · ':''}${esc(b.date||'')}${b.converted?' · Converted → '+esc(b.converted):(c.grand>0&&!isNonPosting(b.kind)&&b.kind!=='cn'?(c.bal>0?' · Due ₹ '+inr(c.bal):' · Paid'):(isNonPosting(b.kind)?' · Non-posting':''))}</span></div><b>₹ ${inr(c.grand)}</b></div>`}).join('')}</div><p class="sub" style="text-align:center;margin:4px 0 8px;font-size:12px">Swipe left or press &amp; hold any voucher for quick actions.</p>`:empty('dl',f==='drafts'?'No drafts':'No bills yet',f==='drafts'?'Unfinished bills you leave open are saved here automatically.':'Tap "+ Tax Invoice" or "More Vouchers" above to get started.')}`},'',navBar())};
const GOTO_ITEMS=[
  ['finreports','Balance Sheet & Profit & Loss A/c','B / P','balance sheet pl profit loss trial stock'],
  ['journal','Journal & Contra Vouchers (Dr/Cr)','F7','journal contra jv dr cr cash bank'],
  ['bankrecon','Bank Reconciliation & Cash Book','N','bank recon brs sbi cash statement'],
  ['ratios','Ratio Analysis & Cash Flow','R','ratio working capital liquidity debtors'],
  ['sitepl','Site-Wise Profit & Loss (Cost Centres)','C','site project cost centre profit'],
  ['gstr2b','GSTR-2A / 2B Auto-Reconciliation','2','gstr 2a 2b itc reconcile match'],
  ['amc','AMC & Maintenance Contracts','M','amc maintenance renewal contract'],
  ['gstreport','GSTR-1 & GSTR-3B Reports','G','gstr1 gstr3b hsn sac gst'],
  ['parties','Party Ledger / Customers','L','party ledger customer'],
  ['outstanding','Outstanding & Ageing (0-90+ Days)','O','ageing due overdue receivables'],
  ['daybook','Day Book (All Vouchers)','F4','day book vouchers register'],
  ['expenses','Expenses & Purchase Bills','F5','expense purchase vendor'],
  ['payments','Receipts & Payments Received','F6','payment receipt upi'],
  ['payroll','Worker Hazri / Kharchi Payroll','Pay','payroll salary hazri kharchi'],
  ['calc','Load, MSEDCL Meter & Inverter Calc','Calc','load meter msedcl inverter wire mcb'],
  ['bulkimport','Bulk CSV / Excel Import','Alt+O','import csv excel rate'],
  ['batchprint','Multi-Invoice Batch Print','Alt+P','batch print pdf'],
  ['split','Split-Screen Map + Accounting','Dual','split map books dual']
];
function goToRows(q){
  const s=String(q||'').trim().toLowerCase();
  const vHits=GOTO_ITEMS.filter(x=>!s||x[1].toLowerCase().includes(s)||x[3].includes(s)||x[0].includes(s));
  const pHits=s?partyList().filter(p=>p.name.toLowerCase().includes(s)||(p.cgstin||'').toLowerCase().includes(s)).slice(0,6):[];
  return [
    ...vHits.map((x,i)=>`<button class="ctx-row${i===0?' primary':''}" data-a="closeGo" data-v="${x[0]}"><span>${x[1]}</span><small>${x[2]}</small></button>`),
    ...pHits.map(p=>`<button class="ctx-row" data-a="closeGo" data-v="ledger?name=${encodeURIComponent(p.name)}"><span>Ledger: ${esc(p.name)}</span><small>Due ₹${inr(Math.max(0,p.bal))}</small></button>`)
  ].join('')||'<p class="sub" style="text-align:center;padding:12px">No matching report or party.</p>';
}
A.goToModal=()=>{modal(`<h3>Go To (Alt+G)</h3><input class="in" id="gtq" data-a="gtq" placeholder="Type report, voucher, or party name…" style="height:40px;margin-bottom:10px"><div class="ctx-list" id="gtlist" style="max-height:54vh;overflow:auto">${goToRows('')}</div>`);setTimeout(()=>{const n=$('#gtq');if(n)n.focus()},40)};
A.gtq=t=>{const box=$('#gtlist');if(box)box.innerHTML=goToRows(t.value)};
A.closeGo=e=>{closeModal();go(e.dataset.v)};
A.voucherSheet=()=>modal(`<h3>Voucher Register</h3><p>Choose a voucher or report to create</p><div class="ctx-list" style="max-height:58vh;overflow:auto"><button class="ctx-row primary" data-a="vsPick" data-v="gst"><span class="ci">${ic('bill',18)}</span><span style="flex:1">GST Tax Invoice (Sales)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="pi"><span class="ci">${ic('bill',18)}</span><span style="flex:1">Proforma Invoice</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="qt"><span class="ci">${ic('clip',18)}</span><span style="flex:1">Quotation (Formal GST Format)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="dc"><span class="ci">${ic('truck',18)}</span><span style="flex:1">Delivery Challan</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="po"><span class="ci">${ic('truck',18)}</span><span style="flex:1">Purchase Order (PO)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="cn"><span class="ci">${ic('dl',18)}</span><span style="flex:1">Credit Note (Sales Return)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="dn"><span class="ci">${ic('bill',18)}</span><span style="flex:1">Debit Note (Extra Charge)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="rl"><span class="ci">${ic('list',18)}</span><span style="flex:1">Client Rate List PDF (73 items)</span>${ic('chev',16)}</button><button class="ctx-row" data-a="vsPick" data-v="exp"><span class="ci">${ic('box',18)}</span><span style="flex:1">Purchase / Expense Voucher</span>${ic('chev',16)}</button></div>`);
A.vsPick=e=>{const v=e.dataset.v;closeModal();if(v==='rl'){A.clientRlModal();return}if(v==='exp'){go('expenses');S.after=()=>A.addExp();return}if(v==='')A.newBill({dataset:{v:''}});else if(v==='gst')A.newGstBill();else A.newVoucher({dataset:{v}})};
A.bq=t=>{S.f.bq=t.value;const pos=t.selectionStart;S.soft=1;render();const n=$('#bq');if(n){n.focus();n.setSelectionRange(pos,pos)}};
V.payments=()=>{if(!isOwner())return V.home();const m=S.tab.pm||'all',vw=S.tab.pv||'client';
  const rows=[];DB.bills.forEach(b=>{const c=billCalc(b);
    if(+b.adv>0)rows.push({bid:b.id,pid:'',no:'ADV',date:b.date||'',client:b.client||'Untitled',invNo:b.invNo||'',amt:+b.adv,mode:'Advance',ref:'Bill advance',bal:c.bal});
    (b.pay||[]).forEach(p=>rows.push({bid:b.id,pid:p.id,no:p.no||'',date:p.date||'',client:b.client||'Untitled',invNo:b.invNo||'',amt:+p.amt||0,mode:p.mode||'Other',ref:p.ref||'',bal:c.bal}))});
  const filt=rows.filter(r=>m==='all'||r.mode.toLowerCase()===m.toLowerCase());
  const tot=filt.reduce((a,r)=>a+r.amt,0);
  const byCl=new Map();filt.forEach(r=>{const k=r.client.toLowerCase();const g=byCl.get(k)||{name:r.client,tot:0,items:[]};g.tot+=r.amt;g.items.push(r);byCl.set(k,g)});
  const groups=Array.from(byCl.values()).sort((a,b)=>b.tot-a.tot);
  return screen({top:top('Payments Received'),body:`
  <div class="acc-kpi"><div class="k ok"><span>Total Received</span><b>₹ ${inr(tot)}</b></div><div class="k"><span>Receipts</span><b>${filt.length}</b></div></div>
  ${tabs('pv',[['client','By Client'],['all','All Receipts']],'client')}
  ${chips('pm',[['all','All Modes'],['UPI','UPI'],['Bank transfer','Bank'],['Cash','Cash'],['Cheque','Cheque'],['Advance','Advance']],'all')}
  ${!filt.length?empty('rupee','No payments recorded yet','Open any bill or invoice and tap "Record payment" to track client receipts here.'):vw==='client'?groups.map(g=>`<div class="bcard"><div class="bhead"><b>${esc(g.name)}</b><b style="color:var(--ok)">₹ ${inr(g.tot)}</b></div>${g.items.map(r=>`<div class="li"><div class="t"><b>₹ ${inr(r.amt)} <span class="tag mut" style="font-size:9.5px;padding:1px 6px">${esc(r.mode)}</span></b><span>${esc(r.no)}${r.invNo?' · '+esc(r.invNo):''} · ${esc(r.date)}${r.ref?' · '+esc(r.ref):''}</span></div>${r.pid?`<button class="btn ghost sm" style="width:auto;padding:0 10px" data-a="payRcptAny" data-v="${r.bid}:${r.pid}">Receipt</button>`:`<button class="btn ghost sm" style="width:auto;padding:0 10px" data-a="go" data-v="bill?id=${r.bid}">Bill</button>`}</div>`).join('')}</div>`).join(''):`<div class="card" style="padding:4px 14px">${filt.map(r=>`<div class="li"><div class="t"><b>${esc(r.client)} · ₹ ${inr(r.amt)}</b><span>${esc(r.no)} · ${esc(r.mode)} · ${esc(r.date)}${r.ref?' · '+esc(r.ref):''}</span></div>${r.pid?`<button class="btn ghost sm" style="width:auto;padding:0 10px" data-a="payRcptAny" data-v="${r.bid}:${r.pid}">Receipt</button>`:''}</div>`).join('')}</div>`}`},'',navBar())};
A.payRcptAny=e=>{const[bid,pid]=String(e.dataset.v||'').split(':');S.bid=bid;A.payRcpt({dataset:{v:pid}})};
const EXP_CATS=['Material Purchase','Labour / Wages','Fuel & Travel','Tools & Repair','Office / Rent','Other'];
V.expenses=()=>{if(!isOwner())return V.home();const f=S.tab.ef||'all';
  const allE=(DB.expenses||[]).slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  const L=allE.filter(x=>f==='all'||x.cat===f);
  let outSales=0,outGst=0,collected=0;
  DB.bills.filter(b=>!b.draft&&b.kind!=='po').forEach(b=>{const c=billCalc(b),sgn=b.kind==='cn'?-1:1;outSales+=sgn*c.net;outGst+=sgn*c.gst;if(b.kind!=='cn')collected+=c.paid});
  const totExp=allE.reduce((a,x)=>a+(+x.amt||0),0),inItc=allE.reduce((a,x)=>a+(+x.gst||0),0),netProfit=outSales-totExp,netGst=outGst-inItc;
  return screen({top:top('Expenses & P&L'),body:`
  <div class="acc-kpi"><div class="k ok"><span>Net Profit (Est.)</span><b>₹ ${inr(netProfit)}</b></div><div class="k due"><span>Net GST Payable</span><b>₹ ${inr(Math.max(0,netGst))}</b></div></div>
  <div class="bcard" style="padding:12px 14px">
    <div class="sum-row"><span class="sub">Sales (Taxable)</span><b>₹ ${inr(outSales)}</b></div>
    <div class="sum-row"><span class="sub">Total Expenses / Purchases</span><b>₹ ${inr(totExp)}</b></div>
    <div class="sum-row"><span class="sub">Output GST · Input ITC</span><b>₹ ${inr(outGst)} · ₹ ${inr(inItc)}</b></div>
    <div class="sum-row"><span class="sub">Cash Collected</span><b style="color:var(--ok)">₹ ${inr(collected)}</b></div>
  </div>
  ${chips('ef',[['all','All'],...EXP_CATS.map(c=>[c,c.split(' ')[0]])],'all')}
  ${L.length?`<div class="card" style="padding:4px 14px">${L.map(x=>`<div class="li"><div class="ic">${ic('box',18)}</div><div class="t"><b>${esc(x.vendor||x.cat)}</b><span>${esc(x.cat)} · ${esc(x.date||'')}${x.gst?' · ITC ₹ '+inr(x.gst):''}${x.note?' · '+esc(x.note):''}</span></div><div style="text-align:right"><b>₹ ${inr(x.amt)}</b><button class="ib sm" style="margin-left:6px" data-a="delExp" data-v="${x.id}" aria-label="Delete">${ic('trash',14)}</button></div></div>`).join('')}</div>`:empty('box','No expenses recorded yet','Log material purchases, labour wages, and bills with GST ITC to track real profit & GST payable.')}`},
  `<button class="btn" data-a="addExp">${ic('plus',18)} Add Expense / Purchase</button>`,navBar())};
A.addExp=()=>modal(`<h3>Add Expense / Purchase Bill</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Category</div><select class="in" id="ecat">${EXP_CATS.map(c=>`<option>${c}</option>`).join('')}</select></div><div><div class="fl">Site (Cost Centre)</div><select class="in" id="esite">${siteOpts('')}</select></div></div><div class="fl">Vendor / Supplier Name</div><input class="in" id="evend" placeholder="e.g. Polycab Distributors" style="margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Supplier GSTIN (2B)</div><input class="in" id="egstin" placeholder="Optional 15-char" style="text-transform:uppercase"></div><div><div class="fl">Supplier Bill No.</div><input class="in" id="einv" placeholder="e.g. INV-102"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Taxable Amt ₹</div><input class="in" id="eamt" inputmode="decimal" placeholder="0"></div><div><div class="fl">GST Paid (ITC) ₹</div><input class="in" id="egst" inputmode="decimal" placeholder="0"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"><div><div class="fl">Date</div><input class="in" id="edate" value="${dstr(Date.now())}"></div><div><div class="fl">Note</div><input class="in" id="enote" placeholder="Optional"></div></div><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="saveExp">Save</button></div>`);
A.saveExp=()=>{const amt=nm(val('eamt'));if(!(amt>0))return toast('Enter expense amount');DB.expenses.push({id:uid(),cat:$('#ecat').value,siteId:val('esite')||'',vendor:val('evend'),gstin:val('egstin').toUpperCase(),invNo:val('einv'),amt,gst:nm(val('egst')),date:val('edate')||dstr(Date.now()),note:val('enote'),ts:Date.now()});save();closeModal();softRender();toast('Expense saved')};
A.delExp=e=>confirmBox('Delete this expense?','This cannot be undone.','Delete',()=>{DB.expenses=(DB.expenses||[]).filter(x=>x.id!==e.dataset.v);save();softRender();toast('Expense deleted')});
const itemHtml=(it,si,ii,showTax)=>`<div class="bitem" style="opacity:${+it.q>0?1:.55}"><div class="row" style="gap:6px;align-items:center"><input class="in" placeholder="Item name (type 2-3 letters…)" value="${esc(it.n)}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="n" style="height:42px;font-weight:600;flex:1"><button class="ib sm" data-a="delItem" data-v="${si}:${ii}" aria-label="Remove item">${ic('x',15)}</button></div><div id="ac_${si}_${ii}"></div><div class="bitem-grid"><div><label>Qty</label><input class="in" inputmode="decimal" value="${it.q}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="q"></div><div><label>Unit</label><select class="in" data-a="bu" data-s="${si}" data-i="${ii}">${BU.map(u=>`<option${u===it.u?' selected':''}>${u}</option>`).join('')}</select></div><div><label>Rate ₹</label><input class="in" inputmode="decimal" value="${it.r}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="r"></div></div>${showTax?`<div class="bitem-sub"><div><label>HSN / SAC</label><input class="in l" placeholder="Default" value="${esc(it.sac||'')}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="sac"></div><div><label>GST %</label><input class="in" inputmode="decimal" placeholder="Auto" value="${it.gst==null?'':it.gst}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="gst"></div><div><label>Disc ₹</label><input class="in" inputmode="decimal" placeholder="0" value="${it.disc||''}" data-a="bi" data-s="${si}" data-i="${ii}" data-f="disc"></div></div>`:''}<div class="bitem-foot"><span class="calc" id="c${si}_${ii}">${+it.q||0} ${esc(it.u||'Nos')} × ₹ ${inr(+it.r||0)}${+it.disc>0?' − ₹ '+inr(+it.disc):''}</span><span class="tot">₹ <span id="a${si}_${ii}">${inr(amt(it))}</span></span></div></div>`;
const secOpen=(b,si)=>{const v=S.f.bopen&&S.f.bopen[b.id+':'+si];return v!==undefined?v:b.secs.length<=2};
const secHtml=(b,s,si,c)=>{const open=secOpen(b,si);return `<div class="bcard"><button class="sech" data-a="togSec" data-v="${si}"><span class="sn">${String.fromCharCode(65+si%26)}) ${esc(s.n||'Untitled section')}</span><span class="sm"><b id="st${si}">₹ ${inr(c.st[si])}</b> · ${s.it.length} item${s.it.length===1?'':'s'}</span><i class="chv${open?' up':''}">${ic('chev',18)}</i></button>${open?`<div><div class="row" style="gap:8px;margin:10px 0 4px;align-items:center"><input class="in" placeholder="Section name e.g. LIVING" value="${esc(s.n)}" data-a="bs" data-s="${si}" style="font-weight:700;height:42px;flex:1"><button class="ib sm" data-a="delSec" data-v="${si}" aria-label="Delete section">${ic('trash',16)}</button></div>${s.it.length?s.it.map((it,ii)=>itemHtml(it,si,ii,b.kind==='gst'||b.kind==='po'||b.kind==='cn')).join(''):'<div class="empty-mini">No items in this section yet.</div>'}<button class="btn ghost sm" style="margin-top:10px" data-a="addItem" data-v="${si}">${ic('plus',16)} Pick from rate card</button></div>`:''}</div>`};
V.bill=q=>{if(!isOwner())return V.home();const b=billBy(q.get('id'));if(!b)return V.notfound();S.bid=b.id;
  const c=billCalc(b),k=b.kind||'',vm=vMeta(k),isV=k==='gst'||k==='po'||k==='cn';
  const hdrOpen=!!(S.f.bopen&&S.f.bopen[b.id+':hdr']),gstOpen=!!(S.f.bopen&&S.f.bopen[b.id+':gst']);
  const F=(l,fk,ph,v)=>`<div class="fl">${l}</div><input class="in" placeholder="${ph}" value="${esc(v||'')}" data-a="bf" data-k="${fk}" style="margin-bottom:10px;height:44px">`,
        num=(fk,ph,v)=>`<input class="in" inputmode="decimal" placeholder="${ph}" value="${v===''||v==null?'':v}" data-a="bfn" data-k="${fk}" style="height:42px;text-align:right">`;
  const sumRows=[['Subtotal','sTot',c.total],['Discount','sDisc',c.disc],...(isV?(b.igst?[[`I.GST (${+b.gstPct||0}%)`,'sIgst',c.igst]]:[[`CGST (${c.halfPct}%)`,'sCgst',c.cgst],[`SGST (${c.halfPct}%)`,'sSgst',c.sgst]]):[['GST','sGst',c.gst]]),...(Math.abs(c.roundOff)>=0.01?[['Round off','sRnd',c.roundOff]]:[]),['Grand total','sGrand',c.grand],...(c.tds?[[`Less: TDS (${+b.tdsPct}% u/s 194C)`,'sTds',-c.tds]]:[]),['Received','sRec',c.paid],['Balance due','sBal',c.bal]];
  const gstBrief=[b.cgstin||'B2C / No GSTIN',b.igst?'I.GST':'S.GST+C.GST',b.sac||'995461'].join(' · ');
  const flatMode=b.secs.length===1&&(b.secs[0].n==='ITEMS'||!b.secs[0].n);
  return screen({top:top(isV?vm.tag:'Quotation',{right:`${b.draft?`<button class="btn ghost sm" style="height:32px;padding:0 10px;font-size:11.5px;margin-right:6px" data-a="billFinalize">Save</button>`:''}<span class="pill" id="topTot" style="background:rgba(255,184,77,.18);color:var(--acc)">₹ ${inr(c.grand)}</span>`}),body:`
  <div class="tp-vch-bar"><span><b>${esc((isV?vm.tag:'QUOTATION').toUpperCase())}</b> · ${esc(b.invNo||'DRAFT')}</span><span>${esc(b.date||dstr(Date.now()))} · <b>Ctrl+A</b> Save</span></div>
  <div class="bcard">
    <div class="vtabs scroll">
      <button class="${k==='gst'?'on':''}" data-a="bkind" data-v="gst">Tax Invoice</button>
      <button class="${k==='qt'||!k?'on':''}" data-a="bkind" data-v="qt">Quotation</button>
      <button class="${k==='pi'?'on':''}" data-a="bkind" data-v="pi">Proforma</button>
      <button class="${k==='dc'?'on':''}" data-a="bkind" data-v="dc">Challan</button>
      <button class="${k==='po'?'on':''}" data-a="bkind" data-v="po">PO</button>
      <button class="${k==='cn'?'on':''}" data-a="bkind" data-v="cn">Credit Note</button>
      <button class="${k==='dn'?'on':''}" data-a="bkind" data-v="dn">Debit Note</button>
    </div>
    ${(k==='qt'||!k||k==='pi'||k==='dc')?(b.converted?`<div class="conv-bar done">${ic('check',16)}<span>Converted to Tax Invoice ${esc(b.converted)} (Not counted in Ledger)</span></div>`:`<button class="conv-bar" data-a="billToGst">${ic('check',16)}<span>Approved? Convert to GST Tax Invoice</span>${ic('chev',16)}</button>`):''}
    <div style="display:grid;grid-template-columns:1.45fr 1fr;gap:8px">
      <div>${F(isV?vm.noLab:'Ref / Quote No.','invNo',isV?'MKE/2026-27/001':'Optional',b.invNo)}</div>
      <div>${F(isV?vm.dtLab:'Date','date','dd-mm-yyyy',b.date)}</div>
    </div>
    <div class="fl">${k==='po'?'Vendor / Supplier Name':'Party / Client Name'} <a href="#/gstverify?g=${esc(b.cgstin||'')}" style="color:var(--acc);float:right;text-decoration:none;font-size:11px">Verify GSTIN →</a></div>
    <input class="in" placeholder="Type 2-3 letters to autofill party…" value="${esc(b.client||'')}" data-a="bf" data-k="client" style="margin-bottom:10px;height:44px;font-weight:600">
    <div id="pdrop"></div>
    ${F('Billing address','addr','Street, area, city, pincode',b.addr)}
    ${isV?`<button class="drawer-btn" data-a="togSec" data-v="gst"><span>GSTIN, Delivery, D.C. &amp; P.O.</span><span class="sm">${esc(gstBrief)}</span><i class="chv${gstOpen?' up':''}">${ic('chev',16)}</i></button>
    ${gstOpen?`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F("Party's GSTIN",'cgstin','27AYZPP1979J1Z9',b.cgstin)}</div><div>${F("Party's PAN",'cpan','Auto from GSTIN',b.cpan)}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('HSN / SAC','sac','995461',b.sac)}</div><div><div class="fl">Tax Type</div><select class="in" data-a="bigst" style="height:44px"><option value="0"${b.igst?'':' selected'}>S.GST + C.GST</option><option value="1"${b.igst?' selected':''}>I.GST (Inter-State)</option></select></div></div>
      ${F('Delivery address (optional)','deliv','Same as billing if blank',b.deliv)}
      ${k==='cn'?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('Original Invoice No.','origInv','e.g. MKE/2026-27/001',b.origInv)}</div><div>${F('Reason','reason','Rate diff / return',b.reason)}</div></div>`:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('D.C. No.','dcNo','Optional',b.dcNo)}</div><div>${F('D.C. Date','dcDate','dd/mm/yyyy',b.dcDate)}</div></div>`}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('P.O. No.','po','Optional',b.po)}</div><div>${F('P.O. Date','poDate','dd/mm/yyyy',b.poDate)}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('Place of supply','pos','Maharashtra (27)',b.pos)}</div><div>${F('Credit Days / Terms','terms','e.g. 15 Days',b.terms)}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('E-Way Bill No.','eway','12-digit EWB',b.eway)}</div><div>${F('Vehicle / LR No.','veh','MH-12-XX-0000',b.veh)}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${F('Freight / Packing ₹','freight','0',b.freight||'','decimal')}</div><div><div class="fl">Reverse Charge (RCM)</div><select class="in" data-a="brcm" style="height:44px"><option value="0"${b.rcm?'':' selected'}>No</option><option value="1"${b.rcm?' selected':''}>Yes (RCM)</option></select></div></div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 2px 4px"><span class="sub" style="font-size:12px">Rates Include GST (Tax-Inclusive)</span><button class="tg${b.taxIncl?' on':''}" data-a="btaxincl" aria-label="Tax inclusive"></button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">TDS u/s 194C</div><select class="in" data-a="btds" style="height:44px"><option value="0"${!(+b.tdsPct)?' selected':''}>None (0%)</option><option value="1"${+b.tdsPct===1?' selected':''}>1% (Prop — 194C)</option><option value="2"${+b.tdsPct===2?' selected':''}>2% (Co — 194C)</option></select></div><div><div class="fl">Site (Cost Centre)</div><select class="in" data-a="bsiteid" style="height:44px">${siteOpts(b.siteId||'')}</select></div></div>
      ${F('Voucher Narration','narr','Being electrical installation & supply as per PO…',b.narr)}
    </div>`:''}`:`<button class="drawer-btn" data-a="togSec" data-v="hdr"><span>Heading &amp; Sub-heading</span><span class="sm">${esc(b.title||'')}</span><i class="chv${hdrOpen?' up':''}">${ic('chev',16)}</i></button>
    ${hdrOpen?`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)">${F('Heading on the bill','title','e.g. Estimation for electrical wiring',b.title)}${F('Sub heading (optional)','sub','',b.sub)}</div>`:''}`}
  </div>

  <div class="bcard">
    <div class="bhead"><div class="eyebrow">Items${flatMode&&b.secs[0].it.length?' ('+b.secs[0].it.length+')':''}</div><span class="sub" style="font-size:11px">Items with quantity 0 are left out of the PDF.</span></div>
    <div class="qbar"><input class="in" id="qitem" placeholder="Search item (type 2-3 letters…)" data-a="qitem"><button class="btn" data-a="qadd">+ Custom</button></div>
    <div id="qdrop"></div>
    ${flatMode?(b.secs[0].it.length?b.secs[0].it.map((it,ii)=>itemHtml(it,0,ii,isV)).join(''):'<div class="empty-mini">Type 2–3 letters above to add from Rate Card, or tap <b>+ Custom</b>.</div>'):''}
  </div>
  ${flatMode?'':b.secs.map((s,si)=>secHtml(b,s,si,c)).join('')}
  <div class="bact-row"><button class="btn ghost sm" data-a="addSec">${ic('plus',15)} Room / Section</button><button class="btn ghost sm" data-a="deductStock">${ic('box',15)} ${b.stockDeducted?'Stock deducted':'Deduct stock'}</button></div>

  <div class="bcard">
    <div class="eyebrow" style="margin-bottom:10px">Summary</div>
    <div class="disc-row"><select class="in" data-a="bdt"><option value="pct"${b.dtype==='amt'?'':' selected'}>Percent %</option><option value="amt"${b.dtype==='amt'?' selected':''}>Amount ₹</option></select>${num('disc','Discount 0',b.disc)}</div>
    <div class="tax3"><div><div class="fl">GST %</div>${num('gstPct','18',b.gstPct)}</div><div><div class="fl">GST only on ₹</div>${num('gstBase','all',b.gstBase)}</div><div><div class="fl">Advance ₹</div>${num('adv','0',b.adv)}</div></div>
    ${sumRows.map(r=>`<div class="sum-row${r[1]==='sGrand'?' grand':''}"><span class="sub">${r[0]}</span><b id="${r[1]}">${r[1]==='sBal'?balTxt(r[2]):(r[1]==='sDisc'&&r[2]?'- ':'')+'₹ '+inr(r[2])}</b></div>`).join('')}
  </div>

  <div class="bcard"><div class="row" style="justify-content:space-between;align-items:center"><div class="eyebrow">Payments received</div><button class="btn ghost sm" style="width:auto;padding:0 14px" data-a="payAdd">${ic('plus',16)} Record payment</button></div>${(b.pay||[]).length?(b.pay||[]).map(x=>`<div class="li"><div class="t"><b>₹ ${inr(x.amt)}</b><span>${esc(x.no)} · ${esc(x.date)} · ${esc(x.mode)}${x.ref?' · '+esc(x.ref):''}</span></div><button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="payRcpt" data-v="${x.id}">Receipt</button><button class="ib sm" data-a="payDel" data-v="${x.id}" aria-label="Delete payment">${ic('trash',16)}</button></div>`).join(''):'<p class="sub" style="margin-top:8px">No payments recorded yet. Tap "Record payment" when you receive money.</p>'}</div>
  <button class="linkdel" data-a="delBill">Delete this voucher</button>`},
  `<button class="btn ghost" style="flex:.8" data-a="billText">Share text</button><button class="btn" data-a="billPdf">${ic('dl',18)} Share PDF</button>`)};
function recalc(){const b=billBy(S.bid),c=billCalc(b),set=(i,v)=>{const e=$('#'+i);if(e)e.textContent=v};b.secs.forEach((s,si)=>{s.it.forEach((it,ii)=>{set('a'+si+'_'+ii,inr(amt(it)));set('c'+si+'_'+ii,`${+it.q||0} ${it.u||'Nos'} × ₹ ${inr(+it.r||0)}${+it.disc>0?' − ₹ '+inr(+it.disc):''}`)});set('st'+si,'₹ '+inr(c.st[si]))});[['sTot',c.total],['sGst',c.gst],['sCgst',c.cgst],['sSgst',c.sgst],['sIgst',c.igst],['sGrand',c.grand],['sRec',c.paid]].forEach(r=>set(r[0],'₹ '+inr(r[1])));set('sBal',balTxt(c.bal));set('sDisc',(c.disc?'- ':'')+'₹ '+inr(c.disc));set('topTot','₹ '+inr(c.grand))}
A.bf=t=>{const b=billBy(S.bid),k=t.dataset.k;b[k]=k==='cgstin'?t.value.toUpperCase().trim():t.value;
  if(k==='client'){const q=t.value.trim().toLowerCase(),box=$('#pdrop');if(box){if(q.length>=2){const hits=partyList().filter(x=>x.name.toLowerCase().includes(q)||x.cgstin.toLowerCase().includes(q)).slice(0,5);
    box.innerHTML=hits.length?`<div class="ac-box">${hits.map(x=>`<div class="ac-it" data-a="pickParty" data-v="${esc(x.name)}"><div><b>${esc(x.name)}</b><span>${esc(x.cgstin||x.addr||'Saved party')}</span></div><span class="tag ok">Fill</span></div>`).join('')}</div>`:''}else box.innerHTML=''}}
  if(k==='cgstin'&&/^\d{2}/.test(b[k])){const sc=gstCfg().stateCode||'27',want=b[k].slice(0,2)!==sc;if(!!b.igst!==want){b.igst=want;save();softRender();return}}bsave()};
A.pickParty=e=>{const b=billBy(S.bid),pt=partyList().find(x=>x.name===e.dataset.v);if(!b||!pt)return;b.client=pt.name;if(pt.addr)b.addr=pt.addr;if(pt.deliv)b.deliv=pt.deliv;if(pt.cgstin)b.cgstin=pt.cgstin;if(pt.cpan)b.cpan=pt.cpan;if(pt.pos)b.pos=pt.pos;const sc=gstCfg().stateCode||'27';if(pt.cgstin&&/^\d{2}/.test(pt.cgstin))b.igst=pt.cgstin.slice(0,2)!==sc;save();softRender();toast('Party filled · '+pt.name)};
const acHtml=(q,act,si,ii)=>{const s=String(q||'').trim().toLowerCase();if(s.length<2)return '';const hits=itemCatalog().filter(x=>x.n.toLowerCase().includes(s)).slice(0,6);if(!hits.length)return '';
  return `<div class="ac-box">${hits.map(x=>`<div class="ac-it" data-a="${act}" data-n="${esc(x.n)}" data-u="${esc(x.u)}" data-r="${x.r}" data-sac="${esc(x.sac)}"${si!=null?` data-s="${si}" data-i="${ii}"`:''}><div><b>${esc(x.n)}</b><span>${esc(x.u)} · ₹ ${inr(x.r)}${x.stock!=null?' · Stock: '+x.stock:''}</span></div><span class="tag ok">+ Add</span></div>`).join('')}</div>`};
A.qitem=t=>{const d=$('#qdrop');if(d)d.innerHTML=acHtml(t.value,'qpick')};
A.qpick=e=>{const b=billBy(S.bid);if(!b)return;if(!b.secs.length)b.secs.push({n:'ITEMS',it:[]});const si=b.secs.length-1;b.secs[si].it.push({n:e.dataset.n,q:1,u:e.dataset.u||'Nos',r:+e.dataset.r||0,sac:e.dataset.sac||''});(S.f.bopen=S.f.bopen||{})[b.id+':'+si]=true;save();softRender();toast('Added · '+e.dataset.n)};
A.qadd=()=>{const b=billBy(S.bid),nm=(($('#qitem')||{}).value||'').trim();if(!b)return;if(!b.secs.length)b.secs.push({n:'ITEMS',it:[]});const si=b.secs.length-1;b.secs[si].it.push({n:nm,q:1,u:'Nos',r:nm?rateOf(nm):0});(S.f.bopen=S.f.bopen||{})[b.id+':'+si]=true;save();softRender()};
A.acPick=e=>{const b=billBy(S.bid),si=+e.dataset.s,ii=+e.dataset.i,it=b&&b.secs[si]&&b.secs[si].it[ii];if(!it)return;it.n=e.dataset.n;it.u=e.dataset.u||it.u;it.r=+e.dataset.r||0;if(e.dataset.sac)it.sac=e.dataset.sac;save();softRender()};
A.deductStock=()=>{const b=billBy(S.bid);if(!b)return;if(b.stockDeducted)return toast('Stock already deducted for this bill');let n=0;
  (b.secs||[]).forEach(s=>(s.it||[]).forEach(it=>{if(!(+it.q>0))return;const r=DB.rates.find(x=>x.n.toUpperCase()===String(it.n||'').toUpperCase()&&x.stock!=null&&x.stock!=='');if(r){r.stock=Math.max(0,(+r.stock||0)-(+it.q||0));n++}}));
  if(!n)return toast('No items on this bill have stock quantity set in Rate card & Inventory');b.stockDeducted=Date.now();save();softRender();toast(`Deducted stock for ${n} item${n===1?'':'s'}`)};
A.bkind=e=>{const b=billBy(S.bid),v=e.dataset.v||'';if(!b||(b.kind||'')===v)return;
  const apply=()=>{const oldK=b.kind||'';b.kind=v;if(v==='gst'||v==='qt'||v==='po'||v==='cn'||v==='dn'||v==='dc'||v==='pi'){const g=gstCfg();const oldPre=(oldK==='gst'?(g.prefix||'MKE'):(VMETA[oldK]&&VMETA[oldK].pre)||'').toUpperCase();if(!b.invNo||(oldPre&&String(b.invNo).toUpperCase().startsWith(oldPre+'/')))b.invNo=nextInvNo(v);if(!b.sac)b.sac=g.sac||'995461';if(!b.pos)b.pos=`${g.state||'Maharashtra'} (${g.stateCode||'27'})`;if(!b.gstPct)b.gstPct=18;if(!b.secs.length)b.secs.push({n:'ITEMS',it:[]})}save();softRender()};
  if(!b.draft&&billCalc(b).grand>0&&b.kind==='gst'&&v==='cn'){confirmBox('Convert to Credit Note?',`This finalised Tax Invoice (₹ ${inr(billCalc(b).grand)}) will become a Credit Note and reduce receivables. Continue?`,'Convert',apply);return}
  apply()};
A.bigst=t=>{billBy(S.bid).igst=t.value==='1';save();softRender()};
A.billToGst=()=>{const b=billBy(S.bid);if(!b)return;if(b.converted)return toast('Already converted to '+b.converted);const cp=JSON.parse(JSON.stringify(b));cp.id=uid();cp.kind='gst';cp.draft=false;cp.converted='';cp.invNo=nextInvNo('gst');cp.date=dstr(Date.now());cp.ts=Date.now();cp.pay=[];cp.adv=0;cp.stockDeducted=0;const g=gstCfg();if(!cp.sac)cp.sac=g.sac||'995461';if(!cp.pos)cp.pos=`${g.state||'Maharashtra'} (${g.stateCode||'27'})`;if(!cp.gstPct)cp.gstPct=18;b.converted=cp.invNo;DB.bills.push(cp);save();toast('Converted to GST Tax Invoice ('+cp.invNo+')');go('bill?id='+cp.id)};
A.brcm=t=>{billBy(S.bid).rcm=t.value==='1';save();softRender()};
A.btaxincl=()=>{const b=billBy(S.bid);if(!b)return;b.taxIncl=!b.taxIncl;save();softRender()};
A.btds=t=>{billBy(S.bid).tdsPct=+t.value||0;save();softRender()};
A.bsiteid=t=>{billBy(S.bid).siteId=t.value||'';save();softRender()};
A.gstSetup=()=>{const g=gstCfg();modal(`<h3>GST &amp; Bank details</h3><p>Pre-filled from your M.K. Electricals Tax Invoice. Edit anytime.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Company GSTIN</div><input class="in" id="ggstin" value="${esc(g.gstin)}"></div><div><div class="fl">Company PAN</div><input class="in" id="gpan" value="${esc(g.pan)}"></div></div><div style="display:grid;grid-template-columns:1fr 84px;gap:8px;margin-bottom:8px"><div><div class="fl">State</div><input class="in" id="gstate" value="${esc(g.state)}"></div><div><div class="fl">Code</div><input class="in" id="gcode" value="${esc(g.stateCode)}"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Default SAC / HSN</div><input class="in" id="gsac" value="${esc(g.sac)}"></div><div><div class="fl">Invoice prefix</div><input class="in" id="gpre" value="${esc(g.prefix)}"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Bank name</div><input class="in" id="gbank" value="${esc(g.bank)}"></div><div><div class="fl">Branch</div><input class="in" id="gbranch" value="${esc(g.branch)}"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Account No.</div><input class="in" id="gacc" value="${esc(g.acc)}"></div><div><div class="fl">IFSC</div><input class="in" id="gifsc" value="${esc(g.ifsc)}"></div></div><div class="fl">UPI ID (optional)</div><input class="in" id="gupi" value="${esc(g.upi)}" style="margin-bottom:8px"><div class="fl">GSTIN Verify API Key (free at gstinapi.in — optional)</div><input class="in" id="gvkey" placeholder="Paste x-api-key for 1-tap live GSTN lookup" value="${esc(g.verifyKey||'')}" style="margin-bottom:14px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="gstSave">Save</button></div>`)};
A.gstSave=()=>{const gstin=val('ggstin').toUpperCase();if(gstin&&!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin))return toast('Enter a valid 15-character GSTIN (or leave blank)');
  let c=DB.cfg.find(x=>x.id==='gst');if(!c){c={id:'gst'};DB.cfg.push(c)}
  Object.assign(c,{gstin,pan:(val('gpan')||(gstin.length>=12?gstin.slice(2,12):'')).toUpperCase(),state:val('gstate')||'Maharashtra',stateCode:val('gcode')||'27',sac:val('gsac')||'995461',prefix:(val('gpre')||'').toUpperCase(),bank:val('gbank'),branch:val('gbranch'),acc:val('gacc'),ifsc:val('gifsc').toUpperCase(),upi:val('gupi'),verifyKey:val('gvkey')});
  save();closeModal();toast('GST & bank details saved');render()};
A.bfn=t=>{billBy(S.bid)[t.dataset.k]=t.value===''?'':nm(t.value);bsave();recalc()};
A.bs=t=>{billBy(S.bid).secs[+t.dataset.s].n=t.value;bsave()};
A.bi=t=>{const si=+t.dataset.s,ii=+t.dataset.i,it=billBy(S.bid).secs[si].it[ii],f=t.dataset.f;it[f]=(f==='n'||f==='sac')?t.value:(f==='gst'&&t.value===''?'':nm(t.value));bsave();if(f==='n'){const box=$('#ac_'+si+'_'+ii);if(box)box.innerHTML=acHtml(t.value,'acPick',si,ii)}else if(f!=='sac')recalc()};
A.bu=t=>{billBy(S.bid).secs[+t.dataset.s].it[+t.dataset.i].u=t.value;bsave()};
A.addSec=()=>{const b=billBy(S.bid);b.secs.push({n:'',it:[]});(S.f.bopen=S.f.bopen||{})[b.id+':'+(b.secs.length-1)]=true;save();softRender()};
A.togSec=e=>{const b=billBy(S.bid),v=e.dataset.v,k=b.id+':'+v;(S.f.bopen=S.f.bopen||{})[k]=(v==='hdr'||v==='gst')?!S.f.bopen[k]:!secOpen(b,+v);softRender()};
A.delSec=e=>confirmBox('Delete section?','All its items will be removed.','Delete',()=>{billBy(S.bid).secs.splice(+e.dataset.v,1);save();softRender()});
A.delItem=e=>{const[si,ii]=e.dataset.v.split(':').map(Number);billBy(S.bid).secs[si].it.splice(ii,1);save();softRender()};
A.delBill=()=>confirmBox('Delete this bill?','This cannot be undone.','Delete',()=>{DB.bills=DB.bills.filter(b=>b.id!==S.bid);save();go('bills')});
const rateList=(q,act)=>DB.rates.filter(r=>!q||r.n.toLowerCase().includes(q)).sort((a,b)=>a.n.localeCompare(b.n)).map(r=>`<div class="li" data-a="${act||'pick'}" data-v="${r.id}"><div class="t"><b>${esc(r.n)}</b><span>${esc(r.u)} · ₹ ${r.r}</span></div>${ic('plus',18)}</div>`).join('')||'<p class="sub">No match</p>';
A.addItem=e=>{S.bsec=+e.dataset.v;seedRates();modal(`<h3>Add items</h3><input class="in" id="rq" placeholder="Search rate card" data-a="rq" style="margin-bottom:10px"><div id="rl" style="max-height:46vh;overflow:auto">${rateList('')}</div><div class="row" style="margin-top:10px"><button class="btn ghost" data-a="pickCustom">Custom item</button><button class="btn" data-a="pickDone">Done</button></div>`)};
A.rq=t=>{const l=$('#rl');if(l)l.innerHTML=rateList(t.value.toLowerCase())};
A.pick=e=>{const r=DB.rates.find(x=>x.id===e.dataset.v);billBy(S.bid).secs[S.bsec].it.push({n:r.n,q:1,u:r.u,r:r.r});save();toast('Added · '+r.n)};
A.pickCustom=()=>{billBy(S.bid).secs[S.bsec].it.push({n:'',q:1,u:'Nos',r:0});save();closeModal();softRender()};
A.pickDone=()=>{closeModal();softRender()};
const balTxt=v=>v<0?'₹ '+inr(-v)+' extra':'₹ '+inr(v);
A.bdt=t=>{billBy(S.bid).dtype=t.value;bsave();recalc()};
const nextRcpt=()=>'R-'+String(1+Math.max(0,...DB.bills.flatMap(b=>(b.pay||[]).map(p=>parseInt(String(p.no).replace(/\D/g,''))||0)))).padStart(4,'0');
A.payAdd=()=>{const c=billCalc(billBy(S.bid));modal(`<h3>Record payment</h3><div class="fl">Amount received ₹</div><input class="in" id="pamt" inputmode="decimal" placeholder="${c.bal>0?c.bal:''}" style="margin-bottom:10px"><div class="fl">Date</div><input class="in" id="pdate" value="${dstr(Date.now())}" style="margin-bottom:10px"><div class="fl">Paid by</div><select class="in" id="pmode" style="margin-bottom:10px"><option>Cash</option><option>UPI</option><option>Cheque</option><option>Bank transfer</option><option>Other</option></select><div class="fl">Reference / cheque no. (optional)</div><input class="in" id="pref" style="margin-bottom:14px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="paySave">Save</button></div>`)};
const dupInvNo=b=>{const no=String(b&&b.invNo||'').trim().toUpperCase();if(!no||!b.kind)return null;return DB.bills.find(x=>x.id!==b.id&&!x.draft&&(x.kind||'')===b.kind&&String(x.invNo||'').trim().toUpperCase()===no)||null};
A.billFinalize=()=>{const b=billBy(S.bid);if(!b)return;const d=dupInvNo(b);if(d)return toast(`Duplicate ${vMeta(b.kind).noLab} ${b.invNo} (already used for ${d.client||'another bill'})`);b.draft=false;save();softRender();toast('Saved to Invoices')};
A.paySave=()=>{const b=billBy(S.bid),amt=nm(val('pamt'));if(!(amt>0))return toast('Enter the amount received');const p={id:uid(),no:nextRcpt(),date:val('pdate')||dstr(Date.now()),amt,mode:$('#pmode').value,ref:val('pref')};(b.pay=b.pay||[]).push(p);b.draft=false;save();closeModal();softRender();toast('Payment saved · '+p.no)};
A.payDel=e=>confirmBox('Delete this payment?','The balance will go back up. This cannot be undone.','Delete',()=>{const b=billBy(S.bid);b.pay=(b.pay||[]).filter(x=>x.id!==e.dataset.v);save();softRender()});
A.payRcpt=e=>{const b=billBy(S.bid),i=(b.pay||[]).findIndex(x=>x.id===e.dataset.v);if(i<0)return;const p=b.pay[i],c=billCalc(b),upto=c.adv+b.pay.slice(0,i+1).reduce((a,x)=>a+(+x.amt||0),0);
  sharePdf(pdfReceipt({no:p.no,date:p.date,client:b.client,addr:b.addr,amt:p.amt,words:'Rupees '+inrWords(p.amt)+' Only',mode:p.mode,ref:p.ref,billTitle:b.title,billDate:b.date,grand:c.grand,received:upto,balance:c.grand-upto}),'docs','Receipt-'+p.no,'Receipt '+p.no+' — '+b.client,`M.K. Electricals — receipt ${p.no} for ₹ ${inr(p.amt)} from ${b.client}`)};
A.billText=()=>{const rawB=billBy(S.bid);if(rawB&&rawB.draft){rawB.draft=false;save()}const b=printable(rawB),c=billCalc(b),isG=b.kind==='gst',g=gstCfg();
  const hdr=isG?`M.K. ELECTRICALS${g.gstin?' · GSTIN '+g.gstin:''}\nTAX INVOICE ${b.invNo||''} for ${b.client||''} (${b.date||''})${b.cgstin?'\nClient GSTIN: '+b.cgstin:''}${b.sac?' · SAC: '+b.sac:''}`:`M.K. ELECTRICALS\nBill for ${b.client||''} (${b.date||''})`;
  const tax=+b.gstPct?(isG?(b.igst?`\nIGST (${b.gstPct}%): ₹ ${inr(c.igst)}`:`\nCGST (${c.halfPct}%): ₹ ${inr(c.cgst)}\nSGST (${c.halfPct}%): ₹ ${inr(c.sgst)}`):`\n${b.gstPct}% GST: ₹ ${inr(c.gst)}`)+`\n${isG?'GRAND TOTAL':'G TOTAL'}: ₹ ${inr(c.grand)}`:'';
  shareText((isG?'Tax Invoice ':'Bill — ')+(b.client||''),hdr+`\n\n`+b.secs.map((s,i)=>`${String.fromCharCode(65+i%26)}) ${s.n}: ₹ ${inr(c.st[i])}`).join('\n')+`\n\nTOTAL: ₹ ${inr(c.total)}`+(c.disc?`\nDISCOUNT${b.dtype==='amt'?'':' ('+(+b.disc)+'%)'}: - ₹ ${inr(c.disc)}\nNET AMOUNT: ₹ ${inr(c.net)}`:'')+tax+(c.adv?`\nADVANCE: ₹ ${inr(c.adv)}`:'')+(c.rec?`\nRECEIVED: ₹ ${inr(c.rec)}`:'')+(c.paid?(c.bal<0?`\nEXCESS RECEIVED: ₹ ${inr(-c.bal)}`:`\nBALANCE: ₹ ${inr(c.bal)}`):''))};

const pdfUrl=()=>((DB.cfg||[]).find(c=>c.id==='pdf')||{}).url||'';
const b64=u8=>{let t='';for(let i=0;i<u8.length;i+=8192)t+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(t)};
async function driveCall(body,url){const r=await fetch(url||pdfUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token:await tok()},body))});
  let j;try{j=JSON.parse(await r.text())}catch(e){const x=new Error('The Google script did not answer correctly. Check the web address in Profile → PDF sharing.');x.kind='drive';throw x}
  if(j.error){const x=new Error(j.error==='unauthorized'?'The Google script did not accept your sign-in. Check Profile → PDF sharing.':'Google script: '+j.error);x.kind='drive';throw x}return j}
async function sharePdf(bytes,prefix,label,title,text){if(nat('sharePdf')){try{Android.sharePdf(String(label).replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)+'-'+dstr(Date.now())+'.pdf',b64(bytes),title,text);return}catch(e){}}if(!cOn())return toast('Go online first (Profile → Go online) to share PDFs');if(S.busy2)return;S.busy2=1;toast('Creating PDF…');
  try{let link;const nm=String(label).replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'document';
    if(pdfUrl()){link=(await driveCall({name:nm+'-'+dstr(Date.now())+'.pdf',data:b64(bytes)})).url}
    else{const name=`${prefix}/${CS.uid}/${nm}-${Date.now()}.pdf`;
      const r=await fetch(`https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o?name=${encodeURIComponent(name)}`,{method:'POST',headers:{'Authorization':'Firebase '+await tok(),'Content-Type':'application/pdf'},body:bytes});
      const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error((j.error&&(j.error.message||j.error))||'HTTP '+r.status);e.status=r.status;throw e}
      link=`https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(name)}?alt=media&token=${j.downloadTokens}`}
    shareText(title,`${text}\nOpen PDF: ${link}`)}
  catch(e){const m=e.kind==='drive'?esc(e.message):e.status?'Firebase Storage is not ready ('+esc(e.message)+'). Easiest fix: Profile → PDF sharing → connect Google Drive (free).':'No internet. Connect and try again.';modal(`<h3>PDF could not be shared</h3><p>${m}</p><button class="btn" data-a="closeModal">OK</button>`)}
  finally{S.busy2=0}}
A.pdfSetup=()=>modal(`<h3>PDF sharing</h3><p>Paste the web app address of your Google script (it ends in /exec). PDFs are then saved in your Google Drive and shared as a link.</p><input class="in" id="purl" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(pdfUrl())}" style="margin-bottom:14px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="pdfSave">Save &amp; test</button></div>`);
A.pdfSave=async()=>{const u=(($('#purl')||{}).value||'').trim();if(!/^https:\/\/script\.google\.com\/(a\/[^/]+\/)?macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u))return toast('That is not the web app address (it must end in /exec)');if(!cOn())return toast('Go online first (Profile → Go online)');toast('Testing…');
  try{await driveCall({action:'ping'},u);let c=DB.cfg.find(x=>x.id==='pdf');if(!c){c={id:'pdf',url:''};DB.cfg.push(c)}c.url=u;save();closeModal();toast('Google Drive connected');render()}
  catch(e){modal(`<h3>Could not connect</h3><p>${e.kind==='drive'?esc(e.message):'The address could not be reached. Check your internet and that the script is deployed for "Anyone".'}</p><button class="btn" data-a="pdfSetup">Try again</button>`)}};
A.billPdf=()=>{const b=billBy(S.bid);if(!b.client)return toast('Enter the client name first');if(b.draft){b.draft=false;save()}const k=b.kind||'',vm=vMeta(k),isV=k==='gst'||k==='po'||k==='cn',pf=k==='po'?'PO-':k==='cn'?'CreditNote-':'TaxInvoice-',lbl=isV?(pf+(b.invNo||b.client)):b.client,ttl=(isV?vm.tag+' '+(b.invNo||'')+' — ':'Bill — ')+b.client,msg=isV?`M.K. Electricals — ${vm.tag} ${b.invNo||''} for ${b.client}\nGrand Total ₹ ${inr(billCalc(b).grand)}`:`M.K. Electricals — bill for ${b.client}\nTotal ₹ ${inr(billCalc(b).grand)}`;sharePdf(pdfBill(b),'bills',lbl,ttl,msg)};
A.boqPdf=()=>{const sid=S.f.bsite||me().siteId||DB.sites[0].id,L=DB.surveys.filter(x=>x.siteId===sid);if(!L.length)return toast('No rooms surveyed yet');closeModal();sharePdf(pdfSurvey({site:sName(sid),date:dstr(Date.now()),rows:L}),'docs','BOQ-'+sName(sid),'BOQ — '+sName(sid),'M.K. Electricals — BOQ / site survey, '+sName(sid))};
A.reportPdf=()=>{const r=S.tab.rp||'week',d=reportData(r),lab={today:'Today',week:'Last 7 days',month:'Last 30 days'}[r]||r;
  const rows=d.att.slice().sort((x,y)=>x.in-y.in).map(a=>[dstr(a.in),uName(a.uid),sName(a.siteId),fTime(a.in),a.out?fTime(a.out):'—',a.out?((a.out-a.in)/36e5).toFixed(2):'',a.far?'Outside':a.ver===false?'Unverified':a.ver?'Verified':'']);
  closeModal();sharePdf(pdfReport({title:'ATTENDANCE & ACTIVITY REPORT',period:`${lab} · from ${dstr(d.start)}`,date:dstr(Date.now()),kpis:[['Attendance rate',d.rate==null?'n/a':d.rate+'%'],['Tasks done',d.done],['Materials issued',d.mats],['Tools out',d.tools],['Hours worked',fDur(d.hrs)]],rows}),'docs','Report-'+r,'MK Electricals report — '+lab,'M.K. Electricals — attendance & activity report ('+lab+')')};
A.idPdf=e=>{const u=userBy(e.dataset.v);if(!u)return;const s=siteBy(u.siteId),valid=new Date((u.joined||Date.now())+365*864e5).toLocaleDateString('en-GB',{month:'short',year:'numeric'});
  sharePdf(pdfIdCard({name:u.name,role:u.title||(u.role==='owner'?'Owner':'Staff'),id:u.id,site:s?s.name:'—',seal:idVerifyCode(u),phone:u.phone||'',blood:u.blood||'',joined:dstr(u.joined||Date.now()),valid,photo:jpgInfo(u.photo),qr:qrMatrix(idQrPayload(u))}),'docs','ID-'+u.id,'MK Electricals ID — '+u.name,`M.K. Electricals — staff ID card for ${u.name} (${u.id})`)};
A.idShare=e=>{const u=userBy(e.dataset.v);if(!u)return;const oa=openAtt(u.id),s=siteBy((oa&&oa.siteId)||u.siteId);shareText('M.K. Electricals ID — '+u.name,`M.K. ELECTRICALS — STAFF GATE PASS\nName: ${u.name} (${u.id})\nRole: ${u.title||'Staff'}${u.phone?'\nPhone: '+u.phone:''}${u.blood?'\nBlood Group: '+u.blood:''}\nSite: ${s?s.name:'—'}\nStatus: ${oa?'ON DUTY since '+fTime(oa.in):'Active Staff'}\nVerify with M.K. Electricals: +91 9822535401`)};
const rateRows=q=>{const f=S.tab.rf||'all';return DB.rates.filter(r=>(!q||r.n.toLowerCase().includes(q))&&(f==='all'||(f==='stock'?r.stock!=null&&r.stock!=='':(r.stock!=null&&r.stock!==''&&+r.stock<=(+r.min||5))))).map(r=>`<div class="card" style="padding:10px"><div class="row" style="gap:6px"><input class="in" value="${esc(r.n)}" placeholder="Item name" data-a="rf" data-v="${r.id}" data-f="n" style="flex:1;height:40px"><button class="ib" data-a="delRate" data-v="${r.id}" style="width:36px;height:36px">${ic('trash',16)}</button></div><div style="display:grid;grid-template-columns:82px 1fr 78px 78px;gap:6px;margin-top:6px"><select class="in" data-a="ru" data-v="${r.id}" style="height:38px">${BU.map(u=>`<option${u===r.u?' selected':''}>${u}</option>`).join('')}</select><input class="in" inputmode="decimal" placeholder="Rate ₹" value="${r.r}" data-a="rf" data-v="${r.id}" data-f="r" style="height:38px;text-align:right"><input class="in" inputmode="decimal" placeholder="Stock" value="${r.stock==null?'':r.stock}" data-a="rf" data-v="${r.id}" data-f="stock" style="height:38px;text-align:right"><input class="in" placeholder="HSN/SAC" value="${esc(r.sac||'')}" data-a="rf" data-v="${r.id}" data-f="sac" style="height:38px"></div></div>`).join('')};
V.rates=()=>{if(!isOwner())return V.home();seedRates();return screen({top:top('Rate card & Inventory',{right:`<button class="btn ghost sm" style="height:34px;padding:0 10px;font-size:11.5px" data-a="clientRlModal">Client Rate List</button>`}),body:`<input class="in" id="rsq" data-a="rsq" placeholder="Search item" style="margin-bottom:8px">`+chips('rf',[['all','All'],['stock','Tracked Stock'],['low','Low Stock']],'all')+`<p class="sub" style="margin-bottom:10px">Tap <b>Client Rate List</b> above to generate your 73-item editable PDF with Client Name, Address &amp; Date.</p><div id="rrows">${rateRows('')}</div>`},`<button class="btn ghost" style="flex:.7" data-a="ratesPdf">${ic('dl',18)} PDF</button><button class="btn" data-a="addRate">${ic('plus',20)} Add item</button>`,navBar('home'))};
A.clientRlModal=()=>{const rl=clientRlCfg();modal(`<h3>Send Client Rate List (${rl.items.length} items)</h3><p>Enter client details to generate your standard 2-page M.K. Electricals Rate List PDF.</p><div class="fl">Client / Site Name</div><input class="in" id="crl_c" placeholder="e.g. Office," style="margin-bottom:8px"><div class="fl">Client Address</div><textarea class="in" id="crl_a" placeholder="e.g. ShivajiNagar Pune" style="height:68px;margin-bottom:8px"></textarea><div class="fl">Date</div><input class="in" id="crl_d" value="${dstr(Date.now())}" style="margin-bottom:12px"><div class="row" style="gap:8px"><button class="btn ghost" data-a="editClientRl">Edit Rates</button><button class="btn" data-a="genClientRlPdf">Generate PDF</button></div>`)};
A.genClientRlPdf=()=>{const cl=val('crl_c'),ad=val('crl_a'),dt=val('crl_d')||dstr(Date.now());if(!cl)return toast('Enter client or site name');const rl=clientRlCfg();closeModal();
  sharePdf(pdfClientRateList({client:cl,addr:ad,date:dt,title:rl.title,sub:rl.sub,items:rl.items,notes:rl.notes}),'docs','RateList-'+cl,'Rate List — '+cl,`M.K. Electricals — Rate List for ${cl} (${dt})`)};
A.editClientRl=()=>{const rl=clientRlCfg();modal(`<h3>Edit Rate List &amp; Terms</h3><p>Edit any item rate or customise the Terms &amp; Conditions below, then Save.</p><div style="max-height:42vh;overflow:auto;margin-bottom:10px">${rl.items.map((it,i)=>`<div style="display:flex;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid var(--line)"><span style="font-size:11px;color:var(--mut);width:22px">${i+1}.</span><input class="in" id="rln_${i}" value="${esc(it.n)}" style="flex:1;height:36px;font-size:12px;padding:0 8px"><input class="in" id="rlr_${i}" inputmode="decimal" value="${it.r}" style="width:68px;height:36px;font-size:12.5px;text-align:right;padding:0 6px"></div>`).join('')}</div><div class="fl">Terms &amp; Conditions (1 point per line)</div><textarea class="in" id="rl_notes" style="height:108px;font-size:11.5px;margin-bottom:10px">${esc(rl.notes.join('\n'))}</textarea><div class="row"><button class="btn ghost" data-a="clientRlModal">Back</button><button class="btn" data-a="saveClientRl">Save Changes</button></div>`)};
A.saveClientRl=()=>{const rl=clientRlCfg(),items=[];rl.items.forEach((it,i)=>{const n=val('rln_'+i),r=nm(val('rlr_'+i));if(n)items.push({n,r})});
  const nt=val('rl_notes');const notes=nt?nt.split(/\r?\n/).map(s=>s.trim()).filter(Boolean):rl.notes;
  let c=DB.cfg.find(x=>x.id==='ratelist');if(!c){c={id:'ratelist'};DB.cfg.push(c)}c.items=items;c.title=rl.title;c.sub=rl.sub;c.notes=notes;save();toast('Rate list & terms updated ('+items.length+' items)');A.clientRlModal()};
A.rsq=t=>{const e=$('#rrows');if(e)e.innerHTML=rateRows(t.value.toLowerCase())};
A.rf=t=>{const r=DB.rates.find(x=>x.id===t.dataset.v);if(r){const f=t.dataset.f;r[f]=(f==='n'||f==='sac')?t.value:(t.value===''?'':nm(t.value));bsave()}};
A.ru=t=>{const r=DB.rates.find(x=>x.id===t.dataset.v);if(r){r.u=t.value;bsave()}};
A.ratesPdf=()=>{const rows=DB.rates.filter(r=>String(r.n||'').trim()).slice().sort((a,b)=>a.n.localeCompare(b.n)).map((r,i)=>[i+1,r.n,r.u,inr(r.r)]);if(!rows.length)return toast('No rates yet');sharePdf(pdfRateCard({date:dstr(Date.now()),rows}),'docs','Rate-card','Rate card','M.K. Electricals — rate card ('+rows.length+' items)')};
A.addRate=()=>{DB.rates.unshift({id:uid(),n:'',u:'Nos',r:0});save();render()};
A.delRate=e=>{DB.rates=DB.rates.filter(r=>r.id!==e.dataset.v);save();const x=$('#rrows');if(x)x.innerHTML=rateRows(($('#rsq')||{value:''}).value.toLowerCase())};
const rxHtml=(it,i)=>`<div class="card" style="padding:10px"><div class="row" style="gap:6px"><input class="in" placeholder="Item name" value="${esc(it.n)}" data-a="rxn" data-i="${i}" style="flex:1;height:40px"><button class="ib" data-a="rxdel" data-v="${i}" style="width:36px;height:36px">${ic('x',16)}</button></div><div style="display:grid;grid-template-columns:1fr 90px;gap:6px;margin-top:6px"><input class="in" inputmode="decimal" placeholder="Qty" value="${it.q||''}" data-a="rxq" data-i="${i}" style="height:38px;text-align:right"><select class="in" data-a="rxu" data-i="${i}" style="height:38px">${BU.map(u=>`<option${u===it.u?' selected':''}>${u}</option>`).join('')}</select></div></div>`;
A.rxn=t=>{S.f.rx[+t.dataset.i].n=t.value};A.rxq=t=>{S.f.rx[+t.dataset.i].q=nm(t.value)};A.rxu=t=>{S.f.rx[+t.dataset.i].u=t.value};
A.rxdel=e=>{S.f.rx.splice(+e.dataset.v,1);softRender()};
A.rxAdd=()=>{seedRates();modal(`<h3>Add item</h3><input class="in" id="rq2" placeholder="Search" data-a="rq2" style="margin-bottom:10px"><div id="rl2" style="max-height:46vh;overflow:auto">${rateList('','rxPick')}</div><div class="row" style="margin-top:10px"><button class="btn ghost" data-a="rxCustom">Custom item</button><button class="btn" data-a="rxDone">Done</button></div>`)};
A.rq2=t=>{const l=$('#rl2');if(l)l.innerHTML=rateList(t.value.toLowerCase(),'rxPick')};
A.rxPick=e=>{const r=DB.rates.find(x=>x.id===e.dataset.v);S.f.rx.push({n:r.n,q:1,u:r.u});toast('Added · '+r.n)};
A.rxCustom=()=>{S.f.rx.push({n:'',q:1,u:'Nos'});closeModal();softRender()};
A.rxDone=()=>{closeModal();softRender()};
A.rxStep=(e,ev,mult)=>{const n=e.dataset.n,u=e.dataset.u||'Nos',d=(+e.dataset.d||0)*(mult||1);const rx=S.f.rx||(S.f.rx=[]);let it=rx.find(x=>String(x.n||'').toUpperCase()===n.toUpperCase());
  if(!it&&d>0){it={n,q:0,u};rx.push(it)}
  let q=0;if(it){it.q=Math.max(0,(+it.q||0)+d);q=it.q;if(it.q===0){const idx=rx.indexOf(it);if(idx>=0)rx.splice(idx,1)}}
  const row=e.closest&&e.closest('.cnt-sm');const sp=row&&row.querySelector&&row.querySelector('.cnt-val');
  if(sp){sp.textContent=q;if(row.classList)row.classList.toggle('active',q>0);if(sp.classList&&!mult){sp.classList.remove('pop');void sp.offsetWidth;sp.classList.add('pop')}
    const rt=$('#rtot');if(rt){const ns=rx.filter(x=>boqCat(x.n,x.u)==='pts').reduce((a,x)=>a+(+x.q||0),0);rt.textContent=Object.values(S.f.rc||{}).reduce((a,b)=>a+b,0)+ns}}
  else softRender()};
A.cntDirect=e=>{const k=e.dataset.v,cur=(S.f.rc&&S.f.rc[k])||0;modal(`<h3>Enter Quantity</h3><input class="in" id="dqv" type="number" inputmode="numeric" value="${cur}" style="font-size:20px;text-align:center;margin-bottom:12px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="applyCntDirect" data-v="${esc(k)}">Set Qty</button></div>`)};
A.applyCntDirect=e=>{const k=e.dataset.v,q=Math.max(0,parseInt(val('dqv'))||0);S.f.rc[k]=q;closeModal();softRender()};
A.rxDirect=e=>{const n=e.dataset.n,u=e.dataset.u||'Nos';const it=(S.f.rx||[]).find(x=>String(x.n||'').toUpperCase()===n.toUpperCase());
  modal(`<h3>${esc(n)}</h3><p>Enter exact quantity (${esc(u)}):</p><input class="in" id="dqv" type="number" inputmode="decimal" value="${it?it.q:0}" style="font-size:20px;text-align:center;margin-bottom:12px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="applyRxDirect" data-n="${esc(n)}" data-u="${esc(u)}">Set Qty</button></div>`)};
A.applyRxDirect=e=>{const n=e.dataset.n,u=e.dataset.u||'Nos',q=Math.max(0,nm(val('dqv')));const rx=S.f.rx||(S.f.rx=[]);let it=rx.find(x=>String(x.n||'').toUpperCase()===n.toUpperCase());
  if(q>0){if(!it)rx.push({n,q,u});else it.q=q}else if(it){rx.splice(rx.indexOf(it),1)}closeModal();softRender()};
A.rxSet=t=>{const n=t.dataset.n,u=t.dataset.u||'Rft',q=Math.max(0,nm(t.value));const rx=S.f.rx||(S.f.rx=[]);let it=rx.find(x=>String(x.n||'').toUpperCase()===n.toUpperCase());
  if(q>0){if(!it)rx.push({n,q,u});else it.q=q}else if(it){const idx=rx.indexOf(it);if(idx>=0)rx.splice(idx,1)}};
/* ---------- staff: edit / delete ---------- */
A.saveEmpEdit=e=>{const u=userBy(e.dataset.v),n=val('en'),r=$('#er').value;if(!u)return;if(!n||!r)return toast('Enter full name and role');
  u.name=n;u.title=r;u.phone=val('ep');u.blood=val('ebl');u.emg=val('eem');u.siteId=$('#es').value;const j=$('#ej').value;if(j)u.joined=new Date(j).getTime();if(S.f.ephoto!==undefined)u.photo=S.f.ephoto;S.f.eedit=null;save();toast('Changes saved');go('staff')};
A.delEmp=e=>{const u=userBy(e.dataset.v);if(!u||u.role==='owner'||u.id===DB.sess)return;confirmBox('Delete '+u.name+'?','They lose access and disappear from Staff. Their past attendance stays in reports.','Delete',()=>{u.removed=true;u.removedAt=Date.now();const o=openAtt(u.id);if(o){o.out=srvNow()}S.f.eedit=null;save();if(cOn()&&u.uid)dbDel('members/'+u.uid).catch(()=>{});toast(u.name+' deleted');go('staff')})};

/* --- v8.0 Smart Material Autocomplete, WhatsApp Payment Reminder & Worker Hazri/Kharchi Payroll --- */
A.matAc=t=>{const q=String(t.value||'').trim().toLowerCase(),el=$('#matDrop');if(!el)return;
  if(q.length<1){el.innerHTML='';return}
  const hits=matCatalog().filter(a=>a[0].toLowerCase().includes(q)).slice(0,6);
  el.innerHTML=hits.length?`<div class="ac-list">${hits.map(a=>`<button type="button" class="ac-it" data-a="matPick" data-n="${esc(a[0])}" data-u="${esc(a[1])}"><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button>`).join('')}</div>`:''};
A.matPick=e=>{const n=$('#mn'),u=$('#mu'),d=$('#matDrop');if(n)n.value=e.dataset.n;if(u&&e.dataset.u){for(const o of u.options){if(o.value===e.dataset.u){u.value=e.dataset.u;break}}}if(d)d.innerHTML=''};

A.payRemind=e=>{const d=ledgerData(e.dataset.v),g=gstCfg();if(!d||d.bal<=0)return toast('No pending balance for this party');
  const upiLink=g.upi?`\nPay via UPI: upi://pay?pa=${encodeURIComponent(g.upi)}&pn=${encodeURIComponent(g.coName||'M.K. Electricals')}&am=${Math.round(d.bal)}&cu=INR`:'';
  const msg=`Dear ${d.pt.name},\n\nGentle payment reminder from *M.K. ELECTRICALS* (Pune).\n\nPending Balance: *₹ ${inr(d.bal)}*\nTotal Billed: ₹ ${inr(d.dr)} | Received: ₹ ${inr(d.cr)}\n\nBank Details:\n${g.bank||'STATE BANK OF INDIA'} · A/C: ${g.acc||'30256163903'} · IFSC: ${g.ifsc||'SBIN0005413'}${upiLink}\n\nThank you for your prompt settlement.\n— M.K. Electricals (+91 9822535401)`;
  shareText('Payment Reminder — '+d.pt.name,msg)};

const payCfg=()=>{let c=(DB.cfg||[]).find(x=>x.id==='payroll');if(!c){c={id:'payroll',wages:{},adv:[]};DB.cfg.push(c)}if(!c.wages)c.wages={};if(!c.adv)c.adv=[];return c};
function calcPayrollMonth(ym){
  const pc=payCfg(),list=emps();
  return list.map(u=>{
    const atts=DB.att.filter(a=>a.uid===u.id&&dkey(a.in).startsWith(ym));
    const days=new Set(atts.map(a=>dkey(a.in))).size;
    const hrs=atts.reduce((s,a)=>s+(a.out?Math.max(0,a.out-a.in):0),0)/36e5;
    const wage=+(pc.wages[u.id]||700);
    const gross=Math.round(days*wage);
    const advs=(pc.adv||[]).filter(x=>x.uid===u.id&&String(x.ym||'')===ym);
    const advTot=advs.reduce((s,x)=>s+(+x.amt||0),0);
    return {u,days,hrs,wage,gross,advTot,advs,net:gross-advTot};
  });
}
function pdfSalarySlip(o){const g=gstCfg(),NAV=[.06,.09,.16],LT=[.95,.97,1],WHT=[1,1,1];
  return pdfMake('SALARY SLIP · '+o.name.toUpperCase(),c=>{const{T,R,L,F,ML,MR,PW,CW,RED,BLK,GRY}=c;
  c.blank();c.noFoot=0;F(0,0,PW,78,NAV);
  T(ML,28,g.coName||'M.K. ELECTRICALS','B',17,WHT);
  T(ML,42,c.fit(CO.addr,320,'H',7.5),'H',7.5,[.85,.91,.99]);
  T(ML,54,'GSTIN: '+(g.gstin||'27AYCPS8856Q1Z9')+'  |  Ph: +91 9822535401','H',7.5,[.85,.91,.99]);
  T(PW-MR,28,'SALARY / HAZRI SLIP','B',12,[1,.88,.55],'r');
  T(PW-MR,44,'Month: '+o.ym,'B',9.5,WHT,'r');
  T(PW-MR,58,'Date: '+o.date,'H',8,[.85,.91,.99],'r');
  c.y=96;
  F(ML,c.y,CW,44,LT);R(ML,c.y,CW,44,.6);
  T(ML+10,c.y+16,'EMPLOYEE: '+o.name.toUpperCase(),'B',10.5,BLK);
  T(ML+10,c.y+31,'ID: '+o.id+'   |   Designation: '+(o.role||'Technician'),'H',8.5,GRY);
  T(PW-MR-10,c.y+16,'DAYS WORKED: '+o.days,'B',10,NAV,'r');
  T(PW-MR-10,c.y+31,'TOTAL HOURS: '+o.hrs.toFixed(1)+' hrs','H',8.5,GRY,'r');
  c.y+=58;
  c.table([{al:'l'},{w:110,al:'r'}],['PARTICULARS','AMOUNT (₹)'],[
    [`Daily Hazri (${o.days} days × ₹ ${inr(o.wage)} / day)`,'₹ '+inr(o.gross)],
    ['Less: Cash Advances / Kharchi Paid','- ₹ '+inr(o.advTot)],
    {cells:['NET SALARY PAYABLE','₹ '+inr(o.net)],bold:1}
  ]);
  if(o.advs&&o.advs.length){c.y+=14;T(ML+4,c.y+8,'KHARCHI / ADVANCE BREAKUP','B',9,RED);c.y+=14;
    c.table([{w:80,al:'l'},{al:'l'},{w:90,al:'r'}],['DATE','NOTE','AMOUNT ₹'],o.advs.map(a=>[a.date||'',a.note||'Advance','₹ '+inr(a.amt)]))}
  c.y+=36;L(ML+4,c.y+24,ML+165,c.y+24,.5,BLK);T(ML+4,c.y+36,'Employee Signature','B',8,GRY);
  L(PW-MR-165,c.y+24,PW-MR-4,c.y+24,.5,BLK);T(PW-MR-4,c.y+36,'For M.K. ELECTRICALS','B',8,BLK,'r')})}
V.payroll=()=>{if(!isOwner())return V.home();const ym=S.f.pym||today().slice(0,7);const rows=calcPayrollMonth(ym);
  const totGross=rows.reduce((a,r)=>a+r.gross,0),totAdv=rows.reduce((a,r)=>a+r.advTot,0),totNet=rows.reduce((a,r)=>a+r.net,0);
  return screen({top:top('Payroll & Hazri'),body:`
  <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px">
    <div><div class="eyebrow">Payroll Month</div><div class="sub">Auto-calculated from attendance</div></div>
    <input class="in" type="month" value="${esc(ym)}" data-a="payMonth" style="width:155px;height:40px">
  </div>
  <div class="boq-sum-grid" style="margin-bottom:12px">
    <div class="boq-kpi"><b>₹ ${inr(totGross)}</b><span>Gross Wages</span></div>
    <div class="boq-kpi"><b style="color:#D97706">₹ ${inr(totAdv)}</b><span>Kharchi Paid</span></div>
    <div class="boq-kpi"><b style="color:#059669">₹ ${inr(totNet)}</b><span>Net Payable</span></div>
  </div>
  ${rows.length?rows.map(r=>`<div class="card" style="padding:12px 14px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
      <div><b style="font-size:15px">${esc(r.u.name)}</b><div class="sub">${esc(r.u.title||'Staff')} · ${r.days} day${r.days===1?'':'s'} (${r.hrs.toFixed(1)} hrs)</div></div>
      <div style="text-align:right"><b style="font-size:16px;color:${r.net>=0?'#059669':'#DC2626'}">₹ ${inr(r.net)}</b><div class="sub" style="font-size:11px">Net due</div></div>
    </div>
    <div class="row" style="gap:8px;align-items:center;margin-bottom:8px">
      <span class="sub" style="font-size:12px">Daily Wage ₹</span>
      <input class="in" inputmode="numeric" value="${r.wage}" data-a="setWage" data-v="${r.u.id}" style="width:86px;height:34px;text-align:right">
      <span class="sub" style="font-size:11.5px;margin-left:auto">Kharchi: ₹ ${inr(r.advTot)}</span>
    </div>
    <div class="row" style="gap:6px">
      <button class="btn ghost sm" style="flex:1" data-a="addKharchi" data-v="${r.u.id}">+ Kharchi / Adv</button>
      <button class="btn sm" style="flex:1" data-a="salaryPdf" data-v="${r.u.id}">${ic('dl',15)} Salary Slip</button>
    </div>
  </div>`).join(''):empty('users','No staff yet','Add employees in Staff to track monthly Hazri & payroll.')}`})};
A.payMonth=t=>{S.f.pym=t.value||today().slice(0,7);render()};
A.setWage=t=>{const pc=payCfg();pc.wages[t.dataset.v]=Math.max(0,nm(t.value));bsave()};
A.addKharchi=e=>{const u=userBy(e.dataset.v);if(!u)return;modal(`<h3>Record Kharchi / Advance</h3><p>${esc(u.name)} (${esc(S.f.pym||today().slice(0,7))})</p><div class="fl">Amount ₹</div><input class="in" id="kh_amt" inputmode="decimal" placeholder="e.g. 500" style="margin-bottom:8px"><div class="fl">Note (optional)</div><input class="in" id="kh_note" placeholder="e.g. Site cash advance" style="margin-bottom:14px"><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="saveKharchi" data-v="${u.id}">Save Advance</button></div>`)};
A.saveKharchi=e=>{const amt=nm(val('kh_amt'));if(!(amt>0))return toast('Enter a valid amount');const ym=S.f.pym||today().slice(0,7);const pc=payCfg();pc.adv.push({id:uid(),uid:e.dataset.v,ym,amt,note:val('kh_note')||'Advance',date:dstr(Date.now())});closeModal();save();toast('Kharchi recorded');render()};
A.salaryPdf=e=>{const ym=S.f.pym||today().slice(0,7);const r=calcPayrollMonth(ym).find(x=>x.u.id===e.dataset.v);if(!r)return;
  sharePdf(pdfSalarySlip({name:r.u.name,id:r.u.id,role:r.u.title||'Technician',ym,date:dstr(Date.now()),days:r.days,hrs:r.hrs,wage:r.wage,gross:r.gross,advTot:r.advTot,advs:r.advs,net:r.net}),'docs','Salary-'+r.u.id+'-'+ym,'Salary Slip — '+r.u.name,`M.K. Electricals — Salary Slip for ${r.u.name} (${ym})
Net Payable: ₹ ${inr(r.net)}`)};


/* --- v8.0 Day Book & Bills Receivable Ageing Analysis --- */
function dayBookEntries(){
  const list=[];
  DB.bills.forEach(b=>{if(b.draft)return;const c=billCalc(b),vm=vMeta(b.kind),ts=parseDMY(b.date)||b.ts||0;
    list.push({ts,date:b.date||dstr(ts),type:vm.tag,no:b.invNo||'—',party:b.client||'Untitled',amt:c.grand,dr:b.kind!=='cn'&&b.kind!=='po',bid:b.id,narr:b.narr||''});
    (b.pay||[]).forEach(p=>list.push({ts:parseDMY(p.date)||ts,date:p.date||b.date,type:'Receipt',no:p.no||'RCPT',party:b.client||'Untitled',amt:+p.amt||0,dr:false,bid:b.id,narr:p.mode+(p.ref?' · '+p.ref:'')}));
  });
  (DB.expenses||[]).forEach(x=>list.push({ts:parseDMY(x.date)||x.ts||0,date:x.date||dstr(x.ts||Date.now()),type:'Purchase / Exp',no:x.invNo||'EXP',party:x.vendor||x.cat||'Expense',amt:(+x.amt||0)+(+x.gst||0),dr:false,eid:x.id,narr:x.note||''}));
  (DB.journals||[]).forEach(j=>list.push({ts:parseDMY(j.date)||j.ts||0,date:j.date||dstr(j.ts||Date.now()),type:j.kind==='contra'?'Contra':'Journal',no:j.no||'JV',party:j.drAcc+' → '+j.crAcc,amt:+j.amt||0,dr:j.kind==='contra',jid:j.id,narr:j.narr||''}));
  return list.sort((a,b)=>b.ts-a.ts);
}
V.daybook=()=>{if(!isOwner())return V.home();const f=S.tab.db||'month',td=dstr(Date.now()),ym=today().slice(0,7);
  const all=dayBookEntries();
  const L=all.filter(x=>{if(f==='all')return true;if(f==='today')return x.date===td;return dkey(x.ts).startsWith(ym)});
  const totIn=L.filter(x=>x.type==='Receipt').reduce((a,x)=>a+x.amt,0);
  const totOut=L.filter(x=>x.type==='Tax Invoice'||x.type==='Debit Note').reduce((a,x)=>a+x.amt,0);
  return screen({top:top('Day Book'),body:chips('db',[['today','Today'],['month','This Month'],['all','All ('+all.length+')']],'month')
  +`<div class="acc-kpi"><div class="k"><span>Sales / Vouchers</span><b>₹ ${inr(totOut)}</b></div><div class="k ok"><span>Receipts Logged</span><b>₹ ${inr(totIn)}</b></div></div>`
  +(L.length?`<div class="card" style="padding:4px 14px">${L.map(x=>`<div class="li" ${x.bid?`data-a="go" data-v="bill?id=${x.bid}"`:`data-a="go" data-v="expenses"`}><div class="ic">${ic(x.type==='Receipt'?'rupee':x.type==='Purchase / Exp'?'box':'bill',17)}</div><div class="t"><b>${esc(x.party)} <span class="tag mut" style="font-size:9.5px;padding:1px 6px">${esc(x.type)}</span></b><span>${esc(x.date)} · ${esc(x.no)}${x.narr?' · '+esc(x.narr):''}</span></div><b>₹ ${inr(x.amt)}</b></div>`).join('')}</div>`:empty('cal','No vouchers in this period','All invoices, receipts, challans, and expenses appear here chronologically.'))},
  `<button class="btn" data-a="daybookCsv">${ic('share',18)} Export Day Book (CSV)</button>`,navBar())};
A.daybookCsv=()=>{const L=dayBookEntries();if(!L.length)return toast('No vouchers to export');
  const lines=['Date,Voucher Type,Voucher No,Party,Amount,Narration',...L.map(x=>[x.date,x.type,x.no,`"${String(x.party).replace(/"/g,'""')}"`,x.amt,`"${String(x.narr).replace(/"/g,'""')}"`].join(','))];
  shareCsvFile('MKE-DayBook-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — Day Book','M.K. Electricals Day Book CSV (opens directly in Excel)')};

V.outstanding=()=>{if(!isOwner())return V.home();const f=S.tab.ag||'all',now=Date.now();
  const rows=DB.bills.filter(b=>!b.draft&&!isNonPosting(b.kind)&&b.kind!=='cn'&&!b.converted).map(b=>{
    const c=billCalc(b);if(!(c.bal>0))return null;
    const ts=parseDMY(b.date)||b.ts||now,days=Math.max(0,Math.floor((now-ts)/864e5));
    const bucket=days<=30?'0-30':days<=60?'31-60':days<=90?'61-90':'90+';
    return {b,c,days,bucket};
  }).filter(Boolean).sort((a,b)=>b.days-a.days);
  const bSum=bk=>rows.filter(r=>r.bucket===bk).reduce((a,r)=>a+r.c.bal,0);
  const L=f==='all'?rows:rows.filter(r=>r.bucket===f);
  return screen({top:top('Bills Receivable & Ageing'),body:`
  <div class="grid" style="margin-bottom:10px">
    <div class="card metric" style="margin:0"><span class="sub">0–30 Days</span><b>₹ ${inr(bSum('0-30'))}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">31–60 Days</span><b style="color:#D97706">₹ ${inr(bSum('31-60'))}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">61–90 Days</span><b style="color:#EA580C">₹ ${inr(bSum('61-90'))}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">90+ Overdue</span><b style="color:#DC2626">₹ ${inr(bSum('90+'))}</b></div>
  </div>
  ${chips('ag',[['all','All Due ('+rows.length+')'],['0-30','0–30d'],['31-60','31–60d'],['61-90','61–90d'],['90+','90+d']],'all')}
  ${L.length?`<div class="card" style="padding:4px 14px">${L.map(r=>`<div class="li"><div class="t" data-a="go" data-v="bill?id=${r.b.id}"><b>${esc(r.b.client||'Untitled')}</b><span>${esc(r.b.invNo||'INV')} · ${esc(r.b.date)} · <b>${r.days}d pending</b></span></div><div style="text-align:right"><b style="color:#DC2626">₹ ${inr(r.c.bal)}</b><div style="margin-top:4px"><button class="btn ghost sm" style="height:26px;padding:0 8px;font-size:10.5px" data-a="payRemind" data-v="${esc(r.b.client||'')}">Remind</button></div></div></div>`).join('')}</div>`:empty('check','All bills settled','No pending receivables in this ageing bucket.')}`},'',navBar())};


/* --- v8.0 Financial Statements (Balance Sheet, P&L, Trial Balance, Stock Summary), Bulk CSV Import, Batch Print & Split-Screen --- */
function finStats(){
  let salesNet=0,salesGross=0,outputGst=0,debtors=0,cashRcvd=0,tdsRcv=0;
  DB.bills.forEach(b=>{if(b.draft||isNonPosting(b.kind)||b.converted)return;const c=billCalc(b),sgn=b.kind==='cn'?-1:1;
    salesNet+=sgn*c.net;salesGross+=sgn*c.grand;outputGst+=sgn*c.gst;
    if(b.kind==='cn'){debtors-=c.grand}else{cashRcvd+=c.paid;tdsRcv+=c.tds;if(c.bal>0)debtors+=c.bal}});
  debtors=Math.max(0,debtors);
  let purchMat=0,indirExp=0,inputItc=0;
  (DB.expenses||[]).forEach(x=>{const a=+x.amt||0;inputItc+=(+x.gst||0);if(/material|purchase|cable|wire/i.test(x.cat||''))purchMat+=a;else indirExp+=a});
  const pc=payCfg(),payrollPaid=(pc.adv||[]).reduce((a,x)=>a+(+x.amt||0),0);
  const stockItems=DB.rates.filter(r=>r.stock!=null&&r.stock!==''&&+r.stock>0);
  const stockVal=stockItems.reduce((a,r)=>a+(+r.stock||0)*(+r.r||0),0);
  const grossProfit=salesNet-purchMat;
  const netProfit=grossProfit-indirExp-payrollPaid;
  const netGstLiab=Math.max(0,outputGst-inputItc);
  const netGstCredit=Math.max(0,inputItc-outputGst);
  return {salesNet,salesGross,outputGst,debtors,cashRcvd,tdsRcv,purchMat,indirExp,inputItc,payrollPaid,stockItems,stockVal,grossProfit,netProfit,netGstLiab,netGstCredit};
}
V.finreports=()=>{if(!isOwner())return V.home();seedRates();const t=S.tab.fr||'pl',s=finStats();
  let body=tabs('fr',[['pl','Profit & Loss'],['bs','Balance Sheet'],['tb','Trial Balance'],['st','Stock Summary']],'pl');
  if(t==='pl'){
    body+=`<div class="gw-panel"><div class="gw-hd">Profit &amp; Loss Account <span>FY ${finYear()}</span></div>
    <table class="fin-tbl"><thead><tr><th>Particulars</th><th class="r">Amount (₹)</th></tr></thead><tbody>
      <tr><td><b>Sales Accounts (Net Taxable Sales)</b></td><td class="r" style="color:#059669">₹ ${inr(s.salesNet)}</td></tr>
      <tr><td>Less: Direct Purchases &amp; Materials</td><td class="r">- ₹ ${inr(s.purchMat)}</td></tr>
      <tr class="tot"><td>Gross Profit</td><td class="r">₹ ${inr(s.grossProfit)}</td></tr>
      <tr><td>Less: Indirect Expenses (Site / Transport / Office)</td><td class="r">- ₹ ${inr(s.indirExp)}</td></tr>
      <tr><td>Less: Staff Advances / Kharchi Paid</td><td class="r">- ₹ ${inr(s.payrollPaid)}</td></tr>
      <tr class="tot"><td>Net Profit / (Loss)</td><td class="r" style="color:${s.netProfit>=0?'#059669':'#DC2626'}">₹ ${inr(s.netProfit)}</td></tr>
    </tbody></table></div>`;
  } else if(t==='bs'){
    const totLiab=Math.max(0,s.netProfit)+s.netGstLiab;
    const totAst=s.debtors+s.cashRcvd+s.stockVal+s.tdsRcv+s.netGstCredit;
    body+=`<div class="gw-panel" style="margin-bottom:12px"><div class="gw-hd">Liabilities &amp; Capital <span>As on ${dstr(Date.now())}</span></div>
    <table class="fin-tbl"><thead><tr><th>Liabilities</th><th class="r">Amount (₹)</th></tr></thead><tbody>
      <tr><td>Profit &amp; Loss A/c (Current Period Profit)</td><td class="r">₹ ${inr(Math.max(0,s.netProfit))}</td></tr>
      <tr><td>Duties &amp; Taxes (Net GST Payable)</td><td class="r">₹ ${inr(s.netGstLiab)}</td></tr>
      <tr class="tot"><td>Total Liabilities &amp; Surplus</td><td class="r">₹ ${inr(totLiab)}</td></tr>
    </tbody></table></div>
    <div class="gw-panel"><div class="gw-hd">Assets <span>As on ${dstr(Date.now())}</span></div>
    <table class="fin-tbl"><thead><tr><th>Assets</th><th class="r">Amount (₹)</th></tr></thead><tbody>
      <tr><td>Sundry Debtors (Bills Receivable)</td><td class="r">₹ ${inr(s.debtors)}</td></tr>
      <tr><td>Cash &amp; Bank Receipts Collected</td><td class="r">₹ ${inr(s.cashRcvd)}</td></tr>
      <tr><td>Closing Stock Valuation (${s.stockItems.length} tracked items)</td><td class="r">₹ ${inr(s.stockVal)}</td></tr>
      ${s.tdsRcv?`<tr><td>TDS Receivable (u/s 194C · Form 26AS)</td><td class="r">₹ ${inr(s.tdsRcv)}</td></tr>`:''}${s.netGstCredit?`<tr><td>Input GST Credit (ITC Receivable)</td><td class="r">₹ ${inr(s.netGstCredit)}</td></tr>`:''}
      <tr class="tot"><td>Total Current Assets</td><td class="r">₹ ${inr(totAst)}</td></tr>
    </tbody></table></div>`;
  } else if(t==='tb'){
    const rows=[
      ['Sundry Debtors (Receivables)',s.debtors,0],
      ['Cash / Bank Receipts',s.cashRcvd,0],
      ['Purchases & Direct Materials',s.purchMat,0],
      ['Indirect Expenses',s.indirExp,0],
      ['Staff Kharchi / Advances',s.payrollPaid,0],
      ['Input GST (ITC)',s.inputItc,0],
      ['Sales Accounts (Net)',0,s.salesNet],
      ['Output GST Payable',0,s.outputGst]
    ];
    const drT=rows.reduce((a,r)=>a+r[1],0),crT=rows.reduce((a,r)=>a+r[2],0);
    body+=`<div class="gw-panel"><div class="gw-hd">Trial Balance <span>Ledger Totals</span></div>
    <table class="fin-tbl"><thead><tr><th>Account Head</th><th class="r">Debit ₹</th><th class="r">Credit ₹</th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td>${r[0]}</td><td class="r">${r[1]?'₹ '+inr(r[1]):'—'}</td><td class="r">${r[2]?'₹ '+inr(r[2]):'—'}</td></tr>`).join('')}
      <tr class="tot"><td>Grand Total</td><td class="r">₹ ${inr(drT)}</td><td class="r">₹ ${inr(crT)}</td></tr>
    </tbody></table></div>`;
  } else {
    body+=`<div class="gw-panel"><div class="gw-hd">Stock Summary <span>Total Value: ₹ ${inr(s.stockVal)}</span></div>
    ${s.stockItems.length?`<table class="fin-tbl"><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Rate ₹</th><th class="r">Value ₹</th></tr></thead><tbody>
      ${s.stockItems.map(r=>`<tr><td>${esc(r.n)}</td><td class="r">${r.stock} ${esc(r.u)}</td><td class="r">${inr(r.r)}</td><td class="r">₹ ${inr((+r.stock||0)*(+r.r||0))}</td></tr>`).join('')}
      <tr class="tot"><td colspan="3">Total Closing Stock Value</td><td class="r">₹ ${inr(s.stockVal)}</td></tr>
    </tbody></table>`:'<p class="sub" style="padding:14px">Set Stock quantities in Rate Card &amp; Inventory to see live stock valuation here.</p>'}</div>`;
  }
  return screen({top:top('Financial Statements'),body},`<button class="btn" data-a="finCsv">${ic('share',18)} Export Financial Summary (CSV)</button>`,navBar())};
A.finCsv=()=>{const s=finStats();const lines=['Statement,Account,Amount (INR)',`P&L,Net Taxable Sales,${s.salesNet}`,`P&L,Direct Purchases,${s.purchMat}`,`P&L,Gross Profit,${s.grossProfit}`,`P&L,Indirect Expenses,${s.indirExp}`,`P&L,Staff Kharchi,${s.payrollPaid}`,`P&L,Net Profit,${s.netProfit}`,`Balance Sheet,Sundry Debtors,${s.debtors}`,`Balance Sheet,Cash/Bank Collected,${s.cashRcvd}`,`Balance Sheet,Closing Stock Value,${s.stockVal}`,`GST,Output GST,${s.outputGst}`,`GST,Input ITC,${s.inputItc}`,`GST,Net GST Payable,${s.netGstLiab}`];
  shareCsvFile('MKE-Financial-Statements-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — Financial Statements','M.K. Electricals P&L, Balance Sheet & Trial Balance CSV')};

/* --- Bulk CSV / Excel Import (Rate Card & Parties) --- */
V.bulkimport=()=>{if(!isOwner())return V.home();const m=S.tab.bi||'rates';
  return screen({top:top('Bulk CSV / Excel Import'),body:tabs('bi',[['rates','Rate Card / Stock'],['parties','Parties / Clients']],'rates')
  +`<div class="card"><div class="eyebrow" style="margin-bottom:6px">${m==='rates'?'Import Rate Card &amp; Inventory':'Import Parties &amp; GSTINs'}</div>
    <p class="sub" style="margin-bottom:10px">${m==='rates'?'Paste rows from Excel (CSV) in format: <b>Item Name, Unit, Rate, HSN/SAC, Stock Qty</b> (one per line).':'Paste rows from Excel (CSV) in format: <b>Party Name, GSTIN, Address</b> (one per line).'}</p>
    <div style="margin-bottom:10px"><input type="file" accept=".csv,.txt" id="biFile" data-a="biLoadFile" style="font-size:12.5px"></div>
    <textarea class="in" id="biTxt" placeholder="${m==='rates'?'LIGHT POINT, Nos, 780, 995461, 50\n2.5SQMM RUNNING, Rft, 72, 995461, 500':'ROYAL INFRA, 27AYZPP1979J1Z9, Kharadi Pune\nSHIVAJINAGAR OFFICE, , Shivajinagar Pune'}" style="height:140px;font-family:monospace;font-size:12px;margin-bottom:12px"></textarea>
    <button class="btn" data-a="doBulkImport" data-v="${m}">${ic('plus',18)} Import ${m==='rates'?'Items':'Parties'} Now</button>
  </div>`},'',navBar())};
A.biLoadFile=t=>{const f=t.files&&t.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const e=$('#biTxt');if(e)e.value=r.result||''};r.readAsText(f)};
A.doBulkImport=e=>{const m=e.dataset.v||'rates',txt=val('biTxt');if(!txt)return toast('Paste CSV lines or choose a .csv file first');
  const lines=txt.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);let added=0,upd=0;
  lines.forEach((ln,idx)=>{
    const cols=ln.split(',').map(s=>s.trim().replace(/^"|"$/g,''));
    if(idx===0&&/item|party|name/i.test(cols[0]))return;
    if(m==='rates'){const n=cols[0],u=cols[1]||'Nos',r=nm(cols[2]),sac=cols[3]||'',stock=cols[4]!=null&&cols[4]!==''?nm(cols[4]):'';if(!n)return;
      const ex=DB.rates.find(x=>x.n.toUpperCase()===n.toUpperCase());
      if(ex){ex.u=u;ex.r=r;if(sac)ex.sac=sac;if(stock!=='')ex.stock=stock;upd++}else{DB.rates.push({id:uid(),n,u,r,sac,stock});added++}
    } else {const n=cols[0],g=(cols[1]||'').toUpperCase(),a=cols.slice(2).join(', ');if(!n)return;
      const ex=(DB.parties||[]).find(x=>x.name.toLowerCase()===n.toLowerCase()||(g&&x.cgstin===g));
      if(ex){if(g)ex.cgstin=g;if(a)ex.addr=a;upd++}else{(DB.parties||(DB.parties=[])).push({id:uid(),name:n,cgstin:g,addr:a});added++}
    }
  });
  save();toast(`Imported: ${added} added, ${upd} updated`);go(m==='rates'?'rates':'parties')};

/* --- Multi-Invoice Batch Print & Export --- */
V.batchprint=()=>{if(!isOwner())return V.home();const sel=S.f.bpsel||(S.f.bpsel=[]);
  const L=DB.bills.filter(b=>!b.draft).sort((a,b)=>b.ts-a.ts);
  const picked=L.filter(b=>sel.includes(b.id));
  const tot=picked.reduce((a,b)=>a+billCalc(b).grand,0);
  return screen({top:top('Multi-Invoice Batch Print',{right:`<button class="btn ghost sm" style="height:32px;padding:0 10px" data-a="bpAll">${sel.length===L.length&&L.length?'Clear':'Select All'}</button>`}),body:`
  <div class="card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center"><div><b>${picked.length} Selected</b><div class="sub">Total Value: ₹ ${inr(tot)}</div></div><button class="btn sm" style="width:auto;padding:0 14px" data-a="bpCsv">${ic('share',15)} Batch CSV</button></div>
  ${L.length?`<div class="card" style="padding:4px 14px">${L.map(b=>{const c=billCalc(b),vm=vMeta(b.kind),ck=sel.includes(b.id);return `<label class="li" style="cursor:pointer"><input type="checkbox" data-a="bpTog" value="${b.id}" ${ck?'checked':''} style="width:20px;height:20px;accent-color:#1D4ED8"><div class="t"><b>${esc(b.client||'Untitled')} <span class="tag ${vm.cls}" style="font-size:9.5px;padding:1px 6px">${vm.tag}</span></b><span>${esc(b.invNo||'—')} · ${esc(b.date)}</span></div><b>₹ ${inr(c.grand)}</b></label>`}).join('')}</div>`:empty('bill','No finalised vouchers','Finalise invoices or quotations to batch print or export.')}`},
  `<button class="btn" data-a="bpRun">${ic('dl',18)} Print / Export Selected (${picked.length})</button>`,navBar())};
A.bpTog=t=>{const sel=S.f.bpsel||(S.f.bpsel=[]);const id=t.value,i=sel.indexOf(id);if(t.checked&&i<0)sel.push(id);else if(!t.checked&&i>=0)sel.splice(i,1);softRender()};
A.bpAll=()=>{const L=DB.bills.filter(b=>!b.draft).map(b=>b.id);S.f.bpsel=(S.f.bpsel&&S.f.bpsel.length===L.length)?[]:L;softRender()};
A.bpCsv=()=>{const sel=S.f.bpsel||[],L=DB.bills.filter(b=>sel.includes(b.id));if(!L.length)return toast('Select at least one voucher');
  const lines=['Voucher Type,No,Date,Party,GSTIN,Taxable,GST,Grand Total',...L.map(b=>{const c=billCalc(b);return [vMeta(b.kind).tag,b.invNo||'',b.date||'',`"${String(b.client||'').replace(/"/g,'""')}"`,b.cgstin||'',c.net,c.gst,c.grand].join(',')})];
  shareCsvFile('MKE-Batch-Vouchers-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — Batch Vouchers','Selected Vouchers CSV')};
A.bpRun=()=>{const sel=S.f.bpsel||[],L=DB.bills.filter(b=>sel.includes(b.id));if(!L.length)return toast('Select at least one voucher first');
  if(window.Desktop&&Desktop.printPage){toast('Opening Windows Print Dialog…');Desktop.printPage()}
  else{S.bid=L[0].id;A.billPdf();if(L.length>1)toast(`Exported first of ${L.length} vouchers — use Batch CSV or Windows Desktop for multi-print`)}};

/* --- Split-Screen Live Staff Map + Accounting Command Center --- */
V.split=()=>{if(!isOwner())return V.home();const site=DB.sites[0];
  const pins=emps().map(u=>{const pos=DB.pos[u.id],o=openAtt(u.id);return pos?{id:u.id,lat:pos.lat,lng:pos.lng,acc:pos.acc,n:u.name,s:o?sName(o.siteId):'Off site',on:!!o}:null}).filter(Boolean);
  const rec=DB.bills.filter(b=>!b.draft).sort((a,b)=>b.ts-a.ts).slice(0,8);
  return screen({top:top('Split-Screen: Map + Books'),body:`
  <div class="split-grid">
    <div>
      <div class="eyebrow" style="margin:0 2px 6px">Live Field Operations</div>
      ${site||pins.length?mapSvg(site,null,pins,{all:1,l:'voyager',k:'splitmap'}):empty('pin','No sites yet','Add a site to view map.')}
    </div>
    <div>
      <div class="eyebrow" style="margin:0 2px 6px">Live Books &amp; Recent Vouchers</div>
      <div class="card" style="padding:4px 14px">${rec.length?rec.map(b=>{const c=billCalc(b),vm=vMeta(b.kind);return `<div class="li" data-a="go" data-v="bill?id=${b.id}"><div class="t"><b>${esc(b.client||'Untitled')} <span class="tag ${vm.cls}" style="font-size:9.5px;padding:1px 6px">${vm.tag}</span></b><span>${esc(b.invNo||'—')} · ${esc(b.date)}</span></div><b>₹ ${inr(c.grand)}</b></div>`}).join(''):'<p class="sub" style="padding:12px 0">No finalised vouchers yet.</p>'}</div>
      <div class="row" style="gap:8px"><button class="btn sm" style="flex:1" data-a="newGstBill">+ Tax Invoice (F8)</button><button class="btn ghost sm" style="flex:1" data-a="go" data-v="finreports">Balance Sheet</button></div>
    </div>
  </div>`},'',navBar())};


/* --- v8.0 Site-Wise Profit & Loss (Cost Centres) & GSTR-2A / 2B Auto-Reconciliation --- */
function calcSitePL(){
  const pc=payCfg();
  return DB.sites.map(site=>{
    let rev=0,exp=0,lab=0,invCnt=0;
    DB.bills.forEach(b=>{if(b.draft||isNonPosting(b.kind)||b.converted)return;if(b.siteId===site.id){const c=billCalc(b),sgn=b.kind==='cn'?-1:1;rev+=sgn*c.net;invCnt++}});
    (DB.expenses||[]).forEach(x=>{if(x.siteId===site.id)exp+=(+x.amt||0)});
    const daySet=new Set();
    DB.att.forEach(a=>{if(a.siteId!==site.id)return;const k=a.uid+'|'+dkey(a.in);if(!daySet.has(k)){daySet.add(k);lab+=+(pc.wages[a.uid]||700)}});
    const profit=rev-exp-lab,margin=rev>0?Math.round((profit/rev)*100):0;
    return {site,rev,exp,lab,profit,margin,invCnt,manDays:daySet.size};
  }).sort((a,b)=>b.rev-a.rev);
}
V.sitepl=()=>{if(!isOwner())return V.home();const rows=calcSitePL();
  const tRev=rows.reduce((a,r)=>a+r.rev,0),tCost=rows.reduce((a,r)=>a+r.exp+r.lab,0),tProf=tRev-tCost;
  return screen({top:top('Site-Wise Profit & Loss'),body:`
  <div class="boq-sum-grid" style="margin-bottom:12px">
    <div class="boq-kpi"><b>₹ ${inr(tRev)}</b><span>Site Revenue</span></div>
    <div class="boq-kpi"><b style="color:#D97706">₹ ${inr(tCost)}</b><span>Exp + Labour</span></div>
    <div class="boq-kpi"><b style="color:${tProf>=0?'#059669':'#DC2626'}">₹ ${inr(tProf)}</b><span>Net Profit</span></div>
  </div>
  <p class="sub" style="margin:0 2px 10px">Tag invoices (in GST drawer) &amp; expenses to a Site to track exact project profit. Technician labour is auto-computed from site attendance days.</p>
  ${rows.length?rows.map(r=>`<div class="card" style="padding:12px 14px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
      <div><b style="font-size:15px">${esc(r.site.name)}</b><div class="sub">${r.invCnt} bill${r.invCnt===1?'':'s'} · ${r.manDays} man-day${r.manDays===1?'':'s'}</div></div>
      <span class="tag ${r.profit>=0?'ok':'bad'}">${r.profit>=0?'+':'-'} ₹ ${inr(Math.abs(r.profit))}${r.rev>0?' ('+r.margin+'%)':''}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:12px;background:#F8FAFC;padding:8px;border-radius:10px;border:1px solid #E2E8F0">
      <div><span class="sub" style="display:block;font-size:10px">REVENUE</span><b>₹ ${inr(r.rev)}</b></div>
      <div><span class="sub" style="display:block;font-size:10px">EXPENSES</span><b>₹ ${inr(r.exp)}</b></div>
      <div><span class="sub" style="display:block;font-size:10px">LABOUR</span><b>₹ ${inr(r.lab)}</b></div>
    </div>
  </div>`).join(''):empty('bld','No sites yet','Add sites to track project-wise profitability.')}`},
  `<button class="btn" data-a="sitePlCsv">${ic('share',18)} Export Site P&amp;L (CSV)</button>`,navBar())};
A.sitePlCsv=()=>{const rows=calcSitePL();if(!rows.length)return toast('No sites to export');
  const lines=['Site,Revenue (Net),Direct Expenses,Labour Cost,Net Profit,Margin %,Man-Days',...rows.map(r=>[`"${r.site.name.replace(/"/g,'""')}"`,r.rev,r.exp,r.lab,r.profit,r.margin+'%',r.manDays].join(','))];
  shareCsvFile('MKE-Site-Wise-PL-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — Site-Wise P&L','Site-Wise Profit & Loss CSV')};

function parseGstr2b(raw){
  const s=String(raw||'').trim();if(!s)return[];
  const out=[];
  if(s.startsWith('{')||s.startsWith('[')){
    try{const j=JSON.parse(s);const b2b=(j&&j.data&&j.data.docdata&&j.data.docdata.b2b)||(j&&j.b2b)||(Array.isArray(j)?j:[]);
      b2b.forEach(sup=>{const g=String(sup.ctin||sup.gstin||'').toUpperCase(),nm=sup.trdnm||sup.name||g;
        (sup.inv||[sup]).forEach(iv=>{const inum=String(iv.inum||iv.invNo||'').trim();if(!inum)return;
          const dt=iv.dt||iv.date||'',tx=+(iv.txval||iv.taxable||0),gst=+(iv.igst||0)+ +(iv.cgst||0)+ +(iv.sgst||0)+ +(iv.gst||0);
          out.push({gstin:g,vendor:nm,invNo:inum,date:dt,amt:Math.round(tx),gst:Math.round(gst)});
        });
      });
    }catch(e){}
  } else {
    s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).forEach((ln,idx)=>{
      const c=ln.split(',').map(v=>v.trim().replace(/^"|"$/g,''));
      if(idx===0&&/gstin|supplier|vendor/i.test(c[0]))return;
      if(c.length>=4)out.push({gstin:(c[0]||'').toUpperCase(),vendor:c[1]||c[0],invNo:c[2]||'',date:c[3]||'',amt:Math.round(nm(c[4])),gst:Math.round(nm(c[5]))});
    });
  }
  return out;
}
function runGstr2bMatch(portalRows){
  const books=(DB.expenses||[]).filter(x=>(+x.gst||0)>0||x.gstin||x.invNo);
  const used=new Set(),matched=[],mismatch=[],portalOnly=[],booksOnly=[];
  const norm=s=>String(s||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase();
  portalRows.forEach(pr=>{
    const pi=norm(pr.invNo),pg=norm(pr.gstin);
    const bi=books.findIndex((b,idx)=>!used.has(idx)&&((pi&&norm(b.invNo||b.note)===pi)||(pg&&norm(b.gstin)===pg&&Math.abs((+b.amt||0)-pr.amt)<=5)));
    if(bi>=0){used.add(bi);const b=books[bi];
      const diff=Math.abs(((+b.gst||0)-pr.gst))+Math.abs(((+b.amt||0)-pr.amt));
      if(diff<=5)matched.push({pr,b});else mismatch.push({pr,b,gstDiff:(+b.gst||0)-pr.gst});
    } else portalOnly.push(pr);
  });
  books.forEach((b,idx)=>{if(!used.has(idx))booksOnly.push(b)});
  return {matched,mismatch,portalOnly,booksOnly};
}
V.gstr2b=()=>{if(!isOwner())return V.home();const res=S.f.r2b,tab=S.tab.g2b||'all';
  return screen({top:top('GSTR-2A / 2B Reconciliation'),body:`
  <div class="card"><div class="eyebrow" style="margin-bottom:6px">Upload GSTR-2B JSON or CSV from GST Portal</div>
    <p class="sub" style="margin-bottom:10px">Upload your monthly <b>GSTR-2B .json</b> (downloaded from gst.gov.in) or paste CSV rows (<code>GSTIN, Supplier, InvNo, Date, Taxable, GST</code>) to auto-match ITC against your Purchase Books.</p>
    <div style="margin-bottom:8px"><input type="file" accept=".json,.csv,.txt" id="g2bFile" data-a="g2bLoadFile" style="font-size:12.5px"></div>
    <textarea class="in" id="g2bTxt" placeholder="Paste GSTR-2B JSON or CSV lines here…" style="height:84px;font-family:monospace;font-size:11.5px;margin-bottom:10px">${esc(S.f.g2bRaw||'')}</textarea>
    <button class="btn" data-a="runG2b">${ic('shield',18)} Auto-Reconcile ITC Now</button>
  </div>
  ${res?`<div class="grid" style="margin-bottom:10px">
    <div class="card metric" style="margin:0"><span class="sub">Matched (Safe ITC)</span><b style="color:#059669">${res.matched.length}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">Amount Mismatch</span><b style="color:#D97706">${res.mismatch.length}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">In 2B Only</span><b style="color:#1D4ED8">${res.portalOnly.length}</b></div>
    <div class="card metric" style="margin:0"><span class="sub">Missing in 2B (Risk)</span><b style="color:#DC2626">${res.booksOnly.length}</b></div>
  </div>
  ${chips('g2b',[['all','All'],['match','Matched ('+res.matched.length+')'],['mis','Mismatch ('+res.mismatch.length+')'],['p2b','In 2B Only ('+res.portalOnly.length+')'],['risk','ITC Risk ('+res.booksOnly.length+')']],'all')}
  ${(tab==='all'||tab==='match')&&res.matched.length?`<div class="eyebrow" style="margin:6px 2px">✓ Matched (${res.matched.length})</div><div class="card" style="padding:4px 14px">${res.matched.map(x=>`<div class="li"><div class="t"><b>${esc(x.pr.vendor)}</b><span>${esc(x.pr.invNo)} · ${esc(x.pr.date)} · GSTIN ${esc(x.pr.gstin)}</span></div><span class="tag ok">ITC ₹ ${inr(x.pr.gst)}</span></div>`).join('')}</div>`:''}
  ${(tab==='all'||tab==='mis')&&res.mismatch.length?`<div class="eyebrow" style="margin:6px 2px">⚠ Tax / Value Mismatch (${res.mismatch.length})</div><div class="card" style="padding:4px 14px">${res.mismatch.map(x=>`<div class="li"><div class="t"><b>${esc(x.pr.vendor)}</b><span>${esc(x.pr.invNo)} · Portal GST ₹ ${inr(x.pr.gst)} vs Books ₹ ${inr(x.b.gst)}</span></div><span class="tag warn">Diff ₹ ${inr(Math.abs(x.gstDiff))}</span></div>`).join('')}</div>`:''}
  ${(tab==='all'||tab==='p2b')&&res.portalOnly.length?`<div class="eyebrow" style="margin:6px 2px">In GSTR-2B Only — Missing in Your Books (${res.portalOnly.length})</div><div class="card" style="padding:4px 14px">${res.portalOnly.map((x,i)=>`<div class="li"><div class="t"><b>${esc(x.vendor)}</b><span>${esc(x.invNo)} · Taxable ₹ ${inr(x.amt)} · GST ₹ ${inr(x.gst)}</span></div><button class="btn ghost sm" style="width:auto;padding:0 10px" data-a="add2bExp" data-v="${i}">+ Add</button></div>`).join('')}</div>`:''}
  ${(tab==='all'||tab==='risk')&&res.booksOnly.length?`<div class="eyebrow" style="margin:6px 2px">Missing in GSTR-2B — Supplier Not Filed (${res.booksOnly.length})</div><div class="card" style="padding:4px 14px">${res.booksOnly.map(b=>`<div class="li"><div class="t"><b>${esc(b.vendor||b.cat)}</b><span>${esc(b.invNo||b.note||'No Bill No')} · Books ITC ₹ ${inr(b.gst)}</span></div><button class="btn ghost sm" style="width:auto;padding:0 10px" data-a="nudgeSup" data-v="${esc(b.vendor||'')}|${esc(b.invNo||'')}|${b.gst||0}">Notify</button></div>`).join('')}</div>`:''}`:''}`},
  res?`<button class="btn" data-a="g2bCsv">${ic('share',18)} Export Reconciliation Report (CSV)</button>`:'',navBar())};
A.g2bLoadFile=t=>{const f=t.files&&t.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{S.f.g2bRaw=r.result||'';const e=$('#g2bTxt');if(e)e.value=S.f.g2bRaw};r.readAsText(f)};
A.runG2b=()=>{const raw=val('g2bTxt');if(!raw)return toast('Upload GSTR-2B JSON/CSV or paste rows first');S.f.g2bRaw=raw;const rows=parseGstr2b(raw);if(!rows.length)return toast('Could not find valid GSTR-2B invoice rows');S.f.r2b=runGstr2bMatch(rows);toast(`Reconciled ${rows.length} GSTR-2B invoices`);render()};
A.add2bExp=e=>{const r=S.f.r2b&&S.f.r2b.portalOnly[+e.dataset.v];if(!r)return;DB.expenses.push({id:uid(),cat:'Material Purchase',vendor:r.vendor,gstin:r.gstin,invNo:r.invNo,amt:r.amt,gst:r.gst,date:r.date||dstr(Date.now()),note:'Imported from GSTR-2B',ts:Date.now()});save();S.f.r2b=runGstr2bMatch(parseGstr2b(S.f.g2bRaw));toast('Added to Purchase Books & matched!');render()};
A.nudgeSup=e=>{const[v,inv,g]=String(e.dataset.v||'').split('|');shareText('GSTR-1 Filing Reminder — '+v,`Dear ${v},\n\nYour invoice ${inv||''} (GST ₹ ${inr(+g||0)}) is not reflecting in our GSTR-2B for M.K. Electricals (GSTIN: 27AYCPS8856Q1Z9). Please file/amend your GSTR-1 so we can claim ITC.\n\nThank you,\nM.K. Electricals, Pune`)};
A.g2bCsv=()=>{const r=S.f.r2b;if(!r)return;const lines=['Status,Supplier,GSTIN,Invoice No,Portal Taxable,Portal GST,Books GST'];
  r.matched.forEach(x=>lines.push(['MATCHED',`"${x.pr.vendor}"`,x.pr.gstin,x.pr.invNo,x.pr.amt,x.pr.gst,x.b.gst].join(',')));
  r.mismatch.forEach(x=>lines.push(['MISMATCH',`"${x.pr.vendor}"`,x.pr.gstin,x.pr.invNo,x.pr.amt,x.pr.gst,x.b.gst].join(',')));
  r.portalOnly.forEach(x=>lines.push(['IN_2B_ONLY',`"${x.vendor}"`,x.gstin,x.invNo,x.amt,x.gst,0].join(',')));
  r.booksOnly.forEach(b=>lines.push(['MISSING_IN_2B',`"${b.vendor||''}"`,b.gstin||'',b.invNo||'',0,0,b.gst||0].join(',')));
  shareCsvFile('MKE-GSTR2B-Reconciliation-'+today()+'.csv',lines.join('\n'),'M.K. Electricals — GSTR-2B Reconciliation','GSTR-2B Reconciliation Report CSV')};

/* ---------- /bills UI ---------- */

/* ---------- swipe & press-and-hold quick actions ---------- */
const ctxBtn=(ico,txt,act,cls)=>`<button class="ctx-row ${cls||''}" data-a="ctxAct" data-v="${act}"><span class="ci">${ic(ico,18)}</span><span style="flex:1">${txt}</span>${ic('chev',16)}</button>`;
A.ctxMenu=spec=>{const i=String(spec||'').indexOf(':');if(i<0)return;const kind=spec.slice(0,i),id=spec.slice(i+1);
  if(kind==='bill'){const b=billBy(id);if(!b)return;const vm=vMeta(b.kind);modal(`<h3>${esc(b.client||'Untitled')}</h3><p>${vm.tag}${b.invNo?' · '+esc(b.invNo):''} · ₹ ${inr(billCalc(b).grand)}</p><div class="ctx-list">${ctxBtn('edit','Open & Edit','openBill:'+b.id,'primary')}${(!b.kind||b.kind==='qt'||b.kind==='pi'||b.kind==='dc')?ctxBtn('bill','Convert to Tax Invoice','convGst:'+b.id):''}${b.kind==='gst'?ctxBtn('dl','Create Credit Note','makeCn:'+b.id):''}${ctxBtn('clip','Duplicate voucher','dupBill:'+b.id)}${ctxBtn('share','Share PDF','pdfBill:'+b.id)}${ctxBtn('trash','Delete voucher','delBill:'+b.id,'danger')}</div>`)}
  else if(kind==='task'){const t=DB.tasks.find(x=>x.id===id);if(!t)return;modal(`<h3>${esc(t.title)}</h3><p>${esc(uName(t.uid))} · ${esc(sName(t.siteId))}</p><div class="ctx-list">${ctxBtn('edit','Edit task','editTask:'+t.id,'primary')}${ctxBtn('check',t.status==='done'?'Reopen task':'Mark Done','togTask:'+t.id)}${ctxBtn('trash','Delete task','delTask:'+t.id,'danger')}</div>`)}
  else if(kind==='emp'){const u=userBy(id);if(!u)return;modal(`<h3>${esc(u.name)}</h3><p>${esc(u.title||'Staff')} · ${esc(u.id)}</p><div class="ctx-list">${ctxBtn('edit','Edit employee','editEmp:'+u.id,'primary')}${ctxBtn('id','View Gate Pass / ID','idEmp:'+u.id)}${u.phone?`<a class="ctx-row" href="tel:${esc(u.phone)}"><span class="ci">${ic('user',18)}</span><span style="flex:1">Call ${esc(u.phone)}</span>${ic('chev',16)}</a>`:''}</div>`)}
  else if(kind==='party'){const pt=partyList().find(x=>x.name===id);if(!pt)return;modal(`<h3>${esc(pt.name)}</h3><p>${pt.cgstin?esc(pt.cgstin)+' · ':''}Balance ₹ ${inr(Math.max(0,pt.bal))}</p><div class="ctx-list">${ctxBtn('list','View Date-wise Ledger','viewLedger:'+esc(pt.name),'primary')}${ctxBtn('bill','New GST Invoice','billParty:'+esc(pt.name))}${pt.cgstin?ctxBtn('shield','Verify GSTIN','verParty:'+esc(pt.cgstin)):''}${pt.saved?ctxBtn('trash','Remove from Party List','delParty:'+esc(pt.id),'danger'):''}</div>`)}};
A.ctxAct=e=>{const v=String(e.dataset.v||''),i=v.indexOf(':'),act=v.slice(0,i),id=v.slice(i+1);closeModal();
  if(act==='openBill')go('bill?id='+id);
  else if(act==='dupBill'){const b=billBy(id);if(!b)return;const cp=JSON.parse(JSON.stringify(b));cp.id=uid();cp.date=dstr(Date.now());cp.ts=Date.now();cp.pay=[];cp.adv=0;cp.stockDeducted=0;if(cp.kind==='gst'||cp.kind==='po'||cp.kind==='cn')cp.invNo=nextInvNo(cp.kind);DB.bills.push(cp);save();toast('Duplicated voucher');go('bill?id='+cp.id)}
  else if(act==='convGst'){const b=billBy(id);if(!b)return;if(b.converted)return toast('Already converted to '+b.converted);const cp=JSON.parse(JSON.stringify(b));cp.id=uid();cp.kind='gst';cp.draft=false;cp.converted='';cp.invNo=nextInvNo('gst');cp.date=dstr(Date.now());cp.ts=Date.now();cp.pay=[];cp.adv=0;cp.stockDeducted=0;const g=gstCfg();if(!cp.sac)cp.sac=g.sac||'995461';if(!cp.pos)cp.pos=`${g.state||'Maharashtra'} (${g.stateCode||'27'})`;b.converted=cp.invNo;DB.bills.push(cp);save();toast('Converted to Tax Invoice ('+cp.invNo+')');go('bill?id='+cp.id)}
  else if(act==='makeCn'){const b=billBy(id);if(!b)return;const cp=JSON.parse(JSON.stringify(b));cp.id=uid();cp.kind='cn';cp.origInv=b.invNo||'';cp.invNo=nextInvNo('cn');cp.date=dstr(Date.now());cp.ts=Date.now();cp.pay=[];cp.adv=0;cp.stockDeducted=0;DB.bills.push(cp);save();toast('Credit Note created');go('bill?id='+cp.id)}
  else if(act==='pdfBill'){S.bid=id;A.billPdf()}
  else if(act==='delBill'){S.bid=id;A.delBill()}
  else if(act==='editTask')go('assign?id='+id);
  else if(act==='togTask'){const t=DB.tasks.find(x=>x.id===id);if(!t)return;t.status=t.status==='done'?'progress':'done';t.doneTs=t.status==='done'?Date.now():0;save();softRender();toast(t.status==='done'?'Marked Done':'Task reopened')}
  else if(act==='delTask')A.delTask({dataset:{v:id}});
  else if(act==='editEmp')go('newemp?id='+id);
  else if(act==='idEmp')go('idcard?uid='+id);
  else if(act==='viewLedger')go('ledger?name='+encodeURIComponent(id));
  else if(act==='billParty')A.partyBill({dataset:{v:id}});
  else if(act==='verParty')go('gstverify?g='+encodeURIComponent(id));
  else if(act==='delParty'){DB.parties=(DB.parties||[]).filter(x=>x.id!==id);save();softRender();toast('Removed from Party List')}};
let ctxT=0,ctxEl=null,ctxX=0,ctxY=0,ctxFired=0;
document.addEventListener('touchstart',e=>{const el=e.target&&e.target.closest&&e.target.closest('[data-ctx]');if(!el||!e.touches||!e.touches[0])return;
  ctxEl=el;ctxX=e.touches[0].clientX;ctxY=e.touches[0].clientY;ctxFired=0;clearTimeout(ctxT);
  ctxT=setTimeout(()=>{if(ctxEl){ctxFired=1;A.ctxMenu(ctxEl.dataset.ctx)}},450)},{passive:true});
document.addEventListener('touchmove',e=>{if(!ctxEl||!e.touches||!e.touches[0])return;const dx=e.touches[0].clientX-ctxX,dy=e.touches[0].clientY-ctxY;
  if(Math.abs(dy)>14){clearTimeout(ctxT);ctxEl.style.transform='';ctxEl=null;return}
  if(dx<-12){clearTimeout(ctxT);ctxEl.style.transform=`translateX(${Math.max(-72,dx)}px)`;if(dx<-56&&!ctxFired){ctxFired=1;const spec=ctxEl.dataset.ctx;ctxEl.style.transform='';ctxEl=null;A.ctxMenu(spec)}}},{passive:true});
document.addEventListener('touchend',()=>{clearTimeout(ctxT);if(ctxEl){ctxEl.style.transform='';ctxEl=null}},{passive:true});

/* ---------- events ---------- */
/* --- v8.0 Press-and-Hold Fast Repeat for +/- Steppers (zero text-selection popup) --- */
let holdT=null,holdI=null,holdDid=0,holdTicks=0;
const stopHold=()=>{clearTimeout(holdT);clearInterval(holdI);holdT=null;holdI=null;holdTicks=0};
const startHold=e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="cnt"],[data-a="rxStep"],[data-a="mStep"],[data-a="iStep"]');if(!b)return;
  stopHold();holdDid=0;holdTicks=0;
  holdT=setTimeout(()=>{holdDid=1;const step=()=>{holdTicks++;const mult=holdTicks>12?5:1;const a=b.dataset.a;if(A[a])A[a](b,null,mult)};step();holdI=setInterval(step,80)},300)};
document.addEventListener('pointerdown',startHold);
document.addEventListener('pointerup',stopHold);
document.addEventListener('pointercancel',stopHold);
document.addEventListener('contextmenu',e=>{if(e.target&&e.target.closest&&e.target.closest('[data-a="cnt"],[data-a="rxStep"],[data-a="mStep"],[data-a="iStep"],.cnt-sm .c'))e.preventDefault()});
document.addEventListener('click',e=>{if(holdDid){holdDid=0;return}if(ctxFired){ctxFired=0;return}let t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(t.tagName==='SELECT'||t.tagName==='INPUT'&&t.type!=='checkbox')return;if(a==='dsel')return;if(A[a])A[a](t,e)});
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.a)return;const a=t.dataset.a;if((t.tagName==='SELECT'||t.type==='checkbox')&&A[a])A[a](t,e)});
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.a)return;if(t.type==='range'||t.tagName==='INPUT'&&t.type==='text'||t.tagName==='INPUT'&&t.type==='search'){if(A[t.dataset.a])A[t.dataset.a](t,e)}});

/* === v8.0 EVOLUTION: Double-Entry Journal/Contra, Bank Reconciliation, Ratio Analysis & AMC Tracker === */
const JV_ACCOUNTS=['Cash-in-Hand','SBI Bank A/c','Capital A/c','Drawings A/c','TDS Receivable (194C)','GST Output Payable','GST Input Credit (ITC)','Labour & Wages A/c','Material Purchase A/c','Office & Rent A/c','Tools & Equipment A/c','Round Off A/c','Staff Advance A/c'];
function nextJvNo(kind){
  const pre=kind==='contra'?'CTR':'JV',fy=finYear();
  const n=(DB.journals||[]).filter(j=>j.kind===kind).length+1;
  return `${pre}/${fy}/${String(n).padStart(3,'0')}`;
}
function jvAccOpts(sel){
  const ps=partyList().map(p=>'Party: '+p.name);
  const all=[...JV_ACCOUNTS,...ps];
  return all.map(a=>`<option value="${esc(a)}"${a===sel?' selected':''}>${esc(a)}</option>`).join('');
}
V.journal=()=>{if(!isOwner())return V.home();const kind=S.tab.jv||'journal';
  const list=(DB.journals||[]).filter(j=>j.kind===kind).slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  const tot=list.reduce((a,j)=>a+(+j.amt||0),0);
  return screen({top:top(kind==='contra'?'Contra Vouchers (F4)':'Journal Vouchers (F7)',{right:`<span class="pill">${list.length} entries</span>`}),body:`
  <div class="tp-vch-bar"><span><b>${kind==='contra'?'CONTRA (CASH ↔ BANK)':'JOURNAL (DR / CR)'}</b> · ${nextJvNo(kind)}</span><span>Double-Entry Balanced</span></div>
  ${tabs('jv',[['journal','Journal (F7)'],['contra','Contra (Cash ↔ Bank)']],'journal')}
  <div class="acc-kpi"><div class="k"><span>Total ${kind==='contra'?'Contra':'Journal'} Value</span><b>₹ ${inr(tot)}</b></div><div class="k ok"><span>Balance Check</span><b>Dr = Cr ✓</b></div></div>
  <div class="card" style="padding:12px 14px;margin-bottom:12px">
    <div class="eyebrow" style="margin-bottom:8px">New ${kind==='contra'?'Contra':'Journal'} Entry</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
      <div><div class="fl">Debit Account (Dr)</div><select class="in" id="jv_dr">${jvAccOpts(kind==='contra'?'SBI Bank A/c':'Office & Rent A/c')}</select></div>
      <div><div class="fl">Credit Account (Cr)</div><select class="in" id="jv_cr">${jvAccOpts(kind==='contra'?'Cash-in-Hand':'SBI Bank A/c')}</select></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
      <div><div class="fl">Debit Amount ₹</div><input class="in" id="jv_damt" inputmode="decimal" placeholder="0" data-a="jvSync"></div>
      <div><div class="fl">Credit Amount ₹</div><input class="in" id="jv_camt" inputmode="decimal" placeholder="0"></div>
    </div>
    <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;margin-bottom:10px">
      <div><div class="fl">Date</div><input class="in" id="jv_date" value="${dstr(Date.now())}"></div>
      <div><div class="fl">Narration</div><input class="in" id="jv_narr" placeholder="${kind==='contra'?'e.g. Cash deposited into SBI Dhankawadi':'e.g. TDS 194C adjustment / Round off'}"></div>
    </div>
    <button class="btn sm" data-a="saveJv" data-v="${kind}">Post ${kind==='contra'?'Contra':'Journal'} Voucher</button>
  </div>
  ${list.length?`<div class="gw-panel"><div class="gw-hd">${kind==='contra'?'Contra Register':'Journal Register'} <span>${list.length} posted</span></div>
    <table class="fin-tbl"><thead><tr><th>Date / No.</th><th>Particulars (Dr / Cr)</th><th class="r">Amount ₹</th><th></th></tr></thead><tbody>
    ${list.map(j=>`<tr><td><b>${esc(j.no)}</b><div class="sub" style="font-size:10.5px">${esc(j.date)}</div></td><td><b>Dr</b> ${esc(j.drAcc)}<div class="sub" style="font-size:11px"><b>Cr</b> ${esc(j.crAcc)}${j.narr?' · '+esc(j.narr):''}</div></td><td class="r"><b>₹ ${inr(j.amt)}</b></td><td class="r"><button class="ib sm" data-a="delJv" data-v="${j.id}" aria-label="Delete">${ic('trash',14)}</button></td></tr>`).join('')}
    </tbody></table></div>`:empty('bill','No '+kind+' entries yet','Record Cash-to-Bank transfers (Contra) or Dr/Cr ledger adjustments (Journal) above.')}`},'',navBar())};
A.jvSync=t=>{const c=$('#jv_camt');if(c&&(!c.dataset.dirty||!c.value))c.value=t.value};
A.saveJv=e=>{
  const kind=e.dataset.v||'journal',drAcc=val('jv_dr'),crAcc=val('jv_cr'),dAmt=nm(val('jv_damt')),cAmt=nm(val('jv_camt'))||dAmt;
  if(!(dAmt>0))return toast('Enter a valid amount');
  if(Math.abs(dAmt-cAmt)>0.01)return toast('Unbalanced! Debit (₹'+inr(dAmt)+') must equal Credit (₹'+inr(cAmt)+')');
  if(drAcc===crAcc)return toast('Debit and Credit accounts must be different');
  DB.journals=DB.journals||[];
  DB.journals.push({id:uid(),kind,no:nextJvNo(kind),date:val('jv_date')||dstr(Date.now()),drAcc,crAcc,amt:dAmt,narr:val('jv_narr'),ts:Date.now()});
  save();render();toast((kind==='contra'?'Contra':'Journal')+' voucher posted');
};
A.delJv=e=>confirmBox('Delete this voucher?','This removes the entry from Books & Day Book.','Delete',()=>{DB.journals=(DB.journals||[]).filter(x=>x.id!==e.dataset.v);save();render();toast('Voucher deleted')});

function bankEntries(book){
  const rows=[],isBank=book==='bank';
  DB.bills.filter(b=>!b.draft&&!isNonPosting(b.kind)&&!b.converted&&b.kind!=='cn').forEach(b=>{
    if(+b.adv>0&&!isBank)rows.push({key:'adv_'+b.id,date:b.date||'',part:b.client||'Client',ref:b.invNo||'Advance',mode:'Cash',inAmt:+b.adv,outAmt:0,ts:b.ts||0});
    (b.pay||[]).forEach(p=>{
      const m=String(p.mode||'Cash').toLowerCase();
      const bankMode=/upi|bank|cheque|neft|rtgs|imps/.test(m);
      if(isBank?bankMode:!bankMode)rows.push({key:'pay_'+b.id+'_'+p.id,date:p.date||b.date||'',part:b.client||'Client',ref:p.ref||p.no||b.invNo||'',mode:p.mode||'Cash',inAmt:+p.amt||0,outAmt:0,ts:parseDMY(p.date)||b.ts||0});
    });
  });
  (DB.expenses||[]).forEach(x=>{
    const bankExp=/bank|upi|cheque|neft/i.test((x.note||'')+' '+(x.mode||''));
    if(isBank?bankExp:!bankExp)rows.push({key:'exp_'+x.id,date:x.date||'',part:x.vendor||x.cat||'Expense',ref:x.invNo||'EXP',mode:bankExp?'Bank':'Cash',inAmt:0,outAmt:(+x.amt||0)+(+x.gst||0),ts:parseDMY(x.date)||x.ts||0});
  });
  (DB.journals||[]).forEach(j=>{
    const acc=isBank?'SBI Bank A/c':'Cash-in-Hand';
    if(j.drAcc===acc)rows.push({key:'jv_d_'+j.id,date:j.date||'',part:j.crAcc+(j.narr?' · '+j.narr:''),ref:j.no,mode:j.kind==='contra'?'Contra':'Journal',inAmt:+j.amt||0,outAmt:0,ts:parseDMY(j.date)||j.ts||0});
    if(j.crAcc===acc)rows.push({key:'jv_c_'+j.id,date:j.date||'',part:j.drAcc+(j.narr?' · '+j.narr:''),ref:j.no,mode:j.kind==='contra'?'Contra':'Journal',inAmt:0,outAmt:+j.amt||0,ts:parseDMY(j.date)||j.ts||0});
  });
  return rows.sort((a,b)=>(b.ts||0)-(a.ts||0));
}
V.bankrecon=()=>{if(!isOwner())return V.home();const book=S.tab.br||'bank';
  const rows=bankEntries(book),clr=DB.bankCleared||{};
  const totIn=rows.reduce((a,r)=>a+r.inAmt,0),totOut=rows.reduce((a,r)=>a+r.outAmt,0),bookBal=totIn-totOut;
  let unclIn=0,unclOut=0;
  rows.forEach(r=>{if(!clr[r.key]){unclIn+=r.inAmt;unclOut+=r.outAmt}});
  const bankBal=bookBal-unclIn+unclOut;
  return screen({top:top('Bank Recon & Cash Book',{right:`<button class="btn ghost sm" style="height:32px;padding:0 10px;font-size:11.5px" data-a="brCsv">CSV</button>`}),body:`
  ${tabs('br',[['bank','SBI Bank Recon'],['cash','Cash Book']],'bank')}
  <div class="acc-kpi"><div class="k"><span>Balance as per Books</span><b>₹ ${inr(bookBal)}</b></div><div class="k ok"><span>${book==='bank'?'Balance as per Bank':'Cash In / Out'}</span><b>₹ ${inr(book==='bank'?bankBal:totIn)}</b></div></div>
  ${book==='bank'?`<div class="gw-panel" style="margin-bottom:12px"><div class="gw-hd">Bank Reconciliation Summary <span>SBI A/c · ${esc(gstCfg().acc||'30256163903')}</span></div>
    <table class="fin-tbl"><tbody>
      <tr><td>Balance as per Company Books</td><td class="r"><b>₹ ${inr(bookBal)}</b></td></tr>
      <tr><td>Less: Receipts / Cheques Not Yet Cleared in Bank</td><td class="r" style="color:#B91C1C">- ₹ ${inr(unclIn)}</td></tr>
      <tr><td>Add: Payments Issued, Not Yet Presented</td><td class="r" style="color:#15803D">+ ₹ ${inr(unclOut)}</td></tr>
      <tr class="tot"><td>Balance as per Bank Statement</td><td class="r">₹ ${inr(bankBal)}</td></tr>
    </tbody></table></div>`:''}
  ${rows.length?`<div class="gw-panel"><div class="gw-hd">${book==='bank'?'Tap Clear to Match Bank Statement':'Cash Register'} <span>${rows.length} entries</span></div>
    <table class="fin-tbl"><thead><tr><th>Date</th><th>Particulars</th><th class="r">In / Out ₹</th>${book==='bank'?'<th class="r">Bank Date</th>':''}</tr></thead><tbody>
    ${rows.map(r=>`<tr><td>${esc(r.date)}</td><td><b>${esc(r.part)}</b><div class="sub" style="font-size:10.5px">${esc(r.mode)}${r.ref?' · '+esc(r.ref):''}</div></td><td class="r"><b style="color:${r.inAmt?'#15803D':'#B91C1C'}">${r.inAmt?'+':'-'} ₹ ${inr(r.inAmt||r.outAmt)}</b></td>${book==='bank'?`<td class="r"><button class="btn ${clr[r.key]?'ghost':'sm'}" style="height:26px;padding:0 8px;font-size:10.5px;width:auto" data-a="brToggle" data-v="${esc(r.key)}">${clr[r.key]?'✓ '+esc(clr[r.key]):'Mark Cleared'}</button></td>`:''}</tr>`).join('')}
    </tbody></table></div>`:empty('rupee','No '+(book==='bank'?'bank':'cash')+' entries yet','Record client UPI/Bank receipts, expenses, or Contra vouchers to reconcile here.')}`},'',navBar())};
A.brToggle=e=>{const k=e.dataset.v;DB.bankCleared=DB.bankCleared||{};if(DB.bankCleared[k])delete DB.bankCleared[k];else DB.bankCleared[k]=dstr(Date.now());save();render();toast(DB.bankCleared[k]?'Marked cleared in Bank Statement':'Cleared status removed')};
A.brCsv=()=>{const book=S.tab.br||'bank',rows=bankEntries(book),clr=DB.bankCleared||{};
  const lines=['Date,Particulars,Mode,Ref,Receipt In,Payment Out,Bank Cleared Date',...rows.map(r=>[r.date,`"${r.part.replace(/"/g,'""')}"`,r.mode,r.ref,r.inAmt,r.outAmt,clr[r.key]||'Uncleared'].join(','))];
  shareCsv('BankRecon-'+book+'-'+today(),lines.join('\n'))};

V.ratios=()=>{if(!isOwner())return V.home();seedRates();
  const s=finStats();
  const bankRows=bankEntries('bank'),cashRows=bankEntries('cash');
  const bankBal=bankRows.reduce((a,r)=>a+r.inAmt-r.outAmt,0),cashBal=cashRows.reduce((a,r)=>a+r.inAmt-r.outAmt,0);
  const currAssets=Math.max(0,s.cashRcvd)+Math.max(0,s.recv)+Math.max(0,s.stockVal)+Math.max(0,s.tdsRecv);
  const currLiab=Math.max(0,s.netGst)+Math.max(0,s.indirExp*0.1);
  const workCap=currAssets-currLiab;
  const currRatio=currLiab>0?(currAssets/currLiab).toFixed(2)+' : 1':'∞ : 1';
  const gpPct=s.salesTax>0?((s.grossP/s.salesTax)*100).toFixed(1)+'%':'0.0%';
  const npPct=s.salesTax>0?((s.netP/s.salesTax)*100).toFixed(1)+'%':'0.0%';
  const collDays=s.salesTax>0?Math.round((s.recv/s.salesTax)*365):0;
  const debtors=partyList().filter(p=>p.bal>0).sort((a,b)=>b.bal-a.bal).slice(0,5);
  return screen({top:top('Ratio Analysis & Cash Flow'),body:`
  <div class="gw-panel" style="margin-bottom:12px"><div class="gw-hd">Principal Groups &amp; Accounting Ratios <span>FY ${finYear()}</span></div>
    <table class="fin-tbl">
      <thead><tr><th>Ratio / Metric</th><th class="r">Value</th></tr></thead>
      <tbody>
        <tr><td>Working Capital (Current Assets − Current Liabilities)</td><td class="r"><b>₹ ${inr(workCap)}</b></td></tr>
        <tr><td>Current Ratio (Liquidity)</td><td class="r"><b style="color:#1D4E89">${currRatio}</b></td></tr>
        <tr><td>Cash-in-Hand &amp; SBI Bank Balance</td><td class="r"><b>₹ ${inr(cashBal+bankBal)}</b></td></tr>
        <tr><td>Gross Profit Margin (%)</td><td class="r"><b style="color:${s.grossP>=0?'#15803D':'#B91C1C'}">${gpPct}</b></td></tr>
        <tr><td>Net Profit Margin (%)</td><td class="r"><b style="color:${s.netP>=0?'#15803D':'#B91C1C'}">${npPct}</b></td></tr>
        <tr><td>Sundry Debtors (Receivables)</td><td class="r"><b style="color:#B91C1C">₹ ${inr(s.recv)}</b></td></tr>
        <tr><td>Average Receivable Collection Period</td><td class="r"><b>${collDays} days</b></td></tr>
        <tr><td>Closing Stock Valuation</td><td class="r"><b>₹ ${inr(s.stockVal)}</b></td></tr>
        <tr><td>TDS Receivable (u/s 194C)</td><td class="r"><b>₹ ${inr(s.tdsRecv)}</b></td></tr>
        <tr class="tot"><td>Net GST Payable (Cash Ledger)</td><td class="r">₹ ${inr(s.netGst)}</td></tr>
      </tbody>
    </table>
  </div>
  <div class="gw-panel"><div class="gw-hd">Top Sundry Debtors (Receivables Concentration) <span>${debtors.length} active</span></div>
    ${debtors.length?`<table class="fin-tbl"><thead><tr><th>Party Name</th><th class="r">Pending Due ₹</th></tr></thead><tbody>${debtors.map(p=>`<tr data-a="go" data-v="ledger?name=${encodeURIComponent(p.name)}" style="cursor:pointer"><td><b>${esc(p.name)}</b></td><td class="r" style="color:#B91C1C"><b>₹ ${inr(p.bal)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="sub" style="padding:14px;text-align:center">All party accounts are settled.</p>'}
  </div>`},'',navBar())};

V.amc=()=>{if(!isOwner())return V.home();
  const list=(DB.amcs||[]).slice().sort((a,b)=>(parseDMY(a.nextDue)||0)-(parseDMY(b.nextDue)||0));
  const now=Date.now(),arr=list.reduce((a,x)=>a+(+x.amt||0)*(x.cycle==='Monthly'?12:x.cycle==='Quarterly'?4:x.cycle==='Half-Yearly'?2:1),0);
  const dueCnt=list.filter(x=>{const d=parseDMY(x.nextDue);return d&&d<=now+30*864e5}).length;
  return screen({top:top('AMC & Maintenance Contracts',{right:`<span class="pill">${list.length} contracts</span>`}),body:`
  <div class="acc-kpi"><div class="k ok"><span>Annual Recurring Value</span><b>₹ ${inr(arr)}</b></div><div class="k due"><span>Due in 30 Days</span><b>${dueCnt}</b></div></div>
  ${list.length?list.map(x=>{const dt=parseDMY(x.nextDue),overdue=dt&&dt<now,soon=dt&&dt<=now+30*864e5;
    return `<div class="bcard"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px"><div><b>${esc(x.client)}</b><div class="sub" style="font-size:11.5px">${esc(x.scope||'Electrical AMC')} · ${esc(x.cycle||'Annual')}</div></div><span class="tag ${overdue?'bad':soon?'warn':'ok'}">${overdue?'Overdue':soon?'Due Soon':'Active'}</span></div>
    <div class="row" style="justify-content:space-between;font-size:12.5px;margin-bottom:8px"><span>Fee: <b>₹ ${inr(x.amt)}</b> / ${esc(x.cycle)}</span><span>Next Due: <b>${esc(x.nextDue||'—')}</b></span></div>
    <div class="row" style="gap:8px"><button class="btn sm" style="flex:1" data-a="amcBill" data-v="${x.id}">Raise GST Invoice</button><button class="btn ghost sm" style="width:auto;padding:0 12px" data-a="delAmc" data-v="${x.id}">${ic('trash',14)}</button></div></div>`}).join(''):empty('zap','No AMC contracts yet','Track society panels, DG sets, UPS/inverter & office maintenance contracts with 1-tap GST renewal invoicing.')}`},
  `<button class="btn" data-a="addAmc">${ic('plus',18)} Add AMC Contract</button>`,navBar())};
A.addAmc=()=>modal(`<h3>Add AMC / Maintenance Contract</h3><div class="fl">Client / Society Name</div><input class="in" id="amc_cl" placeholder="e.g. Royal Infra Kharadi" style="margin-bottom:8px"><div class="fl">Equipment / Scope</div><input class="in" id="amc_sc" placeholder="e.g. LT Panel, Earthing & DG Maintenance" style="margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><div class="fl">Billing Cycle</div><select class="in" id="amc_cy"><option>Monthly</option><option>Quarterly</option><option>Half-Yearly</option><option selected>Annual</option></select></div><div><div class="fl">Contract Fee ₹</div><input class="in" id="amc_am" inputmode="decimal" placeholder="25000"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"><div><div class="fl">Site (Optional)</div><select class="in" id="amc_si">${siteOpts('')}</select></div><div><div class="fl">Next Billing Date</div><input class="in" id="amc_dt" value="${dstr(Date.now())}"></div></div><div class="row"><button class="btn ghost" data-a="closeModal">Cancel</button><button class="btn" data-a="saveAmc">Save AMC</button></div>`);
A.saveAmc=()=>{const cl=val('amc_cl'),amt=nm(val('amc_am'));if(!cl||!(amt>0))return toast('Enter client name & fee');DB.amcs=DB.amcs||[];DB.amcs.push({id:uid(),client:cl,scope:val('amc_sc')||'Electrical AMC',cycle:$('#amc_cy').value,amt,siteId:val('amc_si')||'',nextDue:val('amc_dt')||dstr(Date.now()),ts:Date.now()});save();closeModal();render();toast('AMC contract saved')};
A.delAmc=e=>confirmBox('Delete AMC contract?','This removes the maintenance schedule.','Delete',()=>{DB.amcs=(DB.amcs||[]).filter(x=>x.id!==e.dataset.v);save();render();toast('AMC deleted')});
A.amcBill=e=>{
  const x=(DB.amcs||[]).find(a=>a.id===e.dataset.v);if(!x)return;
  seedRates();const b=makeBillObj('','gst');b.client=x.client;b.siteId=x.siteId||'';
  const pt=partyList().find(p=>p.name.toLowerCase()===x.client.toLowerCase());
  if(pt){b.addr=pt.addr;b.cgstin=pt.cgstin;b.cpan=pt.cpan}
  b.secs=[{n:'AMC SERVICES',it:[{n:`${x.scope||'Electrical AMC'} (${x.cycle})`,u:'Job',q:1,r:+x.amt||0,sac:'998719',gst:18}]}];
  DB.bills.push(b);
  const addDays=x.cycle==='Monthly'?30:x.cycle==='Quarterly'?90:x.cycle==='Half-Yearly'?180:365;
  x.nextDue=dstr((parseDMY(x.nextDue)||Date.now())+addDays*864e5);
  save();go('bill?id='+b.id);toast('Renewal GST Invoice created!');
};

document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target&&e.target.id==='gtq'){const first=$('#gtlist .ctx-row');if(first){e.preventDefault();first.click();return}}
  if(e.key==='Enter'&&S.r&&S.r.name==='login'&&(e.target.id==='lid'||e.target.id==='lpw')){A.login();return}
  if(!me()||!isOwner())return;
  const tag=(e.target&&e.target.tagName)||'';
  if(e.altKey&&e.key==='F8'){e.preventDefault();A.newVoucher({dataset:{v:'dc'}})}
  else if(e.altKey&&e.key==='F6'){e.preventDefault();A.newVoucher({dataset:{v:'cn'}})}
  else if(e.altKey&&e.key==='F5'){e.preventDefault();A.newVoucher({dataset:{v:'dn'}})}
  else if(e.altKey&&e.key.toLowerCase()==='g'){e.preventDefault();A.goToModal()}
  else if(e.altKey&&e.key.toLowerCase()==='o'){e.preventDefault();go('bulkimport')}
  else if(e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();go('batchprint')}
  else if(e.key==='F2'){e.preventDefault();go('daybook')}
  else if(e.key==='F3'||e.key==='F11'||e.key==='F12'){e.preventDefault();go('profile')}
  else if(e.key==='F4'){e.preventDefault();go('daybook')}
  else if(e.key==='F5'){e.preventDefault();go('expenses')}
  else if(e.key==='F6'){e.preventDefault();go('payments')}
  else if(e.key==='F7'){e.preventDefault();go('journal')}
  else if(e.key==='F10'){e.preventDefault();A.voucherSheet()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='a'&&S.r&&S.r.name==='bill'){e.preventDefault();if(A.billFinalize)A.billFinalize();else toast('Voucher saved')}
  else if(e.key==='F8'){e.preventDefault();A.newGstBill()}
  else if(e.key==='F9'){e.preventDefault();A.newVoucher({dataset:{v:'po'}})}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();A.goToModal()}
  else if(tag!=='INPUT'&&tag!=='TEXTAREA'&&tag!=='SELECT'&&S.r&&S.r.name==='bills'){
    const box=$('#tpGwBox');
    if(box&&(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Enter')){
      const items=Array.from(box.querySelectorAll('.tp-gw-item'));
      let idx=items.findIndex(x=>x.classList.contains('active'));
      if(e.key==='Enter'&&idx>=0){e.preventDefault();items[idx].click();return}
      if(items.length){e.preventDefault();items.forEach(x=>x.classList.remove('active'));idx=e.key==='ArrowDown'?(idx+1)%items.length:(idx-1+items.length)%items.length;items[idx].classList.add('active');items[idx].focus();return}
    }
    const k=e.key.toLowerCase();
    if(k==='v')A.voucherSheet();else if(k==='b'||k==='p')go('finreports');else if(k==='s'){S.tab.fr='stock';go('finreports')}else if(k==='c')go('sitepl');else if(k==='l')go('parties');else if(k==='a')go('rates');else if(k==='h')go('gstverify');else if(k==='j')go('journal');else if(k==='n')go('bankrecon');else if(k==='r')go('ratios');else if(k==='m')go('amc');else if(k==='2')go('gstr2b');else if(k==='i')go('bulkimport');else if(k==='o')go('outstanding');else if(k==='g')go('gstreport');else if(k==='k')go('daybook');else if(k==='q'||e.key==='Escape')go('home');
  }
});

/* ---------- boot ---------- */
load();sweepOverdue();
if(!location.hash||location.hash==='#/'){location.replace('#/'+(me()?'home':'splash'))}
render();
setInterval(()=>{if(me()&&!document.hidden)sweepOverdue()},60000);cloudBoot();
})();
