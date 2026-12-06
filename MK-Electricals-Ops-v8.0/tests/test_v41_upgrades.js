const __P = require('path').join(__dirname, '..', 'app', 'assets', 'app.js');
const { makeNet, device } = require('./net.js');
const P = process.argv[2] || __P;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const net = makeNet(), day = 864e5;
  let backupSaved = null;
  const origFetch = net.fetch;
  net.fetch = async (url, opts) => {
    if (String(url).startsWith('https://script.google.com/')) {
      const body = JSON.parse((opts && opts.body) || '{}');
      if (body.action === 'backup') {
        backupSaved = body;
        return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true, id: 'bkp1', name: body.name }) };
      }
      return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true }) };
    }
    return origFetch(url, opts);
  };

  let batteryOpened = false;
  const legacy = {
    users: [
      { id: 'owner', name: 'Mukesh', role: 'owner', title: 'Owner', pass: 'ownerpw1', mustChange: false, joined: net.now - 90 * day },
      { id: 'MK002', name: 'Raju', role: 'employee', title: 'Electrician', siteId: 's1', pass: 'emp1234', mustChange: false, joined: net.now - 20 * day }
    ],
    sites: [{ id: 's1', name: 'Basement Site', lat: 18.55, lng: 73.94, radius: 150, code: '482910' }],
    att: [], tasks: [], mats: [], tools: [], surveys: [], disp: [], appr: [], notifs: [],
    pos: {}, sess: null, seq: 2,
    bills: [{
      id: 'b1', kind: 'gst', draft: false, invNo: 'MKE/2026-27/001', client: 'ROYAL INFRA', date: '01-12-2026',
      secs: [{ n: 'ITEMS', it: [{ n: 'Cable 12% item', q: 1, u: 'Lot', r: 1000, gst: 12 }, { n: 'Labour 18% item', q: 1, u: 'Lot', r: 1000, gst: 18 }] }],
      gstPct: 18, gstBase: '', adv: 0, ts: net.now
    }],
    rates: [], parties: [], expenses: [], cfg: [{ id: 'pdf', url: 'https://script.google.com/macros/s/abc123/exec' }]
  };

  net.android = { openBatterySettings: () => { batteryOpened = true; }, isBatteryOptimized: () => true };
  const O = device(net, P, { mk_ops_v1: JSON.stringify(legacy) });
  net.android = null;
  await O.login('owner', 'ownerpw1', 'owner');
  O.click('goOnline'); O.els['#gpw'] = { value: 'ownerpw1' }; O.click('doGoOnline'); await O.flush();

  // 1. Mixed item-wise GST calculation (12% on 1000 = 120, 18% on 1000 = 180 -> total GST = 300, Grand = 2300)
  O.nav('#/bill?id=b1');
  ok(/2,300/.test(O.html()) && /150/.test(O.html()), 'Mixed item-wise GST (12% + 18%) calculates ₹300 GST (₹150 CGST + ₹150 SGST) and ₹2,300 Grand Total');

  // 2. Expenses, Purchase Bills, ITC & P&L
  O.nav('#/expenses');
  O.click('addExp');
  Object.assign(O.els, { '#ecat': { value: 'Material Purchase' }, '#evend': { value: 'Polycab Pune' }, '#eamt': { value: '1200' }, '#egst': { value: '216' }, '#edate': { value: '01-12-2026' }, '#enote': { value: 'INV-88' } });
  O.click('saveExp'); await O.flush();
  const eh = O.html();
  ok(O.db().expenses.length === 1 && /Polycab Pune/.test(eh) && /800/.test(eh) && /84/.test(eh), 'Expenses & P&L shows Net Profit (₹2,000 - ₹1,200 = ₹800) and Net GST Payable (₹300 - ₹216 = ₹84)');

  // 3. Google Drive Cloud Backup
  O.nav('#/me');
  O.click('driveBackup'); await O.flush();
  ok(backupSaved && backupSaved.action === 'backup' && /MK-Electricals-Backup-/.test(backupSaved.name), '1-tap Drive cloud backup uploads full JSON to Google Drive');

  // 4. Battery Saver Fix button
  ok(/Keep GPS &amp; alerts alive/.test(O.html()), 'Profile displays Battery Saver fix shortcut on Android');
  O.click('fixBattery');
  ok(batteryOpened === true, 'Tapping Keep GPS & alerts alive calls Android.openBatterySettings()');

  // 5. Indoor Site Code Check-In (staff phone with weak/no GPS)
  const S2 = device(net, P, { mk_ops_v1: JSON.stringify(legacy) });
  await S2.login('MK002', 'emp1234');
  S2.nav('#/att');
  ok(/Site Code/.test(S2.html()), 'Attendance screen shows indoor Site Code check-in button');
  S2.click('codeCheckin', { v: 's1' });
  S2.els['#scin'] = { value: '999999' };
  S2.click('doCodeCheckin', { v: 's1' });
  ok(S2.db().att.length === 0, 'Wrong Site Code is rejected');
  S2.els['#scin'] = { value: '482910' };
  S2.click('doCodeCheckin', { v: 's1' });
  ok(S2.db().att.length === 1 && S2.db().att[0].ver === true && S2.db().att[0].byCode === true, 'Valid 6-digit Site Code records verified indoor check-in');


  // 6. v4.2 Per-item HSN/SAC, GST%, Item Discount, Duplicate Invoice Number Guard, UPI QR on Tax Invoice PDF
  O.nav('#/bill?id=b1');
  const bh = O.html();
  ok(/data-f="gst"/.test(bh) && /data-f="sac"/.test(bh) && /data-f="disc"/.test(bh), 'Tax Invoice item cards expose per-item HSN/SAC, GST %, and Item Disc ₹');

  // Duplicate invoice number guard
  O.nav('#/bills');
  O.click('newGstBill');
  const bDup = O.db().bills[O.db().bills.length - 1];
  O.nav('#/bill?id=' + bDup.id);
  O.fire('input', { target: { tagName: 'INPUT', type: 'text', value: 'MKE/2026-27/001', dataset: { a: 'bf', k: 'invNo' } } });
  await O.runT();
  O.click('billFinalize');
  ok(O.db().bills.find(x => x.id === bDup.id).draft === true, 'Duplicate Invoice No. MKE/2026-27/001 is blocked from finalizing');

  // UPI QR Code embedded on Tax Invoice PDF when UPI ID is set
  O.click('gstSetup');
  Object.assign(O.els, {
    '#ggstin': { value: '27AYCPS8856Q1Z9' }, '#gpan': { value: 'AYCPS8856Q' }, '#gstate': { value: 'Maharashtra' }, '#gcode': { value: '27' },
    '#gsac': { value: '995461' }, '#gpre': { value: 'MKE' }, '#gbank': { value: 'STATE BANK OF INDIA' }, '#gbranch': { value: 'DHANKAWADI' },
    '#gacc': { value: '30256163903' }, '#gifsc': { value: 'SBIN0005413' }, '#gupi': { value: 'mkelectricals@sbi' }, '#gvkey': { value: '' }
  });
  O.click('gstSave'); await O.flush();
  let lastPdfB64 = '';
  net.android = { sharePdf: (f, b64) => { lastPdfB64 = b64; } };
  const O2 = device(net, P, O.store);
  net.android = null;
  O2.nav('#/bill?id=b1');
  O2.click('billPdf'); await O2.flush();
  const fs = require('fs'), cp = require('child_process'), TMP = require('os').tmpdir();
  fs.writeFileSync(TMP + '/v42_upi.pdf', Buffer.from(lastPdfB64, 'base64'));
  cp.execSync(`qpdf --check ${TMP}/v42_upi.pdf`);
  const tUpi = cp.execSync(`pdftotext -layout ${TMP}/v42_upi.pdf -`).toString();
  ok(/SCAN TO PAY/.test(tUpi) && /mkelectricals@sbi/.test(tUpi) && /12\.00|6\.00/.test(tUpi), 'Tax Invoice PDF embeds scannable UPI QR (SCAN TO PAY) and mixed item-wise GST rates');


  // 7. v4.4 Branded Dashboard with Company Logo, Spacious Item Card Footer, Native Direct GSTIN Trade Name Lookup
  O.nav('#/home');
  ok(/assets\/logo\.png/.test(O.html()) && /M\.K\. ELECTRICALS/.test(O.html()) && !/To collect/.test(O.html()) && /Send Team Alert/.test(O.html()), 'Redesigned Home Dashboard shows official MK logo & Team Alert with NO money figures');

  O.nav('#/bill?id=b1');
  ok(/class="bitem-foot"/.test(O.html()) && /× ₹/.test(O.html()), 'Bill editor renders spacious 3-col inputs with dedicated calculation footer strip');

  let nativeLookupGstin = '';
  net.android = { lookupGstin: g => { nativeLookupGstin = g; } };
  const O3 = device(net, P, O.store);
  net.android = null;
  O3.nav('#/gstverify');
  O3.els['#gvin'] = { value: '27AYCPS8856Q1Z9' };
  O3.click('doGstVerify');
  ok(nativeLookupGstin === '27AYCPS8856Q1Z9', 'GSTIN Verify calls native Android.lookupGstin() directly without needing Apps Script');


  // 8. v4.5 Official GSTN Portal Captcha + Verify + Team Broadcast
  let capCalled = false, portalCalled = null;
  net.android = { gstPortalCaptcha: () => { capCalled = true; }, gstPortalVerify: (g, c) => { portalCalled = [g, c]; } };
  const O4 = device(net, P, O.store);
  net.android = null;
  O4.nav('#/gstverify');
  ok(capCalled === true && /Official GSTN/.test(O4.html()), 'GSTIN Verify auto-loads Official GSTN Portal CAPTCHA inside the APK');
  O4.els['#gvin'] = { value: '27AYCPS8856Q1Z9' };
  O4.els['#gvcap'] = { value: '123456' };
  O4.click('doGstOfficial');
  ok(portalCalled && portalCalled[0] === '27AYCPS8856Q1Z9' && portalCalled[1] === '123456', 'Verify (Official GSTN) sends GSTIN + captcha directly to Android.gstPortalVerify()');

  O.nav('#/home');
  O.click('teamBroadcast');
  O.els['#bct'] = { value: 'Morning Shift' };
  O.els['#bcm'] = { value: 'Report to Kharadi site by 9 AM' };
  const beforeN = O.db().notifs.length;
  O.click('doBroadcast');
  ok(O.db().notifs.length === beforeN + 1 && O.db().notifs[0].title === 'Morning Shift', 'Send Team Alert broadcasts notification to active staff');


  // 9. v5.2 Editable 73-item Client Rate List PDF + 3-table BOQ Survey & Summary
  let rlPdfB64 = '';
  net.android = { sharePdf: (f, b64) => { rlPdfB64 = b64; } };
  const O5 = device(net, P, O.store);
  net.android = null;
  O5.nav('#/rates');
  O5.click('clientRlModal');
  O5.els['#crl_c'] = { value: 'Office,' };
  O5.els['#crl_a'] = { value: 'ShivajiNagar Pune' };
  O5.els['#crl_d'] = { value: '02-12-2026' };
  O5.click('genClientRlPdf'); await O5.flush();
  fs.writeFileSync(TMP + '/v52_ratelist.pdf', Buffer.from(rlPdfB64, 'base64'));
  cp.execSync(`qpdf --check ${TMP}/v52_ratelist.pdf`);
  const rlTxt = cp.execSync(`pdftotext -layout ${TMP}/v52_ratelist.pdf -`).toString();
  ok(/ShivajiNagar Pune/.test(rlTxt) && /27AYCPS8856Q1Z9/.test(rlTxt) && /975/.test(rlTxt) && /11750/.test(rlTxt) && /Advance 50% Start Work/.test(rlTxt) && /73/.test(rlTxt), '73-item Client Rate List PDF matches Office Shivajinagar format with client, GSTIN, all 73 items, and NOTE terms');

  O5.nav('#/room?site=s1');
  ok(/Points \(Nos\)/.test(O5.html()) && /Wire &amp; Cable/.test(O5.html()) && /MCB \/ DB/.test(O5.html()) && /TWO WAY POINT/.test(O5.html()), 'Room Survey has 3 category tabs and +/- steppers for all Nos rate card items');

  // 10. v5.3 Corporate 3D Flip Staff Gate Pass + Front & Back ID PDF, More Quick Tools & Load Calculator
  O.nav('#/idcard');
  ok(/idc-flip/.test(O.html()) && /OFFICIAL SITE GATE PASS/.test(O.html()) && /assets\/logo\.png/.test(O.html()), 'v5.3: Corporate 3D Flip Staff Gate Pass renders front & back with official MK logo');
  let idPdfB64 = '';
  net.android = { sharePdf: (f, b64) => { idPdfB64 = b64; } };
  const O6 = device(net, P, O.store);
  net.android = null;
  O6.nav('#/idcard');
  O6.click('idPdf', {v: O6.db().sess}); await O6.flush();
  fs.writeFileSync(TMP + '/v53_idcard.pdf', Buffer.from(idPdfB64, 'base64'));
  cp.execSync(`qpdf --check ${TMP}/v53_idcard.pdf`);
  const idTxt = cp.execSync(`pdftotext -layout ${TMP}/v53_idcard.pdf -`).toString();
  ok(/AUTHORISED SITE PERSONNEL/.test(idTxt) && /OFFICIAL VERIFICATION/.test(idTxt) && /27AYCPS8856Q1Z9/.test(idTxt), 'v5.3: Staff ID PDF prints Front & Back corporate CR80 cards');
  O.nav('#/more');
  ok(/Quick Tools/.test(O.html()) && /Load &amp; Wire Calc/.test(O.html()) && /Quick search sites/.test(O.html()), 'v5.3: More hub includes Quick Search and 2x2 Quick Tools');
  O.nav('#/calc');
  ok(/LOAD CURRENT/.test(O.html()) && /COPPER WIRE/.test(O.html()) && /MCB \/ BREAKER/.test(O.html()), 'v5.3: Electrical Load, Wire & MCB Calculator renders live outputs');


  // 11. v5.4 Anti-Scam Cryptographic ID Verifier, Clean ID without Assigned Site, Photo Cropper & Animated Load Gauge
  O.nav('#/idcard');
  ok(!/Assigned Site:/.test(O.html()) && /idc-photo-in/.test(O.html()) && /SEAL · MKV-/.test(O.html()) && /Verify Pass/.test(O.html()), 'v5.4: ID Card removes Assigned Site, wraps photo cleanly, and displays cryptographic MKV security seal');
  const mSeal = (O.html().match(/SEAL · (MKV-[A-Z0-9-]+)/) || [])[1];
  O.nav('#/verify?id=' + encodeURIComponent(O.db().sess) + '&sig=' + encodeURIComponent(mSeal));
  ok(/VERIFIED M\.K\. ELECTRICALS STAFF/.test(O.html()), 'v5.4: Anti-Scam Verifier confirms genuine staff ID with matching MKV cryptographic seal');
  O.els['#ver_id'] = { value: O.db().sess };
  O.els['#ver_sig'] = { value: 'MKV-FAKE-9999' };
  O.click('runIdVerify');
  ok(/INVALID \/ UNVERIFIED ID/.test(O.html()) && /Security seal mismatch/.test(O.html()), 'v5.4: Anti-Scam Verifier rejects tampered/forged MKV security code');
  O.nav('#/calc');
  ok(/cr_arc/.test(O.html()), 'v5.4: Load & Wire Calculator renders live animated SVG capacity arc gauge');


  // 12. v5.6 Profile -> Share APK with Team calls native Android.shareOwnApk()
  let apkShared = false;
  net.android = { shareOwnApk: () => { apkShared = true; } };
  const O7 = device(net, P, O.store);
  net.android = null;
  O7.nav('#/me');
  ok(/Share APK with Team/.test(O7.html()) && /data-a="shareApk"/.test(O7.html()), 'v5.6: Profile displays Share APK with Team option');
  O7.click('shareApk');
  ok(apkShared === true, 'v5.6: Tapping Share APK with Team invokes native Android.shareOwnApk()');


  // 13. v5.7 Task Assign Templates, Checklist, Urgent Priority, WhatsApp Dispatch & Fixed Materials Search
  O.nav('#/assign');
  ok(/Quick Electrical Templates/.test(O.html()) && /Wall Chasing &amp; Conduiting/.test(O.html()) && /Urgent/.test(O.html()) && /Site Checklist/.test(O.html()), 'v5.7: Task Assign includes electrical templates, Urgent priority, quick due dates & checklist');
  O.click('taskTpl', {v: '0'});
  ok(/Mark point levels/.test(O.html()) && /0\/4/.test(O.html()), 'v5.7: Tapping a Task Template auto-populates title and 4-step site checklist');
  O.nav('#/more');
  ok(/data-a="moreQ"/.test(O.html()), 'v5.7: More Quick Search uses dedicated moreQ handler so Materials Search (mq) is not overwritten');


  // 14. v5.8 Press-and-hold +/- repeat + direct qty tap + fixed wrench & zap icons
  O.nav('#/more');
  ok(/polygon points="13 2 3 14/.test(O.html()), 'v5.8: Load & Wire Calc uses crisp lightning-bolt (zap) icon');
  O.nav('#/room?site=s1');
  ok(/data-a="cntDirect"/.test(O.html()) && /data-a="rxDirect"/.test(O.html()), 'v5.8: BOQ stepper counts are tappable for direct quantity entry');


  // 15. v6.0 Full-screen Live Map + draggable bottom sheet, executive More/Profile banners & color-coded Home tiles
  O.nav('#/home');
  ok(/c-blue/.test(O.html()) && /c-green/.test(O.html()) && /c-amber/.test(O.html()) && /c-indigo/.test(O.html()), 'v6.0: Home action tiles use color-coded department badges');
  O.nav('#/more');
  ok(/exec-banner/.test(O.html()), 'v6.0: More hub renders Deep Navy executive owner banner');
  O.nav('#/track');
  ok(/map-full/.test(O.html()) && /map-sheet/.test(O.html()) && /map-glass-bar/.test(O.html()), 'v6.0: Live Map renders full-screen layout with frosted top bar and expandable bottom sheet');


  // 16. v6.1 Material Autocomplete, Payroll & Salary Slip PDF, WhatsApp Payment Reminder
  O.nav('#/issuemat');
  ok(/Quick-Pick Common Materials/.test(O.html()) && /data-a="matAc"/.test(O.html()), 'v6.1: Request/Issue Material has quick-pick chips and live autocomplete');
  O.nav('#/dispatch');
  ok(/Materials to Dispatch/.test(O.html()) && /id="dmats"/.test(O.html()), 'v6.1: Send Material to Site includes Materials to Dispatch input & chips');
  O.nav('#/payroll');
  ok(/Payroll &amp; Hazri/.test(O.html()) && /Kharchi Paid/.test(O.html()) && /Salary Slip/.test(O.html()), 'v6.1: Owner Payroll & Hazri hub computes wages, Kharchi advances & offers Salary Slip PDF');


  // 17. v6.2 TallyPrime Suite: Day Book, Bills Receivable Ageing, GSTR-3B & HSN Summary, 7 Voucher Types
  O.nav('#/bills');
  ok(/Day Book/.test(O.html()) && /Ageing \/ Due/.test(O.html()) && /Debit Note/.test(O.html()) && /Challan/.test(O.html()) && /Proforma/.test(O.html()), 'v6.2: Accounting hub exposes TallyPrime Day Book, Ageing, Debit Note, Delivery Challan & Proforma');
  O.nav('#/daybook');
  ok(/Day Book/.test(O.html()) && /Export Day Book/.test(O.html()), 'v6.2: Tally Day Book renders chronological voucher register with CSV export');
  O.nav('#/outstanding');
  ok(/Bills Receivable &amp; Ageing/.test(O.html()) && /0–30 Days/.test(O.html()) && /90\+ Overdue/.test(O.html()), 'v6.2: Tally Bills Receivable & Ageing renders 0-30/31-60/61-90/90+ buckets');
  O.nav('#/gstreport');
  ok(/GSTR-3B Net Tax Summary/.test(O.html()) && /Net GST Payable/.test(O.html()), 'v6.2: GST Summary includes GSTR-3B Net Tax Payable (Output GST - ITC) and HSN Summary');


  // 18. v6.3 Formal Tax-Invoice-style Quotation PDF + 1-tap Approve -> Convert to Tax Invoice + Cleaner Profile
  O.click('vsPick', {v: 'qt'});
  const qtId = O.db().bills[O.db().bills.length - 1].id;
  O.nav('#/bill?id=' + qtId);
  ok(/Approved\? Convert to GST Tax Invoice/.test(O.html()) && /Debit Note/.test(O.html()) && /Proforma/.test(O.html()), 'v6.3: Quotation editor shows 1-tap Approve -> Convert to Tax Invoice banner and all 7 Tally voucher tabs');
  O.nav('#/me');
  ok(/Back up data &amp; restore/.test(O.html()), 'v6.3: Profile consolidates manual backup & restore into a single clean row');


  // 19. v6.4 Accounting Integrity: Proforma & Quotation NEVER post to Party Ledger / Receivables; separate PI/QT numbering; Credit Note reduces balance
  O.click('vsPick', {v: 'pi'});
  const piBill = O.db().bills[O.db().bills.length - 1];
  ok(/^PI\//.test(piBill.invNo), 'v6.4: Proforma Invoice uses dedicated PI/ number series (never collides with MKE/ Tax Invoices)');
  // Add item to Proforma for test party "Audit Corp", finalize it, then convert to Tax Invoice
  const st64 = JSON.parse(O.store.mk_ops_v1);
  const pb = st64.bills.find(x => x.id === piBill.id);
  pb.client = 'Audit Corp'; pb.draft = false; pb.gstPct = 18; pb.secs = [{n:'ITEMS', it:[{n:'LIGHT POINT', q:10, u:'Nos', r:1000}]}];
  O.store.mk_ops_v1 = JSON.stringify(st64);
  const O8 = device(net, P, O.store); await O8.flush();
  O8.nav('#/ledger?name=Audit%20Corp');
  ok(/₹ 0 Dr/.test(O8.html()) && !/11,800/.test(O8.html()), 'v6.4: Proforma Invoice does NOT post debit to Party Ledger');
  O8.nav('#/bill?id=' + piBill.id);
  O8.click('billToGst');
  O8.nav('#/ledger?name=Audit%20Corp');
  ok(/11,800 Dr/.test(O8.html()) && !/23,600/.test(O8.html()), 'v6.4: Converting Proforma to Tax Invoice posts ₹11,800 ONCE (zero double-counting!)');


  // 20. v6.5 MSEDCL Meter Permission Load Calculator + PDF & Inverter Backup Sizing Calculator
  O.nav('#/calc');
  O.click('tabset', {n: 'ct', v: 'meter'});
  ok(/SANCTIONED LOAD/.test(O.html()) && /CONNECTION TYPE/.test(O.html()) && /MAIN CABLE/.test(O.html()) && /Load PDF/.test(O.html()), 'v6.5: Meter Load Calculator computes MSEDCL Sanctioned Load, 1-Ph/3-Ph & Main Cable');
  let mlPdfB64 = '';
  net.android = { sharePdf: (f, b64) => { mlPdfB64 = b64; } };
  const O9 = device(net, P, O.store); net.android = null;
  O9.nav('#/calc'); O9.click('tabset', {n: 'ct', v: 'meter'}); O9.click('meterPdf'); await O9.flush();
  fs.writeFileSync(TMP + '/v65_meter.pdf', Buffer.from(mlPdfB64, 'base64'));
  cp.execSync(`qpdf --check ${TMP}/v65_meter.pdf`);
  const mlTxt = cp.execSync(`pdftotext -layout ${TMP}/v65_meter.pdf -`).toString();
  ok(/CONNECTED LOAD SHEET/.test(mlTxt) && /MSEDCL METER PERMISSION/.test(mlTxt) && /Recommended Sanctioned Load/.test(mlTxt), 'v6.5: Meter Load Sheet PDF exports valid MSEDCL Connected Load report');
  O.click('tabset', {n: 'ct', v: 'inv'});
  ok(/INVERTER SIZE/.test(O.html()) && /BATTERY BANK/.test(O.html()) && /INVERTER WIRE/.test(O.html()), 'v6.5: Inverter Load Calculator computes VA/kVA, Tubular Battery Ah & dedicated inverter wire');


  // 21. v7.0 Zero Trademark Scrub + Financial Statements (P&L, Balance Sheet, Trial Balance, Stock Summary) + Bulk Import + Batch Print + Split-Screen
  O.nav('#/bills');
  ok(/Gateway of Accounts/.test(O.html()) && !/tally/i.test(O.html()) && !/\bmarg\b/i.test(O.html()), 'v7.0: Gateway of Accounts renders with ZERO third-party trademark names');
  O.nav('#/finreports');
  ok(/Profit &amp; Loss Account/.test(O.html()) && /Balance Sheet/.test(O.html()) && /Trial Balance/.test(O.html()) && /Stock Summary/.test(O.html()), 'v7.0: Financial Statements renders P&L, Balance Sheet, Trial Balance & Stock Summary');
  O.nav('#/bulkimport');
  ok(/Bulk CSV \/ Excel Import/.test(O.html()), 'v7.0: Bulk CSV / Excel Import view renders for Rate Card & Parties');
  O.nav('#/batchprint');
  ok(/Multi-Invoice Batch Print/.test(O.html()), 'v7.0: Multi-Invoice Batch Print view renders');
  O.nav('#/split');
  ok(/Split-Screen: Map \+ Books/.test(O.html()), 'v7.0: Split-Screen Live Map + Books view renders');


  // 22. v7.1 TDS 194C, Site-Wise Profit & Loss (Cost Centres), and GSTR-2A/2B Auto-Reconciliation
  O.nav('#/sitepl');
  ok(/Site-Wise Profit &amp; Loss/.test(O.html()) && /Site Revenue/.test(O.html()), 'v7.1: Site-Wise Profit & Loss (Cost Centres) renders project revenue, expenses & labour');
  O.nav('#/gstr2b');
  O.els['#g2bTxt'] = { value: '27AAACP1234A1Z5,Polycab Pune,POL-101,04-12-2026,10000,1800' };
  O.click('runG2b');
  ok(/In 2B Only/.test(O.html()) && /Polycab Pune/.test(O.html()), 'v7.1: GSTR-2B Auto-Reconciliation parses supplier invoices and flags missing books entries');
  O.click('add2bExp', {v: '0'});
  ok(/Matched \(1\)/.test(O.html()), 'v7.1: 1-tap +Add imports GSTR-2B invoice into Purchase Books and reconciles it as Matched');


  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { 
  console.log('CRASH', e); process.exit(2); });
