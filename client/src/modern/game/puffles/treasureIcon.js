import { getCareIconFrame, TREASURE_CLOTHING, TREASURE_FOOD, TREASURE_FURNITURE } from "./puffleHelper";

export function getTreasureIcon(packet) {
    if(packet.treasure === TREASURE_FOOD) {
        return getFoodIcon(packet.asset);
    }

    if(packet.treasure === TREASURE_FURNITURE) {
        return getItemIcon(packet.item, `furniture_icons_large_${packet.item}`, "assets/furniture/icons_large");
    }

    if(packet.treasure === TREASURE_CLOTHING) {
        return getItemIcon(packet.item, `icons_${packet.item}`, "assets/clothing/icons");
    }

    return null;
}

function getFoodIcon(asset) {
    return {
        key: "careicons",
        path: "assets/puffles/careicons",
        url: "assets/puffles/careicons/careicons.json",
        frame: getCareIconFrame(asset),
        scale: 0.5,
        origin: 0,
        offsetX: -20,
        offsetY: 20
    };
}

function getItemIcon(item, key, path) {
    return {
        key: key,
        path: path,
        url: `${path}/${item}.json`,
        frame: `icons/${item}`,
        scale: 1,
        origin: 0.5,
        offsetX: 0,
        offsetY: 0
    };
}
