const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');
const P=__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{
const net=makeNet();
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,photo:'data:image/png;base64,AAAA'}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[{id:'t1',title:'Fix panel',status:'open'}],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1};
// 1. owner phone, old local-only data: signs in locally (no cloud account yet)
const P1=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});
let msg=await P1.login('owner','ownerpw1','owner');
ok(P1.db().sess==='owner','owner signs in with existing local data (no cloud account yet)');
// 2. go online
P1.click('goOnline');P1.els['#gpw']={value:'ownerpw1'};P1.click('doGoOnline');await P1.flush();
const T=JSON.stringify(net.store);
ok(!!net.store.meta&&net.store.meta.ownerUid,'owner claims the shared account (meta/ownerUid set)');
ok(net.store.d.users.owner&&net.store.d.users.owner.uid===net.store.meta.ownerUid,'owner profile uploaded with its online id');
ok(net.store.d.sites.s1&&net.store.d.tasks.t1,'sites and tasks uploaded');
ok(!/ownerpw1|"ph"|"salt"|data:image/.test(T),'no passwords, hashes or photos reach the server');
ok(P1.db().users[0].photo.startsWith('data:'),'owner photo is still on the owner phone');
// 3. owner creates an employee (online account + membership)
Object.assign(P1.els,{'#en':{value:'Asha K'},'#er':{value:'Electrician'},'#eid':{value:'MK010'},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:true,value:''},'#ep':{value:''},'#ej':{value:''}});
P1.click('saveEmp');await P1.flush();await P1.runT();
const emp=net.acc['mk010@mkops.app'];
ok(!!emp,'employee gets an online sign-in account');
ok(emp&&net.store.members[emp.uid]===true,'employee added to members (rules gate)');
ok(net.store.d.users.MK010&&net.store.d.users.MK010.uid===emp.uid&&net.store.d.users.MK010.mustChange===true&&!('pass' in net.store.d.users.MK010),'employee profile shared (no password in it)');
// 4. employee phone (fresh install)
const P2=device(net,P);
msg=await P2.login('MK010','wrongpass');
ok(P2.db&&!P2.store.mk_ops_v1||P2.db().sess!=='MK010','wrong password: not signed in ("'+msg+'")');
msg=await P2.login('MK010','temp1234');
let d2=P2.db();
ok(d2.sess==='MK010','employee signs in on their own phone with the ID + temporary password');
ok(d2.sites.some(s=>s.id==='s1')&&d2.users.some(u=>u.id==='MK010'),'shared sites/staff arrive on the employee phone');
ok(!d2.users.find(u=>u.id==='owner').ph,'default local owner/owner123 account does not survive on a staff phone');
ok(d2.users.find(u=>u.id==='MK010').mustChange===true,'employee is asked to change the temporary password');
P2.els['#np1']={value:'NewStaffPw1'};P2.els['#np2']={value:'NewStaffPw1'};P2.els['#perr']={textContent:''};P2.click('setpw');await P2.flush();await P2.runT();
ok(net.acc['mk010@mkops.app'].pw==='NewStaffPw1','password change updates the online account');
ok(net.store.d.users.MK010.mustChange===false,'mustChange cleared online');
// 5. employee checks in: verified, server-timed, live position
P2.nav('#/att');P2.geo({latitude:12.9,longitude:77.6,accuracy:10});P2.click('checkin');P2.geo({latitude:12.9003,longitude:77.6,accuracy:10});await P2.flush();await P2.runT();
const att=Object.values(net.store.d.att||{});
ok(att.length===1&&att[0].ver===true&&att[0].uid==='MK010','verified check-in appears online');
ok(att[0]&&Math.abs(att[0].in-(net.now+90000))<3000,'check-in time uses server clock, not the phone clock (phone is 90 s behind)');
ok(!!net.store.pos[emp.uid]&&net.store.pos[emp.uid].lat>=12.9&&net.store.pos[emp.uid].ts>0,'live position published');
ok(P2.watching(),'live tracking running while on shift');
net.now+=30000;P2.watch({latitude:12.9010,longitude:77.6005,accuracy:12});await P2.flush();
ok(net.store.pos[emp.uid].lat===12.901,'moving staff position updates online');
// 6. owner sees it
await P1.tick(15000);
const d1=P1.db();
ok(d1.att.length===1&&d1.att[0].uid==='MK010','owner phone receives the check-in');
P1.nav('#/track');ok(/Asha K/.test(P1.html())&&/GPS/.test(P1.html()),'Live Tracking screen lists the staffer with GPS age');
// 7. checkout stops tracking
P2.click('checkout');P2.geo({latitude:12.9003,longitude:77.6,accuracy:10});await P2.flush();
ok(!P2.watching(),'tracking stops at check-out');
// 8. deletes propagate (owner removes a task)
const s=JSON.parse(P1.store.mk_ops_v1);s.tasks=[];P1.store.mk_ops_v1=JSON.stringify(s);
const P1b=device(net,P,P1.store);await P1b.flush();
ok(!net.store.d||!net.store.d.tasks,'deleting a task on the owner phone removes it online');
await P2.tick(15000);ok(P2.db().tasks.length===0,'… and it disappears on the employee phone');
// 9. offline
net.online=false;
const s2=JSON.parse(P2.store.mk_ops_v1);s2.sess=null;const st3={...P2.store,mk_ops_v1:JSON.stringify(s2)};delete st3.mk_cloud_v1;
const P3=device(net,P,st3);
msg=await P3.login('MK010','NewStaffPw1');ok(P3.db().sess==='MK010','offline: staff can still open the app with their password');
const P3b=device(net,P,{...st3,mk_ops_v1:JSON.stringify(s2)});msg=await P3b.login('MK010','nope');ok(P3b.db().sess!=='MK010','offline: wrong password still rejected');
net.online=true;
// 10. owner on a second phone
const P4=device(net,P);msg=await P4.login('owner','ownerpw1','owner');
ok(P4.db().sess==='owner'&&P4.db().sites.length===1,'owner signs in on a new phone and gets all data');
const P5=device(net,P);msg=await P5.login('MK010','NewStaffPw1','owner');ok(P5.db().sess!=='MK010','staff ID cannot sign in through the Owner tab');
// 11. strangers & token refresh
const stranger=await net.fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=k',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'x@y.z',password:'abcdef'})}).then(r=>r.json());
const rd=await net.fetch(net.store?'https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app/d.json?auth='+stranger.idToken:'');
ok(rd.status===401,'someone who self-registers (not staff) cannot read company data');
net.now+=2*3600*1000;await P1.tick(15000);ok(net.refreshes>=1,'expired sign-in is refreshed automatically');
ok(!/ownerpw1|temp1234|NewStaffPw1|owner123|data:image/.test(JSON.stringify(net.store)),'final check: no passwords or photos anywhere on the server');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
