import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes.js";
import { queueFurnitureAssets } from "../../../../../../shared/game/igloo/iglooFurniture.js";
import iglooBuildings from "../../../../gamedata/world/iglooBuildings.json";

const IGLOO_PATH = "assets/world/rooms/igloo";
const DEFAULT_BUILDING = 1;
const LIGHT_FLOORS = [7];

export function queueIglooAssets(scene, igloo) {
    const { location, flooring, music } = igloo;
    const building = getKnownBuilding(igloo.building);
    const buildingPath = `${IGLOO_PATH}/buildings/${building}`;

    loadAsset(scene, ASSET_TYPES.MULTIATLAS, getBuildingKey(building), `${buildingPath}.json`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getBlockKey(building), `${buildingPath}_block.png`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getAreasKey(building), `${buildingPath}_areas.png`);
    loadAsset(scene, ASSET_TYPES.IMAGE, getFloorMaskKey(building), `${buildingPath}_floor.png`);
    loadAsset(scene, ASSET_TYPES.MULTIATLAS, getLocationKey(location), `${IGLOO_PATH}/locations/${location}.json`);

    if(flooring > 0) {
        loadAsset(scene, ASSET_TYPES.MULTIATLAS, getFlooringKey(flooring), `${IGLOO_PATH}/floors/${flooring}.json`);
    }

    if(LIGHT_FLOORS.includes(flooring)) {
        const shape = getFlooringShape(building);
        loadAsset(scene, ASSET_TYPES.MULTIATLAS, getLightsKey(flooring, shape), `${IGLOO_PATH}/floors/${flooring}_lights/${shape}.json`);
    }

    if(music > 0) {
        loadAsset(scene, ASSET_TYPES.AUDIO, getMusicKey(music), `${IGLOO_PATH}/music/${music}.mp3`);
    }

    queueFurnitureAssets(scene, igloo.furniture);
}

function loadAsset(scene, type, name, path) {
    scene.assetManager.load({ scene, type, name, paths: [path] });
}

function getKnownBuilding(building) {
    if(iglooBuildings[building] == null) {
        return DEFAULT_BUILDING;
    }

    return building;
}

export function getFlooringShape(building) {
    return iglooBuildings[getKnownBuilding(building)].flooringShape;
}

export function getBuildingKey(building) {
    return `igloo_building_${getKnownBuilding(building)}`;
}

export function getBlockKey(building) {
    return `${getBuildingKey(building)}_block`;
}

export function getAreasKey(building) {
    return `${getBuildingKey(building)}_areas`;
}

export function getFloorMaskKey(building) {
    return `${getBuildingKey(building)}_floor`;
}

export function getLocationKey(location) {
    return `igloo_location_${location}`;
}

export function getFlooringKey(flooring) {
    return `igloo_flooring_${flooring}`;
}

export function getLightsKey(flooring, shape) {
    return `${getFlooringKey(flooring)}_lights_${shape}`;
}

export function getMusicKey(music) {
    return `igloo_music_${music}`;
}
