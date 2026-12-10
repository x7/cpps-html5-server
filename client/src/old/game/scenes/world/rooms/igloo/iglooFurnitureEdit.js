import { IGLOO_TYPES } from './iglooTypes.js';
import { AREA_CHANNELS, MAX_FURNITURE, PLACEMENT, WALL_FRAMES, addFurniture, changeFurnitureArt, isAreaSet, liftFurniture, moveFurniture, rotateFurniture, setFurnitureRotation } from '../../../../../../shared/game/igloo/iglooFurniture.js';

const EDGE = 40;
const ROOM_WIDTH = 1520;
const ROOM_HEIGHT = 960;
const TRASH_POINT = { x: 1420, y: 460 };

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

    const type = IGLOO_TYPES[scene.igloo.type] ?? IGLOO_TYPES[1];
    const [x, y] = placement === PLACEMENT.wall ? type.wall : type.floor;
    const rotation = placement === PLACEMENT.wall ? WALL_FRAMES.center : 1;

    // TODO: play the room/wall box animation when an item is added
    const item = addFurniture(scene, { id, x, y, rotation, frame: 1, placement });
    if(item == null) {
        return;
    }

    setFurnitureInput(scene, item, scene.furnitureEditing);
    scene.furnitureChanged = true;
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

    const type = IGLOO_TYPES[scene.igloo.type] ?? IGLOO_TYPES[1];
    const x = item.container.x;
    let rotation = WALL_FRAMES.center;
    if(x < type.wallLeft) {
        rotation = WALL_FRAMES.left;
    }

    if(x > type.wallRight) {
        rotation = WALL_FRAMES.right;
    }

    setFurnitureRotation(item, rotation);
}

function trashFurniture(scene, item) {
    scene.furnitureDrag = null;
    scene.furnitureChanged = true;
    scene.furniture = scene.furniture.filter((other) => other !== item);
    setFurnitureInput(scene, item, false);
    scene.tweens.add({
        targets: item.container,
        x: TRASH_POINT.x,
        y: TRASH_POINT.y,
        scale: 0.5,
        duration: 800,
        ease: "Back.easeOut",
        onComplete: () => item.container.destroy()
    });
}

function isInArea(scene, item) {
    const { x, y } = item.container;
    if(isOutside(x, y)) {
        return false;
    }

    return isAreaSet(scene, scene.iglooAreasKey, x, y, AREA_CHANNELS[item.data.placement]);
}

function isInTrash(scene, item) {
    const { x, y } = item.container;
    if(isOutside(x, y)) {
        return true;
    }

    return isAreaSet(scene, scene.iglooAreasKey, x, y, "b");
}

function isOutside(x, y) {
    return x <= EDGE || x >= ROOM_WIDTH - EDGE || y <= EDGE || y >= ROOM_HEIGHT - EDGE;
}

