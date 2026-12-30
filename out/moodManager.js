"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startMoodManager = startMoodManager;
exports.triggerExcited = triggerExcited;
const vscode = require("vscode");
const activityTracker_1 = require("./activityTracker");
const excitedLimit = 80;
const commitExcitedMs = 10000;
let currentMood = 'happy';
let excitedUntil = 0;
function pickMood() {
    const now = Date.now();
    if (now < excitedUntil) {
        return 'excited';
    }
    if ((0, activityTracker_1.getActivity)() > excitedLimit) {
        return 'excited';
    }
    const idleSeconds = vscode.workspace
        .getConfiguration('codePet')
        .get('idleTimeoutSeconds', 300);
    const secondsSinceActive = (now - (0, activityTracker_1.getLastActiveTime)()) / 1000;
    if (secondsSinceActive < idleSeconds) {
        return 'happy';
    }
    if (secondsSinceActive < idleSeconds * 3) {
        return 'idle';
    }
    return 'sleepy';
}
function startMoodManager(context, onMoodChange) {
    const moodTimer = setInterval(() => {
        const newMood = pickMood();
        if (newMood !== currentMood) {
            currentMood = newMood;
            onMoodChange(newMood);
        }
    }, 1000);
    context.subscriptions.push({ dispose: () => clearInterval(moodTimer) });
}
function triggerExcited() {
    excitedUntil = Date.now() + commitExcitedMs;
}
//# sourceMappingURL=moodManager.js.map