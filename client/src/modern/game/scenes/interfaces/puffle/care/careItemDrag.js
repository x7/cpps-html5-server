import Phaser from "phaser";
import { sendPuffleActionPacket } from "../../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../../sceneNames";
import { ITEM_ICON_SCALE, addItemIcon } from "./careImageHelper";
import { fadeCareHat } from "./careHat";
import { getCareItem, isDisliked, isFavourite, isLiked } from "./careItemData";
import { isOverPuffle, playReaction } from "./carePuffle";

const PICK_UP_TIME = 250;
const DROP_DELAY = 200;
const DROP_TIME = 200;
const LONGEST_RETURN_TIME = 500;
const SHORTEST_RETURN_TIME = 100;
const SHADOW_OFFSET = 14;
const SHADOW_ALPHA = 0.5;

const NO_HAT = 0;
const TAKEN_OFF_ALPHA = 0.5;

const USE_REACTIONS = { brush: "Brush", bathe: "Bath" };

export function startDrag(scene, item, pointer) {
    if(scene.careDrag != null) {
        return;
    }

    const shadow = addDragIcon(scene, item, pointer, SHADOW_ALPHA);
    shadow.setTint(0x000000);
    shadow.setTintMode(Phaser.TintModes.FILL);
    shadow.enableFilters();
    shadow.filters.internal.addBlur(1, 2, 2, 1).setPaddingOverride(null);

    const icon = addDragIcon(scene, item, pointer, 1);
    const drag = { item, icon, shadow, startX: pointer.x, startY: pointer.y, canDrop: false, dropped: false, takenOff: false };
    scene.careDrag = drag;
    scene.time.delayedCall(DROP_DELAY, () => {
        drag.canDrop = true;
    });

    if(item.info.type !== "head") {
        playReaction(scene, getPickUpReaction(item));
    }
}

export function takeOffHat(scene, pointer) {
    const hat = getCareItem(scene, scene.puffle.hat);
    if(hat == null || scene.careDrag != null) {
        return;
    }

    startDrag(scene, hat, pointer);
    scene.careDrag.takenOff = true;
    fadeCareHat(scene, TAKEN_OFF_ALPHA);
}

function addDragIcon(scene, item, pointer, alpha) {
    const icon = addItemIcon(scene, item, pointer.x, pointer.y);
    icon.setAlpha(0);
    scene.careDragLayer.add(icon);
    scene.tweens.add({ targets: icon, scale: 1, alpha, duration: PICK_UP_TIME, ease: "Quad.easeInOut" });

    return icon;
}

function getPickUpReaction(item) {
    // TODO: the base colours take these from the puppet library, which isn't archived
    if(isDisliked(item)) {
        return "NegativeReaction";
    }

    return enjoysItem(item) ? "HappyReaction" : "NeutralReaction";
}

function enjoysItem(item) {
    return isLiked(item) || isFavourite(item);
}

export function moveDraggedItem(scene, pointer) {
    const drag = scene.careDrag;
    if(drag == null || drag.dropped) {
        return;
    }

    const x = Math.floor(pointer.x);
    const y = Math.floor(pointer.y);
    drag.icon.setPosition(x, y);
    drag.shadow.setPosition(x + SHADOW_OFFSET, y + SHADOW_OFFSET);
}

export function dropItem(scene) {
    const drag = scene.careDrag;
    if(drag == null || !drag.canDrop || drag.dropped) {
        return;
    }

    drag.dropped = true;
    const overPuffle = isOverPuffle(scene, drag.icon);
    if(drag.takenOff && !overPuffle) {
        shrinkAway(scene, drag);
        sendHat(scene, NO_HAT);
        return;
    }

    if(overPuffle && canGiveItem(scene, drag.item)) {
        shrinkAway(scene, drag);
        giveItem(scene, drag.item);
        return;
    }

    returnToList(scene, drag);
    if(drag.takenOff) {
        fadeCareHat(scene, 1);
        return;
    }

    if(enjoysItem(drag.item)) {
        playReaction(scene, "Disappointment");
    }
}

function canGiveItem(scene, item) {
    if(item.info.type === "head") {
        return scene.puffle.hat !== item.id;
    }

    return item.info.type !== "play" || isLiked(item);
}

function giveItem(scene, item) {
    const { type, consumption, play } = item.info;
    if(type === "head") {
        sendHat(scene, item.id);
        return;
    }

    playReaction(scene, USE_REACTIONS[consumption] ?? "Consumption");
    sendPuffleActionPacket(scene.puffle.id, "care", { item_id: item.id });
    if(play !== "none") {
        scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE);
    }
}

function sendHat(scene, hatId) {
    sendPuffleActionPacket(scene.puffle.id, "hat", { hat: hatId });
}

function shrinkAway(scene, { icon, shadow }) {
    scene.tweens.add({
        targets: [icon, shadow],
        scale: ITEM_ICON_SCALE,
        alpha: 0,
        duration: DROP_TIME,
        ease: "Quad.easeIn",
        onComplete: () => {
            icon.destroy();
            shadow.destroy();
            scene.careDrag = null;
        }
    });
}

function returnToList(scene, drag) {
    const { icon, shadow, startX, startY } = drag;
    const distance = Phaser.Math.Distance.Between(icon.x, icon.y, startX, startY);
    const longestDistance = Math.hypot(scene.scale.width, scene.scale.height);
    const duration = Math.max(LONGEST_RETURN_TIME * distance / longestDistance, SHORTEST_RETURN_TIME);

    scene.tweens.add({ targets: icon, x: startX, y: startY, duration, ease: "Quad.easeInOut" });
    scene.tweens.add({
        targets: shadow,
        x: startX + SHADOW_OFFSET,
        y: startY + SHADOW_OFFSET,
        duration,
        ease: "Quad.easeInOut",
        onComplete: () => shrinkAway(scene, drag)
    });
}
