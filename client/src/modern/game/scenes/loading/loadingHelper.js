import { getSceneManager } from "../../../main";
import { showLoadingScene, hideLoadingScene, updateCurrentLoadingText } from "../../../../shared/game/scenes/loadingHelper.js";

let usedAnimations = [];

const LOADING_ANIMATIONS = [
    { name: "pizzatoss", x: 591, y: 44 },
    { name: "snowshovel", x: 516, y: 218 },
    { name: "cartsurfer", x: 597, y: 180 }
];

export function pickLoadingAnimation() {
    if(usedAnimations.length == LOADING_ANIMATIONS.length) {
        usedAnimations = [];
    }

    const unused = LOADING_ANIMATIONS.filter((animation) => !usedAnimations.includes(animation));
    const animation = unused[Math.floor(Math.random() * unused.length)];
    usedAnimations.push(animation);

    return animation;
}

export function updateProgress(scene) {
    const progress = scene.load_progress;
    progress.setCrop(0, 0, progress.width * scene.progress, progress.height);
}

export function displayLoading(currentScene, text) {
    showLoadingScene(getSceneManager(), currentScene, text);
}

export function removeLoading(options) {
    hideLoadingScene(getSceneManager(), options);
}

export function updateLoadingText(text = "No loading text has been provided") {
    updateCurrentLoadingText(getSceneManager(), text);
}
