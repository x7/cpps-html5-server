import Phaser from 'phaser';
import { localizeText, runQueue } from '../../../../../shared/game/scenes/games/movie/moviePlayer.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { closePhone, pressIcon } from '../../interfaces/epfphone/epfphoneHelper.js';
import { closeFieldOp } from '../../interfaces/epfphone/epfphoneFieldOps.js';
import { SCENE_INTERFACE_EPF_PHONE } from '../../sceneNames.js';

const SCROLL_STEP = 10;

export function showObjectiveView(scene) {
    const client = ClientPenguin.getClient();
    const fieldOp = client.getFieldOp();
    const phone = scene.sceneManager.get(SCENE_INTERFACE_EPF_PHONE);
    if(fieldOp.message === "") {
        showMedals(scene, phone, client.getEpfMedals());
        return;
    }

    const view = createView(scene, "FieldOpObjectiveView");
    const app = view.child("appHolder");
    app.child("title_bar_txt").setText("Field-Op Complete");
    app.child("medal_earned_txt").setText("Medal Earned");
    localizeText(app.child("total_medals_earned_txt"), client.getEpfMedals(), "center");
    for(const name of ["victoryButtonsText", "agentStatus", "closeButton"]) {
        app.child(name).visible = false;
    }

    const { portrait, name, title } = fieldOp.character;
    app.child("portrait.image").gotoAndStop(`id_${portrait}`);
    app.child("portrait.name").setText(name);
    app.child("portrait.title").setText(title);
    scene.message = createMessage(app.child("message_bubble"), fieldOp.message);
    bindButtons(phone, app.child("agentStatus"), app.child("closeButton"));
}

// 2010 screen without a message
function showMedals(scene, phone, medals) {
    const view = createView(scene, "EarlyObjectiveView");
    const victory = view.child("memberVictory");
    localizeText(victory.child("total"), medals, "center");
    localizeText(victory.child("totalShadow"), medals, "center");
    bindButtons(phone, view.child("agentStatus"), view.child("closeButton.button"));
}

function createView(scene, name) {
    const view = scene.movie.root.attach(name, "view", 1);
    runQueue(scene.movie);
    view.child("mask").visible = false;
    view.child("loading").visible = false;

    return view;
}

function bindButtons(phone, agentStatus, closeButton) {
    agentStatus.onRelease = () => {
        closeFieldOp(phone);
        pressIcon(phone, "agentStatus");
    };
    closeButton.onRelease = () => closePhone(phone);
}

function createMessage(bubble, text) {
    const content = bubble.child("content");
    const mask = bubble.child("mask");
    const { bar, track, up, down } = Object.fromEntries(["bar", "track", "up", "down"].map((name) => [name, bubble.child(`scrollBar.${name}`)]));
    const message = { bubble, content, mask, bar, track, label: content.child("message_txt"), dragY: null };
    message.label.setText(text);
    content.setMask(mask);

    up.onPress = () => moveBar(message, bar.y - SCROLL_STEP);
    down.onPress = () => moveBar(message, bar.y + SCROLL_STEP);
    bar.onPress = () => {
        message.dragY = bubble.movie.mouse.y - bar.y;
    };
    bar.onRelease = () => {
        message.dragY = null;
    };
    bar.onReleaseOutside = bar.onRelease;

    return message;
}

export function updateMessage(message) {
    if(message == null) {
        return;
    }

    message.bar.visible = getScrollHeight(message) > 0;
    if(message.dragY != null) {
        moveBar(message, message.bubble.movie.mouse.y - message.dragY);
    }
}

function moveBar(message, y) {
    const { bar, track, content, mask } = message;
    const room = track.height - bar.height;
    const scrollHeight = getScrollHeight(message);
    bar.y = Phaser.Math.Clamp(y, track.y, track.y + room);
    if(scrollHeight > 0) {
        content.y = mask.y - scrollHeight * (bar.y - track.y) / room;
    }
}

function getScrollHeight({ label, mask }) {
    return label.textObject == null ? 0 : label.y + label.textObject.first.displayHeight - mask.height;
}
