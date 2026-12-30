import { SCENE_INTERFACE } from "../scenes/sceneNames";
import { isEmojiKey, say, sendJoke, toggleSnowballCrosshair } from "../scenes/interfaces/interfaceHelper";
import { PENGUIN_DANCE_DEFAULT, PENGUIN_DANCE_WAVE } from "../../animations/animationKeys";
import { isTypingInText } from "../../../shared/game/inputs/textFocus";

const SIT_KEYS = {
    "DOWN": "down",
    "LEFT": "left",
    "UP": "up",
    "RIGHT": "right"
};

const MESSAGE_KEYS = {
    "H": "Hello",
    "B": "Goodbye",
    "Y": "Yes",
    "N": "No",
    "O": "Ok"
};

export class RoomKeyPressed {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        scene.input.keyboard.on('keydown-S', (event) => {
            const pointer = scene.input.activePointer;
            this.sitDown(event, penguin.getPose(pointer.worldX, pointer.worldY));
        });

        for(const [key, pose] of Object.entries(SIT_KEYS)) {
            scene.input.keyboard.on(`keydown-${key}`, (event) => this.sitDown(event, pose));
        }

        for(const [key, message] of Object.entries(MESSAGE_KEYS)) {
            scene.input.keyboard.on(`keydown-${key}`, (event) => {
                if(this.canUseKey(event)) {
                    say(message);
                }
            });
        }

        scene.input.keyboard.on('keydown-J', (event) => {
            if(this.canUseKey(event)) {
                sendJoke();
            }
        });

        scene.input.keyboard.on('keydown-W', (event) => {
            this.playAnimationKey(event, PENGUIN_DANCE_WAVE);
        });

        scene.input.keyboard.on('keydown-D', (event) => {
            this.playAnimationKey(event, PENGUIN_DANCE_DEFAULT);
        });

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

    sitDown(event, pose) {
        if(!this.canUseKey(event) || this.scene.movementManager?.isMoving(this.penguin)) {
            return;
        }

        this.penguin.setPose(pose, true, true);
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

        if(this.scene.editing || this.penguin.movementLocked) {
            return false;
        }

        return !this.scene.sceneManager.hasBlockingScene();
    }
}
