import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { queueFurnitureAssets } from '../../../../../../shared/game/igloo/iglooFurniture.js';

const IGLOO_PATH = "assets/world/rooms/igloo";

export function queueIglooAssets(scene, igloo) {
    const { type, music, furniture } = igloo;
    loadAsset(scene, ASSET_TYPES.MULTIATLAS, getIglooKey(type), `types/${type}.json`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getBlockKey(type), `types/${type}_block.png`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getAreasKey(type), `types/${type}_areas.png`);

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

export function getMusicKey(music) {
    return `igloo_music_${music}`;
}
