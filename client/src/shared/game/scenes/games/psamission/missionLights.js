import Phaser from "phaser";
import { MissionLayer } from "./missionLayer.js";

const NIGHT_VISION_COLOR = 0x00ff00;
const TOO_BRIGHT_COLOR = 0xd7ffd7;

export class MissionLights extends MissionLayer {
    create() {
        this.nightVisionOn = false;
        this.flashLightOn = false;

        // darkness
        this.darkness = this.place(this.scene.add.rectangle(0, 0, 1520, 960, 0x000000));

        // flashLight
        this.flashLight = this.add.image(-1520, -960, "flashLight");
        this.goggles = this.addContainer(0, 0);
        this.target = this.goggles;

        // goggles
        this.add.image(-46, -4, "goggles");

        // scanLine
        const scanLine = this.add.image(-31, 8, "scanLine");
        this.target = null;

        this.scene.tweens.add({ targets: scanLine, y: 1332, duration: 2792, repeat: -1 });
        this.redraw();
    }

    isDark() {
        const { state, curLocation } = this.game;

        return state.darkRooms.includes(curLocation);
    }

    enterRoom() {
        if(!this.isDark()) {
            this.turnedOn();
            return;
        }

        if(!this.nightVisionOn && !this.flashLightOn) {
            this.game.showMessage("misc", "message2");
        }

        this.redraw();
    }

    switchLights(room, on) {
        const { state } = this.game;
        state.darkRooms = state.darkRooms.filter((name) => name !== room);
        if(on) {
            this.turnedOn();
            return;
        }

        state.darkRooms.push(room);
        this.redraw();
    }

    turnedOn() {
        this.flashLightOn = false;
        this.game.shell.inventory.putAwayFlashLight();
        if(this.nightVisionOn) {
            this.game.showMessage("misc", "message10");
        }

        this.redraw();
    }

    redraw() {
        const lit = this.nightVisionOn || this.flashLightOn;
        this.darkness.visible = this.isDark() && !lit;
        this.flashLight.visible = this.flashLightOn;
        this.goggles.visible = this.nightVisionOn;
        this.game.room?.container.list.forEach((object) => this.colorObject(object));
    }

    colorObject(object) {
        object.clearTint?.();
        object.setTintMode?.(Phaser.TintModes.MULTIPLY);
        if(!this.nightVisionOn) {
            return;
        }

        if(this.isDark()) {
            object.setTint?.(NIGHT_VISION_COLOR);
            return;
        }

        object.setTint?.(TOO_BRIGHT_COLOR);
        object.setTintMode?.(Phaser.TintModes.FILL);
    }

    follow(pointer) {
        this.flashLight.setPosition(pointer.x - 1520, pointer.y - 960);
    }
}
