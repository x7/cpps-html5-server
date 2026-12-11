import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_RADIAL } from "../../sceneNames";
import { openPuffleCare } from "./puffleCareHelper";
import { getMyPuffle } from "../../../puffles/puffleHelper";

const REGISTRATION = { x: 172, y: 163 };
const LAST_FRAME = 24;
const SKINS = {
    top: { middle: 12, outro: 14, buttons: { care: [-30, -122.1], swap: [54.8, -72.4], walk: [-113.2, -72.4] } },
    side: { middle: 11, outro: 15, buttons: { walk: [48, -113.4], care: [120.6, -78.1] } }
};
const STATS = { middle: 12, outro: 14, walking: [4, -306], igloo: [-76, -320] };
const STATS_BARS = { x: -0.6, y: 5.2 };
const BARS = { food: [47.5, 28.9], play: [47.5, 71.2], clean: [47.8, 113.4], rest: [47.5, 155.9] };
const BAR = { width: 87.2, left: 5.3, right: 13.5, padding: 3 };
const NAME = { x: 76.7, y: -17 };
const TOOLTIP = { x: -31.2, y: 5.1, textX: 31.7, textY: -28.2 };
const TOOLTIPS = {
    walk: "Walk",
    unwalk: "Drop Off",
    backyard: "Move to Backyard",
    igloo: "Move to Igloo"
};

export function showPuffleRadialMenu(puffle, sprite) {
    const sceneManager = getSceneManager();
    if(sceneManager.isActive(SCENE_INTERFACE_PUFFLE_RADIAL)) {
        return;
    }

    const matrix = sprite.getWorldTransformMatrix();
    const data = getMyPuffle(puffle.id) ?? puffle;
    sceneManager.launch(SCENE_INTERFACE_PUFFLE_RADIAL, { puffle: data, position: { x: matrix.tx, y: matrix.ty } });
}

export function createRadialMenu(scene) {
    const { x, y } = scene.position;
    const walking = scene.puffle.walking;
    const skinName = walking ? "side" : "top";
    const skin = SKINS[skinName];

    const cover = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    cover.setOrigin(0, 0);
    cover.setInteractive();
    cover.on("pointerdown", () => closeRadialMenu(scene, null));

    const stats = createStats(scene, x, y, walking);
    const art = addFrame(scene, x, y, `${skinName}/1`);
    const buttons = createButtons(scene, x, y, skin, walking);
    scene.radial = { art, stats, skin, skinName };

    playFrames(art, skinName, 1, skin.middle, () => {
        art.visible = false;
        for(const button of buttons) {
            button.visible = true;
        }
    });

    playFrames(stats.panel, "stats", 1, STATS.middle, () => {
        stats.bars.visible = true;
    });

    scene.radial.buttons = buttons;
    scene.time.delayedCall(scene.timeout, () => closeRadialMenu(scene, null));
}

function createStats(scene, x, y, walking) {
    const [offsetX, offsetY] = walking ? STATS.walking : STATS.igloo;
    const statsX = x + offsetX;
    const statsY = y + offsetY;
    const panel = addFrame(scene, statsX, statsY, "stats/1");

    const bars = scene.add.container(statsX, statsY);
    bars.visible = false;
    bars.add(addFrame(scene, STATS_BARS.x, STATS_BARS.y, "statsbars"));
    for(const [stat, [barX, barY]] of Object.entries(BARS)) {
        const width = Math.max(BAR.left + BAR.right, BAR.width * scene.puffle[stat] / 100 + BAR.padding * 2);
        const bar = scene.add.nineslice(barX - BAR.padding, barY - BAR.padding, "puffleradial", "radial/bar", width, 0, BAR.left, BAR.right);
        bar.setOrigin(0, 0);
        bars.add(bar);
    }

    const name = scene.add.text(NAME.x, NAME.y, scene.puffle.name, { fontFamily: "cpBurbankSmallBold", fontSize: "20px", color: "#000000", align: "center" });
    name.setOrigin(0.5, 0);
    bars.add(name);

    return { panel, bars };
}

function createButtons(scene, x, y, skin, walking) {
    const buttons = [];
    for(const [name, [buttonX, buttonY]] of Object.entries(skin.buttons)) {
        const frame = name === "walk" && walking ? "unwalk" : name;
        const button = addFrame(scene, x + buttonX, y + buttonY, frame);
        button.visible = false;
        button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(button, `radial/${frame}`);
        addTooltip(scene, button, getTooltip(name, walking));
        button.on("pointerup", () => closeRadialMenu(scene, name));
        buttons.push(button);
    }

    return buttons;
}

function getTooltip(name, walking) {
    if(name === "walk") {
        return walking ? TOOLTIPS.unwalk : TOOLTIPS.walk;
    }

    if(name === "swap") {
        return isInIgloo() ? TOOLTIPS.backyard : TOOLTIPS.igloo;
    }

    return null;
}

function addTooltip(scene, button, text) {
    if(text == null) {
        return;
    }

    const tooltip = scene.add.container(button.x, button.y);
    tooltip.visible = false;
    tooltip.add(addFrame(scene, TOOLTIP.x, TOOLTIP.y, "tooltip"));
    const label = scene.add.text(TOOLTIP.textX, TOOLTIP.textY, text, { fontFamily: "cpBurbankSmall", fontSize: "18px", color: "#000000", align: "center" });
    label.setOrigin(0.5, 0);
    tooltip.add(label);

    button.on("pointerover", () => {
        tooltip.visible = true;
    });

    button.on("pointerout", () => {
        tooltip.visible = false;
    });
}

function closeRadialMenu(scene, action) {
    if(scene.closing) {
        return;
    }

    scene.closing = true;
    const radial = scene.radial;
    for(const button of radial.buttons) {
        button.destroy();
    }

    radial.art.visible = true;
    radial.stats.bars.visible = false;
    playFrames(radial.stats.panel, "stats", STATS.outro, LAST_FRAME, null);
    playFrames(radial.art, radial.skinName, radial.skin.outro, LAST_FRAME, () => {
        scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_RADIAL);
        RADIAL_ACTIONS[action]?.(scene.puffle);
    });
}

const RADIAL_ACTIONS = {
    walk: (puffle) => sendPuffleActionPacket(puffle.id, "walk", { walking: !puffle.walking }),
    care: (puffle) => openPuffleCare(puffle),
    swap: (puffle) => sendPuffleActionPacket(puffle.id, "swap", { backyard: isInIgloo() })
};

function isInIgloo() {
    const penguin = ClientPenguin.getClient();

    return penguin.getCurrentRoom() === getIglooRoom(penguin.getUsername());
}

function addFrame(scene, x, y, frame) {
    const image = scene.add.sprite(x, y, "puffleradial", `radial/${frame}`);
    image.setDisplayOrigin(REGISTRATION.x, REGISTRATION.y);

    return image;
}

function playFrames(sprite, prefix, start, end, callback) {
    const key = `puffleradial_${prefix}_${start}_${end}`;
    if(!sprite.scene.anims.exists(key)) {
        const frames = sprite.scene.anims.generateFrameNames("puffleradial", { prefix: `radial/${prefix}/`, start, end });
        sprite.scene.anims.create({ key, frames, frameRate: 24, repeat: 0 });
    }

    sprite.play(key);
    if(callback != null) {
        sprite.once("animationcomplete", callback);
    }
}
