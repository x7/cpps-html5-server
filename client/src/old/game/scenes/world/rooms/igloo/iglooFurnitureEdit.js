import iglooTypes from '../../../../gamedata/world/iglooTypes.json';
import { WALL_ROTATIONS, changeFurnitureArt, rotateFurniture, setFurnitureRotation } from '../../../../../../shared/game/igloo/furnitureArt.js';
import { isFurnitureArea, isTrashArea } from '../../../../../../shared/game/igloo/iglooAreas.js';
import { MAX_FURNITURE, PLACEMENT, addFurniture, getFurnitureDepth, liftFurniture, loadThen, moveFurniture, queueFurnitureAssets } from '../../../../../../shared/game/igloo/iglooFurniture.js';
import { getBoxKey } from './iglooAssets.js';
import { setFurnitureBoxOpen, showBoxIcon } from '../../../interfaces/igloo/iglooEditorHelper.js';
import { SCENE_IGLOO_EDITOR } from '../../../sceneNames.js';

const ROOM_MARGIN = 40;
const ROOM_BOX_DROP = 60;
const BOX_REGISTRATION = 1000;
const BOX_FPS = 60;
const BOX_SHOW_FRAME = "31";
const BOX_LAST_FRAME = 59;
const TRASH_SPOT = { x: 1420, y: 460 };
const TRASH_TIME = 875;

export function setupFurnitureEditing(scene) {
    scene.furnitureEditing = false;
    scene.furnitureDrag = null;
    scene.furnitureChanged = false;

    scene.input.on("pointermove", (pointer) => {
        dragFurniture(scene, pointer);
    });

    scene.input.on("pointerup", () => {
        releaseFurniture(scene);
    });

    scene.input.keyboard.on("keyup", (event) => {
        onFurnitureKey(scene, event.code);
    });
}

export function setFurnitureEditing(scene, editing) {
    if(!editing && scene.furnitureDrag != null) {
        finishDrag(scene, !scene.furnitureDrag.valid);
    }

    scene.furnitureEditing = editing;
    for(const item of scene.furniture) {
        setFurnitureInput(scene, item, editing);
    }
}

export function placeFurniture(scene, id, placement) {
    if(scene.furniture.length >= MAX_FURNITURE) {
        return;
    }

    const type = iglooTypes[scene.igloo.type] ?? iglooTypes[1];
    const spot = placement === PLACEMENT.wall ? type.newWallItemSpot : type.newFloorItemSpot;
    const box = playLoadBox(scene, placement, spot);

    queueFurnitureAssets(scene, [{ id }]);
    loadThen(scene, () => {
        addPlacedFurniture(scene, id, placement, spot, box);
    });
}

function addPlacedFurniture(scene, id, placement, spot, box) {
    if(!scene.sys.isActive() || scene.furniture.length >= MAX_FURNITURE) {
        return;
    }

    const rotation = placement === PLACEMENT.wall ? WALL_ROTATIONS.center : 1;
    const item = addFurniture(scene, { id, x: spot.x, y: spot.y, rotation, frame: 1, placement });
    if(item == null) {
        return;
    }

    setFurnitureInput(scene, item, scene.furnitureEditing);
    scene.furnitureChanged = true;
    item.container.alpha = box.landed ? 1 : 0;
    box.placedItem = item;
}

function playLoadBox(scene, placement, { x, y }) {
    const isWall = placement === PLACEMENT.wall;
    const key = getBoxKey(isWall ? "wall" : "room");
    const boxY = isWall ? y : y + ROOM_BOX_DROP;
    const box = scene.add.sprite(x, boxY, key, "1");
    box.setOrigin(BOX_REGISTRATION / box.width, BOX_REGISTRATION / box.height);
    box.setDepth(getFurnitureDepth(isWall ? PLACEMENT.wall : PLACEMENT.room, x, boxY));
    box.landed = false;
    box.placedItem = null;

    if(!scene.anims.exists(key)) {
        scene.anims.create({ key, frames: scene.anims.generateFrameNames(key, { start: 1, end: BOX_LAST_FRAME }), frameRate: BOX_FPS });
    }

    box.on("animationupdate", (anim, frame) => {
        if(frame.textureFrame !== BOX_SHOW_FRAME) {
            return;
        }

        box.landed = true;
        if(box.placedItem != null) {
            box.placedItem.container.alpha = 1;
        }
    });
    box.once("animationcomplete", () => {
        box.landed = true;
        box.destroy();
    });
    box.play(key);

    return box;
}

function setFurnitureInput(scene, item, enabled) {
    for(const image of item.layers) {
        if(!enabled) {
            image.disableInteractive();
            continue;
        }

        image.setInteractive({ pixelPerfect: true });
        image.off("pointerdown");
        image.on("pointerdown", (pointer) => {
            startDrag(scene, item, pointer);
        });
    }
}

function startDrag(scene, item, pointer) {
    if(!scene.furnitureEditing || scene.furnitureDrag != null) {
        return;
    }

    scene.furnitureDrag = {
        item,
        startX: item.container.x,
        startY: item.container.y,
        diffX: pointer.worldX - item.container.x,
        diffY: pointer.worldY - item.container.y,
        moved: false,
        released: true,
        valid: true
    };
    liftFurniture(item, true);
}

function dragFurniture(scene, pointer) {
    const drag = scene.furnitureDrag;
    if(drag == null) {
        return;
    }

    drag.moved = true;
    moveFurniture(drag.item, pointer.worldX - drag.diffX, pointer.worldY - drag.diffY);
    drag.valid = isInArea(scene, drag.item);
    drag.item.container.alpha = drag.valid ? 1 : 0.5;
    showTrashBox(scene, drag.item);
    if(drag.valid) {
        snapToWall(scene, drag.item);
    }
}

function releaseFurniture(scene) {
    const drag = scene.furnitureDrag;
    if(drag == null) {
        return;
    }

    if(isInTrash(scene, drag.item)) {
        trashFurniture(scene, drag.item);
        return;
    }

    if(!drag.moved && drag.released) {
        drag.released = false;
        return;
    }

    finishDrag(scene, !drag.valid);
}

function finishDrag(scene, revert) {
    const { item, startX, startY } = scene.furnitureDrag;
    if(revert) {
        moveFurniture(item, startX, startY);
    }

    snapToWall(scene, item);
    liftFurniture(item, false);
    item.container.alpha = 1;
    item.data.x = Math.floor(item.container.x);
    item.data.y = Math.floor(item.container.y);
    scene.furnitureDrag = null;
    scene.furnitureChanged = true;
}

function onFurnitureKey(scene, code) {
    const drag = scene.furnitureDrag;
    if(drag == null) {
        return;
    }

    const actions = {
        ArrowLeft: () => rotateFloorFurniture(drag.item, 1),
        ArrowRight: () => rotateFloorFurniture(drag.item, -1),
        ArrowUp: () => changeFurnitureArt(drag.item, 1),
        ArrowDown: () => changeFurnitureArt(drag.item, -1),
        Delete: () => trashFurniture(scene, drag.item),
        Backspace: () => trashFurniture(scene, drag.item)
    };
    actions[code]?.();
}

function rotateFloorFurniture(item, step) {
    if(item.data.placement === PLACEMENT.wall) {
        return;
    }

    rotateFurniture(item, step);
}

function snapToWall(scene, item) {
    if(item.data.placement !== PLACEMENT.wall) {
        return;
    }

    const type = iglooTypes[scene.igloo.type] ?? iglooTypes[1];
    const x = item.container.x;
    let rotation = WALL_ROTATIONS.center;
    if(x < type.leftWallEndX) {
        rotation = WALL_ROTATIONS.left;
    }

    if(x > type.rightWallStartX) {
        rotation = WALL_ROTATIONS.right;
    }

    setFurnitureRotation(item, rotation);
}

function trashFurniture(scene, item) {
    scene.furnitureDrag = null;
    scene.furnitureChanged = true;
    scene.furniture = scene.furniture.filter((other) => other !== item);
    setFurnitureInput(scene, item, false);
    const editor = scene.sceneManager.get(SCENE_IGLOO_EDITOR);
    showBoxIcon(editor, 0, 0, false);
    setFurnitureBoxOpen(editor, true);
    scene.tweens.add({
        targets: item.container,
        x: TRASH_SPOT.x,
        y: TRASH_SPOT.y,
        scale: 0.5,
        duration: TRASH_TIME,
        ease: "Back.easeOut",
        easeParams: [0.5],
        onComplete: () => {
            item.container.destroy();
            setFurnitureBoxOpen(editor, false);
        }
    });
}

function showTrashBox(scene, item) {
    const editor = scene.sceneManager.get(SCENE_IGLOO_EDITOR);
    const { x, y } = item.container;
    const width = item.container.getBounds().width;
    showBoxIcon(editor, x + width / 2, y, isInTrash(scene, item));
}

function isInArea(scene, item) {
    const { x, y } = item.container;
    if(isOutside(scene, x, y)) {
        return false;
    }

    return isFurnitureArea(scene, scene.iglooAreasKey, item.data.placement, x, y);
}

function isInTrash(scene, item) {
    const { x, y } = item.container;
    if(isOutside(scene, x, y)) {
        return true;
    }

    return isTrashArea(scene, scene.iglooAreasKey, x, y);
}

function isOutside(scene, x, y) {
    const rightEdge = scene.scale.width - ROOM_MARGIN;
    const bottomEdge = scene.scale.height - ROOM_MARGIN;

    return x <= ROOM_MARGIN || x >= rightEdge || y <= ROOM_MARGIN || y >= bottomEdge;
}
