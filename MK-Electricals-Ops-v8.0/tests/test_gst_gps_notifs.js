const __P = require('path').join(__dirname, '..', 'app', 'assets', 'app.js');
const TMP = require('os').tmpdir();
const { makeNet, device } = require('./net.js');
const cp = require('child_process'), fs = require('fs');
const P = process.argv[2] || __P;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const sh = c => cp.execSync(c).toString();

(async () => {
  const net = makeNet(), day = 864e5;
  const legacy = {
    users: [{ id: 'owner', name: 'Mukesh', role: 'owner', title: 'Owner', pass: 'ownerpw1', mustChange: false, joined: net.now - 90 * day }],
    sites: [{ id: 's1', name: 'Dhankwadi Site', lat: 18.46, lng: 73.85, radius: 200 }],
    att: [], tasks: [], mats: [], tools: [], surveys: [], disp: [], appr: [], notifs: [],
    pos: {}, sess: null, seq: 1, bills: [], rates: [], cfg: []
  };

  const calls = [];
  const bridgeOf = who => ({
    startTracking: j => calls.push([who, 'startTracking', JSON.parse(j)]),
    stopTracking: () => calls.push([who, 'stopTracking']),
    setSession: j => calls.push([who, 'setSession', JSON.parse(j)]),
    clearSession: () => calls.push([who, 'clearSession']),
    sharePdf: (f, b, t, x) => calls.push([who, 'sharePdf', f, b, t, x]),
    notifyNow: (t, b) => calls.push([who, 'notifyNow', t, b]),
    testNotification: () => calls.push([who, 'testNotification'])
  });

  net.android = bridgeOf('owner');
  const O = device(net, P, { mk_ops_v1: JSON.stringify(legacy) });
  net.android = null;
  const inp = (d, a, ds, v) => d.fire('input', { target: { tagName: 'INPUT', type: 'text', value: String(v), dataset: Object.assign({ a }, ds) } });
  await O.login('owner', 'ownerpw1', 'owner');
  O.click('goOnline'); O.els['#gpw'] = { value: 'ownerpw1' }; O.click('doGoOnline'); await O.flush();

  // 1. Default real company GSTIN & Bank details pre-filled in Profile
  O.nav('#/me');
  ok(/GSTIN 27AYCPS8856Q1Z9/.test(O.html()), 'Owner Profile pre-fills real company GSTIN 27AYCPS8856Q1Z9');
  ok(/data-a="testNotif"/.test(O.html()), 'Profile shows Test real notification option');

  // Test notification button
  calls.length = 0;
  O.click('testNotif');
  ok(calls.some(c => c[0] === 'owner' && c[1] === 'testNotification'), 'Tapping Test real notification calls Android.testNotification()');

  // Invalid GSTIN rejected
  O.click('gstSetup');
  Object.assign(O.els, {
    '#ggstin': { value: 'INVALID123' }, '#gpan': { value: 'AYCPS8856Q' }, '#gstate': { value: 'Maharashtra' }, '#gcode': { value: '27' },
    '#gsac': { value: '995461' }, '#gpre': { value: 'MKE' }, '#gbank': { value: 'STATE BANK OF INDIA' }, '#gbranch': { value: 'DHANKAWADI' },
    '#gacc': { value: '30256163903' }, '#gifsc': { value: 'SBIN0005413' }, '#gupi': { value: '' }
  });
  O.click('gstSave');
  ok(!O.db().cfg.some(x => x.id === 'gst'), 'Invalid GSTIN is rejected');

  // Valid GSTIN saved
  O.els['#ggstin'] = { value: '27AYCPS8856Q1Z9' };
  O.click('gstSave'); await O.flush();
  const gcfg = O.db().cfg.find(x => x.id === 'gst');
  ok(gcfg && gcfg.gstin === '27AYCPS8856Q1Z9' && gcfg.pan === 'AYCPS8856Q' && gcfg.ifsc === 'SBIN0005413', 'Valid GSTIN, PAN & SBI bank details saved in DB.cfg');

  // 2. Create GST Tax Invoice matching KHARADI BILL.pdf (Royal Infra, ₹13,400 -> ₹15,812)
  O.nav('#/bills');
  ok(/data-a="newGstBill"/.test(O.html()), 'Bills screen has GST Invoice button');
  O.click('newGstBill');
  const b1 = O.db().bills[0]; O.nav('#/bill?id=' + b1.id);
  ok(b1 && b1.kind === 'gst' && /^MKE\/\d{4}-\d{2}\/001$/.test(b1.invNo) && b1.sac === '995461' && b1.igst === false, 'New GST Invoice auto-numbered (001) with SAC 995461');

  inp(O, 'bf', { k: 'invNo' }, '14');
  inp(O, 'bf', { k: 'client' }, 'ROYAL INFRA');
  inp(O, 'bf', { k: 'addr' }, 'SNO 9/1/1, TUKARAM NAGAR, KHARADI,\nKHARADI PUNE, Pune,\nMaharashtra, 411014');
  inp(O, 'bf', { k: 'cgstin' }, '27AYZPP1979J1Z9');
  O.click('addSec');
  inp(O, 'bs', { s: '0' }, 'WORK');
  O.click('addItem', { v: '0' }); O.click('pickCustom');
  inp(O, 'bi', { s: '0', i: '0', f: 'n' }, 'WALL LIGHT FITTING REMOVING & FIXING');
  inp(O, 'bi', { s: '0', i: '0', f: 'q' }, '41');
  inp(O, 'bi', { s: '0', i: '0', f: 'r' }, '300');
  O.click('addItem', { v: '0' }); O.click('pickCustom');
  inp(O, 'bi', { s: '0', i: '1', f: 'n' }, 'BOLLARD FITTING REMOVING & FIXING');
  inp(O, 'bi', { s: '0', i: '1', f: 'q' }, '2');
  inp(O, 'bi', { s: '0', i: '1', f: 'r' }, '300');
  O.click('addItem', { v: '0' }); O.click('pickCustom');
  inp(O, 'bi', { s: '0', i: '2', f: 'n' }, 'SWITCHBOARD REPARING');
  inp(O, 'bi', { s: '0', i: '2', f: 'q' }, '1');
  inp(O, 'bi', { s: '0', i: '2', f: 'r' }, '500');
  await O.runT();

  O.nav('#/bill?id=' + b1.id);
  const h1 = O.html();
  ok(/CGST \(9%\)/.test(h1) && /SGST \(9%\)/.test(h1) && /15,812/.test(h1), 'Kharadi bill calculates CGST ₹1,206 + SGST ₹1,206 = Net Amount ₹15,812');

  // Generate KHARADI-style GST Tax Invoice PDF
  calls.length = 0;
  O.click('billPdf'); await O.flush();
  const sp1 = calls.find(c => c[0] === 'owner' && c[1] === 'sharePdf');
  ok(sp1 && /^TaxInvoice-14-/.test(sp1[2]), 'GST Invoice PDF uses TaxInvoice filename');
  const pdf1Path = TMP + '/gst_kharadi.pdf';
  fs.writeFileSync(pdf1Path, Buffer.from(sp1[3], 'base64'));
  sh(`qpdf --check ${pdf1Path}`);
  const t1 = sh(`pdftotext -layout ${pdf1Path} -`);
  ok(/TAX INVOICE/.test(t1) && /M\.K\.ELECTRICALS/.test(t1) && /27AYCPS8856Q1Z9/.test(t1) && /AYCPS8856Q/.test(t1), 'PDF has TAX INVOICE, M.K.ELECTRICALS header, company GSTIN and PAN');
  ok(/M\/s\. ROYAL INFRA/.test(t1) && /27AYZPP1979J1Z9/.test(t1) && /AYZPP1979J/.test(t1) && /HSN \/ SAC/.test(t1) && /D\.C\.No\./.test(t1) && /P\.O\.No\./.test(t1), 'PDF has Billing Address, auto-extracted Party PAN, HSN/SAC, D.C.No. and P.O.No.');
  ok(/13400\.00/.test(t1) && /1206\.00/.test(t1) && /15812\.00/.test(t1) && /Rs\. Fifteen Thousand Eight Hundred Twelve Only/.test(t1), 'PDF has exact Gross Amount, S.GST, C.GST, Net Amount, and Amount in Words');
  ok(/STATE BANK OF INDIA/.test(t1) && /30256163903/.test(t1) && /SBIN0005413/.test(t1) && /Authorised Signature/.test(t1), 'PDF has SBI Bank strip and Authorised Signature block');

  // 3. Inter-state IGST auto-detection from Client GSTIN (29...)
  inp(O, 'bf', { k: 'cgstin' }, '29ZZZZZ9999Z1Z9');
  await O.runT();
  ok(O.db().bills[0].igst === true, 'Non-Maharashtra Client GSTIN (29...) auto-switches to I.GST');
  calls.length = 0;
  O.click('billPdf'); await O.flush();
  const sp2 = calls.find(c => c[0] === 'owner' && c[1] === 'sharePdf');
  const pdf2Path = TMP + '/gst_inter.pdf';
  fs.writeFileSync(pdf2Path, Buffer.from(sp2[3], 'base64'));
  sh(`qpdf --check ${pdf2Path}`);
  const t2 = sh(`pdftotext -layout ${pdf2Path} -`);
  ok(/Total I\.GST/.test(t2) && /2412\.00/.test(t2) && !/Total C\.GST/.test(t2), 'Inter-state GST PDF prints Total I.GST and omits S.GST/C.GST');

  // 4. Live Map refresh & Staff notification bridge
  Object.assign(O.els, { '#en': { value: 'Suresh' }, '#er': { value: 'Electrician' }, '#eid': { value: 'MK010' }, '#epw': { value: 'temp1234' }, '#es': { value: 's1' }, '#echg': { checked: false, value: '' }, '#ep': { value: '' }, '#ej': { value: '' } });
  O.click('saveEmp'); await O.flush(); await O.runT();

  net.android = bridgeOf('staff');
  const S2 = device(net, P);
  net.android = null;
  await S2.login('MK010', 'temp1234');
  ok(S2.db().bills.length === 0, 'Staff phone cannot see owner GST invoices');

  S2.nav('#/att');
  S2.geo({ latitude: 18.46, longitude: 73.85, accuracy: 12 });
  S2.click('checkin');
  S2.geo({ latitude: 18.46, longitude: 73.85, accuracy: 12 });
  await S2.flush();
  ok(/Live GPS sharing ON/.test(S2.html()), 'Staff Attendance screen shows Live GPS sharing ON banner');

  // Owner Live Map has refresh button & auto-refresh note
  O.nav('#/track');
  ok(/data-a="trackRefresh"/.test(O.html()) && /Auto-refreshes every 5 s/.test(O.html()), 'Owner Live Map has manual refresh button and 5s auto-refresh');

  // Task assigned -> staff real notification
  calls.length = 0;
  O.nav('#/assign');
  Object.assign(O.els, { '#tt': { value: 'Install 3-phase DB' }, '#tu': { value: 'MK010' }, '#ts': { value: 's1' }, '#td': { value: '' }, '#tm': { value: '' }, '#tdt': { value: 'Use 40A RCCB' } });
  O.click('saveTask'); await O.flush(); await O.runT();
  await S2.tick(15000);
  const nn = calls.filter(c => c[0] === 'staff' && c[1] === 'notifyNow');
  ok(nn.length === 1 && /New task/i.test(nn[0][2]) && /Install 3-phase DB/.test(nn[0][3]), 'New task synced to staff immediately fires real Android.notifyNow() alert');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH', e); process.exit(2); });
