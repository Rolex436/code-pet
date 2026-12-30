"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startGitTracker = startGitTracker;
const vscode = require("vscode");
const moodManager_1 = require("./moodManager");
async function startGitTracker(context) {
    const gitExtension = vscode.extensions.getExtension('vscode.git');
    if (!gitExtension) {
        return;
    }
    const gitExports = await gitExtension.activate();
    const gitApi = gitExports.getAPI(1);
    function watchRepo(repo) {
        context.subscriptions.push(repo.onDidCommit(() => {
            const reactionsOn = vscode.workspace
                .getConfiguration('codePet')
                .get('gitReactions', true);
            if (reactionsOn) {
                (0, moodManager_1.triggerExcited)();
            }
        }));
    }
    gitApi.repositories.forEach(watchRepo);
    context.subscriptions.push(gitApi.onDidOpenRepository(watchRepo));
}
//# sourceMappingURL=gitTracker.js.map