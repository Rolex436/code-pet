"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetViewProvider = void 0;
const vscode = require("vscode");
class PetViewProvider {
    homeFolder;
    petPanel;
    currentFeeling = 'happy';
    constructor(homeFolder) {
        this.homeFolder = homeFolder;
    }
    resolveWebviewView(petPanel) {
        this.petPanel = petPanel;
        petPanel.webview.options = {
            enableScripts: true,
            localResourceRoots: [vscode.Uri.joinPath(this.homeFolder, 'media')]
        };
        petPanel.webview.html = this.buildPetPage(petPanel.webview);
        petPanel.webview.onDidReceiveMessage((note) => {
            if (note.type === 'ready') {
                this.setMood(this.currentFeeling);
            }
        });
    }
    setMood(newFeeling) {
        this.currentFeeling = newFeeling;
        this.petPanel?.webview.postMessage({ type: 'mood', mood: newFeeling });
    }
    buildPetPage(petScreen) {
        const findFile = (fileName) => petScreen.asWebviewUri(vscode.Uri.joinPath(this.homeFolder, 'media', fileName));
        const petPictures = ['happy', 'excited', 'idle', 'sleepy']
            .map((feeling) => `<img class="pet-pic ${feeling}-pic" src="${findFile(`cat ${feeling}.jpg`)}" alt="${feeling} pet">`)
            .join('\n  ');
        const secretKey = makeSecretKey();
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'none'; style-src ${petScreen.cspSource}; img-src ${petScreen.cspSource}; script-src 'nonce-${secretKey}';">
  <link rel="stylesheet" href="${findFile('pet.css')}">
</head>
<body class="mood-happy">
  ${petPictures}
  <script nonce="${secretKey}" src="${findFile('pet.js')}"></script>
</body>
</html>`;
    }
}
exports.PetViewProvider = PetViewProvider;
function makeSecretKey() {
    const letterBag = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let secretKey = '';
    for (let turn = 0; turn < 32; turn++) {
        secretKey += letterBag.charAt(Math.floor(Math.random() * letterBag.length));
    }
    return secretKey;
}
//# sourceMappingURL=petViewProvider.js.map