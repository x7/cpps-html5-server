import { SCENE_INTERFACE } from "../scenes/sceneNames";
import { toggleSnowballCrosshair } from "../scenes/interfaces/interfaceHelper";
import { getAnimation } from "../../animations/animations";
import { PENGUIN_DANCE_DEFAULT, PENGUIN_DANCE_WAVE } from "../../animations/animationKeys";

export class RoomKeyPressed {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        scene.input.keyboard.on('keydown-S', (event) => {
            if(event.repeat || !this.canUseShortcuts()) {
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
            if(event.repeat) {
                return;
            }

            if(!this.canUseShortcuts()) {
                return;
            }

            const interfaceScene = scene.sceneManager.get(SCENE_INTERFACE);
            if(interfaceScene == null || interfaceScene.crosshair == null) {
                return;
            }

            toggleSnowballCrosshair(interfaceScene);
        });
    }

    playAnimationKey(event, animationKey) {
        if(event.repeat || !this.canUseShortcuts()) {
            return;
        }

        const animation = getAnimation(animationKey);
        this.penguin.playAnimation(animationKey, animation[0], animation[1]);
    }

    canUseShortcuts() {
        const focused = document.activeElement;
        if(focused != null && (focused.tagName == "INPUT" || focused.tagName == "TEXTAREA")) {
            return false;
        }

        if(this.penguin.movementLocked) {
            return false;
        }

        return !this.scene.sceneManager.hasBlockingScene();
    }
}
