import Phaser from "phaser";
import { WALL_ROTATIONS, changeFurnitureArt, countFrames, countRotations, rotateFurniture } from "../../../../../shared/game/igloo/furnitureArt";
import { isFurnitureArea } from "../../../../../shared/game/igloo/iglooAreas";
import { MAX_FURNITURE, PLACEMENT, createFurnitureItem, loadThen, moveFurniture, queueFurnitureAssets, setArtLift } from "../../../../../shared/game/igloo/iglooFurniture";
import { getIglooAreasKey, getRoomPlacement } from "../../world/rooms/igloo/iglooRoomHelper";
import { displayError } from "../../error/errorHelper";
import { MAX_IGLOO_FURNITURE_ERROR } from "../../error/errorTypes";
import { createIglooIcon } from "./iglooIcons";
import { getEditRoom } from "./iglooEditorRoom";
import { getInventoryItem, refreshIglooInventory } from "./iglooInventory";
import { applyIglooItem } from "./iglooEditorHelper";

const LIFT = 20;
const MOVE_TOLERANCE = 2;
const TOP_DEPTH = 2000;
const TOP_BAR_HEIGHT = 170;
const BIN_ZONE = new Phaser.Geom.Rectangle(1350, 800, 132, 104);
const KEYS = { ArrowLeft: [rotateFurniture, 1], ArrowRight: [rotateFurniture, -1], ArrowUp: [changeFurnitureArt, 1], ArrowDown: [changeFurnitureArt, -1] };
const HINT = { centerX: 764.5, y: 81.8, gap: 24, minX: 30 };
const HINT_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "41px", color: "#ffffff" };

export function setupIglooDrag(scene, topBar) {
    scene.iglooDrag = null;

    const bin = scene.add.image(1352, 816, "iglooeditor16", "iglooeditor16/recycleBin");
    bin.setOrigin(0, 0);
    scene.iglooEditor.addAt(bin, 1);
    scene.recycleBin = bin;

    const catcher = scene.add.zone(0, 0, scene.scale.width, scene.scale.height);
    catcher.setOrigin(0, 0);
    catcher.setDepth(TOP_DEPTH);
    catcher.setInteractive({ useHandCursor: true });
    catcher.input.enabled = false;
    catcher.on("pointerdown", (pointer) => {
        checkZones(scene, pointer);
        applyDrag(scene);
    });
    scene.dragCatcher = catcher;

    createKeyboardHint(scene, topBar);

    scene.input.on("pointermove", (pointer) => {
        if(scene.iglooDrag != null) {
            checkZones(scene, pointer);
        }
    });

    scene.input.on("pointerup", (pointer) => {
        releaseDrag(scene, pointer);
    });

    scene.input.keyboard.on("keydown", (event) => {
        onDragKey(scene, event.code);
    });
}

export function beginInventoryDrag(scene, entry, pointer) {
    if(scene.iglooDrag != null) {
        return;
    }

    const isFurniture = entry.type === "furniture";
    if(isFurniture) {
        const room = getEditRoom(scene);
        queueFurnitureAssets(room, [entry]);
        loadThen(room, () => {
            if(scene.iglooDrag?.entry === entry && scene.iglooDrag.zone === "room") {
                enterZone(scene, "room");
                updateZone(scene, scene.input.activePointer);
            }
        });
    }

    startDrag(scene, pointer, { source: "inventory", entry, isFurniture, item: null, offset: { x: 0, y: 0 } });
}

export function pickRoomFurniture(scene, pointer) {
    if(scene.iglooDrag != null) {
        return;
    }

    const room = getEditRoom(scene);
    const items = [...room.furniture].filter((item) => item.container.visible).sort((a, b) => b.container.depth - a.container.depth);
    const item = items.find((other) => hitsFurniture(room, other, pointer));
    if(item == null) {
        return;
    }

    room.tweens.killTweensOf(item.container);
    const { x, y } = item.container;
    const entry = getInventoryItem(scene, "furniture", item.data.id);
    startDrag(scene, pointer, { source: "room", entry, isFurniture: true, item, origin: { x, y }, offset: { x: x - pointer.x, y: y - pointer.y } });
    setArtLift(item, LIFT);
}

export function cancelIglooDrag(scene) {
    if(scene.iglooDrag == null) {
        return;
    }

    const drag = scene.iglooDrag;
    if(drag.source === "room") {
        drag.item.container.visible = true;
        returnFurniture(drag.item, drag.origin);
    }

    if(drag.source === "inventory" && drag.item != null) {
        drag.item.container.destroy();
    }

    destroyGhost(drag);
    endDrag(scene);
}

function showKeyboardHint(scene, frame) {
    const hint = scene.keyboardHint;
    hint.container.visible = true;
    hint.keys.setFrame(`iglooeditor16/keyboardKeys${frame}`);

    const left = HINT.centerX - hint.label.width / 2;
    hint.label.x = left;
    hint.keys.x = left - hint.keys.width - HINT.gap;
    if(hint.keys.x < 0) {
        hint.keys.x = HINT.minX;
        hint.label.x = hint.keys.width + HINT.minX + 10;
    }
}

function hideKeyboardHint(scene) {
    scene.keyboardHint.container.visible = false;
}

function startDrag(scene, pointer, drag) {
    scene.iglooDrag = { ...drag, zone: null, ghost: null, start: { x: pointer.x, y: pointer.y } };
    scene.dragCatcher.input.enabled = true;
    checkZones(scene, pointer);
}

function createKeyboardHint(scene, topBar) {
    const bar = scene.add.image(0, 19, "iglooeditor16", "iglooeditor16/keyboardBar");
    bar.setOrigin(0, 0);

    const keys = scene.add.image(236, 44, "iglooeditor16", "iglooeditor16/keyboardKeys1");
    keys.setOrigin(0, 0);

    const label = scene.add.text(0, HINT.y, "Use arrow keys to change this item.", HINT_STYLE);
    const container = scene.add.container(0, 0, [bar, keys, label]);
    container.visible = false;
    topBar.add(container);
    scene.keyboardHint = { container, keys, label };
}

function getZone(scene, pointer) {
    if(!scene.topBarHidden && pointer.y < TOP_BAR_HEIGHT) {
        return "tab";
    }

    if(BIN_ZONE.contains(pointer.x, pointer.y)) {
        return "bin";
    }

    return "room";
}

function checkZones(scene, pointer) {
    const drag = scene.iglooDrag;
    const zone = getZone(scene, pointer);
    if(zone !== drag.zone) {
        leaveZone(scene, drag.zone);
        drag.zone = zone;
        enterZone(scene, zone);
    }

    updateZone(scene, pointer);
}

function enterZone(scene, zone) {
    const drag = scene.iglooDrag;
    scene.recycleBin.setFrame(zone === "bin" ? "iglooeditor16/recycleBinOver" : "iglooeditor16/recycleBin");
    if(zone !== "room" || !drag.isFurniture) {
        hideKeyboardHint(scene);
        showGhost(scene, drag);

        return;
    }

    if(drag.source === "room") {
        drag.item.container.visible = true;
        hideGhost(drag);
        showItemHint(scene, drag.item);

        return;
    }

    drag.item = createRoomItem(scene, drag.entry);
    if(drag.item == null) {
        showGhost(scene, drag);
        return;
    }

    hideGhost(drag);
    showItemHint(scene, drag.item);
}

function leaveZone(scene, zone) {
    const drag = scene.iglooDrag;
    if(zone !== "room" || !drag.isFurniture || drag.item == null) {
        return;
    }

    if(drag.source === "room") {
        drag.item.container.visible = false;
        return;
    }

    drag.item.container.destroy();
    drag.item = null;
}

function updateZone(scene, pointer) {
    const drag = scene.iglooDrag;
    if(drag.ghost != null && drag.ghost.visible) {
        drag.ghost.setPosition(pointer.x, pointer.y);
    }

    if(drag.zone !== "room" || drag.item == null) {
        return;
    }

    const room = getEditRoom(scene);
    moveFurniture(drag.item, pointer.x + drag.offset.x, pointer.y + drag.offset.y);
    drag.valid = isValidSpot(room, drag.item);
    drag.item.container.alpha = drag.valid ? 1 : 0.5;
}

function releaseDrag(scene, pointer) {
    const drag = scene.iglooDrag;
    if(drag == null) {
        return;
    }

    const moved = Math.abs(pointer.x - drag.start.x) >= MOVE_TOLERANCE || Math.abs(pointer.y - drag.start.y) >= MOVE_TOLERANCE;
    if(!moved) {
        return;
    }

    checkZones(scene, pointer);
    applyDrag(scene);
}

function applyDrag(scene) {
    const drag = scene.iglooDrag;
    if(drag.zone !== "room") {
        recycleDrag(scene, drag);
        endDrag(scene);

        return;
    }

    destroyGhost(drag);
    if(!drag.isFurniture) {
        applyIglooItem(scene, drag.entry);
        endDrag(scene);

        return;
    }

    if(drag.item != null) {
        dropFurniture(scene, drag);
    }

    endDrag(scene);
}

function dropFurniture(scene, drag) {
    const room = getEditRoom(scene);
    const item = drag.item;
    setArtLift(item, 0);
    item.container.alpha = 1;

    if(drag.source === "room") {
        if(!drag.valid) {
            returnFurniture(item, drag.origin);
            return;
        }

        commitFurniture(scene, item);

        return;
    }

    if(room.furniture.length >= MAX_FURNITURE) {
        item.container.destroy();
        displayError({ key: MAX_IGLOO_FURNITURE_ERROR, replacements: { "%number%": String(MAX_FURNITURE) } });

        return;
    }

    if(!drag.valid) {
        item.container.destroy();
        return;
    }

    room.furniture.push(item);
    commitFurniture(scene, item);
}

function commitFurniture(scene, item) {
    item.data.x = Math.floor(item.container.x);
    item.data.y = Math.floor(item.container.y);
    refreshIglooInventory(scene);
}

function returnFurniture(item, origin) {
    setArtLift(item, 0);
    item.container.alpha = 1;
    item.container.scene.tweens.add({
        targets: item.container,
        x: origin.x,
        y: origin.y,
        duration: 300,
        ease: "Expo.easeOut",
        onComplete: () => moveFurniture(item, origin.x, origin.y)
    });
}

function recycleDrag(scene, drag) {
    if(drag.item != null && drag.source === "inventory") {
        drag.item.container.destroy();
    }

    if(drag.source === "room") {
        const room = getEditRoom(scene);
        room.furniture = room.furniture.filter((other) => other !== drag.item);
        drag.item.container.destroy();
    }

    const ghost = drag.ghost;
    drag.ghost = null;
    if(ghost == null) {
        refreshIglooInventory(scene);
        return;
    }

    scene.tweens.add({
        targets: ghost,
        scale: 0.01,
        duration: 500,
        ease: "Quad.easeOut",
        onComplete: () => {
            ghost.destroy();
            refreshIglooInventory(scene);
        }
    });
}

function endDrag(scene) {
    scene.iglooDrag = null;
    scene.dragCatcher.input.enabled = false;
    scene.recycleBin.setFrame("iglooeditor16/recycleBin");
    hideKeyboardHint(scene);
}

function createRoomItem(scene, entry) {
    const room = getEditRoom(scene);
    const placement = getRoomPlacement(entry.placement);
    const rotation = placement === PLACEMENT.wall ? WALL_ROTATIONS.center : 1;
    const item = createFurnitureItem(room, { id: entry.id, x: 0, y: 0, rotation, frame: 1, placement });
    if(item == null) {
        return null;
    }

    setArtLift(item, LIFT);

    return item;
}

function showItemHint(scene, item) {
    const rotations = countRotations(item) > 1;
    const frames = countFrames(item) > 1;
    const frame = getHintFrame(rotations, frames);
    if(frame == null) {
        hideKeyboardHint(scene);
        return;
    }

    showKeyboardHint(scene, frame);
}

function getHintFrame(rotations, frames) {
    if(rotations && frames) {
        return 1;
    }

    if(frames) {
        return 2;
    }

    if(rotations) {
        return 3;
    }

    return null;
}

function showGhost(scene, drag) {
    if(drag.ghost == null) {
        drag.ghost = createGhost(scene, drag);
    }

    drag.ghost.visible = true;
}

function hideGhost(drag) {
    if(drag.ghost != null) {
        drag.ghost.visible = false;
    }
}

function destroyGhost(drag) {
    drag.ghost?.destroy();
    drag.ghost = null;
}

function createGhost(scene, drag) {
    const ghost = scene.add.container(0, 0);
    ghost.setDepth(TOP_DEPTH + 1);
    if(drag.source === "room") {
        const clone = createFurnitureItem(scene, { ...drag.item.data, x: 0, y: 0 });
        const bounds = clone.container.getBounds();
        clone.container.setPosition(-bounds.centerX, -bounds.centerY);
        ghost.add(clone.container);
        ghost.setScale(0.5);

        return ghost;
    }

    const icon = createIglooIcon(scene, drag.entry.type, drag.entry.id, 0, 0, 1);
    if(icon != null) {
        ghost.add(icon);
    }

    return ghost;
}

function onDragKey(scene, code) {
    const drag = scene.iglooDrag;
    const action = KEYS[code];
    if(action == null || drag == null || drag.zone !== "room" || drag.item == null) {
        return;
    }

    const [change, step] = action;
    change(drag.item, step);
}

function hitsFurniture(room, item, pointer) {
    const { container } = item;
    for(const image of item.layers) {
        if(!image.visible) {
            continue;
        }

        const x = Math.floor(pointer.x - container.x - image.x);
        const y = Math.floor(pointer.y - container.y - image.y);
        if(room.textures.getPixelAlpha(x, y, image.texture.key, image.frame.name) > 0) {
            return true;
        }
    }

    return false;
}

function isValidSpot(room, item) {
    const { x, y } = item.container;

    return isFurnitureArea(room, getIglooAreasKey(room), item.data.placement, x, y);
}
