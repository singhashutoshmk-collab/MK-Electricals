const { contextBridge, ipcRenderer, clipboard } = require('electron');

contextBridge.exposeInMainWorld('Desktop', {
  isDesktop: true,
  openFolder: () => ipcRenderer.invoke('open-folder'),
  printPage: () => ipcRenderer.invoke('print-page'),
  saveBackup: (name, jsonText) => ipcRenderer.invoke('save-backup', { name, jsonText })
});

// Seamless bridge so all existing app.js PDF/CSV/Notification calls work natively on Windows!
contextBridge.exposeInMainWorld('Android', {
  sharePdf: (name, base64) => ipcRenderer.invoke('save-pdf', { name, base64 }),
  shareCsv: (name, csvText) => ipcRenderer.invoke('save-csv', { name, csvText }),
  share: (_title, text) => clipboard.writeText(String(text || '')),
  notifyNow: (title, body) => ipcRenderer.invoke('notify', { title, body }),
  testNotification: () => ipcRenderer.invoke('notify', { title: 'M.K. Electricals Ops', body: 'Desktop notifications are working!' })
});
