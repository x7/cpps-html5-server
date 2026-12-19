import { ASSET_TYPES } from "../assets/assetTypes.js";
import { getRoomDepth } from "../roomDepth.js";
import { setFurnitureRotation } from "./furnitureArt.js";

const FURNITURE_PATH = "/shared/assets/world/rooms/igloo/furniture";
const ART_MIDDLE_X = 800;
const ART_FLOOR_Y = 1040;
const LIFT_HEIGHT = 40;

export const MAX_FURNITURE = 99;
export const PLACEMENT = { room: 1, wall: 2, floor: 3, pet: 4 };

const WALL_DEPTH = 1;
const RUG_DEPTH = 2;

export function queueFurnitureAssets(scene, furniture) {
    for(const id of new Set(furniture.map((item) => item.id))) {
        scene.assetManager.load({
            scene,
            type: ASSET_TYPES.MULTIATLAS,
            name: getFurnitureKey(id),
            paths: [`${FURNITURE_PATH}/${id}.json`]
        });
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

    const under = addLayer(scene, key);
    const art = addLayer(scene, key);
    const over = addLayer(scene, key);
    const layers = [under, art, over];
    const container = scene.add.container(0, 0, layers);

    const item = { data, container, layers, under, art, over };
    moveFurniture(item, data.x, data.y);
    setFurnitureRotation(item, data.rotation);

    return item;
}

function addLayer(scene, key) {
    const firstFrame = scene.textures.get(key).getFrameNames()[0];
    const image = scene.add.image(-ART_MIDDLE_X, -ART_FLOOR_Y, key, firstFrame);
    image.setOrigin(0, 0);

    return image;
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
    item.art.y = -ART_FLOOR_Y - height;
}

export function getLayout(scene) {
    return scene.furniture.map(({ data }) => {
        const { id, x, y, rotation, frame, placement } = data;

        return { id, x, y, rotation, frame, placement };
    });
}

export function isSameLayout(first, second) {
    if(first.length !== second.length) {
        return false;
    }

    return first.every((item, position) => isSameItem(item, second[position]));
}

function isSameItem(first, second) {
    return ["id", "x", "y", "rotation", "frame"].every((field) => first[field] === second[field]);
}

export function getFurnitureDepth(placement, x, y) {
    if(placement === PLACEMENT.wall) {
        return getFlatDepth(WALL_DEPTH, x, y);
    }

    if(placement === PLACEMENT.floor) {
        return getFlatDepth(RUG_DEPTH, x, y);
    }

    return getRoomDepth(y, Math.floor(x / 2) / 1000);
}

function getFlatDepth(layerDepth, x, y) {
    return layerDepth + Math.floor(y) / 1000 + Math.floor(x) / 10000000;
}

function getFurnitureKey(id) {
    return `igloo_furniture_${id}`;
}
