"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const petViewProvider_1 = require("./petViewProvider");
const activityTracker_1 = require("./activityTracker");
const moodManager_1 = require("./moodManager");
const gitTracker_1 = require("./gitTracker");
function activate(context) {
    const petView = new petViewProvider_1.PetViewProvider(context.extensionUri);
    (0, activityTracker_1.startActivityTracker)(context);
    (0, moodManager_1.startMoodManager)(context, (mood) => petView.setMood(mood));
    (0, gitTracker_1.startGitTracker)(context);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider('codePet.petView', petView), vscode.commands.registerCommand('codePet.show', () => {
        vscode.commands.executeCommand('codePet.petView.focus');
    }), vscode.commands.registerCommand('codePet.reset', async () => {
        const answer = await vscode.window.showWarningMessage('Reset Code Pet? This clears the saved activity.', { modal: true }, 'Reset');
        if (answer === 'Reset') {
            await (0, activityTracker_1.resetActivity)();
        }
    }));
}
function deactivate() {
    return (0, activityTracker_1.saveActivity)();
}
//# sourceMappingURL=extension.js.map