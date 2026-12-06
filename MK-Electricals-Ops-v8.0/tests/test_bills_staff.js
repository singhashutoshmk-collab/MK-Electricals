const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{
const net=makeNet();
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],
 surveys:[{id:'sv1',siteId:'s1',room:'LIVING',c:{light:23,fan:1,sw:5,sock:8,ac:2},ts:1,by:'owner'},{id:'sv2',siteId:'s1',room:'KITCHEN',c:{light:12,fan:2},ts:2,by:'owner'}],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1};
const P1=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});await P1.login('owner','ownerpw1','owner');
P1.click('goOnline');P1.els['#gpw']={value:'ownerpw1'};P1.click('doGoOnline');await P1.flush();
Object.assign(P1.els,{'#en':{value:'Asha K'},'#er':{value:'Electrician'},'#eid':{value:'MK010'},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:true,value:''},'#ep':{value:''},'#ej':{value:''}});
P1.click('saveEmp');await P1.flush();await P1.runT();
const P2=device(net,P);await P2.login('MK010','temp1234');ok(P2.db().sess==='MK010','setup: staff signed in on their own phone');
const emp=net.acc['mk010@mkops.app'];
// ---- STAFF EDIT
P1.els['#en']={value:'zzz'};P1.nav('#/newemp?id=MK010');
ok(/Edit Employee/.test(P1.html())&&/Save changes/.test(P1.html())&&/Login ID: <b>MK010/.test(P1.html()),'tapping the pencil opens "Edit Employee" with Save and Delete');
ok(P1.els['#en'].value==='Asha K','edit form is pre-filled with the current name');
Object.assign(P1.els,{'#en':{value:'Asha Kulkarni'},'#er':{value:'Foreman'},'#ep':{value:'9999999999'},'#es':{value:'s1'},'#ej':{value:'2024-05-01'}});
P1.click('saveEmpEdit',{v:'MK010'});await P1.flush();await P1.runT();
const u1=P1.db().users.find(u=>u.id==='MK010');ok(u1.name==='Asha Kulkarni'&&u1.title==='Foreman'&&u1.phone==='9999999999','changes saved on the owner phone');
ok(net.store.d.users.MK010.name==='Asha Kulkarni'&&net.store.d.users.MK010.uid===emp.uid&&net.store.members[emp.uid]===true,'changes shared online; staff keeps their login and access');
// ---- BILLS
P1.nav('#/bills');ok(/No bills yet/.test(P1.html()),'Bills screen starts empty');ok(P1.db().rates.length>=40,'rate card pre-filled with your rates ('+P1.db().rates.length+' items)');
P1.click('newBill',{v:'s1'});let b=P1.db().bills[0];
ok(b&&b.secs.length===2&&b.secs[0].n==='LIVING'&&b.secs[0].it.length===5,'"Make bill" turns each surveyed room into a section with its items');
const li=b.secs[0].it.find(i=>i.n==='LIGHT POINT');ok(li&&li.q===23&&li.r===780,'LIGHT POINT: 23 × ₹780 taken from your rate card');
P1.nav('#/bill?id='+b.id);ok(/LIVING/.test(P1.html())&&/Summary/.test(P1.html()),'bill editor shows sections and summary');
const inp=(a,d,v)=>P1.fire('input',{target:{dataset:{a,...d},value:v,type:'text',tagName:'INPUT'}});
inp('bi',{s:'0',i:'0',f:'q'},'25');ok(P1.els['#a0_0'].textContent==='19,500'&&/37,060/.test(P1.els['#st0'].textContent),'editing a quantity updates the line amount and section total live');
inp('bf',{k:'client'},'Mr. Pundol Sir,');inp('bf',{k:'addr'},'Dhole Patil Road, Pune MH');inp('bfn',{k:'gstBase'},'200000');inp('bfn',{k:'adv'},'50000');
ok(P1.els['#sTot'].textContent==='₹ 48,420'&&P1.els['#sGst'].textContent==='₹ 36,000'&&P1.els['#sGrand'].textContent==='₹ 84,420'&&P1.els['#sBal'].textContent==='₹ 34,420','total, GST on part of the amount, grand total and balance are right and in Indian format');
P1.click('addItem',{v:'1'});ok(/Add items/.test(P1.modal())&&/LIGHT POINT/.test(P1.modal()),'"Add item" opens the rate card');
const tw=P1.db().rates.find(r=>r.n==='TWO WAY POINT');P1.click('pick',{v:tw.id});P1.click('pickDone');await P1.runT();
ok(P1.db().bills[0].secs[1].it.length===3&&P1.db().bills[0].secs[1].it[2].r===1365,'picked item added with its rate (TWO WAY POINT ₹1365)');
P1.click('delItem',{v:'1:2'});P1.click('addSec');P1.click('delSec',{v:'2'});P1.click('doConfirm');await P1.runT();ok(P1.db().bills[0].secs.length===2&&P1.db().bills[0].secs[1].it.length===2,'delete item / add section / delete section work');
// ---- PDF through the app
P1.click('billPdf');await P1.flush();
const f=net.files[0];ok(f&&f.bytes.slice(0,5).toString()==='%PDF-'&&f.type==='application/pdf'&&/^bills\/[^/]+\/Mr-Pundol-Sir-/.test(f.name),'PDF created and uploaded to your Firebase Storage');
fs.writeFileSync(TMP+'/app.pdf',f.bytes);const txt=cp.execSync('pdftotext -layout '+TMP+'/app.pdf -').toString();
ok(/M\.K\. ELECTRICALS/.test(txt)&&/MR\. PUNDOL SIR,/.test(txt)&&/84,420/.test(txt)&&/Page 1 of 1/.test(txt),'PDF has your header, client, totals and footer page number');
const sh=net.shared[net.shared.length-1];ok(/Open PDF: https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/mk-electricals-management\.firebasestorage\.app\/o\/bills%2F.+token=tok1/.test(sh[1])&&/84,420/.test(sh[1]),'share sheet opens with a link to the PDF and the total');
P1.click('billText');ok(/TOTAL: ₹ 48,420/.test(net.shared[net.shared.length-1][1]),'"Text" shares a plain summary');
net.storageOn=false;P1.click('billPdf');await P1.flush();ok(/not ready/.test(P1.modal())&&/Storage/.test(P1.modal()),'if Storage is not enabled, a clear message tells you what to switch on');net.storageOn=true;
// ---- YOUR REAL BILL through the app
const d=JSON.parse(fs.readFileSync(__dirname+'/billdata.json','utf8'));const s=JSON.parse(P1.store.mk_ops_v1);
s.bills.push({id:'big',siteId:'',client:'Mr. Pundol Sir,',addr:'Dhole Patil Road, Pune MH',date:'03-08-2026',title:'Estimation for electricals supreme wirring with polycab wire, daimond mms pvc pipe\nD link lain cable,Finolex T.V. cable, Schneider M.C.B',sub:'without switch',secs:d.secs,gstPct:18,gstBase:200000,adv:600000,ts:9});P1.store.mk_ops_v1=JSON.stringify(s);
const P1b=device(net,P,P1.store);await P1b.flush();P1b.nav('#/bill?id=big');P1b.click('billPdf');await P1b.flush();
const big=net.files[net.files.length-1];fs.writeFileSync(TMP+'/big.pdf',big.bytes);const t2=cp.execSync('pdftotext -layout '+TMP+'/big.pdf -').toString(),info=cp.execSync('pdfinfo '+TMP+'/big.pdf').toString();
ok(/Pages:\s+4/.test(info)&&/7,04,959/.test(t2)&&/7,40,959/.test(t2)&&/1,40,959/.test(t2)&&/6,00,000/.test(t2)&&/36,000/.test(t2),'YOUR bill through the app: 4 pages, ₹7,04,959 + GST ₹36,000 = ₹7,40,959, balance ₹1,40,959');
ok(/Page 4 of 4/.test(t2)&&(t2.match(/ELECTRICALS CONTRACTER/g)||[]).length===4,'header and footer on every page');
console.log('qpdf:',cp.execSync('qpdf --check '+TMP+'/big.pdf 2>&1 | tail -2').toString().replace(/\n/g,' '));
// ---- privacy: staff never see money
await P2.tick(15000);ok(P2.db().bills.length===0&&P2.db().rates.length===0,'staff phone has no bills or rates');
const tk=JSON.parse(P2.store.mk_cloud_v1).idt;const rr=await net.fetch('https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app/o.json?auth='+tk);ok(rr.status===401&&!!net.store.o.bills,'bills exist online, but the server refuses staff access');
ok(P2.db().users.find(u=>u.id==='MK010').name==='Asha Kulkarni','staff phone received the edited name');
// ---- STAFF DELETE
P1.click('delEmp',{v:'MK010'});P1.click('doConfirm');await P1.flush();await P1.runT();
ok(P1.db().users.find(u=>u.id==='MK010').removed===true&&!(net.store.members||{})[emp.uid],'delete: marked removed and online access revoked');
P1.nav('#/staff');ok(!/Asha Kulkarni/.test(P1.html()),'deleted person disappears from the Staff list');
await P2.tick(15000);ok(P2.db().sess===null,'their phone is signed out automatically at the next sync');
const P5=device(net,P);await P5.login('MK010','temp1234');ok(P5.db().sess!=='MK010','they cannot sign back in');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
