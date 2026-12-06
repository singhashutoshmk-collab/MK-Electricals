/**
 * M.K. Electricals - PDF saver (Google Apps Script)
 *
 * The app sends a finished PDF here; the script saves it in YOUR Google Drive
 * (folder "MK Electricals PDFs") and returns a link that anyone with the link can open.
 *
 * Only people signed in to your app can use it: the script checks the sign-in
 * with your Firebase database (owner or an allowed staff member).
 *
 * Deploy: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * After editing this code later you must make a NEW deployment (or "Manage deployments" > edit > New version).
 */
const DB_URL = 'https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app';
const FOLDER = 'MK Electricals PDFs';
const MAX_BYTES = 5 * 1024 * 1024;

function doGet() {                       // opening the address in a browser just shows it is alive
  return out_({ ok: true, service: 'MK Electricals PDF saver' });
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    const uid = verify_(b.token);
    if (!uid) return out_({ error: 'unauthorized' });
    if (b.action === 'ping') return out_({ ok: true });
    if (b.action === 'gstin') return out_(gstinLookup_(b.gstin));
    if (b.action === 'backup') return out_(saveBackup_(b.name, b.json));
    const bytes = Utilities.base64Decode(b.data || '');
    if (!bytes.length || bytes.length > MAX_BYTES) return out_({ error: 'bad size' });
    if (String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) !== '%PDF') return out_({ error: 'not a pdf' });
    let name = String(b.name || 'document').replace(/[^A-Za-z0-9._ -]/g, '-').slice(0, 80);
    if (!/\.pdf$/i.test(name)) name += '.pdf';
    const file = folder_().createFile(Utilities.newBlob(bytes, 'application/pdf', name));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return out_({ ok: true, url: file.getUrl(), id: file.getId() });
  } catch (err) {
    return out_({ error: String((err && err.message) || err) });
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function folder_() {
  const it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

// Returns the person's id if the Firebase sign-in token is genuine AND belongs to the owner or an allowed staff member.
function verify_(tok) {
  if (!tok || String(tok).split('.').length !== 3) return null;
  let uid;
  try {
    let p = String(tok).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    while (p.length % 4) p += '=';
    const c = JSON.parse(Utilities.newBlob(Utilities.base64Decode(p)).getDataAsString());
    uid = c.user_id || c.sub;
  } catch (e) { return null; }
  if (!uid || !/^[A-Za-z0-9]+$/.test(uid)) return null;
  const get = function (path) {
    const r = UrlFetchApp.fetch(DB_URL + '/' + path + '.json?auth=' + encodeURIComponent(tok), { muteHttpExceptions: true });
    const code = r.getResponseCode();
    return { code: code, val: code === 200 ? JSON.parse(r.getContentText()) : null };
  };
  if (get('pos/' + uid).code !== 200) return null;          // the database only lets you read your OWN pos node, so this proves the token is real and is yours
  if (get('meta/ownerUid').val === uid) return uid;         // the owner
  return get('members/' + uid).val === true ? uid : null;   // or an allowed staff member
}

// Free public GSTIN lookup prioritizing Business Trade Name + Principal Place of Business (not just Proprietor Legal Name).
function gstinLookup_(raw) {
  const g = String(raw || '').trim().toUpperCase();
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return { error: 'invalid gstin' };
  const cleanHtml = function (h) {
    return String(h || '').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, '\n').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
  };
  const extract = function (html) {
    const lines = cleanHtml(html).split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    const pick = function (labels) {
      for (var i = 0; i < lines.length - 1; i++) {
        var low = lines[i].toLowerCase().replace(/[:\s]+$/, '');
        for (var j = 0; j < labels.length; j++) {
          if (low === labels[j]) {
            var val = lines[i + 1];
            if (val && val !== '-' && val.toLowerCase() !== 'n/a' && val.toLowerCase() !== 'not available') return val;
          }
        }
      }
      return '';
    };
    var trade = pick(['trade name', 'trade name of business', 'business name', 'firm name']);
    var legal = pick(['legal name of business', 'legal name', 'taxpayer name']);
    var status = pick(['gstin status', 'gstin / uin status', 'status', 'registration status']);
    var ctype = pick(['constitution of business', 'constitution', 'entity type']);
    var ttype = pick(['taxpayer type']);
    var regDate = pick(['date of registration', 'effective date of registration', 'registration date']);
    var addr = pick(['principal place of business', 'principal place of business address', 'address']);
    return { trade: trade, legal: legal, status: status, ctype: ctype, ttype: ttype, regDate: regDate, addr: addr };
  };
  // Try Trade-Name-aware public directories first, falling back to Razorpay only if needed.
  const urls = [
    'https://gst.getbusiness.co.in/gst/' + g + '/',
    'https://www.knowyourgst.com/gst-number-search/' + g + '/',
    'https://razorpay.com/gst-number-search/' + g + '/'
  ];
  var best = { trade: '', legal: '', status: '', ctype: '', ttype: '', regDate: '', addr: '' };
  for (var u = 0; u < urls.length; u++) {
    try {
      var r = UrlFetchApp.fetch(urls[u], { muteHttpExceptions: true, followRedirects: true });
      if (r.getResponseCode() !== 200) continue;
      var d = extract(r.getContentText());
      if (!best.trade && d.trade) best.trade = d.trade;
      if (!best.legal && d.legal) best.legal = d.legal;
      if (!best.status && d.status) best.status = d.status;
      if (!best.ctype && d.ctype) best.ctype = d.ctype;
      if (!best.ttype && d.ttype) best.ttype = d.ttype;
      if (!best.regDate && d.regDate) best.regDate = d.regDate;
      if (!best.addr && d.addr) best.addr = d.addr;
      if (best.trade && best.addr) break;
    } catch (e) { }
  }
  if (!best.trade && !best.legal && !best.status) return { error: 'not found' };
  return {
    ok: true, gstin: g,
    trade_name: best.trade,
    legal_name: best.legal,
    status: best.status,
    constitution: best.ctype,
    taxpayer_type: best.ttype,
    registration_date: best.regDate,
    address: best.addr
  };
}

// Saves an automatic daily JSON backup to "MK Electricals Backups" in the owner's Google Drive.
function saveBackup_(name, jsonStr) {
  if (!jsonStr || jsonStr.length > MAX_BYTES) return { error: 'bad backup size' };
  const fname = String(name || 'MK-Electricals-Backup.json').replace(/[^A-Za-z0-9._-]/g, '-').slice(0, 80);
  const it = DriveApp.getFoldersByName('MK Electricals Backups');
  const dir = it.hasNext() ? it.next() : DriveApp.createFolder('MK Electricals Backups');
  const existing = dir.getFilesByName(fname);
  while (existing.hasNext()) existing.next().setTrashed(true);
  const file = dir.createFile(Utilities.newBlob(jsonStr, 'application/json', fname));
  return { ok: true, id: file.getId(), name: fname };
}
