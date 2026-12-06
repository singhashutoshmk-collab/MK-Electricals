const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
const sh=c=>cp.execSync(c).toString();
(async()=>{
const net=makeNet(),day=864e5;
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,joined:net.now-90*day}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1,
 bills:[{id:'b1',siteId:'',client:'Mr. Pundol Sir,',addr:'Pune',date:'03-08-2026',title:'Estimation',sub:'',gstPct:18,gstBase:'',adv:0,ts:9,secs:[{n:'LIVING',it:[{n:'LIGHT POINT',q:2,u:'Nos',r:780}]}]}]};
const calls=[];const bridgeOf=who=>({startTracking:j=>calls.push([who,'startTracking',JSON.parse(j)]),stopTracking:()=>calls.push([who,'stopTracking']),setSession:j=>calls.push([who,'setSession',JSON.parse(j)]),clearSession:()=>calls.push([who,'clearSession']),sharePdf:(f,b,t,x)=>calls.push([who,'sharePdf',f,b,t,x])});
// ===== owner phone WITH the new Android shell
net.android=bridgeOf('owner');const O=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});net.android=null;
await O.login('owner','ownerpw1','owner');
O.click('goOnline');O.els['#gpw']={value:'ownerpw1'};O.click('doGoOnline');await O.flush();ok(calls.some(c=>c[0]==='owner'&&c[1]==='setSession'&&c[2].owner===true&&c[2].user==='owner'&&c[2].rt),'once the owner is online, the session is handed to the Android shell (for real notifications)');
// ===== demo data gone
O.nav('#/me');ok(!/sample data/i.test(O.html())&&!/for a demo/i.test(O.html())&&/Go online|Online · Sync now/.test(O.html())&&/Back up data/.test(O.html()),'Profile no longer has "Load sample data" (other options still there)');
// ===== rate card export
O.nav('#/rates');ok(/data-a="ratesPdf"/.test(O.html())&&/data-a="addRate"/.test(O.html()),'Rate card screen has PDF and Add rate buttons');
const before=O.db().rates.length;O.click('addRate');ok(O.db().rates.length===before+1,'(a blank rate row was added)');
net.files.length=0;calls.length=0;O.click('ratesPdf');await O.flush();
ok(calls.some(c=>c[1]==='sharePdf'),'with the new shell the rate card goes straight to the phone share sheet');
// the same through the online route (old shell): use a second owner phone without the bridge
const O2=device(net,P,{mk_ops_v1:O.store.mk_ops_v1,mk_cloud_v1:O.store.mk_cloud_v1,mk_sync_v1:O.store.mk_sync_v1});await O2.flush();O2.nav('#/rates');O2.click('ratesPdf');await O2.flush();
let f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/rc.pdf',f.bytes);let t=sh(`pdftotext -layout ${TMP}/rc.pdf -`);const pages=+/Pages:\s+(\d+)/.exec(sh(`pdfinfo ${TMP}/rc.pdf`))[1];
ok(f&&/^docs\/.+\/Rate-card-/.test(f.name),'old shell: rate card PDF is uploaded and shared as a link');
ok(/RATE CARD/.test(t)&&/Nos = each/.test(t)&&/LIGHT POINT\s+Nos\s+780/.test(t)&&/FAN POINT\s+Nos\s+1,000/.test(t)&&/M\.K\. ELECTRICALS/.test(t),'rate card PDF: your header, title, units note and the rates');
ok(/\b47 items\b/.test(t)&&pages>=2&&(t.match(/\bITEM\b/g)||[]).length===pages,`47 items (the blank row is left out) over ${pages} pages, heading repeated on each`);
const names=[...t.matchAll(/^\s*(\d+)\s+(\S.*?)\s{2,}(Nos|Rft|Mtr|Sqft|Set|Lot)\s+[\d,]+\s*$/gm)].map(m=>m[2]);ok(names.length===47&&[...names].sort((a,b)=>a.localeCompare(b)).join('|')===names.join('|'),'items are in A-Z order');
// ===== staff phone with the new Android shell: background tracking handed to the shell
Object.assign(O.els,{'#en':{value:'Raju'},'#er':{value:'Electrician'},'#eid':{value:'MK010'},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:false,value:''},'#ep':{value:''},'#ej':{value:''}});O.click('saveEmp');await O.flush();await O.runT();
net.android=bridgeOf('staff');const S2=device(net,P);net.android=null;calls.length=0;await S2.login('MK010','temp1234');
const ss=calls.find(c=>c[0]==='staff'&&c[1]==='setSession');ok(ss&&ss[2].user==='MK010'&&ss[2].owner===false&&ss[2].uid&&ss[2].rt&&ss[2].key&&/firebasedatabase\.app/.test(ss[2].db),'staff sign-in gives the shell what it needs to poll for notifications (id, refresh token, key, database)');
S2.nav('#/att');S2.geo({latitude:12.9,longitude:77.6,accuracy:10});S2.click('checkin');S2.geo({latitude:12.9003,longitude:77.6,accuracy:10});await S2.flush();
const st=calls.filter(c=>c[0]==='staff'&&c[1]==='startTracking');ok(st.length===1&&st[0][2].uid&&st[0][2].rt&&st[0][2].name==='Raju','check-in starts the native tracking service (once) with the sign-in details');
ok(!S2.watching(),'the web page does not also track (no double position updates)');
S2.click('checkout');S2.geo({latitude:12.9003,longitude:77.6,accuracy:10});await S2.flush();ok(calls.some(c=>c[0]==='staff'&&c[1]==='stopTracking'),'check-out stops the tracking service');
S2.click('checkin');S2.geo({latitude:12.9003,longitude:77.6,accuracy:10});await S2.flush();calls.length=0;S2.nav('#/me');S2.click('logout');S2.click('doConfirm');await S2.flush();
ok(calls.some(c=>c[1]==='stopTracking')&&calls.some(c=>c[1]==='clearSession'),'signing out stops tracking and clears the shell\'s saved session');
// ===== owner never tracked
ok(!calls.some(c=>c[0]==='owner'&&c[1]==='startTracking'),'the owner is never tracked');
// ===== PDFs go to the share sheet natively (no upload, even offline)
net.files.length=0;calls.length=0;net.online=false;O.nav('#/bill?id=b1');O.click('billPdf');await O.flush();net.online=true;
const sp=calls.find(c=>c[0]==='owner'&&c[1]==='sharePdf');ok(sp&&/^Mr-Pundol-Sir-\d\d-\d\d-\d{4}\.pdf$/.test(sp[2])&&Buffer.from(sp[3],'base64').slice(0,5).toString()==='%PDF-'&&/Bill/.test(sp[4])&&/Total/.test(sp[5]),'new shell: the bill PDF is handed straight to the share sheet as a real file');
ok(net.files.length===0,'nothing is uploaded, and it works with no internet');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
