const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("imgDl", {
  // window.imgDl.fetchImages()で呼び出せるようにする(http://localhost:3000)
  async fetchImages(targetUrl) {
    const result = await ipcRenderer.invoke("fetchImages", targetUrl);
    return result;
  },
  // window.imgDl.saveImages()で呼び出せるようにする
  async saveImages() {
    const result = await ipcRenderer.invoke("saveImages");
    return result;
  },
});
