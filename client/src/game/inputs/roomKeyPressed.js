import { SCENE_INTERFACE } from "../scenes/sceneNames";
import { toggleSnowballCrosshair } from "../scenes/interfaces/interfaceHelper";

export class RoomKeyPressed {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        scene.input.keyboard.on('keydown-S', (event) => {
            if(!this.canUseShortcuts()) {
                return;
            }

            const pointer = scene.input.activePointer;
            const penguinPose = penguin.getPose(pointer.worldX, pointer.worldY);
            penguin.setPose(penguinPose, true);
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

    canUseShortcuts() {
        const focused = document.activeElement;
        if(focused != null && (focused.tagName == "INPUT" || focused.tagName == "TEXTAREA")) {
            return false;
        }

        return !this.scene.sceneManager.hasBlockingScene();
    }
}
