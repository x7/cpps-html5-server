import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { queueFurnitureAssets } from '../../../../../../shared/game/igloo/iglooFurniture.js';
import iglooTypes from '../../../../gamedata/world/iglooTypes.json';

const IGLOO_PATH = "assets/world/rooms/igloo";
const LOAD_BOXES = ["room", "wall"];

export function queueIglooAssets(scene, igloo) {
    const { type, music, furniture, flooring } = igloo;
    loadAsset(scene, ASSET_TYPES.MULTIATLAS, getIglooKey(type), `types/${type}.json`);
    loadAsset(scene, ASSET_TYPES.MULTIATLAS, getFloorKey(type), `types/${type}_floor.json`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getBlockKey(type), `types/${type}_block.png`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getAreasKey(type), `types/${type}_areas.png`);
    for(const box of LOAD_BOXES) {
        loadAsset(scene, ASSET_TYPES.MULTIATLAS, getBoxKey(box), `box/${box}.json`);
    }

    if(flooring > 0) {
        const frame = getFloorFrame(type);
        loadAsset(scene, ASSET_TYPES.MULTIATLAS, getFlooringKey(flooring, frame), `flooring/${flooring}/${frame}.json`);
    }

    if(music > 0) {
        loadAsset(scene, ASSET_TYPES.AUDIO, getMusicKey(music), `music/${music}.mp3`);
    }

    queueFurnitureAssets(scene, furniture);
}

function loadAsset(scene, type, name, path) {
    scene.assetManager.load({ scene, type, name, paths: [`${IGLOO_PATH}/${path}`] });
}

export function getIglooKey(type) {
    return `igloo_type_${type}`;
}

export function getBlockKey(type) {
    return `${getIglooKey(type)}_block`;
}

export function getAreasKey(type) {
    return `${getIglooKey(type)}_areas`;
}

export function getFloorKey(type) {
    return `${getIglooKey(type)}_floor`;
}

export function getFlooringKey(flooring, frame) {
    return `igloo_flooring_${flooring}_${frame}`;
}

export function getFloorFrame(type) {
    return (iglooTypes[type] ?? iglooTypes[1]).floorFrame;
}

export function getBoxKey(box) {
    return `igloo_box_${box}`;
}

export function getMusicKey(music) {
    return `igloo_music_${music}`;
}
