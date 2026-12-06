const __P = require('path').join(__dirname, '..', 'app', 'assets', 'app.js');
const { makeNet, device } = require('./net.js');
const P = process.argv[2] || __P;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const net = makeNet(), day = 864e5;
  const legacy = {
    users: [
      { id: 'owner', name: 'Mukesh', role: 'owner', title: 'Owner', pass: 'ownerpw1', mustChange: false, joined: net.now - 90 * day },
      { id: 'MK002', name: 'Raju Patil', role: 'employee', title: 'Senior Electrician', phone: '9876543210', blood: 'B+', emg: 'Sunita 9876500000', siteId: 's1', pass: 'emp1234', mustChange: false, joined: net.now - 30 * day }
    ],
    sites: [{ id: 's1', name: 'Kharadi Site', lat: 18.55, lng: 73.94, radius: 200 }],
    att: [{ id: 'a1', uid: 'MK002', siteId: 's1', in: net.now - 3600000, ver: true }],
    tasks: [{ id: 't1', title: 'Panel Wiring', uid: 'MK002', siteId: 's1', priority: 'high', status: 'progress', ts: net.now - 7200000 }],
    mats: [],
    tools: [{ id: 'tl1', type: 'Bosch Drill', tag: '#04', uid: 'MK002', siteId: 's1', ts: net.now - 3600000 }],
    surveys: [], disp: [], appr: [], notifs: [], pos: {}, sess: null, seq: 2,
    bills: [{
      id: 'b_prev', siteId: '', kind: 'gst', invNo: '14', client: 'ROYAL INFRA',
      addr: 'Kharadi, Pune 411014', deliv: 'Kharadi Site', cgstin: '27AYZPP1979J1Z9', cpan: 'AYZPP1979J',
      pos: 'Maharashtra (27)', igst: false, sac: '995461', date: '22-10-2026', title: 'Electrical work',
      secs: [{ n: 'ITEMS', it: [{ n: 'LIGHT POINT', q: 10, u: 'Nos', r: 780 }] }],
      gstPct: 18, gstBase: '', adv: 2000, ts: net.now - 864e5
    }],
    rates: [], cfg: []
  };

  const O = device(net, P, { mk_ops_v1: JSON.stringify(legacy) });
  const inp = (a, ds, v) => O.fire('input', { target: { tagName: 'INPUT', type: 'text', value: String(v), dataset: Object.assign({ a }, ds) } });
  await O.login('owner', 'ownerpw1', 'owner');

  // 1. Party Master & Ledger screen
  O.nav('#/parties');
  ok(/ROYAL INFRA/.test(O.html()) && /27AYZPP1979J1Z9/.test(O.html()) && /Due/.test(O.html()), 'Parties & Ledger lists ROYAL INFRA with GSTIN and balance due');

  // 2. New GST Invoice -> auto-creates ITEMS section (no need to specify area first!)
  O.nav('#/bills');
  O.click('newGstBill');
  const b2 = O.db().bills[1];
  O.nav('#/bill?id=' + b2.id);
  ok(b2.secs.length === 1 && b2.secs[0].n === 'ITEMS', 'New GST Invoice starts with ready ITEMS section (no area needed)');

  // 3. 2-3 letter Party autocomplete on Client name
  inp('bf', { k: 'client' }, 'roy');
  ok(/ROYAL INFRA/.test(O.els['#pdrop'].innerHTML) && /pickParty/.test(O.els['#pdrop'].innerHTML), 'Typing "roy" suggests saved party ROYAL INFRA');
  O.click('pickParty', { v: 'ROYAL INFRA' });
  const b2u = O.db().bills[1];
  ok(b2u.client === 'ROYAL INFRA' && b2u.cgstin === '27AYZPP1979J1Z9' && b2u.addr === 'Kharadi, Pune 411014', 'Selecting party autofills client name, billing address, and GSTIN');

  // 4. 2-3 letter Item autocomplete (Marg-style Quick Add Item)
  inp('qitem', {}, 'lig');
  ok(/LIGHT POINT/.test(O.els['#qdrop'].innerHTML) && /780/.test(O.els['#qdrop'].innerHTML), 'Typing "lig" guesses LIGHT POINT with rate ₹780');
  O.click('qpick', { n: 'LIGHT POINT', u: 'Nos', r: '780', sac: '995461' });
  const b2i = O.db().bills[1];
  ok(b2i.secs[0].it.length === 1 && b2i.secs[0].it[0].n === 'LIGHT POINT' && b2i.secs[0].it[0].r === 780, 'Tapping suggestion adds LIGHT POINT directly to invoice with rate & unit');

  // 5. Inventory Stock tracking + 1-tap Deduct Stock
  O.nav('#/rates');
  ok(/Rate card &amp; Inventory|Rate card & Inventory/.test(O.html()), 'Rate card & Inventory screen renders with stock tracking');
  const lpRate = O.db().rates.find(r => r.n === 'LIGHT POINT');
  inp('rf', { v: lpRate.id, f: 'stock' }, '50');
  await O.runT();
  ok(O.db().rates.find(r => r.id === lpRate.id).stock === 50, 'Stock quantity (50) saved on LIGHT POINT');

  O.nav('#/bill?id=' + b2.id);
  inp('bi', { s: '0', i: '0', f: 'q' }, '5');
  await O.runT();
  O.click('deductStock');
  ok(O.db().rates.find(r => r.id === lpRate.id).stock === 45 && !!O.db().bills[1].stockDeducted, 'Deduct stock subtracts billed qty (50 -> 45) and prevents double deduction');

  // 6. Practical Staff Digital ID Card (Gate Pass)
  O.nav('#/idcard?uid=MK002');
  const idh = O.html();
  ok(/ON DUTY/.test(idh) && /Kharadi Site/.test(idh) && /Blood: B\+/.test(idh), 'ID card shows live ON DUTY status, site, and blood group');
  ok(/9876543210/.test(idh) && /Sunita 9876500000/.test(idh) && /Bosch Drill #04/.test(idh), 'ID card shows phone, emergency contact, and currently held tools');
  ok(/Call staff/.test(idh) && /Call office/.test(idh) && /data-a="idShare"/.test(idh), 'ID card includes Call staff, Call office, and Share ID actions');

  O.click('idShare', { v: 'MK002' });
  const sharedId = net.shared[net.shared.length - 1] || ['', ''];
  ok(/STAFF GATE PASS/.test(sharedId[1]) && /Raju Patil/.test(sharedId[1]) && /ON DUTY/.test(sharedId[1]), 'Share ID sends a useful verification Gate Pass summary');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH', e); process.exit(2); });
