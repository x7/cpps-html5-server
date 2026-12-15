import { SCENE_INTERFACE } from "../scenes/sceneNames";
import { isEmojiKey, toggleSnowballCrosshair } from "../scenes/interfaces/interfaceHelper";
import { PENGUIN_DANCE_DEFAULT, PENGUIN_DANCE_WAVE } from "../../animations/animationKeys";
import { isTypingInText } from "./textFocus";

export class RoomKeyPressed {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        scene.input.keyboard.on('keydown-S', (event) => {
            if(!this.canUseKey(event)) {
                return;
            }

            const pointer = scene.input.activePointer;
            const penguinPose = penguin.getPose(pointer.worldX, pointer.worldY);
            const isSitting = penguin.getCurrentAnimation()?.startsWith("penguin_sitting_look_") ?? false;
            penguin.setPose(penguinPose, true, isSitting);
        });

        scene.input.keyboard.on('keydown-W', (event) => {
            this.playAnimationKey(event, PENGUIN_DANCE_WAVE);
        });

        scene.input.keyboard.on('keydown-D', (event) => {
            this.playAnimationKey(event, PENGUIN_DANCE_DEFAULT);
        });

        // T shows the snowball crosshair like the original
        scene.input.keyboard.on('keydown-T', (event) => {
            if(!this.canUseKey(event)) {
                return;
            }

            const interfaceScene = scene.sceneManager.get(SCENE_INTERFACE);
            if(interfaceScene == null || interfaceScene.crosshair == null) {
                return;
            }

            toggleSnowballCrosshair(interfaceScene);
            interfaceScene.crosshairKeyTime = event.timeStamp;
        });
    }

    playAnimationKey(event, animationKey) {
        if(!this.canUseKey(event)) {
            return;
        }

        this.penguin.playEmote(animationKey);
    }

    canUseKey(event) {
        if(event.repeat || isEmojiKey(this.scene.sceneManager.get(SCENE_INTERFACE), event)) {
            return false;
        }

        return this.canUseShortcuts();
    }

    canUseShortcuts() {
        if(isTypingInText()) {
            return false;
        }

        if(this.penguin.movementLocked) {
            return false;
        }

        return !this.scene.sceneManager.hasBlockingScene();
    }
}
