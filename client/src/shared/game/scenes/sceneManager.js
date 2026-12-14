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

    getSceneClass(sceneId) {
        sceneId = sceneId.toLowerCase();

        const scene = this.sceneClasses[sceneId];
        if(scene == null) {
            console.log('Invalid scene id ' + sceneId);
            return;
        }

        return scene;
    }

    add({ sceneKey = null, scene, autoStart = false }) {
        console.log(`CHECKING ${sceneKey} ${this.addedScenes.has(sceneKey)}`)
        if(sceneKey == null || this.get(sceneKey) != null || this.addedScenes.has(sceneKey)) {
            return;
        }

        if(scene == null) {
            const sceneClass = this.getSceneClass(sceneKey);
            if(sceneClass == null) {
                return;
            }

            scene = sceneClass;
        }

        this.game.scene.add(sceneKey, scene, autoStart)
        this.addedScenes.add(sceneKey);
    }

    get(sceneId) {
        const scene = this.game.scene.getScene(sceneId);
        if(scene == null) {
            return;
        }

        return scene;
    }

    start(sceneId, data = {}) {
        let scene = this.get(sceneId);
        if(scene == null) {
            console.log("yay " + sceneId)
            return;
        }

        const isActive = this.isActive(sceneId);
        if(isActive && this.currentScene?.scene.key === sceneId) {
            return;
        }

        if(this.launchedScenes.size !== 0) {
            for(const launchedScene of this.launchedScenes) {
                const sceneKey = launchedScene.scene.key;
                if(sceneKey === this.loadingScene) {
                    console.log("didnt stop")
                    continue;
                }

                this.stop(sceneKey);
            }
        }

        if(this.currentScene != null && this.currentScene.scene.key !== this.loadingScene) {
            this.stop(this.currentScene.scene.key);
        }

        this.game.scene.start(sceneId, data);
        this.currentScene = this.get(sceneId);
        console.log("woooo " + sceneId)
    }

    switch(sceneId, data = {}) {
        if(this.currentScene != null) {
            this.stop(this.currentScene.scene.key);
        }

        this.start(sceneId, data);
    }

    stop(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        if(this.launchedScenes.has(scene)) {
            this.launchedScenes.delete(scene);
        }

        this.onStop(scene);
        this.swallowClick();
        this.stopPopupFor(sceneId);

        // a launch still waiting in phaser's queue would run after an instant stop
        if(this.isLaunchQueued(sceneId)) {
            this.game.scene.queueOp("stop", sceneId);
            return;
        }

        this.game.scene.stop(sceneId);
    }

    // a scene closed before it finished loading never clears its loading popup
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

    // opening/closing a scene mid press shouldn't let the release reach the scenes below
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

    onStop(scene) {

    }

    run(sceneId, data) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.run(sceneId, data);
    }

    sleep(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.sleep(sceneId);
    }

    wake(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.wake(sceneId);
    }

    launch(sceneId, data = {}) {
        const scene = this.get(sceneId);
        if(scene == null) {
            console.log(`launch null ${sceneId}`)
            return;
        }

        if(this.isActive(sceneId)) {
            return;
        }

        data["launchScene"] = true;
        this.swallowClick();
        this.currentScene.scene.launch(sceneId, data);
        this.launchedScenes.add(scene);
        this.onLaunch(scene, sceneId);
    }

    onLaunch(scene, sceneId) {

    }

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
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        console.log(sceneId)
        this.game.scene.pause(sceneId);
    }

    resume(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.resume(sceneId);
    }

    restart(sceneId, data) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        scene.scene.restart(data);
    }

    remove(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.remove(sceneId);
    }

    isActive(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        return this.game.scene.isActive(sceneId);
    }

    sendToTop(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            console.log(`sendtop bad ${sceneId}`)
            return;
        }

        this.game.scene.bringToTop(sceneId);
        this.onSendToTop(scene, sceneId);
        console.log(`sendtop good ${sceneId}`)
    }

    onSendToTop(scene, sceneId) {

    }

    sendToBack(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.sendToBack(sceneId);
    }

    getCurrentScene() {
        return this.currentScene;
    }

    setCurrentScene(scene) {
        if(!(scene instanceof Phaser.Scene)) {
            scene = this.get(scene);
            if(scene == null) {
                return;
            }
        }

        console.log(scene)
        this.currentScene = scene;
    }

    getLaunchedScenes() {
        return this.launchedScenes;
    }

    clearLaunchedScenes() {
        this.launchedScenes.clear();
    }
}
