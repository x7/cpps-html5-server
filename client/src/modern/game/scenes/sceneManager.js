import { SceneManager as BaseSceneManager } from "../../../shared/game/scenes/sceneManager.js";
import { classScenes } from "./sceneClasses.js";
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE, SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_DANCE_MUSIC, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_FRIENDS, SCENE_INTERFACE_NUGGET_HUD, SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_PUFFLE_CARE, SCENE_INTERFACE_QUEST_LOG, SCENE_INTERFACE_QUICK_CHAT, SCENE_INTERFACE_TREASURE_NOTICE, SCENE_LOADING, SCENE_LOADING_POPUP } from "./sceneNames.js";
import { needsLoadingPopup } from "./loading/loadingpopup/loadingPopupHelper.js";

const PASS_THROUGH_SCENES = [SCENE_INTERFACE, SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_DANCE_MUSIC, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_QUICK_CHAT, SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_FRIENDS, SCENE_IGLOO_EDITOR, SCENE_INTERFACE_TREASURE_NOTICE, SCENE_INTERFACE_NUGGET_HUD, SCENE_INTERFACE_QUEST_LOG];

const SCENES_OVER_CHAT_LOG = [SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_PUFFLE_CARE];

export class SceneManager extends BaseSceneManager {
    constructor(game) {
        super(game, classScenes, SCENE_LOADING);
    }

    onLaunch(scene, sceneId) {
        if(needsLoadingPopup(sceneId)) {
            this.showLoadingPopup(scene, sceneId, SCENE_LOADING_POPUP);
        }
    }

    onSendToTop(scene, sceneId) {
        this.blockInputBelow(scene);

        // chat log stays above the interface popups
        if(sceneId.startsWith("Interface") && !SCENES_OVER_CHAT_LOG.includes(sceneId) && this.isActive(SCENE_INTERFACE_CHAT_LOG)) {
            this.game.scene.bringToTop(SCENE_INTERFACE_CHAT_LOG);
        }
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
}
