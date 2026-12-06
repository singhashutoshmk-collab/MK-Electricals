const __P = require('path').join(__dirname, '..', 'app', 'assets', 'app.js');
const { makeNet, device } = require('./net.js');
const P = process.argv[2] || __P;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const net = makeNet(), day = 864e5;
  // Mock free Google Apps Script GSTIN lookup (no API key needed)
  const origFetch0 = net.fetch;
  net.fetch = async (url, opts) => {
    if (String(url).startsWith('https://script.google.com/')) {
      const body = JSON.parse((opts && opts.body) || '{}');
      if (body.action === 'ping') return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true }) };
      if (body.action === 'gstin') return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true, gstin: body.gstin, legal_name: 'ROYAL INFRA PROJECTS', status: 'Active', constitution: 'Proprietorship', address: 'Kharadi, Pune' }) };
    }
    return origFetch0(url, opts);
  };
  // Mock gstinapi.in live lookup on net.fetch
  const origFetch = net.fetch;
  net.fetch = async (url, opts) => {
    if (String(url).startsWith('https://www.gstinapi.in/v1/gstin/')) {
      const g = decodeURIComponent(url.split('/').pop());
      return {
        ok: true, status: 200,
        json: async () => ({ data: { gstin: g, legal_name: 'ROYAL INFRA PROJECTS PVT LTD', trade_name: 'ROYAL INFRA', status: 'Active', registration_date: '01/07/2017', address: 'SNO 9/1/1, TUKARAM NAGAR, KHARADI, PUNE 411014' } }),
        text: async () => '{}'
      };
    }
    return origFetch(url, opts);
  };

  const legacy = {
    users: [{ id: 'owner', name: 'Mukesh', role: 'owner', title: 'Owner', pass: 'ownerpw1', mustChange: false, joined: net.now - 90 * day }],
    sites: [{ id: 's1', name: 'Kharadi Site', lat: 18.55, lng: 73.94, radius: 200 }],
    att: [],
    tasks: [{ id: 't1', title: 'Check Earthing', uid: 'owner', siteId: 's1', priority: 'high', status: 'progress', ts: net.now - 3600000 }],
    mats: [], tools: [], surveys: [], disp: [], appr: [], notifs: [], pos: {}, sess: null, seq: 1,
    bills: [], rates: [], parties: [], cfg: []
  };

  const O = device(net, P, { mk_ops_v1: JSON.stringify(legacy) });
  await O.login('owner', 'ownerpw1', 'owner');

  // 1. Invalid GSTIN checksum rejected
  O.nav('#/gstverify');
  O.els['#gvin'] = { value: '27AYZPP1979J1Z0' }; // wrong check digit (real is 9)
  O.click('doGstVerify'); await O.flush();
  ok(/Invalid GSTIN checksum/.test(O.html()), 'Invalid GSTIN checksum is caught offline');

  // 2. Live GSTIN Verification with free API key -> populates Legal Name, Address, Status, asks to Add to Party List
  O.click('gstSetup');
  Object.assign(O.els, {
    '#ggstin': { value: '27AYCPS8856Q1Z9' }, '#gpan': { value: 'AYCPS8856Q' }, '#gstate': { value: 'Maharashtra' }, '#gcode': { value: '27' },
    '#gsac': { value: '995461' }, '#gpre': { value: 'MKE' }, '#gbank': { value: 'STATE BANK OF INDIA' }, '#gbranch': { value: 'DHANKAWADI' },
    '#gacc': { value: '30256163903' }, '#gifsc': { value: 'SBIN0005413' }, '#gupi': { value: '' }, '#gvkey': { value: 'demo-free-key' }
  });
  O.click('gstSave'); await O.flush();

  O.nav('#/gstverify');
  O.els['#gvin'] = { value: '27AYZPP1979J1Z9' };
  O.click('doGstVerify'); await O.flush();
  const h1 = O.html();
  ok(/Verified live from GSTN/.test(h1) && /ROYAL INFRA/.test(h1) && /KHARADI, PUNE 411014/.test(h1), 'Live GSTIN verify pulls Legal/Trade Name, Status, and Principal Place of Business');
  ok(/Add to your Party List\?/.test(h1) && /AYZPP1979J/.test(h1) && /Individual \/ Proprietor/.test(h1), 'Prompts to Add to Party List with decoded PAN & Entity Type');

  // 3. Add to Party List -> saves in DB.parties
  O.els['#gvname'] = { value: 'ROYAL INFRA' };
  O.els['#gvaddr'] = { value: 'SNO 9/1/1, TUKARAM NAGAR, KHARADI, PUNE 411014' };
  O.click('gvSaveParty', { v: 'add' }); await O.flush();
  ok(O.db().parties.length === 1 && O.db().parties[0].cgstin === '27AYZPP1979J1Z9', 'Customer saved to owner-only DB.parties');

  // 4. Searching the same GSTIN again -> detects Duplicate ("Already exists in your books")
  O.nav('#/gstverify');
  O.els['#gvin'] = { value: '27AYZPP1979J1Z9' };
  O.click('doGstVerify'); await O.flush();
  ok(/Already exists in your books/.test(O.html()) && !/Add to your Party List\?/.test(O.html()), 'Re-verifying existing GSTIN clearly warns "Already exists in your books"');

  // 5. Create GST Invoice directly from verified party + verify GSTR-1 Summary
  O.click('gvNewBill'); await O.flush();
  const b1 = O.db().bills[0];
  ok(b1 && b1.kind === 'gst' && b1.client === 'ROYAL INFRA' && b1.cgstin === '27AYZPP1979J1Z9', 'New GST Invoice pre-filled from verified party');
  O.nav('#/bill?id=' + b1.id);
  O.click('qpick', { n: 'LIGHT POINT', u: 'Nos', r: '1000', sac: '995461' });

  O.nav('#/gstreport');
  ok(/GST Summary \(GSTR-1\)/.test(O.html()) && /1 B2B/.test(O.html()) && /1,180/.test(O.html()), 'GSTR-1 Summary shows B2B count, Taxable Value, and GST totals');
  O.click('gstCsv');
  const csv = net.shared[net.shared.length - 1] || ['', ''];
  ok(/Invoice No,Date,Party Name,GSTIN/.test(csv[1]) && /27AYZPP1979J1Z9/.test(csv[1]), 'CA Summary exports GSTR-1 CSV with GSTIN and tax breakup');

  // 6. Swipe / Press-and-Hold Quick Actions (Duplicate Bill + Mark Task Done)
  O.nav('#/bills');
  ok(new RegExp(`data-ctx="bill:${b1.id}"`).test(O.html()), 'Bills list rows carry swipe/hold data-ctx attribute');
  O.click('ctxAct', { v: 'dupBill:' + b1.id }); await O.flush();
  ok(O.db().bills.length === 2 && O.db().bills[1].client === 'ROYAL INFRA' && O.db().bills[1].invNo !== b1.invNo, 'Quick Action Duplicate Bill creates a fresh invoice with next invoice number');

  O.nav('#/tasks');
  ok(/data-ctx="task:t1"/.test(O.html()), 'Tasks list rows carry swipe/hold data-ctx attribute');
  O.click('ctxAct', { v: 'togTask:t1' });
  ok(O.db().tasks[0].status === 'done', 'Quick Action Mark Done toggles task status cleanly');


  // 7. v3.8 Accounting Hub + Purchase Order + Credit Note + Convert Quotation -> Tax Invoice
  O.nav('#/home');
  ok(/Accounting/.test(O.html()) && !/Make a Bill/.test(O.html()), 'Home screen tile renamed to Accounting');

  O.nav('#/bills');
  ok(/To Collect/.test(O.html()) && /More Vouchers/.test(O.html()) && /Party Ledger/.test(O.html()), 'Rebuilt Accounting dashboard shows Financial Hero Card, More Vouchers, and 2x3 Dock');

  O.click('newVoucher', { v: 'po' });
  const po = O.db().bills.find(x => x.kind === 'po');
  ok(po && /^PO\/\d{4}-\d{2}\/001$/.test(po.invNo), 'Purchase Order auto-numbered PO/.../001');

  O.click('ctxAct', { v: 'makeCn:' + b1.id }); await O.flush();
  const cn = O.db().bills.find(x => x.kind === 'cn');
  ok(cn && /^CN\/\d{4}-\d{2}\/001$/.test(cn.invNo) && cn.origInv === b1.invNo, 'Create Credit Note from Tax Invoice copies original invoice ref and numbers CN/.../001');


  // 8. v3.9 Drafts, Immediate delete refresh on #/bills, Payments by Client, Unified Items layout
  O.nav('#/bills');
  ok(/Drafts/.test(O.html()) && /Invoices &amp; Vouchers Till Date|Invoices & Vouchers Till Date/.test(O.html()), 'Accounting shows Drafts filter and full Invoices & Vouchers list');

  // Unfinished PO stays in Drafts until finalized
  ok(O.db().bills.some(x => x.kind === 'po' && x.draft === true), 'Unfinished Purchase Order stays marked as Draft');
  O.nav('#/bill?id=' + po.id);
  ok(!/A\) ITEMS/.test(O.html()) && /Search item \(type 2-3 letters/.test(O.html()), 'Unified Items card hides redundant A) ITEMS header for single-list vouchers');
  O.click('billFinalize');
  ok(O.db().bills.find(x => x.id === po.id).draft === false, 'Tapping Save finalizes Draft into Invoices');

  // Immediate refresh when deleting a bill while already on #/bills
  O.nav('#/bills');
  const beforeDel = O.db().bills.length;
  O.click('ctxAct', { v: 'delBill:' + po.id });
  O.click('doConfirm');
  ok(O.db().bills.length === beforeDel - 1 && !new RegExp(po.invNo.replace(/\//g, '\\/')).test(O.html()), 'Deleting a bill on #/bills immediately removes it from screen without navigating away');

  // Categorised Payments by Client screen
  O.nav('#/bill?id=' + b1.id);
  O.click('payAdd');
  Object.assign(O.els, { '#pamt': { value: '500' }, '#pdate': { value: '01-12-2026' }, '#pmode': { value: 'UPI' }, '#pref': { value: 'UTR999' } });
  O.click('paySave');
  O.nav('#/payments');
  ok(/Payments Received/.test(O.html()) && /ROYAL INFRA/.test(O.html()) && /UPI/.test(O.html()) && /500/.test(O.html()), 'Payments Received screen categorises client payments by Client and Mode');


  // 9. v4.0 Tally Prime-style Date-wise Party Ledger & Ledger Statement PDF
  O.nav('#/parties');
  ok(/ledger\?name=ROYAL%20INFRA/.test(O.html()), 'Parties screen links each client to their date-wise Ledger');

  O.nav('#/ledger?name=ROYAL%20INFRA');
  const lh = O.html();
  ok(/Party Ledger/.test(lh) && /Total Debit/.test(lh) && /Total Credit/.test(lh) && /Closing Balance/.test(lh), 'Party Ledger shows Debit, Credit, and Closing Balance');
  ok(/Receipt/.test(lh) && /Tax Invoice/.test(lh) && /Bal ₹/.test(lh), 'Party Ledger lists date-wise Invoices and Receipts with running balance');

  O.click('ledgerText', { v: 'ROYAL INFRA' });
  const ltxt = net.shared[net.shared.length - 1] || ['', ''];
  ok(/PARTY LEDGER/.test(ltxt[1]) && /Closing Balance/.test(ltxt[1]), 'Ledger text share exports formatted Tally-style statement');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH', e); process.exit(2); });
