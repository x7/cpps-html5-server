import Phaser from "phaser";
import * as sceneNames from "../../sceneNames";

const POPUP_SCENE_PREFIXES = [
    "SCENE_CATALOG_",
    "SCENE_CLOSEUP_",
    "SCENE_INTERFACE_"
];

const PERSISTENT_INTERFACE_SCENES = [
    sceneNames.SCENE_INTERFACE,
    sceneNames.SCENE_INTERFACE_DANCE,
    sceneNames.SCENE_INTERFACE_EMOJIS,
    sceneNames.SCENE_INTERFACE_QUICK_CHAT
];

const EXTRA_POPUP_SCENES = [
    sceneNames.SCENE_MAP,
    sceneNames.SCENE_BOOK_ROOM
];

export function needsLoadingPopup(sceneId) {
    if(EXTRA_POPUP_SCENES.includes(sceneId)) {
        return true;
    }

    if(PERSISTENT_INTERFACE_SCENES.includes(sceneId)) {
        return false;
    }

    for(const [name, key] of Object.entries(sceneNames)) {
        if(key === sceneId) {
            return hasPopupPrefix(name);
        }
    }

    return false;
}

function hasPopupPrefix(name) {
    for(const prefix of POPUP_SCENE_PREFIXES) {
        if(name.startsWith(prefix)) {
            return true;
        }
    }

    return false;
}

export function isLoadingPopupDone(scene) {
    const target = scene.sceneManager.get(scene.target);
    if(target == null) {
        return true;
    }

    return target.sys.settings.status === Phaser.Scenes.RUNNING;
}
