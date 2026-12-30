import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { SCENE_CLOSEUP_WILD_CARE_PROMPT, SCENE_INTERFACE_PUFFLE_RADIAL } from "../../sceneNames";
import { getMyPuffle, isWildPuffle } from "../../../puffles/puffleHelper";
import { openPuffleCare } from "./care/puffleCareHelper";
import { addRadialImage, playRadialFrames } from "./radialImageHelper";
import { createRadialStats, hideRadialStats } from "./radialStats";

const WALKING_MENU = {
    art: "side",
    openFrames: { start: 1, end: 11 },
    closeFrames: { start: 15, end: 24 },
    buttons: [
        { name: "unwalk", x: 48, y: -113, action: toggleWalk },
        { name: "care", x: 121, y: -78, action: openPuffleCare }
    ]
};

const ROOM_MENU = {
    art: "top",
    openFrames: { start: 1, end: 12 },
    closeFrames: { start: 14, end: 24 },
    buttons: [
        { name: "care", x: -30, y: -122, action: openPuffleCare },
        { name: "swap", x: 55, y: -72, action: swapRoom },
        { name: "walk", x: -113, y: -72, action: toggleWalk }
    ]
};

const WILD_WALKING_MENU = {
    art: "wildSide",
    openFrames: { start: 1, end: 11 },
    closeFrames: { start: 15, end: 23 },
    buttons: [
        { name: "unwalk", frame: "wildUnwalk", x: 51, y: -108, action: toggleWalk },
        { name: "care", frame: "wildCare", x: 124, y: -72, action: openHotelPrompt }
    ]
};

const WILD_ROOM_MENU = {
    art: "wildTop",
    openFrames: { start: 1, end: 12 },
    closeFrames: { start: 14, end: 23 },
    buttons: [
        { name: "care", frame: "wildCare", x: -30, y: -123, action: openHotelPrompt },
        { name: "swap", frame: "wildSwap", x: 55, y: -73, action: swapRoom },
        { name: "walk", frame: "wildWalk", x: -113, y: -73, action: toggleWalk }
    ]
};

const TOOLTIP_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "18px", color: "#000000" };

export function showPuffleRadialMenu(puffle, sprite) {
    const sceneManager = getSceneManager();
    if(sceneManager.isActive(SCENE_INTERFACE_PUFFLE_RADIAL)) {
        return;
    }

    const matrix = sprite.getWorldTransformMatrix();
    sceneManager.launch(SCENE_INTERFACE_PUFFLE_RADIAL, {
        puffle: getMyPuffle(puffle.id) ?? puffle,
        position: { x: matrix.tx, y: matrix.ty }
    });
}

function getMenu(puffle) {
    if(isWildPuffle(puffle)) {
        return puffle.walking ? WILD_WALKING_MENU : WILD_ROOM_MENU;
    }

    return puffle.walking ? WALKING_MENU : ROOM_MENU;
}

export function createRadialMenu(scene) {
    const menu = getMenu(scene.puffle);
    const { x, y } = scene.position;

    const cover = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.001);
    cover.setOrigin(0, 0);
    cover.setInteractive();
    cover.on("pointerdown", () => closeRadialMenu(scene));

    scene.radialStats = createRadialStats(scene, x, y);
    scene.radialArt = addRadialImage(scene, x, y, `${menu.art}/1`);
    scene.radialButtons = menu.buttons.map((button) => createButton(scene, button));
    playRadialFrames(scene.radialArt, menu.art, menu.openFrames, () => {
        scene.radialArt.visible = false;
        for(const button of scene.radialButtons) {
            button.visible = true;
        }
    });

    scene.time.delayedCall(scene.timeout, () => closeRadialMenu(scene));
}

function createButton(scene, { name, frame = name, x, y, action }) {
    const button = addRadialImage(scene, scene.position.x + x, scene.position.y + y, frame);
    button.visible = false;
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, `radial/${frame}`);
    button.on("pointerup", () => closeRadialMenu(scene, action));

    const tooltipText = getTooltipText(name);
    if(tooltipText != null) {
        addTooltip(scene, button, tooltipText);
    }

    return button;
}

function getTooltipText(name) {
    const swapText = isInIgloo() ? "Move to Backyard" : "Move to Igloo";
    const texts = { walk: "Walk", unwalk: "Drop Off", swap: swapText };

    return texts[name];
}

function addTooltip(scene, button, text) {
    const label = scene.add.text(32, -28, text, TOOLTIP_STYLE);
    label.setOrigin(0.5, 0);

    const tooltip = scene.add.container(button.x, button.y, [addRadialImage(scene, -31, 5, "tooltip"), label]);
    tooltip.visible = false;
    button.on("pointerover", () => {
        tooltip.visible = true;
    });

    button.on("pointerout", () => {
        tooltip.visible = false;
    });
}

function closeRadialMenu(scene, action = null) {
    if(scene.closing) {
        return;
    }

    scene.closing = true;
    for(const button of scene.radialButtons) {
        button.destroy();
    }

    hideRadialStats(scene.radialStats);

    const menu = getMenu(scene.puffle);
    scene.radialArt.visible = true;
    playRadialFrames(scene.radialArt, menu.art, menu.closeFrames, () => {
        scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_RADIAL);
        action?.(scene.puffle);
    });
}

function openHotelPrompt(puffle) {
    getSceneManager().launch(SCENE_CLOSEUP_WILD_CARE_PROMPT, { puffle: puffle });
}

function toggleWalk(puffle) {
    sendPuffleActionPacket(puffle.id, "walk", { walking: !puffle.walking });
}

function swapRoom(puffle) {
    sendPuffleActionPacket(puffle.id, "swap", { backyard: isInIgloo() });
}

function isInIgloo() {
    const penguin = ClientPenguin.getClient();

    return penguin.getCurrentRoom() === getIglooRoom(penguin.getUsername());
}
