const { contextBridge, ipcRenderer } = require('electron');

// Expõe APIs seguras para o renderer process
contextBridge.exposeInMainWorld('electronAPI', {
    selectFile: () => ipcRenderer.invoke('select-file'),
    processImage: (imagePath, useGemini = true) => ipcRenderer.invoke('process-image', imagePath, useGemini)
});
