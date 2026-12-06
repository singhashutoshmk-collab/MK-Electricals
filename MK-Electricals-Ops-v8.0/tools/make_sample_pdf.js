const fs=require('fs');const app=fs.readFileSync(__dirname+'/../app/assets/app.js','utf8');const src=app.slice(app.indexOf('/* ---------- bills: money maths'),app.indexOf('/* ---------- /bills ---------- */'));
const lib=new Function(src+';return{pdfBill,billCalc,inr,pwid}')();
const d=JSON.parse(fs.readFileSync(__dirname+'/../tests/billdata.json','utf8'));
const bill={client:'Mr. Pundol Sir,',addr:'Dhole Patil Road, Pune MH',date:'03-08-2026',title:'Estimation for electricals supreme wirring with polycab wire, daimond mms pvc pipe\nD link lain cable,Finolex T.V. cable, Schneider M.C.B',sub:'without switch',secs:d.secs,gstPct:18,gstBase:200000,adv:600000};
const c=lib.billCalc(bill);console.log(JSON.stringify({sections:c.st,total:c.total,gst:c.gst,grand:c.grand,balance:c.bal}));
console.log('inr checks:',lib.inr(704959),lib.inr(740959),lib.inr(140959),lib.inr(600000),lib.inr(36000),lib.inr(999),lib.inr(1000),lib.inr(12345678));
const out=(process.argv[2]||'sample-bill.pdf');fs.writeFileSync(out,Buffer.from(lib.pdfBill(bill)));

console.log('wrote',out);
