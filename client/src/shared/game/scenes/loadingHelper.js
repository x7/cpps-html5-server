import Phaser from "phaser";

const LOADING_DELAY = 500;

export function launchLoadingScene(sceneManager, text, options = {}) {
    const loadingScene = sceneManager.loadingScene;
    sceneManager.add({ sceneKey: loadingScene, scene: null, autoStart: false });
    sceneManager.launch(loadingScene, { ...options, text: text });
    sceneManager.sendToTop(loadingScene);
}

export function launchWithLoading(sceneManager, sceneKey, text) {
    launchLoadingScene(sceneManager, text);
    sceneManager.launch(sceneKey);
    sceneManager.get(sceneKey).events.once("sceneReady", () => {
        sceneManager.stop(sceneManager.loadingScene);
    });
}

export function showLoadingScene(sceneManager, currentScene, text, options = {}) {
    launchLoadingScene(sceneManager, text, options);
    sceneManager.pause(currentScene);
}

export function hideLoadingScene(sceneManager, { currentScene, goToScene = null, goToSceneText, goToSceneData = {}, callback = null }) {
    if(goToScene == null) {
        setTimeout(() => {
            sceneManager.stop(sceneManager.loadingScene);
            sceneManager.resume(currentScene);
            callback?.();
        }, LOADING_DELAY);

        return;
    }

    if(goToSceneText !== null) {
        setLoadingText(sceneManager, goToSceneText);
    }

    sceneManager.stop(currentScene);
    setTimeout(() => {
        sceneManager.start(goToScene, { ...goToSceneData, loading: true });
        sceneManager.getCurrentScene().events.on("sceneReady", () => {
            sceneManager.sendToTop(goToScene);
            sceneManager.stop(sceneManager.loadingScene);
        });
    }, LOADING_DELAY);
}

function setLoadingText(sceneManager, text) {
    const loadingScene = sceneManager.get(sceneManager.loadingScene);
    loadingScene.text = text;

    if(!sceneManager.isActive(sceneManager.loadingScene)) {
        loadingScene.events.once("create", () => {
            loadingScene.text = text;
        });
    }
}

export function isLoadingPopupDone(scene) {
    const target = scene.sceneManager.get(scene.target);
    if(target == null) {
        return true;
    }

    return target.sys.settings.status === Phaser.Scenes.RUNNING;
}

export function closeLoadingPopup(scene) {
    scene.sceneManager.stop(scene.target);
    scene.sceneManager.stop(scene.scene.key);
}
