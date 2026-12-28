import { getSceneManager } from '../../../../main.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';
import { showPrompt } from '../../prompt/promptHelper.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_EPF_PHONE, SCENE_ROOM_EPF_COMMAND_ROOM } from '../../sceneNames.js';
import { onJoinRoomTrigger } from '../../world/triggers/joinRoomTrigger.js';
import { closeAgentStatus, openAgentStatus } from './epfphoneAgent.js';
import { canPlayFieldOp, closeFieldOp, isFieldOpPending, showFieldOpStatus, startFieldOp } from './epfphoneFieldOps.js';
import { closeTeleport, openTeleport } from './epfphoneTeleport.js';

const ICON_TITLES = {
    agentStatus: "Agent Status",
    fieldOps: "Field-Ops",
    teleport: "Teleport",
    puffle: "Elite Puffle",
    recruit: "Recruit",
    communication: "Messages"
};

const closeStates = [
    { event: "pointerout", frame: "phone/phone/close", x: 394, y: -76 },
    { event: "pointerover", frame: "phone/phone/closeOver", x: 387, y: -81 },
    { event: "pointerdown", frame: "phone/phone/closeDown", x: 390, y: -78 }
];

const leftCloseOffset = { x: -448, y: -1 };
const closedPos = { x: 100, y: 760, scale: 0.1, angle: 0 };
const landscapePos = { x: 1400, y: 60, scale: 1.4 / 0.6, angle: 90 };
const portraitPos = { x: 580, y: 140, scale: 1, angle: 0 };

export function openEpfPhone() {
    const sceneManager = getSceneManager();
    if(sceneManager.isActive(SCENE_INTERFACE_EPF_PHONE)) {
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_EPF_PHONE);
}

export function closeEpfPhone() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_EPF_PHONE)) {
        return;
    }

    closePhone(sceneManager.get(SCENE_INTERFACE_EPF_PHONE));
}

export function refreshEpfPhoneIcon(phoneOpen = getSceneManager().isActive(SCENE_INTERFACE_EPF_PHONE)) {
    const icon = getSceneManager().get(SCENE_INTERFACE)?.epfPhoneIcon;
    if(icon == null || !icon.active) {
        return;
    }

    icon.visible = ClientPenguin.getClient().isEpfAgent() && !phoneOpen;
    showIconState(icon);
}

export function showIconState(icon, over = false) {
    if(canPlayFieldOp()) {
        icon.play("interfacePhoneFieldOpPlay", true);
        return;
    }

    if(isFieldOpPending()) {
        icon.play(over ? "interfacePhoneAlertOverPlay" : "interfacePhoneAlertPlay", true);
        return;
    }

    icon.stop();
    icon.setFrame(over ? "epfphone/icon/over" : "epfphone/icon/up");
}

export function addCloseStates(scene, button) {
    for(const state of closeStates) {
        button.on(state.event, () => {
            setCloseState(scene, button, state);
        });
    }
}

function setCloseState(scene, button, { frame, x, y }) {
    const offset = scene.layout === "fieldOp" ? leftCloseOffset : { x: 0, y: 0 };
    button.setFrame(frame);
    button.setPosition(x + offset.x, y + offset.y);
}

export function setupPhone(scene) {
    refreshEpfPhoneIcon(true);
    const phone = scene.epfphone_phone;
    phone.setPosition(closedPos.x, closedPos.y);
    phone.setScale(closedPos.scale);
    if(canPlayFieldOp()) {
        startFieldOp(scene);
        return;
    }

    showMenu(scene);
    if(isFieldOpPending()) {
        pressIcon(scene, "fieldOps");
    }
}

function movePhone(scene, layout, ease, onComplete) {
    const phone = scene.epfphone_phone;
    scene.tweens.killTweensOf(phone);
    scene.tweens.add({
        targets: phone,
        x: layout.x,
        y: layout.y,
        scale: layout.scale,
        angle: layout.angle,
        ease: ease,
        duration: 500,
        onComplete: onComplete
    });
}

function setLayout(scene, layout) {
    scene.layout = layout;
    setCloseState(scene, scene.epfphone_close, closeStates[0]);
}

function setPortrait(scene) {
    setLayout(scene, "portrait");
    scene.epfphone_tooltip.visible = true;
    startDistortion(scene);
    movePhone(scene, portraitPos, "Back.easeOut");
}

export function turnPhone(scene, layout, pos, onTurned) {
    setLayout(scene, layout);
    scene.phoneDrag = null;
    scene.epfphone_tooltip.visible = false;
    stopDistortion(scene);
    movePhone(scene, pos, "Back.easeOut", onTurned);
}

function leaveLandscape(scene) {
    closeAgentStatus(scene);
    closeFieldOp(scene);
    scene.epfphone_phone.visible = true;
}

export function closePhone(scene) {
    if(scene.closing) {
        return;
    }

    scene.closing = true;
    scene.phoneDrag = null;
    leaveLandscape(scene);
    closeTeleport(scene);
    hideAllViews(scene);
    stopDistortion(scene);
    scene.epfphone_tooltip.setText("");
    movePhone(scene, closedPos, "Quart.easeInOut", () => {
        scene.sceneManager.stop(SCENE_INTERFACE_EPF_PHONE);
        refreshEpfPhoneIcon(false);
    });
}

export function hideAllViews(scene) {
    for(const name of Object.keys(scene.views)) {
        setViewVisible(scene, name, false);
    }
}

export function setViewVisible(scene, name, visible) {
    for(const part of scene.views[name]) {
        part.visible = visible;
    }
}

export function showMenu(scene) {
    leaveLandscape(scene);
    closeTeleport(scene);
    hideAllViews(scene);
    setViewVisible(scene, "appMenu", true);
    scene.homeEnabled = true;
    if(scene.layout !== "portrait") {
        setPortrait(scene);
    }
}

export function pressIcon(scene, name) {
    showTooltip(scene, "");
    if(name === "puffle" && !ClientPenguin.getClient().ownsItem(5060)) {
        showPrompt("warn", "You need the Elite Puffle Whistle to use this.");
        return;
    }

    hideAllViews(scene);
    scene.homeEnabled = true;
    if(name === "agentStatus") {
        turnPhone(scene, "landscape", landscapePos, () => {
            scene.epfphone_phone.visible = false;
            openAgentStatus(scene);
        });
        return;
    }

    setViewVisible(scene, name, true);
    if(name === "fieldOps") {
        showFieldOpStatus(scene);
    }

    if(name === "teleport") {
        openTeleport(scene);
    }
}

export function iconTitle(name) {
    return ICON_TITLES[name];
}

export function showTooltip(scene, text) {
    scene.epfphone_tooltip.setText(text);
}

export function pressHome(scene) {
    if(!scene.homeEnabled) {
        return;
    }

    scene.homeEnabled = false;
    goToCommandRoom(scene);
}

export function goToCommandRoom(scene) {
    if(ClientPenguin.getClient().getCurrentRoom() === SCENE_ROOM_EPF_COMMAND_ROOM) {
        return;
    }

    closePhone(scene);
    onJoinRoomTrigger(scene, SCENE_ROOM_EPF_COMMAND_ROOM, 1140, 300);
}

export function callFlare(scene) {
    sendUpdateClothingPacket("hand", 5060);
    closePhone(scene);
}

export function startPhoneDrag(scene, pointer) {
    if(scene.closing || scene.layout !== "portrait") {
        return;
    }

    const phone = scene.epfphone_phone;
    scene.phoneDrag = { x: pointer.x - phone.x, y: pointer.y - phone.y };
}

export function dragPhone(scene, pointer) {
    if(scene.phoneDrag == null) {
        return;
    }

    scene.epfphone_phone.setPosition(pointer.x - scene.phoneDrag.x, pointer.y - scene.phoneDrag.y);
}

export function stopPhoneDrag(scene) {
    if(scene.phoneDrag == null) {
        return;
    }

    scene.phoneDrag = null;
    portraitPos.x = scene.epfphone_phone.x;
    portraitPos.y = scene.epfphone_phone.y;
}

function startDistortion(scene) {
    stopDistortion(scene);
    const sweep = () => {
        scene.epfphone_distortion.visible = true;
        scene.epfphone_distortion.play("epfphone_distortion_play");
    };

    sweep();
    scene.distortionTimer = scene.time.addEvent({ delay: 100 / 24 * 1000, loop: true, callback: sweep });
}

function stopDistortion(scene) {
    scene.epfphone_distortion.stop();
    scene.epfphone_distortion.visible = false;
    if(scene.distortionTimer) {
        scene.distortionTimer.remove();
        scene.distortionTimer = null;
    }
}
