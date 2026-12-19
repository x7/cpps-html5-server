import { getDisplayName } from "../../../../../shared/game/penguin/displayNames";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendGetPhonePacket } from "../../../../network/packets/world/drillsPacket";
import { SCENE_INTERFACE_EPF_RECRUIT } from "../../sceneNames";
import { refreshEpfPhoneIcon } from "../interfaceHelper";

const BECOME_AGENT = "%0%, the island needs you.\nBecome an agent and help protect Club Penguin.\nWill you take up the challenge?";
const PLAYER_JOINS = "Welcome to the Elite Penguin Force Agent (%0%).\nHere's your spy phone - your most important tool.\nKeep it on you to receive your orders.";
const PLAYER_DOESNT_JOIN = "Very well. Carry on.\nIf you change your mind, give us a call.";
const PHONE_ADDED = "We look forward to working with you, agent.\nEnter the Command Room to hone your skills.\nAnd good luck.";

export function showBecomeAgentSpeech(scene) {
    showSpeech(scene, "becomeAgent", withNickname(BECOME_AGENT));
    showButtons(scene.epfrecruit_addPhoneButtons, false);
    showButtons(scene.epfrecruit_noButtons, true);
    scene.epfrecruit_yesText.setText("Yes");
}

function showPlayerJoinsSpeech(scene) {
    showSpeech(scene, "playerJoins", withNickname(PLAYER_JOINS));
    showButtons(scene.epfrecruit_noButtons, false);
    showButtons(scene.epfrecruit_yesButtons, false);
    showButtons(scene.epfrecruit_addPhoneButtons, true);
}

function showCloseDialogSpeech(scene, text) {
    showSpeech(scene, "close", text);
    showButtons(scene.epfrecruit_noButtons, false);
    showButtons(scene.epfrecruit_addPhoneButtons, false);
    showButtons(scene.epfrecruit_yesButtons, true);
    scene.epfrecruit_yesText.setText("OK");
}

function showSpeech(scene, speech, text) {
    scene.speech = speech;
    scene.epfrecruit_speechText.setText(text);
}

function showButtons(buttons, visible) {
    for(const button of buttons) {
        button.visible = visible;
    }
}

function withNickname(text) {
    const username = ClientPenguin.getClient().getUsername();

    return text.split("%0%").join(getDisplayName(username));
}

export function clickNo(scene) {
    showCloseDialogSpeech(scene, PLAYER_DOESNT_JOIN);
}

export function clickYes(scene) {
    if(scene.speech === "becomeAgent") {
        showPlayerJoinsSpeech(scene);
        return;
    }

    closeDialog(scene);
}

export function addPhone(scene) {
    if(scene.phoneAdding) {
        return;
    }

    scene.phoneAdding = true;
    scene.epfrecruit_phoneIcon.visible = false;
    scene.epfrecruit_phoneAnim.play("epfrecruit_phone_added_play");
    scene.epfrecruit_phoneAnim.once("animationcomplete", () => {
        ClientPenguin.getClient().setEpfAgent(true);
        refreshEpfPhoneIcon();
        sendGetPhonePacket();
        showCloseDialogSpeech(scene, PHONE_ADDED);
    });
}

function closeDialog(scene) {
    const onClose = scene.onClose;
    scene.sceneManager.stop(SCENE_INTERFACE_EPF_RECRUIT);
    if(onClose) {
        onClose();
    }
}
