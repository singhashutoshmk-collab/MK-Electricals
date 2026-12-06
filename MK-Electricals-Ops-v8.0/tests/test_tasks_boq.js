const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
const sh=c=>cp.execSync(c).toString();
(async()=>{
const net=makeNet(),day=864e5;
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,joined:net.now-90*day}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1,
 bills:[{id:'zb',siteId:'',client:'Zero Test',addr:'Pune',date:'01-01-2027',title:'Estimation',sub:'',gstPct:0,gstBase:'',adv:0,ts:5,secs:[{n:'LIVING',it:[{n:'LIGHT POINT',q:3,u:'Nos',r:780},{n:'ZERO ITEM',q:0,u:'Nos',r:500}]},{n:'EMPTY ROOM',it:[{n:'ONLY ZERO',q:0,u:'Nos',r:100}]},{n:'KITCHEN',it:[{n:'FAN POINT',q:2,u:'Nos',r:1000}]}]}]};
const O=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});await O.login('owner','ownerpw1','owner');O.click('goOnline');O.els['#gpw']={value:'ownerpw1'};O.click('doGoOnline');await O.flush();
const mkEmp=async(id,name)=>{Object.assign(O.els,{'#en':{value:name},'#er':{value:'Electrician'},'#eid':{value:id},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:false,value:''},'#ep':{value:''},'#ej':{value:''}});O.click('saveEmp');await O.flush();await O.runT()};
await mkEmp('MK010','Raju');await mkEmp('MK011','Asha');
const S2=device(net,P);await S2.login('MK010','temp1234');
const notifTo=(d,to,title)=>d.db().notifs.some(n=>n.to===to&&n.title===title);
// ================= TASKS =================
Object.assign(O.els,{'#tt':{value:'Fix main panel'},'#tu':{value:'MK010'},'#ts':{value:'s1'},'#td':{value:'2026-12-01'},'#tm':{value:'09:00'},'#tdt':{value:'bring tester'}});
O.click('saveTask');await O.flush();const tid=O.db().tasks[0].id;
O.nav('#/tasks');ok(new RegExp('data-v="assign\\?id='+tid+'"').test(O.html()),'owner: tapping a task now opens it');
O.nav('#/assign?id='+tid);ok(/Edit Task/.test(O.html())&&/Save changes/.test(O.html())&&/data-a="delTask"/.test(O.html()),'task screen shows Edit Task with Save and Delete');
ok(/value="Fix main panel"/.test(O.html())&&/value="2026-12-01"/.test(O.html())&&/value="09:00"/.test(O.html())&&/bring tester/.test(O.html())&&/<option value="MK010" selected>/.test(O.html()),'form is pre-filled: title, assignee, due date and time, details');
Object.assign(O.els,{'#tt':{value:'Fix main panel + label MCBs'},'#tu':{value:'MK010'},'#ts':{value:'s1'},'#td':{value:'2026-12-05'},'#tm':{value:'10:30'},'#tdt':{value:'bring tester and labels'}});O.fire('click',{target:{closest:()=>({dataset:{a:'seg',n:'tprio',v:'high'},parentNode:{children:[]}})}});
O.click('saveTaskEdit',{v:tid});await O.flush();await O.runT();let t1=O.db().tasks[0];
ok(t1.title==='Fix main panel + label MCBs'&&t1.due==='2026-12-05 10:30'&&t1.priority==='high'&&t1.details==='bring tester and labels'&&t1.status==='pending','edit saved: title, due date/time, priority and details (status kept)');
ok(notifTo(O,'MK010','Task updated'),'the assigned person is notified "Task updated"');
await S2.tick(15000);ok(S2.db().tasks[0]&&S2.db().tasks[0].title==='Fix main panel + label MCBs','the change reaches the staff phone');
// reassign
Object.assign(O.els,{'#tu':{value:'MK011'}});O.nav('#/assign?id='+tid);Object.assign(O.els,{'#tt':{value:'Fix main panel + label MCBs'},'#tu':{value:'MK011'},'#ts':{value:'s1'},'#td':{value:'2026-12-05'},'#tm':{value:'10:30'},'#tdt':{value:'bring tester and labels'}});
O.click('saveTaskEdit',{v:tid});await O.flush();await O.runT();
ok(O.db().tasks[0].uid==='MK011'&&notifTo(O,'MK010','Task reassigned')&&notifTo(O,'MK011','New task assigned'),'reassigning: old person told it was reassigned, new person told it is theirs');
// delete (with a pending approval attached)
const st=JSON.parse(O.store.mk_ops_v1);st.tasks[0].status='review';st.appr.push({id:'ap1',type:'Tasks',uid:'MK011',siteId:'s1',item:'x',ts:1,status:'pending',ref:tid},{id:'ap2',type:'Tasks',uid:'MK011',siteId:'s1',item:'old',ts:1,status:'approved',ref:'other'});O.store.mk_ops_v1=JSON.stringify(st);
const O2=device(net,P,O.store);await O2.flush();O2.nav('#/assign?id='+tid);
O2.click('delTask',{v:tid});ok(/Delete this task\?/.test(O2.modal()),'delete asks for confirmation');O2.click('doConfirm');await O2.flush();await O2.runT();
ok(O2.db().tasks.length===0&&!O2.db().appr.some(a=>a.ref===tid)&&O2.db().appr.some(a=>a.id==='ap2'),'task deleted, its pending approval removed, unrelated approvals untouched');
ok(!net.store.d||!net.store.d.tasks,'deleted online too');ok(notifTo(O2,'MK011','Task removed'),'the person is told the task was removed');
// ================= BOQ: more than six item types =================
const R=device(net,P,{mk_ops_v1:O2.store.mk_ops_v1,mk_cloud_v1:O2.store.mk_cloud_v1,mk_sync_v1:O2.store.mk_sync_v1});await R.flush();
R.nav('#/room?site=s1');ok(/Other items/.test(R.html())&&/Add item \(wire, MCB, DB/.test(R.html()),'room survey now has an "Other items" section');
R.fire('input',{target:{dataset:{a:'rname'},value:'LIVING',type:'text',tagName:'INPUT'}});R.els['#rn']={value:'LIVING'};for(let i=0;i<3;i++)R.click('cnt',{v:'light:1'});
R.click('rxAdd');const lr=R.db().rates.find(r=>r.n==='1SQMM LIGHTING RUNNING'),mcb=R.db().rates.find(r=>r.n==='40AMP 4P MCB FIXING');
ok(/Add item/.test(R.modal())&&/1SQMM LIGHTING RUNNING/.test(R.modal())&&R.db().rates.length>=40,'picker lists your whole rate card (wire running, MCBs, DBs …)');
R.click('rxPick',{v:lr.id});R.click('rxPick',{v:mcb.id});R.click('rxCustom');
R.fire('input',{target:{dataset:{a:'rxq',i:'0'},value:'720',type:'text',tagName:'INPUT'}});R.fire('input',{target:{dataset:{a:'rxn',i:'2'},value:'WP DB 8 WAY',type:'text',tagName:'INPUT'}});R.fire('input',{target:{dataset:{a:'rxq',i:'2'},value:'0',type:'text',tagName:'INPUT'}});
R.click('saveRoom',{v:'',s:'s1'});await R.flush();await R.runT();let sv=R.db().surveys[0];
ok(sv&&sv.room==='LIVING'&&sv.c.light===3&&sv.x.length===2&&sv.x[0].n==='1SQMM LIGHTING RUNNING'&&sv.x[0].q===720&&sv.x[0].u==='Rft'&&sv.x[1].n==='40AMP 4P MCB FIXING'&&sv.x[1].q===1,'room saved with 3 lights + 2 other items (the 0-quantity custom item was dropped)');
R.nav('#/boq');ok(/3 light/.test(R.html())&&/\+2 other items/.test(R.html()),'BOQ list shows "+2 other items"');
R.click('boqExport');const tx=R.modal();ok(/Other items/.test(tx)&&/1SQMM LIGHTING RUNNING&quot;,720,Rft|1SQMM LIGHTING RUNNING",720,Rft/.test(tx),'text summary lists the other items');
R.click('boqPdf');await R.flush();let f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/b.pdf',f.bytes);let txt=sh(`pdftotext -layout ${TMP}/b.pdf -`);
ok(/OTHER ITEMS/.test(txt)&&/1SQMM LIGHTING RUNNING/.test(txt)&&/720\s+Rft/.test(txt)&&/40AMP 4P MCB FIXING/.test(txt)&&!/WP DB 8 WAY/.test(txt),'BOQ PDF prints an "Other items" table with quantity and unit');
ok(/LIGHT/.test(txt)&&!/FAN/.test(txt)&&!/SWITCHES/.test(txt)&&/1 room surveyed · 3 points · 2 other items/.test(txt),'BOQ PDF shows only the columns that have something in them');
R.nav('#/boq');R.click('newBill',{v:'s1'});const nb=R.db().bills.find(b=>b.id!=='zb');
ok(nb&&nb.secs[0].it.length===3&&nb.secs[0].it[1].n==='1SQMM LIGHTING RUNNING'&&nb.secs[0].it[1].q===720&&nb.secs[0].it[1].r===33,'"Make bill" carries the extra items with their rates (720 Rft × ₹33)');
// ================= zero quantity never prints =================
R.nav('#/bill?id=zb');ok(/Items with quantity 0 are left out of the PDF/.test(R.html()),'bill editor explains that quantity 0 is not printed');
R.click('billPdf');await R.flush();f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/z.pdf',f.bytes);txt=sh(`pdftotext -layout ${TMP}/z.pdf -`);
ok(/LIGHT POINT/.test(txt)&&/FAN POINT/.test(txt)&&!/ZERO ITEM/.test(txt)&&!/ONLY ZERO/.test(txt)&&!/EMPTY ROOM/.test(txt),'bill PDF leaves out zero-quantity items and sections that end up empty');
ok(/A\)\s+LIVING/.test(txt)&&/B\)\s+KITCHEN/.test(txt)&&/TOTAL\s+2340/.test(txt)&&/TOTAL\s+2000/.test(txt),'sections are re-lettered A, B with the right totals (2340, 2000)');
const sm=R.db().bills.find(b=>b.id==='zb');R.click('billText');const bt=net.shared[net.shared.length-1][1];ok(!/EMPTY ROOM/.test(bt)&&/A\) LIVING: ₹ 2,340/.test(bt)&&/B\) KITCHEN: ₹ 2,000/.test(bt)&&/TOTAL: ₹ 4,340/.test(bt),'the Text share matches the PDF');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
