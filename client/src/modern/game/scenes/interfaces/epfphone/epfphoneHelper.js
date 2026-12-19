import { isMember, showMembersOnly } from "../../../../../shared/game/membership/membership";
import { getSceneManager } from "../../../../main";
import { sendUpdateClothingPacket } from "../../../../network/packets/penguin/updateClothingPacket";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { SCENE_CATALOG_EPF, SCENE_INTERFACE_EPF_PHONE, SCENE_ROOM_AGENT_LOBBY } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { refreshEpfPhoneIcon } from "../interfaceHelper";
import { cancelTeleport, openTeleport } from "./epfphoneTeleport";

const closedPos = { x: 70, y: 730, scale: 0.1 };
const phonePos = { x: 580, y: 140 };
let traceTrackerOn = false;

export function openEpfPhone(scene) {
    if(scene.sceneManager.isActive(SCENE_INTERFACE_EPF_PHONE)) {
        return;
    }

    scene.interface_epfPhone.visible = false;
    scene.sceneManager.launch(SCENE_INTERFACE_EPF_PHONE);
}

export function closeEpfPhone() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_EPF_PHONE)) {
        return;
    }

    closePhone(sceneManager.get(SCENE_INTERFACE_EPF_PHONE));
}

export function setupPhone(scene) {
    scene.trackerReady = true;
    showMenu(scene);

    const phone = scene.epfphone_phone;
    phone.setPosition(closedPos.x, closedPos.y);
    phone.setScale(closedPos.scale);
    scene.tweens.add({
        targets: phone,
        x: phonePos.x,
        y: phonePos.y,
        scale: 1,
        ease: "Back.easeOut",
        duration: 500
    });
}

export function closePhone(scene) {
    if(scene.closing) {
        return;
    }

    scene.closing = true;
    scene.phoneDrag = null;
    cancelTeleport(scene);
    hideAllViews(scene);

    const phone = scene.epfphone_phone;
    phone.visible = true;
    scene.tweens.killTweensOf(phone);
    scene.tweens.add({
        targets: phone,
        x: closedPos.x,
        y: closedPos.y,
        scale: closedPos.scale,
        ease: "Quart.easeInOut",
        duration: 500,
        onComplete: () => {
            scene.sceneManager.stop(SCENE_INTERFACE_EPF_PHONE);
            refreshEpfPhoneIcon(false);
        }
    });
}

function hideAllViews(scene) {
    for(const name of Object.keys(scene.views)) {
        setViewVisible(scene, name, false);
    }
}

function setViewVisible(scene, name, visible) {
    for(const object of scene.views[name]) {
        object.visible = visible;
    }
}

function showMenu(scene) {
    hideAllViews(scene);
    setViewVisible(scene, "appMenu", true);

    const hasWhistle = ClientPenguin.getClient().hasElitePuffleWhistle();
    scene.epfphone_puffleIcon.visible = hasWhistle;
    scene.epfphone_puffleLabel.visible = hasWhistle;
    scene.homeEnabled = true;
}

export function pressIcon(scene, name) {
    const icon = scene.menuIcons[name];
    icon.alpha = 0.65;
    icon.play(`epfphone_icon_${name}_play`);
    icon.once("animationcomplete", () => {
        icon.setFrame(`phone/menu/${name}/1`);
    });

    if(name === "agentStatus") {
        openAgentStatus(scene);
        return;
    }

    openApp(scene, name);
}

function openApp(scene, name) {
    hideAllViews(scene);
    setViewVisible(scene, name, true);
    scene.homeEnabled = true;

    if(name === "teleport") {
        openTeleport(scene);
        return;
    }

    if(name === "gadgets") {
        updateGadgets(scene);
    }
}

function openAgentStatus(scene) {
    scene.homeEnabled = true;
    scene.epfphone_phone.visible = false;
    scene.sceneManager.launch(SCENE_CATALOG_EPF, {
        onClose: () => {
            if(!scene.sys.isActive() || scene.closing) {
                return;
            }

            scene.epfphone_phone.visible = true;
            showMenu(scene);
        }
    });
}

export function closeApp(scene) {
    cancelTeleport(scene);
    showMenu(scene);
}

export function pressHome(scene) {
    if(!scene.homeEnabled) {
        return;
    }

    scene.homeEnabled = false;
    if(ClientPenguin.getClient().getCurrentRoom() === SCENE_ROOM_AGENT_LOBBY) {
        return;
    }

    closePhone(scene);
    onJoinRoomTrigger(SCENE_ROOM_AGENT_LOBBY, 1140, 300);
}

export function startPhoneDrag(scene, pointer) {
    if(scene.closing) {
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
    phonePos.x = scene.epfphone_phone.x;
    phonePos.y = scene.epfphone_phone.y;
}

function updateGadgets(scene) {
    setViewVisible(scene, "trackerOff", false);
    setViewVisible(scene, "trackerOn", false);

    const slider = scene.epfphone_slider;
    if(!isMember()) {
        setViewVisible(scene, "trackerOff", true);
        return;
    }

    if(traceTrackerOn) {
        setViewVisible(scene, "trackerOn", true);
        scene.epfphone_trackerOn.play("epfphone_tracker_on_play");
        slider.play("epfphone_slider_on_play");
        return;
    }

    setViewVisible(scene, "trackerOff", true);
    slider.play("epfphone_slider_off_play");
}

export function pressSlider(scene) {
    if(!isMember()) {
        showMembersOnly(scene, "general");
        return;
    }

    if(!scene.trackerReady) {
        return;
    }

    traceTrackerOn = !traceTrackerOn;
    scene.trackerReady = false;
    scene.time.delayedCall(500, () => {
        scene.trackerReady = true;
    });

    updateGadgets(scene);
}

export function callFlare(scene) {
    sendUpdateClothingPacket("hand", 5060);
    closePhone(scene);
}
