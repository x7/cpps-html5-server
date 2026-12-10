import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";

const ICON_PATH = "assets/interfaces/igloo/icons";

const ICON_SETS = ["furniture", "igloo", "flooring", "location"];

export function queueIglooIcons(scene, names = ICON_SETS) {
    for(const name of names) {
        scene.assetManager.load({ scene, type: ASSET_TYPES.MULTIATLAS, name: getIconKey(name), paths: [`${ICON_PATH}/${name}.json`] });
    }
}

function hasIglooIcon(scene, name, id) {
    const key = getIconKey(name);

    return scene.textures.exists(key) && scene.textures.get(key).has(String(id));
}

export function createIglooIcon(scene, name, id, x, y, scale) {
    if(!hasIglooIcon(scene, name, id)) {
        return null;
    }

    const icon = scene.add.image(x, y, getIconKey(name), String(id));
    centerIglooIcon(icon);
    icon.setScale(scale);

    return icon;
}

export function setIglooIcon(icon, name, id) {
    icon.visible = hasIglooIcon(icon.scene, name, id);
    if(!icon.visible) {
        return;
    }

    icon.setTexture(getIconKey(name), String(id));
    centerIglooIcon(icon);
}

function centerIglooIcon(icon) {
    const frame = icon.frame;
    icon.setOrigin((frame.x + frame.cutWidth / 2) / frame.realWidth, (frame.y + frame.cutHeight / 2) / frame.realHeight);
}

function getIconKey(name) {
    return `igloo_icons_${name}`;
}
