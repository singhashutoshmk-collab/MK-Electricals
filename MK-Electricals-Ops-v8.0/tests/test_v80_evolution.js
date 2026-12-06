const __P = require('path').join(__dirname, '..', 'app', 'assets', 'app.js');
const { makeNet, device } = require('./net.js');
const P = process.argv[2] || __P;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const net = makeNet();
  const seed = {
    users: [{ id: 'owner', role: 'owner', name: 'Mukesh', pass: 'owner123', mustChange: false }],
    sites: [{ id: 's1', name: 'Kharadi IT Park', addr: 'Kharadi, Pune', radius: 150 }],
    bills: [{
      id: 'b1', kind: 'gst', invNo: 'MKE/2026-27/001', client: 'Royal Infra',
      cgstin: '27AYZPP1979J1Z9', date: '01-12-2026', ts: Date.now() - 5 * 864e5,
      gstPct: 18, draft: false, siteId: 's1',
      secs: [{ n: 'WORK', it: [{ n: 'Light Point', u: 'Nos', q: 100, r: 1000, sac: '995461', gst: 18 }] }],
      pay: [{ id: 'p1', no: 'RCPT-01', date: '02-12-2026', amt: 50000, mode: 'UPI', ref: 'UTR123' }]
    }],
    expenses: [{ id: 'e1', cat: 'Material Purchase', vendor: 'Polycab Pune', amt: 40000, gst: 7200, date: '03-12-2026', note: 'Bank NEFT', ts: Date.now() }],
    parties: [{ name: 'Royal Infra', cgstin: '27AYZPP1979J1Z9', addr: 'Kharadi, Pune' }],
    rates: [], att: [], tasks: [], mats: [], tools: [], surveys: [], appr: [], disp: [], notifs: [], cfg: [],
    journals: [], amcs: [], bankCleared: {},
    sess: 'owner'
  };

  const O = device(net, P, { mk_ops_v1: JSON.stringify(seed) });
  const set = (id, v) => { O.els['#' + id] = { value: String(v) }; };

  // 1. Gateway of Accounts v8.0 exposes Journal/Contra, Bank Recon, Ratio Analysis & AMC
  O.nav('#/bills');
  const gw = O.html().replace(/<\/?em>/g, '');
  ok(/Gateway of Accounts/.test(gw) && /Journal &amp; Contra/.test(gw) && /Bank Reconciliation/.test(gw) && /Ratio Analysis/.test(gw) && /AMC &amp; Maintenance/.test(gw), 'v8.0: Gateway of Accounts exposes Journal/Contra, Bank Recon, Ratio Analysis & AMC');

  // 2. Journal Voucher Dr=Cr validation blocks unbalanced entry & posts balanced entry
  O.nav('#/journal');
  set('jv_dr', 'Office & Rent A/c');
  set('jv_cr', 'SBI Bank A/c');
  set('jv_damt', '5000');
  set('jv_camt', '4500');
  set('jv_date', '06-12-2026');
  set('jv_narr', 'Unbalanced test');
  O.click('saveJv', { v: 'journal' });
  ok((O.db().journals || []).length === 0, 'v8.0: Journal blocks unbalanced Dr != Cr voucher');

  set('jv_camt', '5000');
  set('jv_narr', 'Office rent Dec');
  O.click('saveJv', { v: 'journal' });
  ok((O.db().journals || []).length === 1 && /^JV\/\d{4}-\d{2}\/001$/.test(O.db().journals[0].no), 'v8.0: Balanced Journal voucher posts with auto-numbered JV/FY/001');

  // 3. Contra Voucher Cash -> Bank posts and appears in Day Book
  O.click('tabset', { n: 'jv', v: 'contra' });
  set('jv_dr', 'SBI Bank A/c');
  set('jv_cr', 'Cash-in-Hand');
  set('jv_damt', '10000');
  set('jv_camt', '10000');
  set('jv_date', '06-12-2026');
  set('jv_narr', 'Cash deposit to SBI');
  O.click('saveJv', { v: 'contra' });
  ok((O.db().journals || []).length === 2 && O.db().journals[1].kind === 'contra', 'v8.0: Contra voucher Cash-to-Bank posts cleanly');

  O.nav('#/daybook');
  O.click('tabset', { n: 'db', v: 'all' });
  ok(/Contra/.test(O.html()) && /Journal/.test(O.html()), 'v8.0: Day Book includes posted Journal & Contra vouchers');

  // 4. Bank Reconciliation reconciles Company Books vs Bank Statement
  O.nav('#/bankrecon');
  const br1 = O.html();
  ok(/Bank Reconciliation Summary/.test(br1) && /Balance as per Company Books/.test(br1) && /Balance as per Bank Statement/.test(br1), 'v8.0: Bank Reconciliation displays Books vs Bank Statement summary');
  O.click('brToggle', { v: 'pay_b1_p1' });
  ok(!!(O.db().bankCleared && O.db().bankCleared['pay_b1_p1']), 'v8.0: Tapping Mark Cleared records bank clearance date');

  // 5. Ratio Analysis computes Working Capital, Current Ratio, Margins & Top Debtors
  O.nav('#/ratios');
  const rh = O.html();
  ok(/Working Capital/.test(rh) && /Current Ratio/.test(rh) && /Gross Profit Margin/.test(rh) && /Royal Infra/.test(rh), 'v8.0: Ratio Analysis computes Liquidity, Margins & Top Sundry Debtors');

  // 6. AMC Contract Tracker + 1-tap Renewal GST Invoice
  O.nav('#/amc');
  O.click('addAmc');
  set('amc_cl', 'Royal Infra');
  set('amc_sc', 'LT Panel & DG Set AMC');
  set('amc_cy', 'Annual');
  set('amc_am', '25000');
  set('amc_si', 's1');
  set('amc_dt', '06-12-2026');
  O.click('saveAmc');
  ok((O.db().amcs || []).length === 1 && /LT Panel &amp; DG Set AMC/.test(O.html()), 'v8.0: AMC Contract saves and displays Annual Recurring Value');

  const amcId = O.db().amcs[0].id;
  const beforeBills = O.db().bills.length;
  O.click('amcBill', { v: amcId });
  ok(O.db().bills.length === beforeBills + 1 && /AMC SERVICES/.test(JSON.stringify(O.db().bills[O.db().bills.length - 1])), 'v8.0: 1-tap Raise GST Invoice creates pre-filled AMC renewal Tax Invoice');

  // 7. Live Alt+G Go To Search filters reports & parties
  O.nav('#/bills');
  O.click('goToModal');
  const mh = O.modal() || '';
  ok(/Go To \(Alt\+G\)/.test(mh) && /id="gtq"/.test(mh), 'v8.0: Alt+G Go To opens live fuzzy search palette');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
