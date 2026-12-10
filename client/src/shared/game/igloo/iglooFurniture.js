import { ASSET_TYPES } from "../assets/assetTypes.js";

const FURNITURE_PATH = "/shared/assets/world/rooms/igloo/furniture";
const ORIGIN_X = 800;
const ORIGIN_Y = 1040;
const LIFT_HEIGHT = 40;

export const MAX_FURNITURE = 99;
export const PLACEMENT = { room: 1, wall: 2, floor: 3, pet: 4 };
export const WALL_FRAMES = { left: 1, center: 2, right: 3 };
export const AREA_CHANNELS = { [PLACEMENT.room]: "r", [PLACEMENT.floor]: "r", [PLACEMENT.pet]: "r", [PLACEMENT.wall]: "g" };

const AREA_THRESHOLD = 128;

const LAYER_DEPTH = { [PLACEMENT.wall]: 1, [PLACEMENT.floor]: 2 };

export function queueFurnitureAssets(scene, furniture) {
    for(const id of new Set(furniture.map((item) => item.id))) {
        scene.assetManager.load({ scene, type: ASSET_TYPES.MULTIATLAS, name: getFurnitureKey(id), paths: [`${FURNITURE_PATH}/${id}.json`] });
    }
}

export function loadThen(scene, onLoad) {
    if(scene.load.list.size === 0 && !scene.load.isLoading()) {
        onLoad();
        return;
    }

    scene.load.once("complete", onLoad);
    scene.load.start();
}

export function showFurniture(scene, furniture) {
    for(const item of scene.furniture ?? []) {
        item.container.destroy();
    }

    scene.furniture = [];
    for(const data of furniture) {
        addFurniture(scene, { ...data });
    }
}

export function addFurniture(scene, data) {
    const item = createFurnitureItem(scene, data);
    if(item == null) {
        return null;
    }

    scene.furniture.push(item);

    return item;
}

export function createFurnitureItem(scene, data) {
    const key = getFurnitureKey(data.id);
    if(!scene.textures.exists(key)) {
        return null;
    }

    const first = scene.textures.get(key).getFrameNames()[0];
    const layers = ["under", "art", "over"].map((name) => {
        const image = scene.add.image(-ORIGIN_X, -ORIGIN_Y, key, first);
        image.setOrigin(0, 0);
        image.layerName = name;

        return image;
    });

    const item = { data, container: scene.add.container(0, 0, layers), layers };
    moveFurniture(item, data.x, data.y);
    setFurnitureRotation(item, data.rotation);

    return item;
}

function showFurnitureFrame(item) {
    const { rotation, frame } = item.data;
    for(const image of item.layers) {
        const name = image.layerName === "art" ? `art/${rotation}/${frame}` : `${image.layerName}/${rotation}`;
        image.visible = image.texture.has(name);
        if(image.visible) {
            image.setFrame(name);
        }
    }
}

export function moveFurniture(item, x, y) {
    item.container.setPosition(x, y);
    item.container.setDepth(getFurnitureDepth(item.data.placement, x, y));
}

export function liftFurniture(item, lifted) {
    if(item.data.placement === PLACEMENT.wall) {
        return;
    }

    setArtLift(item, lifted ? LIFT_HEIGHT : 0);
}

export function setArtLift(item, height) {
    item.layers[1].y = -ORIGIN_Y - height;
}

export function countFrames(item, prefix) {
    const texture = item.layers[0].texture;
    let count = 0;
    while(texture.has(`${prefix}${count + 1}`)) {
        count++;
    }

    return count;
}

export function countRotations(item) {
    const texture = item.layers[0].texture;
    let count = 0;
    while(texture.has(`under/${count + 1}`) || texture.has(`art/${count + 1}/1`)) {
        count++;
    }

    return count;
}

export function setFurnitureRotation(item, rotation) {
    item.data.rotation = Math.min(rotation, Math.max(countRotations(item), 1));
    showFurnitureFrame(item);
}

export function rotateFurniture(item, step) {
    const rotations = countRotations(item);
    if(rotations <= 1) {
        return;
    }

    item.data.rotation = wrapFrame(item.data.rotation + step, rotations);
    if(!item.layers[0].texture.has(`art/${item.data.rotation}/${item.data.frame}`)) {
        item.data.frame = 1;
    }

    showFurnitureFrame(item);
}

export function changeFurnitureArt(item, step) {
    item.data.frame = wrapFrame(item.data.frame + step, countFrames(item, `art/${item.data.rotation}/`));
    showFurnitureFrame(item);
}

export function isAreaSet(scene, areasKey, x, y, channel) {
    const pixel = scene.textures.getPixel(Math.floor(x), Math.floor(y), areasKey);

    return (pixel?.[channel] ?? 0) >= AREA_THRESHOLD;
}

function wrapFrame(frame, total) {
    if(frame > total) {
        return 1;
    }

    if(frame < 1) {
        return total;
    }

    return frame;
}

export function getLayout(scene) {
    return scene.furniture.map(({ data }) => ({ id: data.id, x: data.x, y: data.y, rotation: data.rotation, frame: data.frame, placement: data.placement }));
}

export function isSameLayout(first, second) {
    const toKey = (list) => list.map((item) => [item.id, item.x, item.y, item.rotation, item.frame].join("|")).join(",");

    return toKey(first) === toKey(second);
}

function getFurnitureDepth(placement, x, y) {
    if(LAYER_DEPTH[placement] != null) {
        return LAYER_DEPTH[placement] + (Math.floor(y) * 1000 + Math.floor(x)) / 1e7;
    }

    return Math.floor(y / 2) * 1000 + Math.floor(x / 2) / 1000;
}

function getFurnitureKey(id) {
    return `igloo_furniture_${id}`;
}
