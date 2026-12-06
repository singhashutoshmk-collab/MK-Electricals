const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const fs=require('fs');const src=fs.readFileSync(__P,'utf8');
const blk=src.slice(src.indexOf('/* ---------- map:'),src.indexOf('/* ---------- /map ---------- */'));
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
class El{constructor(t){this.tagName=t;this.children=[];this.style={};this.dataset={};this.className='';this.h={};this.parent=null;this.textContent='';this.innerHTML='';this.clientWidth=340;this.clientHeight=240;this.nextElementSibling=null}
 appendChild(c){c.parent=this;this.children.push(c);return c}remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
 addEventListener(t,f){(this.h[t]=this.h[t]||[]).push(f)}fire(t,e){(this.h[t]||[]).forEach(f=>f(e))}setPointerCapture(){}getBoundingClientRect(){return{left:0,top:0}}}
const rms=[];const document={createElement:t=>new El(t),querySelectorAll:()=>rms};
const DB={sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200},{id:'s2',name:'Site B',lat:12.95,lng:77.65,radius:100}]};
const S={f:{sid:'new'},pos:null};const calls=[];
const A={};const lib=new Function('DB','S','A','document','esc','siteBy','shareText','toast','$','render',blk+';return{mapSvg,mapsInit,mWx,mWy,mLg,mLt,TILE}')(DB,S,A,document,s=>String(s),id=>DB.sites.find(x=>x.id===id),(t,x)=>calls.push(['share',t,x]),()=>{},()=>({value:''}),()=>{});
const mount=html=>{const m=/data-cfg="([^"]+)"/.exec(html);const el=new El('div');el.dataset.cfg=decodeURIComponent(m[1]);el.dataset.cfg=m[1];if(/class="rinfo"/.test(html)){el.nextElementSibling=new El('div');el.nextElementSibling.className='rinfo'}rms.length=0;rms.push(el);lib.mapsInit();return el};
const tilesOf=el=>el.children[0].children;
// 1. projection maths vs independent standard formula
const lat=12.9716,lng=77.5946,z=10,n=2**z;const tx=Math.floor((lng+180)/360*n),ty=Math.floor((1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n);
ok(Math.floor(lib.mWx(lng,z)/256)===tx&&Math.floor(lib.mWy(lat,z)/256)===ty,`Bangalore z10 -> tile ${tx}/${ty} matches the standard formula`);
ok(Math.abs(lib.mLg(lib.mWx(lng,15),15)-lng)<1e-9&&Math.abs(lib.mLt(lib.mWy(lat,15),15)-lat)<1e-9,'pixel <-> lat/lng round-trips exactly');
// 2. empty state / basics
ok(/rmap empty/.test(lib.mapSvg({lat:0,lng:0},null,null,{k:'x'})),'no location yet -> friendly empty box');
ok(!/rmap empty/.test(lib.mapSvg({lat:0,lng:0},null,null,{pick:1,k:'x'})),'pin-drop mode still shows a map when no pin exists');
// 3. attendance map: site circle + my position
let el=mount(lib.mapSvg(DB.sites[0],{lat:12.9005,lng:77.6,acc:20},null,{k:'att1'}));
let T=tilesOf(el);ok(T.length>=4&&T.length<=30,`tiles requested: ${T.length}`);
ok(T.every(i=>/^https:\/\/tile\.openstreetmap\.org\/\d+\/\d+\/\d+\.png$/.test(i.src)),'street tiles come from OpenStreetMap');
const st=()=>S.mv.att1;ok(st().z>=15&&st().z<=17,'auto-zoom frames the site circle (z='+st().z.toFixed(2)+')');
const ov=el.children[1].innerHTML,rl=el.children[2].innerHTML;
const mpp=156543.03392*Math.cos(12.9*Math.PI/180)/2**st().z,rpx=+/r="([\d.]+)" fill="rgba\(255,184/.exec(ov)[1];
ok(Math.abs(rpx-200/mpp)<0.2,`200 m geofence drawn at the right size (${rpx}px ≈ ${(200/mpp).toFixed(1)}px)`);
ok(/Site A/.test(rl)&&/class="rme"/.test(rl),'site label and "you are here" dot drawn');
// 4. satellite switch
el.fire('click',{target:{closest:()=>({dataset:{m:'sat'}})}});T=tilesOf(el);
ok(T.every(i=>/^https:\/\/server\.arcgisonline\.com\/ArcGIS\/rest\/services\/World_Imagery\/MapServer\/tile\/\d+\/\d+\/\d+$/.test(i.src)),'satellite switch loads Esri imagery tiles');
const t0=T[0].src.split('/').slice(-3).map(Number);ok(t0[1]<=2**t0[0]&&t0[2]<=2**t0[0],'satellite URL order is z/y/x');
ok(/Esri/.test(el.children[5].textContent),'imagery credit shown');
el.fire('click',{target:{closest:()=>({dataset:{m:'street'}})}});
// 5. drag
const c0={...st()};const tg={closest:()=>null};
el.fire('pointerdown',{pointerId:1,clientX:170,clientY:120,target:tg});el.fire('pointermove',{pointerId:1,clientX:270,clientY:120,target:tg});el.fire('pointerup',{pointerId:1,clientX:270,clientY:120,target:tg});
const exp=c0.lng-100/(256*2**c0.z)*360;ok(Math.abs(st().lng-exp)<1e-6&&Math.abs(st().lat-c0.lat)<1e-9,`dragging 100px right moves the map west by exactly 100px (Δlng ${(st().lng-c0.lng).toFixed(6)})`);
// 6. pinch
const z0=st().z;el.fire('pointerdown',{pointerId:1,clientX:120,clientY:120,target:tg});el.fire('pointerdown',{pointerId:2,clientX:220,clientY:120,target:tg});
el.fire('pointermove',{pointerId:2,clientX:320,clientY:120,target:tg});el.fire('pointerup',{pointerId:2,clientX:320,clientY:120,target:tg});el.fire('pointerup',{pointerId:1,clientX:120,clientY:120,target:tg});
ok(Math.abs(st().z-(z0+1))<0.01,`spreading two fingers 2x zooms in one level (${z0.toFixed(2)} -> ${st().z.toFixed(2)})`);
// 7. buttons + persistence
el.fire('click',{target:{closest:()=>({dataset:{m:'out'}})}});ok(Number.isInteger(st().z),'zoom-out button snaps to a whole level');
const keep={...st()};el=mount(lib.mapSvg(DB.sites[0],{lat:12.9005,lng:77.6,acc:20},null,{k:'att1'}));ok(S.mv.att1.lat===keep.lat&&S.mv.att1.z===keep.z,'screen refresh keeps your pan/zoom (no snapping back)');
el.fire('click',{target:{closest:()=>({dataset:{m:'fit'}})}});ok(Math.abs(S.mv.att1.lng-77.6)<0.001,'re-centre button frames the site again');
// 8. live team map
const pins=[{lat:12.9003,lng:77.6001,n:'Asha K',s:'Site A · 2 min ago',on:true,acc:12},{lat:12.95,lng:77.65,n:'Ravi S',s:'Off site · 40 min ago',on:false}];
el=mount(lib.mapSvg(DB.sites[0],null,pins,{all:1,k:'track'}));
ok(/Site A/.test(el.children[2].innerHTML)&&/Site B/.test(el.children[2].innerHTML),'live map shows every site');
ok((el.children[2].innerHTML.match(/class="rp/g)||[]).length===2&&/rp on/.test(el.children[2].innerHTML)&&/>AK</.test(el.children[2].innerHTML),'staff pins drawn with initials; active ones highlighted');
el.fire('pointerdown',{pointerId:1,clientX:100,clientY:100,target:{closest:s=>/\.rp/.test(s)&&!/\.rc/.test(s)?{dataset:{i:'0'}}:null}});el.fire('pointerup',{pointerId:1,clientX:101,clientY:100,target:{}});
ok(/Asha K/.test(el.nextElementSibling.innerHTML)&&/Site A · 2 min ago/.test(el.nextElementSibling.innerHTML)&&/shareLoc/.test(el.nextElementSibling.innerHTML),'tapping a pin shows name, site, last seen and a Share button');
A.shareLoc({dataset:{v:'12.9003|77.6001|Asha K'}});ok(calls[0]&&/maps\.google\.com\/\?q=12\.9003,77\.6001/.test(calls[0][2]),'Share sends a Google Maps link');
// 9. tap to drop the site pin
let picked=null;A.pickPin=(a,b)=>{picked=[a,b]};const sv=S.mv.formnew;
el=mount(lib.mapSvg({lat:0,lng:0},null,null,{pick:1,k:'formnew'}));const c=S.mv.formnew;
el.fire('pointerdown',{pointerId:1,clientX:170,clientY:120,target:{closest:()=>null}});el.fire('pointerup',{pointerId:1,clientX:170,clientY:120,target:{closest:()=>null}});
ok(picked&&Math.abs(picked[0]-c.lat)<1e-6&&Math.abs(picked[1]-c.lng)<1e-6,'tapping the map centre drops the pin exactly at the centre');
el.fire('pointerdown',{pointerId:1,clientX:270,clientY:120,target:{closest:()=>null}});el.fire('pointerup',{pointerId:1,clientX:270,clientY:120,target:{closest:()=>null}});
ok(picked[1]>c.lng,'tapping right of centre drops the pin east of it');
// 10. offline message
el=mount(lib.mapSvg(DB.sites[0],null,null,{k:'off'}));tilesOf(el).slice(0,3).forEach(i=>i.onerror());ok(/No internet/.test(el.children[5].textContent),'offline: shows "No internet — map tiles unavailable"');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)
