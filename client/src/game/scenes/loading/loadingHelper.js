import { getSceneManager } from "../../../main";
import { SCENE_LOADING } from "../sceneNames";

let isLoadingRunning = false;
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
    const sceneManager = getSceneManager();
    sceneManager.add({ sceneKey: SCENE_LOADING, scene: null, autoStart: false });
    sceneManager.launch(SCENE_LOADING, { text: text });
    sceneManager.sendToTop(SCENE_LOADING);
    sceneManager.pause(currentScene);
    isLoadingRunning = true;
}

export function removeLoading({ currentScene, goToScene = null, goToSceneText, goToSceneData = {}, callback = null }) {
    const sceneManager = getSceneManager();
    const waitDelay = 0.5 * 1000;
    
    if(goToScene == null) {
        setTimeout(() => {
            sceneManager.stop(SCENE_LOADING);
            sceneManager.resume(currentScene);
            isLoadingRunning = false;

            if(callback && typeof callback == 'function') {
                callback();
            }
        }, waitDelay);
        return;
    }

    if(goToSceneText !== null) {
        setLoadingText(goToSceneText);
    }

    sceneManager.stop(currentScene);

    if(goToSceneData != null) {
        setTimeout(() => {
            const data = goToSceneData;
            data["loading"] = true;

            sceneManager.start(goToScene, data);
            const scene = getSceneManager().getCurrentScene();
            scene.events.on("sceneReady", () => {
                sceneManager.sendToTop(goToScene);
                sceneManager.stop(SCENE_LOADING);
                isLoadingRunning = false;
            });
        }, waitDelay);
    }
}

function setLoadingText(text) {
    const sceneManager = getSceneManager();
    const loadingScene = sceneManager.get(SCENE_LOADING);
    loadingScene.text = text;

    if(!sceneManager.isActive(SCENE_LOADING)) {
        loadingScene.events.once("create", () => {
            loadingScene.text = text;
        });
    }
}

export function updateLoadingText(text = "No loading text has been provided") {
    if(!isLoadingRunning) {
        return;
    }

    const sceneManager = getSceneManager();
    sceneManager.getCurrentScene().text = text;
}   