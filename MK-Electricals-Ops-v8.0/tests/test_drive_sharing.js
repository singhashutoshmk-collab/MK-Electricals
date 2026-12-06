const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
const URL='https://script.google.com/macros/s/AKfycbTESTID123/exec',DBU='https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app';
(async()=>{
const net=makeNet();const b64u=s=>Buffer.from(s).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,joined:net.now-90*864e5}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1};
const O=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});await O.login('owner','ownerpw1','owner');O.click('goOnline');O.els['#gpw']={value:'ownerpw1'};O.click('doGoOnline');await O.flush();
const own=net.store.meta.ownerUid,post=(b)=>net.fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(r=>r.json());
const tokOf=d=>JSON.parse(d.store.mk_cloud_v1).idt;
// ---- setup screen
O.nav('#/me');ok(/PDF sharing/.test(O.html())&&/Set up Google Drive/.test(O.html()),'Profile shows "PDF sharing — Set up Google Drive (free)"');
O.click('pdfSetup');ok(/PDF sharing/.test(O.modal())&&/id="purl"/.test(O.modal()),'setup box asks for the web app address');
O.els['#purl']={value:'https://example.com/not-it'};O.click('pdfSave');await O.flush();ok(O.db().cfg.length===0,'a wrong address is refused');
O.els['#purl']={value:URL};net.scriptOn=false;O.click('pdfSave');await O.flush();ok(O.db().cfg.length===0&&/Could not connect/.test(O.modal()),'script not deployed / not reachable: clear "Could not connect", nothing saved');net.scriptOn=true;
O.els['#purl']={value:URL};O.click('pdfSave');await O.flush();await O.runT();
ok(O.db().cfg.length===1&&O.db().cfg[0].url===URL,'valid address passes the sign-in test and is saved');
ok(net.store.d.cfg&&net.store.d.cfg.pdf&&net.store.d.cfg.pdf.url===URL,'address is shared with all phones');
O.nav('#/me');ok(/Google Drive connected/.test(O.html()),'Profile now says "Google Drive connected"');
// ---- a bill goes to Drive, not Firebase Storage
O.click('newBill',{v:''});const bid=O.db().bills[0].id;O.nav('#/bill?id='+bid);O.fire('input',{target:{dataset:{a:'bf',k:'client'},value:'Mr. Pundol Sir,',type:'text',tagName:'INPUT'}});
O.click('billPdf');await O.flush();let f=net.drive[net.drive.length-1];
ok(net.drive.length===1&&f.type==='application/pdf'&&/^Mr-Pundol-Sir-\d\d-\d\d-\d{4}\.pdf$/.test(f.name),'bill PDF saved in Google Drive as "'+(f&&f.name)+'"');
ok(f.sharing&&f.sharing[0]==='ANYONE_WITH_LINK'&&f.sharing[1]==='VIEW'&&!!net.folders['MK Electricals PDFs'],'saved in folder "MK Electricals PDFs", view-only for anyone with the link');
ok(net.files.length===0,'nothing was sent to Firebase Storage (no billing needed)');
const sh=net.shared[net.shared.length-1];ok(/Open PDF: https:\/\/drive\.google\.com\/file\/d\/FILE1\/view/.test(sh[1]),'share sheet opens with the Drive link');
fs.writeFileSync(TMP+'/d.pdf',f.bytes);ok(/%PDF-1\.4/.test(f.bytes.slice(0,8).toString())&&cp.execSync(`qpdf --check ${TMP}/d.pdf 2>&1`).toString().includes('No syntax or stream encoding errors'),'the saved file is a valid PDF');
// ---- staff phone
Object.assign(O.els,{'#en':{value:'Raju'},'#er':{value:'Electrician'},'#eid':{value:'MK010'},'#epw':{value:'temp1234'},'#es':{value:'s1'},'#echg':{checked:false,value:''},'#ep':{value:''},'#ej':{value:''}});
O.click('saveEmp');await O.flush();await O.runT();const S2=device(net,P);await S2.login('MK010','temp1234');
ok(S2.db().cfg.length===1&&S2.db().cfg[0].url===URL,'staff phone receives the Drive address automatically');
S2.click('idPdf',{v:'MK010'});await S2.flush();f=net.drive[net.drive.length-1];ok(net.drive.length===2&&/^ID-MK010-/.test(f.name),'staff can make their own ID card PDF into Drive');
const st=tokOf(S2),emp=net.acc['mk010@mkops.app'];
const w=await net.fetch(DBU+'/d/cfg/pdf.json?auth='+encodeURIComponent(st),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:'pdf',url:'https://evil.example/exec'})});ok(w.status===401,'staff cannot change the PDF address');
// ---- the script's own security
const good=Buffer.from('%PDF-1.4\nhello').toString('base64');
ok((await post({data:good})).error==='unauthorized','no sign-in token: refused');
ok((await post({token:'abc',data:good})).error==='unauthorized','garbage token: refused');
ok((await post({token:'e30.'+b64u(JSON.stringify({user_id:own}))+'.forged',data:good})).error==='unauthorized','forged owner token: refused');
const stranger=await net.fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=k',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'x@y.z',password:'abcdef'})}).then(r=>r.json());
ok((await post({token:stranger.idToken,data:good})).error==='unauthorized','someone who just self-registered (not staff): refused');
ok((await post({token:tokOf(O),action:'ping'})).ok===true&&(await post({token:st,action:'ping'})).ok===true,'owner and staff are accepted');
ok((await post({token:tokOf(O),data:Buffer.from('hello world').toString('base64')})).error==='not a pdf','a non-PDF file is refused');
ok((await post({token:tokOf(O),data:''})).error==='bad size'&&(await post({token:tokOf(O),data:Buffer.alloc(6*1024*1024,37).toString('base64')})).error==='bad size','empty and oversized (6 MB) files are refused');
const ok2=await post({token:tokOf(O),name:'../../evil<script>.pdf',data:good});ok(ok2.ok&&net.drive[net.drive.length-1].name==='..-..-evil-script-.pdf','odd file names are cleaned');
// ---- deleted staff lose Drive access too
O.click('delEmp',{v:'MK010'});O.click('doConfirm');await O.flush();await O.runT();
ok((await post({token:st,data:good})).error==='unauthorized','a deleted staff member can no longer save PDFs');
net.now+=2*3600*1000;ok((await post({token:st,data:good})).error==='unauthorized','an expired sign-in is refused');
// ---- failure messages in the app
net.now-=2*3600*1000;O.click('billPdf');net.scriptOn=false;O.click('billPdf');await O.flush();ok(/Google script/.test(O.modal()),'script down: message says the Google script failed');net.scriptOn=true;
net.online=false;O.click('billPdf');await O.flush();ok(/No internet/.test(O.modal()),'no internet: "No internet. Connect and try again."');net.online=true;
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
