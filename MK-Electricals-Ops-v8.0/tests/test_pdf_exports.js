const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
const sh=c=>cp.execSync(c).toString();
(async()=>{
const net=makeNet();
// a real JPEG photo for the ID card
const jpgB64=sh(`python3 -c "
from PIL import Image;import io,base64
im=Image.new('RGB',(90,120));px=im.load()
for x in range(90):
  for y in range(120):px[x,y]=(40+x*2,90+y,160-x)
b=io.BytesIO();im.save(b,'JPEG',quality=80);print(base64.b64encode(b.getvalue()).decode())"`).trim();
const photo='data:image/jpeg;base64,'+jpgB64;
const day=864e5,base=net.now;const att=[];
for(let i=0;i<70;i++){const uid=i%2?'MK001':'MK002',t=base-(i%6)*day-((i*37)%300)*6e4-2*36e5;att.push({id:'a'+i,uid,siteId:'s1',in:t,out:t+8*36e5,far:i%11===0,ver:i%11!==0&&i%7!==0})}
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,joined:base-400*day},
 {id:'MK001',name:'Ravi Sharma',role:'employee',title:'Electrician',pass:'demo123',siteId:'s1',joined:base-200*day,photo},
 {id:'MK002',name:'Asha Kulkarni',role:'employee',title:'Foreman',pass:'demo123',siteId:'s1',joined:base-100*day}],
 sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att,tasks:[],mats:[],tools:[],
 surveys:[{id:'sv1',siteId:'s1',room:'LIVING',c:{light:23,fan:1,sw:5,sock:8,ac:2},ts:1,by:'owner'},{id:'sv2',siteId:'s1',room:'KITCHEN',c:{light:12,fan:2},ts:2,by:'owner'},{id:'sv3',siteId:'s1',room:'DINNING AND DOUBLE HEIGHT',c:{light:20,sw:3,sock:2,ac:2},ts:3,by:'owner'}],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:3};
const O=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});await O.login('owner','ownerpw1','owner');
O.click('goOnline');O.els['#gpw']={value:'ownerpw1'};O.click('doGoOnline');await O.flush();
const own=net.store.meta.ownerUid;const last=()=>net.files[net.files.length-1];
const text=f=>{fs.writeFileSync(TMP+'/x.pdf',f.bytes);return sh(`pdftotext -layout ${TMP}/x.pdf -`)};
// ---------- BOQ
O.nav('#/boq');O.click('boqExport');ok(/>Text<\/button>/.test(O.modal())&&/data-a="boqPdf"/.test(O.modal()),'BOQ summary now offers Text and PDF');
O.click('boqPdf');await O.flush();let f=last(),t=text(f);
ok(f&&f.name.startsWith(`docs/${own}/BOQ-Site-A-`)&&f.bytes.slice(0,5).toString()==='%PDF-','BOQ PDF uploaded to your storage');
ok(/M\.K\. ELECTRICALS/.test(t)&&/BOQ \/ SITE SURVEY/.test(t)&&/SITE:\s+SITE A/.test(t)&&/LIVING/.test(t)&&/KITCHEN/.test(t)&&/DINNING AND DOUBLE HEIGHT/.test(t)&&/Computer generated document/.test(t),'BOQ PDF: header, title, site, full room names (no cut-off) and footer');
ok(/TOTAL\s+55\s+3\s+8\s+10\s+4\s+80/.test(t)&&/3 rooms surveyed · 80 points/.test(t)&&!/TV\/DATA/.test(t),'BOQ totals are right (55 lights, 3 fans, 8 switches, 10 sockets, 4 AC = 80 points) and the all-zero TV column is left out');
// ---------- REPORT
O.nav('#/reports');O.click('export');ok(/data-a="reportPdf"/.test(O.modal()),'report export offers PDF');
O.click('reportPdf');await O.flush();f=last();t=text(f);const pages=+/Pages:\s+(\d+)/.exec(sh(`pdfinfo ${TMP}/x.pdf`))[1];
ok(f.name.startsWith(`docs/${own}/Report-week-`)&&/ATTENDANCE & ACTIVITY REPORT/.test(t)&&/Last 7 days/.test(t),'report PDF uploaded with title and period');
ok(/ATTENDANCE RATE/.test(t)&&/HOURS WORKED/.test(t)&&/Ravi Sharma/.test(t)&&/Asha Kulkarni/.test(t)&&/Verified/.test(t)&&/Outside/.test(t)&&/Unverified/.test(t),'report PDF: KPIs, both staff, and Verified / Unverified / Outside marks');
ok(pages>=2&&(t.match(/EMPLOYEE/g)||[]).length===pages&&new RegExp('Page '+pages+' of '+pages).test(t),`70 attendance rows flow over ${pages} pages with the table heading repeated on every page`);
ok(/70 attendance records/.test(t),'row count line is correct');
// ---------- ID CARD
const staff=device(net,P);await O.tick(15000);
Object.assign(O.els,{'#en':{value:'Ravi X'}});
O.click('idPdf',{v:'MK001'});await O.flush();f=last();t=text(f);
const info=sh(`pdfimages -list ${TMP}/x.pdf`);
ok(f.name.startsWith(`docs/${own}/ID-MK001-`)&&/STAFF IDENTITY CARD/.test(t)&&/RAVI SHARMA/.test(t)&&/ID: MK001/.test(t)&&/SITE/.test(t)&&/Site A/.test(t)&&/VALID UNTIL/.test(t),'ID card PDF has name, ID, site, joined and valid-until');
ok(/\b90\s+120\b/.test(info.replace(/\s+/g,' ').replace(/ image rgb /,' ')) || /90\s+120/.test(info),'staff photo is embedded in the card (90×120 JPEG)');
sh(`pdftoppm -r 110 -png -f 1 -l 1 ${TMP}/x.pdf ${TMP}/idcard`);fs.copyFileSync(`${TMP}/idcard-1.png`,`${TMP}/idcard_photo.png`);
O.click('idPdf',{v:'MK002'});await O.flush();f=last();t=text(f);ok(/ASHA KULKARNI/.test(t)&&sh(`pdfimages -list ${TMP}/x.pdf`).split('\n').length<=3,'card without a photo still works (initials placeholder)');
sh(`pdftoppm -r 110 -png -f 1 -l 1 ${TMP}/x.pdf ${TMP}/idcard2`);
// ---------- credentials stay text
const before=net.files.length;O.click('credShare',{v:'Asha|MK010|temp1234'});const sh1=net.shared[net.shared.length-1];
ok(net.files.length===before&&/Password: temp1234/.test(sh1[1]),'staff login details stay a text share (never uploaded to cloud storage)');
// ---------- staff can make their own ID card, only into their own folder
Object.assign(O.els,{'#en':{value:'Raju'},'#er':{value:'Electrician'},'#eid':{value:'MK010'},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:false,value:''},'#ep':{value:''},'#ej':{value:''}});
O.click('saveEmp');await O.flush();await O.runT();const S2=device(net,P);await S2.login('MK010','temp1234');
S2.click('idPdf',{v:'MK010'});await S2.flush();f=last();const e2=net.acc['mk010@mkops.app'];ok(f.name.startsWith(`docs/${e2.uid}/ID-MK010-`),'a staff member can make their own ID card PDF (saved in their own folder)');
const bad=await net.fetch(`https://firebasestorage.googleapis.com/v0/b/x/o?name=${encodeURIComponent('docs/'+own+'/evil.pdf')}`,{method:'POST',headers:{Authorization:'Firebase '+JSON.parse(S2.store.mk_cloud_v1).idt,'Content-Type':'application/pdf'},body:Buffer.from('x')});
ok(bad.status===403,'but staff cannot write into the owner’s folder');
// ---------- storage off
net.storageOn=false;O.nav('#/boq');O.click('boqExport');O.click('boqPdf');await O.flush();ok(/not ready/.test(O.modal()),'with Storage off, a clear setup message appears');net.storageOn=true;
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
