import * as sceneNames from "../../sceneNames";

const POPUP_SCENE_PREFIXES = [
    "SCENE_CATALOG_",
    "SCENE_CLOSEUP_",
    "SCENE_INTERFACE_"
];

const PERSISTENT_INTERFACE_SCENES = [
    sceneNames.SCENE_INTERFACE,
    sceneNames.SCENE_INTERFACE_DANCE,
    sceneNames.SCENE_INTERFACE_DANCE_MUSIC,
    sceneNames.SCENE_INTERFACE_EMOJIS,
    sceneNames.SCENE_INTERFACE_QUICK_CHAT,
    sceneNames.SCENE_INTERFACE_FRIENDS,
    sceneNames.SCENE_INTERFACE_NUGGET_HUD,
    sceneNames.SCENE_INTERFACE_INTRO_GUIDE,
    sceneNames.SCENE_INTERFACE_QUEST_LOG
];

const EXTRA_POPUP_SCENES = [
    sceneNames.SCENE_MAP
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
