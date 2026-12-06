const {app, BrowserWindow } = require('electron');

app.whenReady().then(()=>{
    const win = new BrowserWindow({ width: 1000, height: 760});
    win.removeMenu();
    win.loadFile('index.html');
});
