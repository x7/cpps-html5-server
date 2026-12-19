import { getDisplayName } from "../../../penguin/displayNames.js";

export const SCENE_REPORT = "ReportScene";

const SWEARING = 0;
const SEXUAL_LANGUAGE = 1;
const RACIAL_WORDS = 2;
const PERSONAL_INFO = 3;
const EMAIL_ADDRESS = 4;
const REAL_NAME = 5;
const NAME_CALLING = 6;
const BAD_PENGUIN_NAME = 7;

const PICK_MESSAGE = "Did the player say one of the following?";

const MESSAGES = {
    start: "This feature will send a complete report to a moderator. The moderator will read the chat log and ban all players that break the rules. Are you sure you wish to send a report?",
    reason: "Select a reason for this report",
    word: PICK_MESSAGE,
    info: PICK_MESSAGE,
    mean: PICK_MESSAGE,
    done: "\nYour report has been sent to a moderator for review."
};

const REASONS = {
    word: [SWEARING, SEXUAL_LANGUAGE, RACIAL_WORDS],
    info: [PERSONAL_INFO, EMAIL_ADDRESS, REAL_NAME],
    mean: [NAME_CALLING]
};

export function showScreen(scene, name) {
    for(const object of Object.values(scene.screens).flat()) {
        object.visible = false;
    }

    for(const object of scene.screens[name]) {
        object.visible = true;
    }

    scene.screen = name;
    scene.report_message.setText(getMessage(scene, name));
}

function getMessage(scene, name) {
    if(name === "confirm") {
        return `Do you want to report ${getDisplayName(scene.username)} to a moderator?`;
    }

    return MESSAGES[name];
}

export function clickYes(scene) {
    if(scene.screen === "start") {
        showScreen(scene, "confirm");
        return;
    }

    showScreen(scene, "reason");
}

export function clickChoice(scene, choice) {
    if(scene.screen === "reason") {
        pickReason(scene, choice);
        return;
    }

    const reason = REASONS[scene.screen][choice - 1];
    if(reason == null) {
        showScreen(scene, "done");
        return;
    }

    sendReport(scene, reason);
}

function pickReason(scene, choice) {
    if(choice === 4) {
        sendReport(scene, BAD_PENGUIN_NAME);
        return;
    }

    showScreen(scene, ["word", "info", "mean"][choice - 1]);
}

function sendReport(scene, reason) {
    scene.sendReport(scene.username, reason);
    showScreen(scene, "done");
}

export function closeReport(scene) {
    scene.sceneManager.stop(SCENE_REPORT);
}
