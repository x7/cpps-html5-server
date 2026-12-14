import Phaser from "phaser";

let isLoadingRunning = false;

export function launchLoadingScene(sceneManager, text) {
    const loadingScene = sceneManager.loadingScene;
    sceneManager.add({ sceneKey: loadingScene, scene: null, autoStart: false });
    sceneManager.launch(loadingScene, { text: text });
    sceneManager.sendToTop(loadingScene);
}

export function launchWithLoading(sceneManager, sceneKey, text) {
    launchLoadingScene(sceneManager, text);
    sceneManager.launch(sceneKey);
    sceneManager.get(sceneKey).events.once("sceneReady", () => {
        sceneManager.stop(sceneManager.loadingScene);
    });
}

export function showLoadingScene(sceneManager, currentScene, text) {
    launchLoadingScene(sceneManager, text);
    sceneManager.pause(currentScene);
    isLoadingRunning = true;
}

export function hideLoadingScene(sceneManager, { currentScene, goToScene = null, goToSceneText, goToSceneData = {}, callback = null }) {
    const loadingScene = sceneManager.loadingScene;
    const waitDelay = 0.5 * 1000;

    if(goToScene == null) {
        setTimeout(() => {
            sceneManager.stop(loadingScene);
            sceneManager.resume(currentScene);
            isLoadingRunning = false;

            if(callback && typeof callback == 'function') {
                callback();
            }
        }, waitDelay);

        return;
    }

    if(goToSceneText !== null) {
        setLoadingText(sceneManager, goToSceneText);
    }

    sceneManager.stop(currentScene);

    if(goToSceneData != null) {
        setTimeout(() => {
            const data = goToSceneData;
            data["loading"] = true;

            sceneManager.start(goToScene, data);
            const scene = sceneManager.getCurrentScene();
            scene.events.on("sceneReady", () => {
                sceneManager.sendToTop(goToScene);
                sceneManager.stop(loadingScene);
                isLoadingRunning = false;
            });
        }, waitDelay);
    }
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

export function updateCurrentLoadingText(sceneManager, text) {
    if(!isLoadingRunning) {
        return;
    }

    sceneManager.getCurrentScene().text = text;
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
