import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_CLOTHING, SCENE_CATALOG_COSTUME, SCENE_CATALOG_COVE, SCENE_CATALOG_DANCE, SCENE_CATALOG_DOCK, SCENE_CATALOG_FURNITURE, SCENE_CATALOG_IGLOO, SCENE_CATALOG_LIGHT, SCENE_CATALOG_LODGE, SCENE_CATALOG_MTN, SCENE_CATALOG_NINJA, SCENE_CATALOG_PETS, SCENE_CATALOG_PIRATE, SCENE_CATALOG_SPORT, SCENE_CLOSEUP_PENGUIN_ART, SCENE_FIELD_OP_COMPLETE, SCENE_GAME_FIELD_OP, SCENE_INTERFACE_IGLOO_MUSIC, SCENE_INTERFACE_MAP, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_SETTINGS, SCENE_LOADING_POPUP } from "../../sceneNames.js";

export const CONTENT_SCENES = [SCENE_CATALOG_ADOPT, SCENE_CATALOG_CLOTHING, SCENE_CATALOG_COSTUME, SCENE_CATALOG_COVE, SCENE_CATALOG_DANCE, SCENE_CATALOG_DOCK, SCENE_CATALOG_FURNITURE, SCENE_CATALOG_IGLOO, SCENE_CATALOG_LIGHT, SCENE_CATALOG_LODGE, SCENE_CATALOG_MTN, SCENE_CATALOG_NINJA, SCENE_CATALOG_PETS, SCENE_CATALOG_PIRATE, SCENE_CATALOG_SPORT, SCENE_FIELD_OP_COMPLETE, SCENE_GAME_FIELD_OP, SCENE_INTERFACE_IGLOO_MUSIC, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_SETTINGS];

export const LOADING_MIN_TIME = 400;

const LOADING_MESSAGES = {
    [SCENE_CATALOG_ADOPT]: "Loading Puffle Catalog",
    [SCENE_CATALOG_CLOTHING]: "Loading Clothing Catalog",
    [SCENE_CATALOG_COSTUME]: "Loading Costume Catalog",
    [SCENE_CATALOG_COVE]: "Loading Cove Catalog",
    [SCENE_CATALOG_DANCE]: "Loading Dance Catalog",
    [SCENE_CATALOG_DOCK]: "Loading Dock Catalog",
    [SCENE_CATALOG_FURNITURE]: "Loading Furniture Catalog",
    [SCENE_CATALOG_IGLOO]: "Loading Igloo Catalog",
    [SCENE_CATALOG_LIGHT]: "Loading Lighthouse Catalog",
    [SCENE_CATALOG_LODGE]: "Loading Lodge Catalog",
    [SCENE_CATALOG_MTN]: "Loading Ski Hill Catalog",
    [SCENE_CATALOG_NINJA]: "Loading Ninja Catalog",
    [SCENE_CATALOG_PETS]: "Loading Puffle Catalog",
    [SCENE_CATALOG_PIRATE]: "Loading Pirate Catalog",
    [SCENE_CATALOG_SPORT]: "Loading Snow and Sports Catalog",
    [SCENE_CLOSEUP_PENGUIN_ART]: "Loading Art",
    [SCENE_INTERFACE_IGLOO_MUSIC]: "Loading Music Menu",
    [SCENE_INTERFACE_MAP]: "Loading Map",
    [SCENE_INTERFACE_MODERATOR]: "Loading Moderator",
    [SCENE_INTERFACE_NEWSPAPER]: "Loading Newspaper",
    [SCENE_INTERFACE_SETTINGS]: "Loading Help"
};

export function needsLoadingPopup(sceneId) {
    return sceneId in LOADING_MESSAGES;
}

export function getLoadingMessage(sceneId) {
    return LOADING_MESSAGES[sceneId];
}

export function watchTargetLoad(scene) {
    const target = scene.sceneManager.get(scene.target);
    const onProgress = (progress) => {
        scene.loadingBar.scaleX = progress;
    };

    onProgress(target.load.progress);
    target.load.on("progress", onProgress);
    scene.events.once("shutdown", () => {
        target.load.off("progress", onProgress);
    });

    scene.sceneManager.sendToTop(SCENE_LOADING_POPUP);
}
