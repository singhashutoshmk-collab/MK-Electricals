const fs=require('fs'),nodecrypto=require('crypto');
const DBU='https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app';
function makeNet(){
 const n={store:{},acc:{},files:[],storageOn:true,shared:[],now:1760000000000,online:true,uids:0,refreshes:0,denied:0};
 const srv=()=>n.now+90000; // phones are 90 s behind the server
 const norm=v=>{if(v==null)return undefined;if(Array.isArray(v)){const o={};v.forEach((x,i)=>{const y=norm(x);if(y!==undefined)o[i]=y});return Object.keys(o).length?o:undefined}
  if(typeof v==='object'){const o={};Object.keys(v).sort().forEach(k=>{const y=norm(v[k]);if(y!==undefined)o[k]=y});return Object.keys(o).length?o:undefined}return v};
 const out=v=>{if(v&&typeof v==='object'){const ks=Object.keys(v);const o={};ks.forEach(k=>o[k]=out(v[k]));if(ks.length&&ks.every((k,i)=>String(i)===k))return ks.map(k=>o[k]);return o}return v};
 const res=v=>{if(v&&typeof v==='object'){if(v['.sv']==='timestamp')return srv();const o=Array.isArray(v)?[]:{};for(const k in v)o[k]=res(v[k]);return o}return v};
 const parts=p=>p.split('/').filter(Boolean);
 const get=p=>{let t=n.store;for(const k of parts(p)){if(t==null||typeof t!=='object')return undefined;t=t[k]}return t};
 const setp=(p,v)=>{const a=parts(p);if(!a.length){n.store=norm(v)||{};return}let t=n.store;for(let i=0;i<a.length-1;i++){if(t[a[i]]==null||typeof t[a[i]]!=='object')t[a[i]]={};t=t[a[i]]}t[a[a.length-1]]=v;n.store=norm(n.store)||{}};
 const owner=u=>get('meta/ownerUid')===u, staff=u=>owner(u)||get('members/'+u)===true;
 const canRead=(p,u)=>{const a=parts(p);if(!u)return false;if(a[0]==='o')return owner(u);if(a[0]==='d')return staff(u);if(a[0]==='pos')return a.length===1?owner(u):a[1]===u;if(a[0]==='meta')return a[1]==='ownerUid';if(a[0]==='members')return a[1]===u;return false};
 const canWrite=(p,u,v)=>{const a=parts(p);if(!u)return false;const old=get(p);if(a[0]==='o')return owner(u);
  if(a[0]==='meta')return a[1]==='ownerUid'&&old===undefined&&v===u;
  if(a[0]==='members')return owner(u);
  if(a[0]==='pos')return a[1]===u&&staff(u);
  if(a[0]==='d'&&a.length>=3){if(!staff(u))return false;if(owner(u))return true;const c=a[1];
    if(c==='users'){const o=get('d/users/'+a[2])||{};return a.length===3&&o.uid===u&&v&&v.uid===u&&v.role===o.role}
    if(c==='sites'||c==='cfg')return false;
    if(c==='att'){const o=get('d/att/'+a[2])||{};const au=id=>get('d/users/'+id+'/uid');return (v&&au(v.uid)===u)||(o.uid&&au(o.uid)===u)}
    return true}
  return false};
 const b64u=s=>Buffer.from(s).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const jwt=(u,exp)=>'e30.'+b64u(JSON.stringify({user_id:u,exp}))+'.sig';
 const uidOf=t=>{try{const a=String(t||'').split('.');if(a.length!==3||a[2]!=='sig')return null;const p=JSON.parse(Buffer.from(a[1].replace(/-/g,'+').replace(/_/g,'/'),'base64').toString());return +p.exp>n.now?p.user_id:null}catch(e){return null}};
 const mk=u=>({localId:u,idToken:jwt(u,n.now+3600000),refreshToken:'R:'+u,expiresIn:'3600'});
 const R=(status,body)=>({ok:status<300,status,json:async()=>body,text:async()=>JSON.stringify(body)});
 n.drive=[];n.folders={};n.scriptOn=true;
 n.restGet=(path,auth)=>{const u=uidOf(auth);if(!canRead(path,u))return{code:401,text:'{"error":"Permission denied"}'};const v=get(path);return{code:200,text:JSON.stringify(v===undefined?null:out(JSON.parse(JSON.stringify(v))))}};
 const gs=fs.readFileSync(require('path').join(__dirname,'..','apps-script','Code.gs'),'utf8');
 const Utilities={base64Decode:s=>Array.from(Buffer.from(String(s).replace(/-/g,'+').replace(/_/g,'/'),'base64'),x=>x>127?x-256:x),newBlob:(b,t,nm)=>({b,t,nm,getDataAsString(){return Buffer.from(this.b.map(x=>x&255)).toString()}})};
 const UrlFetchApp={fetch:(url)=>{const q=new URL(url),r=n.restGet(decodeURIComponent(q.pathname).replace(/\.json$/,''),q.searchParams.get('auth'));return{getResponseCode:()=>r.code,getContentText:()=>r.text}}};
 const DriveApp={Access:{ANYONE_WITH_LINK:'ANYONE_WITH_LINK'},Permission:{VIEW:'VIEW'},getFoldersByName:nm=>{const f=n.folders[nm];let used=false;return{hasNext:()=>!!f&&!used,next:()=>{used=true;return f}}},
  createFolder:nm=>{const f={name:nm,createFile(blob){const file={name:blob.nm,type:blob.t,bytes:Buffer.from(blob.b.map(x=>x&255)),sharing:null,id:'FILE'+(n.drive.length+1),setSharing(a,p){this.sharing=[a,p]},getUrl(){return 'https://drive.google.com/file/d/'+this.id+'/view?usp=drivesdk'},getId(){return this.id}};n.drive.push(file);return file}};n.folders[nm]=f;return f}};
 const ContentService={MimeType:{JSON:'json'},createTextOutput:s=>({s,setMimeType(){return this}})};
 const gas=new Function('UrlFetchApp','Utilities','DriveApp','ContentService',gs+';return{doPost,doGet}')(UrlFetchApp,Utilities,DriveApp,ContentService);
 n.fetch=async(url,o={})=>{
  if(url.startsWith('https://script.google.com/macros/')){if(!n.online)throw new TypeError('Failed to fetch');if(!n.scriptOn)return R(503,{error:'down'});return R(200,JSON.parse(gas.doPost({postData:{contents:o.body}}).s))}if(!n.online)throw new TypeError('Failed to fetch');const m=o.method||'GET',body=o.body&&/json/.test((o.headers||{})['Content-Type']||'')?JSON.parse(o.body):o.body;
  if(url.startsWith('https://identitytoolkit')){const act=/accounts:(\w+)/.exec(url)[1];
   if(act==='signUp'){if(n.acc[body.email])return R(400,{error:{message:'EMAIL_EXISTS'}});if(body.password.length<6)return R(400,{error:{message:'WEAK_PASSWORD'}});const u='uid'+(++n.uids);n.acc[body.email]={pw:body.password,uid:u};return R(200,mk(u))}
   if(act==='signInWithPassword'){const a=n.acc[body.email];if(!a)return R(400,{error:{message:'EMAIL_NOT_FOUND'}});if(a.pw!==body.password)return R(400,{error:{message:'INVALID_PASSWORD'}});return R(200,mk(a.uid))}
   if(act==='update'){const u=uidOf(body.idToken);if(!u)return R(400,{error:{message:'INVALID_ID_TOKEN'}});Object.values(n.acc).find(a=>a.uid===u).pw=body.password;return R(200,mk(u))}}
  if(url.startsWith('https://securetoken')){n.refreshes++;const u=/refresh_token=R%3A(\w+)|refresh_token=R:(\w+)/.exec(o.body);const id=u&&(u[1]||u[2]);return R(200,{id_token:mk(id).idToken,refresh_token:'R:'+id,expires_in:'3600',user_id:id})}
  if(url.startsWith('https://firebasestorage.googleapis.com')){const m2=/\/v0\/b\/([^/]+)\/o\?name=(.+)$/.exec(url);const u=uidOf(((o.headers||{}).Authorization||'').replace('Firebase ',''));if(!n.storageOn)return R(404,{error:{code:404,message:'Not Found'}});if(!u||!m2)return R(401,{error:{message:'Permission denied'}});if(!new RegExp('^(bills|docs)/'+u+'/').test(decodeURIComponent(m2[2])))return R(403,{error:{message:'Permission denied'}});const b=o.body;n.files.push({bucket:m2[1],name:decodeURIComponent(m2[2]),bytes:Buffer.from(b),type:(o.headers||{})['Content-Type'],uid:u});return R(200,{name:decodeURIComponent(m2[2]),bucket:m2[1],downloadTokens:'tok'+n.files.length})}
  if(url.startsWith(DBU)){const q=new URL(url);const path=decodeURIComponent(q.pathname).replace(/\.json$/,'');const u=uidOf(q.searchParams.get('auth'));
   if(m==='GET'){if(!canRead(path,u)){n.denied++;return R(401,{error:'Permission denied'})}const v=get(path);return R(200,v===undefined?null:out(JSON.parse(JSON.stringify(v))))}
   if(m==='PUT'){const v=res(body);if(!canWrite(path,u,v)){n.denied++;return R(401,{error:'Permission denied'})}setp(path,v);return R(200,get(path)===undefined?null:out(get(path)))}
   if(m==='DELETE'){if(!canWrite(path,u,null)){n.denied++;return R(401,{error:'Permission denied'})}setp(path,null);return R(200,null)}
   if(m==='PATCH'){for(const k of Object.keys(body))if(!canWrite(path+'/'+k,u,res(body[k]))){n.denied++;return R(401,{error:'Permission denied'})}for(const k of Object.keys(body))setp(path+'/'+k,res(body[k]));return R(200,body)}}
  return R(404,{error:'nope'})};
 return n}
function device(net,P,store){
 store=store||{};let lastModal=null;let geoCb=null,watchCb=null,tq=[],iv=[];const els={},H={};
 const mkEl=()=>({value:'',textContent:'',innerHTML:'',dataset:{},style:{},checked:false,scrollTop:0,remove(){},appendChild(){},select(){},addEventListener(){}});
 const doc={hidden:false,activeElement:null,body:{appendChild(e){lastModal=e}},querySelector:s=>{if(s==='.toast'||s==='.modal')return null;return els[s]||(els[s]=mkEl())},querySelectorAll:()=>[],getElementById:i=>els['#'+i]||null,createElement:()=>mkEl(),addEventListener:(t,f)=>{H[t]=f},execCommand(){}};
 const loc={hash:'#/login',replace(h){this.hash=h}};
 const g={document:doc,location:loc,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
  navigator:{geolocation:{getCurrentPosition:(ok)=>{geoCb=ok},watchPosition:(ok)=>{watchCb=ok;return 7},clearWatch:()=>{watchCb=null}}},
  window:{addEventListener:(t,f)=>{H['w'+t]=f}},addEventListener:(t,f)=>{H['w'+t]=f},
  setInterval:(f,ms)=>{iv.push([f,ms]);return iv.length},clearTimeout:i=>{tq=tq.filter(x=>x[0]!==i)},setTimeout:(f)=>{const id=tq.length+Math.random();tq.push([id,f]);return id},
  crypto:nodecrypto.webcrypto,fetch:(u,o)=>net.fetch(u,o),Android:Object.assign({share:(a,b)=>net.shared.push([a,b])},net.android||{}),history:{back(){}}};g.window.Android=g.Android;
 const RD=Date;const FD=class extends RD{constructor(...a){a.length?super(...a):super(net.now)}static now(){return net.now}};
 try{g.qrcode=new Function(fs.readFileSync(require('path').join(require('path').dirname(P),'assets','qrcode.js'),'utf8')+';return qrcode')()}catch(e){}
 const names=Object.keys(g);new Function(...names,'Date','TextEncoder','DataView',fs.readFileSync(P,'utf8'))(...names.map(k=>g[k]),FD,TextEncoder,DataView);
 const flush=async()=>{for(let i=0;i<40;i++)await new Promise(r=>setImmediate(r))};
 const d={store,els,loc,flush,fire:(t,e)=>H[t](e),modal:()=>lastModal?lastModal.innerHTML:'',
  click:(a,x)=>H.click({target:{closest:()=>({dataset:Object.assign({a},x||{}),tagName:'BUTTON',type:'button',parentNode:{children:[]}})}}),
  db:()=>JSON.parse(store['mk_ops_v1']),nav:h=>{loc.hash=h;H.whashchange&&H.whashchange()},html:()=>(els['#app']||{}).innerHTML||'',
  geo:p=>{const cb=geoCb;geoCb=null;cb({coords:p})},geoPending:()=>!!geoCb,watching:()=>!!watchCb,watch:p=>watchCb({coords:p}),
  runT:async()=>{const q=tq;tq=[];for(const [,f] of q)await f();await flush()},tick:async ms=>{for(const [f,m] of iv)if(m===ms)await f();await flush()},
  login:async(id,pw,role)=>{els['#lid']={value:id};els['#lpw']={value:pw};els['#lerr']={textContent:''};if(role)d.click('seg',{n:'lrole',v:role});d.click('login');await flush();return els['#lerr'].textContent}};
 return d}
module.exports={makeNet,device};
