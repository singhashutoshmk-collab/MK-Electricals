const __P=require('path').join(__dirname,'..','app','assets','app.js'),TMP=require('os').tmpdir();
const {makeNet,device}=require('./net.js');const cp=require('child_process'),fs=require('fs');
const P=process.argv[2]||__P;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,0);console.log((c?'PASS ':'FAIL ')+m)};
const sh=c=>cp.execSync(c).toString();
const app=fs.readFileSync(P,'utf8'),blk=app.slice(app.indexOf('/* ---------- bills: money maths'),app.indexOf('/* ---------- /bills ---------- */'));
const lib=new Function('PTS','mIni',blk+';return{billCalc,inrWords,inr,pdfBill}')([],x=>x);
(async()=>{
// ---------- money maths
const base={secs:[{n:'A',it:[{n:'x',q:1,u:'Nos',r:48420}]}],gstPct:18,gstBase:''};const c0=lib.billCalc({...base,gstBase:200000,adv:50000});
ok(c0.total===48420&&c0.disc===0&&c0.gst===36000&&c0.grand===84420&&c0.bal===34420,'old bills (no discount, no payments) calculate exactly as before');
let c=lib.billCalc({...base,disc:5,dtype:'pct'});ok(c.disc===2421&&c.net===45999&&c.gst===8280&&c.grand===54279,'5% discount: ₹2,421 off, GST charged on the discounted amount (₹8,280), grand ₹54,279');
c=lib.billCalc({...base,disc:3000,dtype:'amt'});ok(c.disc===3000&&c.net===45420&&c.gst===8176&&c.grand===53596,'₹3,000 amount discount works the same way');
c=lib.billCalc({...base,disc:999999,dtype:'amt'});ok(c.disc===48420&&c.net===0&&c.grand===0,'a discount bigger than the bill is capped (cannot go negative)');
c=lib.billCalc({...base,disc:10,dtype:'pct',gstBase:200000});ok(c.gst===36000&&c.grand===43578+36000,'GST "only on a fixed amount" is not changed by the discount');
c=lib.billCalc({...base,disc:0,adv:10000,pay:[{amt:20000},{amt:5000}]});ok(c.rec===25000&&c.paid===35000&&c.bal===c.grand-35000,'advance + payments received reduce the balance');
ok(lib.billCalc({...base,pay:[{amt:'abc'}]}).rec===0,'a bad payment amount counts as zero');
const W=[[0,'Zero'],[5,'Five'],[20,'Twenty'],[100,'One Hundred'],[1000,'One Thousand'],[20000,'Twenty Thousand'],[125000,'One Lakh Twenty Five Thousand'],[704959,'Seven Lakh Four Thousand Nine Hundred Fifty Nine'],[1234567,'Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven'],[12345678,'One Crore Twenty Three Lakh Forty Five Thousand Six Hundred Seventy Eight'],[740959,'Seven Lakh Forty Thousand Nine Hundred Fifty Nine']];
ok(W.every(([n,w])=>lib.inrWords(n)===w),'amount in words (Indian lakh/crore style) is right for '+W.length+' test amounts');
const over=lib.pdfBill({client:'Over Payer',date:'01-01-2027',title:'Estimation',secs:[{n:'A',it:[{n:'x',q:1,u:'Nos',r:10000}]}],gstPct:0,adv:12500});fs.writeFileSync(TMP+'/over.pdf',Buffer.from(over));const ot=sh(`pdftotext -layout ${TMP}/over.pdf -`);
ok(/EXCESS RECEIVED/.test(ot)&&!/BALANCE AMOUNT/.test(ot)&&/2,500/.test(ot)&&!/-\s*2,500/.test(ot),'paid more than the bill: PDF says "EXCESS RECEIVED ₹ 2,500" instead of a negative balance');
// ---------- the screens
const net=makeNet();
const legacy={users:[{id:'owner',name:'Owner',role:'owner',title:'Owner',pass:'ownerpw1',mustChange:false,joined:net.now-90*864e5}],sites:[{id:'s1',name:'Site A',lat:12.9,lng:77.6,radius:200}],att:[],tasks:[],mats:[],tools:[],surveys:[],disp:[],appr:[],notifs:[],pos:{},sess:null,seq:1,
 bills:[{id:'b1',siteId:'',client:'Mr. Pundol Sir,',addr:'Dhole Patil Road, Pune',date:'03-08-2026',title:'Estimation for electrical wiring',sub:'',gstPct:18,gstBase:'',adv:0,ts:9,secs:[{n:'LIVING',it:[{n:'LIGHT POINT',q:1,u:'Nos',r:48420}]}]},
        {id:'old',siteId:'',client:'Old Client',addr:'',date:'01-01-2026',title:'Estimation',sub:'',gstPct:0,gstBase:'',adv:500,ts:3,secs:[{n:'LIVING',it:[{n:'FAN POINT',q:2,u:'Nos',r:1000}]}]}]};
const O=device(net,P,{mk_ops_v1:JSON.stringify(legacy)});await O.login('owner','ownerpw1','owner');O.click('goOnline');O.els['#gpw']={value:'ownerpw1'};O.click('doGoOnline');await O.flush();
const inp=(a,d,v)=>O.fire('input',{target:{dataset:{a,...d},value:v,type:'text',tagName:'INPUT'}});
O.nav('#/bill?id=b1');ok(/Discount/.test(O.html())&&/Percent %/.test(O.html())&&/Record payment/.test(O.html())&&/No payments recorded yet/.test(O.html()),'bill screen has Discount, Received and "Record payment"');
inp('bfn',{k:'disc'},'5');ok(O.els['#sDisc'].textContent==='- ₹ 2,421'&&O.els['#sGrand'].textContent==='₹ 54,279'&&O.els['#topTot'].textContent==='₹ 54,279','typing 5 (%) updates discount, grand total and the top total instantly');
O.fire('change',{target:{dataset:{a:'bdt'},value:'amt',tagName:'SELECT',type:'select-one'}});inp('bfn',{k:'disc'},'3000');ok(O.els['#sDisc'].textContent==='- ₹ 3,000'&&O.els['#sGrand'].textContent==='₹ 53,596','switching to "Amount ₹" and typing 3000 works');
O.fire('change',{target:{dataset:{a:'bdt'},value:'pct',tagName:'SELECT',type:'select-one'}});inp('bfn',{k:'disc'},'5');
// payments
O.click('payAdd');ok(/Record payment/.test(O.modal())&&/id="pamt"/.test(O.modal())&&/UPI/.test(O.modal())&&/Cheque/.test(O.modal()),'payment box asks amount, date, mode, reference');
O.els['#pamt']={value:'0'};O.click('paySave');await O.flush();ok((O.db().bills[0].pay||[]).length===0,'a zero or empty amount is refused');
Object.assign(O.els,{'#pamt':{value:'20000'},'#pdate':{value:'12-08-2026'},'#pmode':{value:'UPI'},'#pref':{value:'UTR123'}});O.click('paySave');await O.flush();await O.runT();
let b=O.db().bills.find(x=>x.id==='b1');ok(b.pay.length===1&&b.pay[0].no==='R-0001'&&b.pay[0].amt===20000&&b.pay[0].mode==='UPI','first payment saved as receipt R-0001');
Object.assign(O.els,{'#pamt':{value:'5000'},'#pdate':{value:'20-08-2026'},'#pmode':{value:'Cash'},'#pref':{value:''}});O.click('payAdd');Object.assign(O.els,{'#pamt':{value:'5000'},'#pdate':{value:'20-08-2026'},'#pmode':{value:'Cash'},'#pref':{value:''}});O.click('paySave');await O.flush();await O.runT();
b=O.db().bills.find(x=>x.id==='b1');ok(b.pay.length===2&&b.pay[1].no==='R-0002','next payment is R-0002');
ok(/R-0001/.test(O.html())&&/R-0002/.test(O.html())&&/₹ 25,000/.test(O.html())&&/₹ 29,279/.test(O.html()),'screen lists both receipts; Received ₹25,000, Balance due ₹29,279');
O.nav('#/bills');ok(/Due ₹ 29,279/.test(O.html()),'Bills list shows what is still due');
O.nav('#/bill?id=b1');
// receipt pdf
O.click('payRcpt',{v:b.pay[0].id});await O.flush();let f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/r.pdf',f.bytes);let t=sh(`pdftotext -layout ${TMP}/r.pdf -`);
ok(f.name.startsWith('docs/')&&/Receipt-R-0001/.test(f.name),'receipt PDF is created and uploaded');
ok(/PAYMENT RECEIPT/.test(t)&&/Receipt No:\s+R-0001/.test(t)&&/12-08-2026/.test(t)&&/MR\. PUNDOL SIR/.test(t)&&/Rupees Twenty Thousand Only/.test(t)&&/UPI/.test(t)&&/UTR123/.test(t),'receipt shows number, date, client, amount in words, mode and reference');
ok(/Bill amount \(incl\. GST\)\s+54,279/.test(t)&&/Received till date\s+20,000/.test(t)&&/Balance due\s+34,279/.test(t),'receipt account statement is as of that payment (bill 54,279 · received 20,000 · due 34,279)');
ok(/For M\.K\. ELECTRICALS/.test(t)&&/Authorised signatory/.test(t)&&/Computer generated document/.test(t)&&/Page 1 of 1/.test(t),'receipt has signature block, company header and footer on one page');
O.click('payRcpt',{v:b.pay[1].id});await O.flush();f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/r2.pdf',f.bytes);t=sh(`pdftotext -layout ${TMP}/r2.pdf -`);ok(/Received till date\s+25,000/.test(t)&&/Balance due\s+29,279/.test(t)&&/Five Thousand Only/.test(t),'second receipt shows 25,000 received and 29,279 due');
// bill pdf
O.click('billPdf');await O.flush();f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/b.pdf',f.bytes);t=sh(`pdftotext -layout ${TMP}/b.pdf -`);
ok(/DISCOUNT \(5%\)/.test(t)&&/NET AMOUNT/.test(t)&&/45,999/.test(t)&&/18% GST/.test(t)&&/54,279/.test(t),'bill PDF: discount (5%), net amount, GST and grand total');
ok(/RECEIVED/.test(t)&&/25,000/.test(t)&&/BALANCE AMOUNT/.test(t)&&/29,279/.test(t)&&/PAYMENTS RECEIVED/.test(t)&&/R-0001\s+12-08-2026\s+UPI\s+UTR123\s+20,000/.test(t)&&/R-0002\s+20-08-2026\s+Cash\s+5,000/.test(t),'bill PDF: received, balance and a payments table with both receipts');
inp('bf',{k:'client'},'Mr. Pundol Sir,');O.fire('change',{target:{dataset:{a:'bdt'},value:'amt',tagName:'SELECT',type:'select-one'}});inp('bfn',{k:'disc'},'3000');O.click('billPdf');await O.flush();f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/b2.pdf',f.bytes);t=sh(`pdftotext -layout ${TMP}/b2.pdf -`);
ok(/DISCOUNT\s+-\s+3,000/.test(t)&&!/DISCOUNT \(/.test(t),'amount discount prints as "DISCOUNT" without a percent');
O.click('billText');const tx=net.shared[net.shared.length-1][1];ok(/DISCOUNT: - ₹ 3,000/.test(tx)&&/RECEIVED: ₹ 25,000/.test(tx)&&/BALANCE: ₹ 28,596/.test(tx),'the Text share includes discount, received and balance');
// old bill unchanged
O.nav('#/bill?id=old');O.click('billPdf');await O.flush();f=net.files[net.files.length-1];fs.writeFileSync(TMP+'/o.pdf',f.bytes);t=sh(`pdftotext -layout ${TMP}/o.pdf -`);
ok(!/DISCOUNT/.test(t)&&!/PAYMENTS RECEIVED/.test(t)&&/ADVANCE/.test(t)&&/BALANCE AMOUNT/.test(t)&&/Old Client/i.test(t),'an old bill (advance only) still prints exactly as before: no discount or payments table');
// delete a payment
O.nav('#/bill?id=b1');O.click('payDel',{v:b.pay[1].id});ok(/Delete this payment\?/.test(O.modal()),'deleting a payment asks first');O.click('doConfirm');await O.flush();await O.runT();ok(O.db().bills.find(x=>x.id==='b1').pay.length===1&&/₹ 20,000/.test(O.html()),'payment removed and the balance goes back up');
// owner-only
ok(!!net.store.o&&!!net.store.o.bills.b1&&net.store.o.bills.b1.pay,'payments are saved in the owner-only area online');
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
