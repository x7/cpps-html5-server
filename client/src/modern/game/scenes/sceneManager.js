import Phaser from "phaser";
import { returnSceneClass } from "./sceneUtil.js";
import { SCENE_INTERFACE, SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_QUICK_CHAT, SCENE_LOADING, SCENE_LOADING_POPUP } from "./sceneNames.js";
import { needsLoadingPopup } from "./loading/loadingpopup/loadingPopupHelper.js";
import eventEmitter from "../../util/eventEmitter.js";
import { RoomScene } from "./world/rooms/RoomScene.js";

const PASS_THROUGH_SCENES = [SCENE_INTERFACE, SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_QUICK_CHAT, SCENE_INTERFACE_PLAYER_CARD];

export class SceneManager {
    game = null;
    currentScene = null;
    launchedScenes = new Set();
    addedScenes = new Set();

    constructor(game) {
        this.game = game;
    }

    add({ sceneKey = null, scene, autoStart = false }) {
        console.log(`CHECKING ${sceneKey} ${this.addedScenes.has(sceneKey)}`)
        if(sceneKey == null || this.get(sceneKey) != null || this.addedScenes.has(sceneKey)) {
            return;
        }

        if(scene == null) {
            const sceneClass = returnSceneClass(sceneKey);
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
                if(sceneKey === SCENE_LOADING) {
                    console.log("didnt stop")
                    continue;
                }

                this.stop(sceneKey);
            }
        }

        if(this.currentScene != null && this.currentScene.scene.key !== SCENE_LOADING) {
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

        if(scene instanceof RoomScene) {
            eventEmitter.emitEvent("sceneShutDown");
        }

        this.game.scene.stop(sceneId);
    }

    run(sceneId) {
        const scene = this.get(sceneId);
        if(scene == null) {
            return;
        }

        this.game.scene.run(sceneId);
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
        this.currentScene.scene.launch(sceneId, data);
        this.launchedScenes.add(scene);
        this.showLoadingPopup(scene, sceneId);
    }

    showLoadingPopup(scene, sceneId) {
        if(!needsLoadingPopup(sceneId)) {
            return;
        }

        this.launch(SCENE_LOADING_POPUP, { target: sceneId });
        scene.events.once("create", () => {
            this.stop(SCENE_LOADING_POPUP);
        });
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
        this.blockInputBelow(scene);

        // chat log stays above the interface popups
        if(sceneId.startsWith("Interface") && sceneId !== SCENE_INTERFACE_CHAT_LOG && this.isActive(SCENE_INTERFACE_CHAT_LOG)) {
            this.game.scene.bringToTop(SCENE_INTERFACE_CHAT_LOG);
        }

        console.log(`sendtop good ${sceneId}`)
    }

    hasBlockingScene() {
        for(const scene of this.launchedScenes) {
            const sceneKey = scene.sys.settings.key;
            if(this.isActive(sceneKey) && !PASS_THROUGH_SCENES.includes(sceneKey)) {
                return true;
            }
        }

        return false;
    }

    blockInputBelow(scene) {
        if(PASS_THROUGH_SCENES.includes(scene.sys.settings.key)) {
            return;
        }

        if(scene.inputBlocker != null && scene.inputBlocker.active) {
            return;
        }

        if(!scene.sys.isActive()) {
            scene.events.once("create", () => {
                this.blockInputBelow(scene);
            });
            return;
        }

        const blocker = scene.add.rectangle(0, 0, this.game.config.width, this.game.config.height, 0x000000, 0.001);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();
        scene.children.sendToBack(blocker);
        scene.inputBlocker = blocker;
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