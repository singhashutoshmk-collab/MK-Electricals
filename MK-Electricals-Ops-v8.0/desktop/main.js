const { app, BrowserWindow, ipcMain, shell, dialog, Notification, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const DOC_ROOT = path.join(os.homedir(), 'Documents', 'MK-Electricals-Ops');
const PDF_DIR = path.join(DOC_ROOT, 'PDFs');
const CSV_DIR = path.join(DOC_ROOT, 'Exports');
const BKP_DIR = path.join(DOC_ROOT, 'Backups');
[DOC_ROOT, PDF_DIR, CSV_DIR, BKP_DIR].forEach(d => { try { fs.mkdirSync(d, { recursive: true }); } catch (e) {} });

let win;
function getWebRoot() {
  const prod = path.join(process.resourcesPath || '', 'webapp', 'index.html');
  if (fs.existsSync(prod)) return prod;
  return path.resolve(__dirname, '..', 'app', 'assets', 'index.html');
}

function createWindow() {
  win = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 960,
    minHeight: 660,
    title: 'M.K. Electricals Ops — Desktop Accounting & Site Operations',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#F3F6FB',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(getWebRoot());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  const menu = Menu.buildFromTemplate([
    {
      label: 'File',
      submenu: [
        { label: 'New Sales / Tax Invoice (F8)', accelerator: 'F8', click: () => win.webContents.executeJavaScript("location.hash='#/bills';setTimeout(()=>document.querySelector('[data-a=newGstBill]')?.click(),80)") },
        { label: 'Open PDFs & Exports Folder', click: () => shell.openPath(DOC_ROOT) },
        { label: 'Print Current View (Ctrl+P)', accelerator: 'CmdOrCtrl+P', click: () => win.webContents.print({ silent: false, printBackground: true }) },
        { type: 'separator' },
        { role: 'quit' }
      ]
    },
    {
      label: 'Gateway of Accounts',
      submenu: [
        { label: 'Accounting Dashboard', accelerator: 'F3', click: () => win.webContents.executeJavaScript("location.hash='#/bills'") },
        { label: 'Day Book (F4)', accelerator: 'F4', click: () => win.webContents.executeJavaScript("location.hash='#/daybook'") },
        { label: 'Party Ledger (F5)', accelerator: 'F5', click: () => win.webContents.executeJavaScript("location.hash='#/parties'") },
        { label: 'Bills Receivable & Ageing', click: () => win.webContents.executeJavaScript("location.hash='#/outstanding'") },
        { label: 'Balance Sheet & P&L A/c', click: () => win.webContents.executeJavaScript("location.hash='#/finreports'") },
        { label: 'Site-Wise Profit & Loss (Cost Centres)', click: () => win.webContents.executeJavaScript("location.hash='#/sitepl'") },
        { label: 'GSTR-2A / 2B Auto-Reconciliation', click: () => win.webContents.executeJavaScript("location.hash='#/gstr2b'") },
        { label: 'Journal & Contra Vouchers (F7)', accelerator: 'F7', click: () => win.webContents.executeJavaScript("location.hash='#/journal'") },
        { label: 'Bank Reconciliation & Cash Book', click: () => win.webContents.executeJavaScript("location.hash='#/bankrecon'") },
        { label: 'Ratio Analysis & Cash Flow', click: () => win.webContents.executeJavaScript("location.hash='#/ratios'") },
        { label: 'AMC & Maintenance Contracts', click: () => win.webContents.executeJavaScript("location.hash='#/amc'") },
        { label: 'GSTR-1 & GSTR-3B Summary', click: () => win.webContents.executeJavaScript("location.hash='#/gstreport'") },
        { label: 'Bulk CSV / Excel Import', click: () => win.webContents.executeJavaScript("location.hash='#/bulkimport'") },
        { label: 'Multi-Invoice Batch Print', click: () => win.webContents.executeJavaScript("location.hash='#/batchprint'") },
        { label: 'Split-Screen Map + Books', click: () => win.webContents.executeJavaScript("location.hash='#/split'") },
        { label: 'Payroll, Hazri & Kharchi', click: () => win.webContents.executeJavaScript("location.hash='#/payroll'") }
      ]
    },
    {
      label: 'Operations',
      submenu: [
        { label: 'Live Staff Map (F6)', accelerator: 'F6', click: () => win.webContents.executeJavaScript("location.hash='#/track'") },
        { label: 'BOQ Site Survey (F7)', accelerator: 'F7', click: () => win.webContents.executeJavaScript("location.hash='#/boq'") },
        { label: 'Load, Meter & Inverter Calc (F8)', accelerator: 'F8', click: () => win.webContents.executeJavaScript("location.hash='#/calc'") },
        { label: 'Verify Staff ID (Anti-Scam)', click: () => win.webContents.executeJavaScript("location.hash='#/verify'") }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { role: 'resetZoom' },
        { role: 'togglefullscreen' }
      ]
    }
  ]);
  Menu.setApplicationMenu(menu);
}

ipcMain.handle('save-pdf', async (_ev, { name, base64 }) => {
  const safe = String(name || 'Document').replace(/[^A-Za-z0-9._-]/g, '_');
  const fname = safe.toLowerCase().endsWith('.pdf') ? safe : safe + '.pdf';
  const out = path.join(PDF_DIR, fname);
  fs.writeFileSync(out, Buffer.from(base64, 'base64'));
  await shell.openPath(out);
  return { ok: true, path: out };
});

ipcMain.handle('save-csv', async (_ev, { name, csvText }) => {
  const safe = String(name || 'Export').replace(/[^A-Za-z0-9._-]/g, '_');
  const fname = safe.toLowerCase().endsWith('.csv') ? safe : safe + '.csv';
  const out = path.join(CSV_DIR, fname);
  const bom = Buffer.from([0xEF, 0xBB, 0xBF]);
  fs.writeFileSync(out, Buffer.concat([bom, Buffer.from(String(csvText || ''), 'utf8')]));
  await shell.openPath(out);
  return { ok: true, path: out };
});

ipcMain.handle('save-backup', async (_ev, { name, jsonText }) => {
  const safe = String(name || 'MK-Backup.json').replace(/[^A-Za-z0-9._-]/g, '_');
  const out = path.join(BKP_DIR, safe);
  fs.writeFileSync(out, String(jsonText || ''), 'utf8');
  shell.showItemInFolder(out);
  return { ok: true, path: out };
});

ipcMain.handle('open-folder', async () => {
  await shell.openPath(DOC_ROOT);
  return { ok: true };
});

ipcMain.handle('print-page', async () => {
  if (win) win.webContents.print({ silent: false, printBackground: true });
  return { ok: true };
});

ipcMain.handle('notify', (_ev, { title, body }) => {
  if (Notification.isSupported()) new Notification({ title: title || 'M.K. Electricals Ops', body: body || '' }).show();
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
