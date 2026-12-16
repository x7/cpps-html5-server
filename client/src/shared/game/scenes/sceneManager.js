import Phaser from "phaser";

const RELEASE_TYPES = [Phaser.Input.MOUSE_UP, Phaser.Input.TOUCH_END];

export class SceneManager {
    game = null;
    currentScene = null;
    launchedScenes = new Set();
    addedScenes = new Set();

    constructor(game, sceneClasses, loadingScene) {
        this.game = game;
        this.sceneClasses = sceneClasses;
        this.loadingScene = loadingScene;
    }

    add({ sceneKey, scene = null, autoStart = false }) {
        if(this.get(sceneKey) != null || this.addedScenes.has(sceneKey)) {
            return;
        }

        const sceneClass = scene ?? this.sceneClasses[sceneKey.toLowerCase()];
        if(sceneClass == null) {
            console.log(`Invalid scene id ${sceneKey}`);
            return;
        }

        this.game.scene.add(sceneKey, sceneClass, autoStart);
        this.addedScenes.add(sceneKey);
    }

    get(sceneId) {
        return this.game.scene.getScene(sceneId);
    }

    start(sceneId, data = {}) {
        if(this.get(sceneId) == null) {
            console.log(`Unable to start ${sceneId} it doesnt exist`);
            return;
        }

        const currentKey = this.currentScene?.scene.key;
        if(this.isActive(sceneId) && currentKey === sceneId) {
            return;
        }

        for(const launchedScene of this.launchedScenes) {
            if(launchedScene.scene.key !== this.loadingScene) {
                this.stop(launchedScene.scene.key);
            }
        }

        if(currentKey != null && currentKey !== this.loadingScene) {
            this.stop(currentKey);
        }

        this.game.scene.start(sceneId, data);
        this.currentScene = this.get(sceneId);
    }

    stop(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.launchedScenes.delete(scene);
        this.swallowClick();
        this.stopPopupFor(sceneId);

        if(this.isLaunchQueued(sceneId)) {
            this.game.scene.queueOp("stop", sceneId);
            return;
        }

        this.game.scene.stop(sceneId);
    }

    stopPopupFor(sceneId) {
        const popup = this.loadingPopup;
        if(popup == null) {
            return;
        }

        if(popup.scene === sceneId) {
            this.loadingPopup = null;
            return;
        }

        if(popup.target !== sceneId) {
            return;
        }

        this.loadingPopup = null;
        this.stop(popup.scene);
    }

    isLaunchQueued(sceneId) {
        return this.game.scene._queue.some((entry) => entry.op === "start" && entry.keyA === sceneId);
    }

    swallowInput() {
        this.game.input._tempSkip = true;
    }

    swallowClick() {
        const manager = this.game.input;
        this.swallowInput();

        if(!manager.pointers.some((pointer) => pointer.isDown)) {
            return;
        }

        this.patchRelease(manager);
        this.skipRelease = true;
    }

    patchRelease(manager) {
        if(this.releasePatched) {
            return;
        }

        this.releasePatched = true;
        const update = manager.updateInputPlugins.bind(manager);
        manager.updateInputPlugins = (type, pointers) => {
            if(this.skipRelease && RELEASE_TYPES.includes(type)) {
                this.skipRelease = false;
                return;
            }

            update(type, pointers);
        };
    }

    run(sceneId, data) {
        if(this.get(sceneId) != null) {
            this.game.scene.run(sceneId, data);
        }
    }

    sleep(sceneId) {
        this.game.scene.sleep(sceneId);
    }

    wake(sceneId) {
        this.game.scene.wake(sceneId);
    }

    launch(sceneId, data = {}) {
        const scene = this.get(sceneId);
        if(scene == null || this.isActive(sceneId)) {
            return;
        }

        data["launchScene"] = true;
        this.swallowClick();
        this.currentScene.scene.launch(sceneId, data);
        this.launchedScenes.add(scene);
        this.onLaunch(scene, sceneId);
    }

    onLaunch() {}

    showLoadingPopup(scene, sceneId, popupScene, minTime = 0) {
        this.launch(popupScene, { target: sceneId });
        this.loadingPopup = { scene: popupScene, target: sceneId };
        const shownAt = Date.now();
        scene.events.once("create", () => {
            const left = minTime - (Date.now() - shownAt);
            if(left <= 0) {
                this.stop(popupScene);
                return;
            }

            scene.sys.setVisible(false);
            this.sendToTop(popupScene);
            setTimeout(() => {
                scene.sys.setVisible(true);
                this.stopLoadingPopup(popupScene, sceneId);
            }, left);
        });
    }

    stopLoadingPopup(popupScene, sceneId) {
        if(!this.isActive(popupScene) || this.get(popupScene).target !== sceneId) {
            return;
        }

        this.stop(popupScene);
    }

    pause(sceneId) {
        this.game.scene.pause(sceneId);
    }

    resume(sceneId) {
        this.game.scene.resume(sceneId);
    }

    restart(sceneId, data) {
        this.get(sceneId)?.scene.restart(data);
    }

    isActive(sceneId) {
        return this.game.scene.isActive(sceneId);
    }

    sendToTop(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.bringToTop(sceneId);
        this.onSendToTop(scene, sceneId);
    }

    onSendToTop() {}

    getCurrentScene() {
        return this.currentScene;
    }

    setCurrentScene(scene) {
        this.currentScene = scene;
    }

    getLaunchedScenes() {
        return this.launchedScenes;
    }
}
