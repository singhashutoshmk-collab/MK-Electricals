const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const P=__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
const seed=()=>({users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'S3cret!x',mustChange:false},{id:'MK001',name:'Ravi',role:'employee',pass:'demo123',siteId:'s1'}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1});
const mk=()=>{const net=makeNet();return {net,d:device(net,P,{mk_ops_v1:JSON.stringify(seed())})}};
(async()=>{
let {net,d}=mk();
ok(!JSON.stringify(d.db()).includes('S3cret')&&d.db().users.every(u=>u.ph&&!u.pass),'legacy plaintext passwords converted on first launch');
await d.login('owner','S3cret!x','owner');ok(d.db().sess==='owner','legacy owner logs in with existing password (local mode)');
// lockout
({net,d}=mk());for(let i=0;i<5;i++)await d.login('owner','bad'+i,'owner');
let m=await d.login('owner','S3cret!x','owner');ok(d.db().sess===null&&/Too many/.test(m),'5 wrong attempts lock the ID: "'+m+'"');
net.now+=31000;await d.login('owner','S3cret!x','owner');ok(d.db().sess==='owner','lock expires after 30 s');
// employee tab & role isolation
({net,d}=mk());await d.login('MK001','demo123');ok(d.db().sess==='MK001','employee login works');
({net,d}=mk());await d.login('MK001','demo123','owner');ok(d.db().sess===null,'employee cannot use the Owner tab');
// password change in local mode
({net,d}=mk());await d.login('owner','S3cret!x','owner');
d.els['#np1']={value:'S3cret!x'};d.els['#np2']={value:'S3cret!x'};d.els['#perr']={textContent:''};d.click('setpw');await d.flush();
ok(/different password/.test(d.els['#perr'].textContent),'password change rejects the current password');
d.els['#np1']={value:'NewPass99'};d.els['#np2']={value:'NewPass99'};d.click('setpw');await d.flush();
ok(!JSON.stringify(d.db()).includes('NewPass99'),'new password stored hashed');
const s=d.db();s.sess=null;const d2=device(net,P,{mk_ops_v1:JSON.stringify(s)});
await d2.login('owner','S3cret!x','owner');ok(d2.db().sess===null,'old password rejected');await d2.login('owner','NewPass99','owner');ok(d2.db().sess==='owner','new password works after restart');
// attendance states
const att=async()=>{({net,d}=mk());await d.login('MK001','demo123');d.nav('#/att')};
await att();ok(/Finding your location/.test(d.html())&&d.geoPending(),'opening Attendance auto-starts GPS');
d.geo({latitude:12.9,longitude:77.6,accuracy:12});ok(/at Site A/.test(d.html())&&/Inside the site boundary/.test(d.html()),'good fix at site: ready to check in');
await att();d.geo({latitude:12.95,longitude:77.6,accuracy:12});ok(/m from Site A/.test(d.html())&&/Move closer/.test(d.html()),'far away: "N m from Site A"');
await att();d.geo({latitude:12.9,longitude:77.6,accuracy:140});ok(/Weak GPS signal/.test(d.html())&&!d.geoPending(),'±140 m: "Weak GPS signal", no retry loop');
d.click('checkin');d.geo({latitude:12.9,longitude:77.6,accuracy:140});ok(d.db().att.length===0,'weak signal: not recorded until confirmed');
d.click('doConfirm');await d.flush();let r=d.db().att[0];ok(r&&r.ver===false&&r.far===false,'confirmed weak check-in saved as unverified');
ok(d.db().notifs.some(n=>/not verified/.test(n.title)),'owner alerted about unverified check-in');
await att();d.geo({latitude:12.9,longitude:77.6,accuracy:10});d.click('checkin');d.click('checkin');d.click('checkin');d.geo({latitude:12.9003,longitude:77.6,accuracy:10});await d.flush();
ok(d.db().att.length===1&&d.db().att[0].ver===true,'triple-tap check-in: exactly one verified record');
d.click('checkin');ok(d.db().att.length===1,'checking in again while already in: no duplicate');
await att();d.geo({latitude:12.95,longitude:77.6,accuracy:12});d.click('checkin');d.geo({latitude:12.95,longitude:77.6,accuracy:12});ok(d.db().att.length===0,'outside boundary needs confirmation');
d.click('doConfirm');await d.flush();r=d.db().att[0];ok(r&&r.far===true&&r.ver===false,'outside check-in saved as far + unverified');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
