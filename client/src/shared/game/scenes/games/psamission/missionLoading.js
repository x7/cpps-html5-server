import { MissionLayer } from "./missionLayer.js";

const FADE_DELAY = 250;
const FADE_TIME = 1000;

export class MissionLoading extends MissionLayer {
    create() {
        // blackout
        this.blackout = this.place(this.scene.add.rectangle(0, 0, 1520, 960, 0x000000));
        this.blackout.visible = false;
    }

    createProgress(parent) {
        this.progress = this.addContainer(760, 520, parent);
        this.target = this.progress;

        // spinner
        this.spinner = this.add.image(-1, -95, "spinner");
        this.spinner.setOrigin(0.5, 0.5);

        // loadBarFrame
        this.add.image(-65, -53, "loadBarFrame");

        // loadBar
        this.loadBar = this.add.image(-60, -48, "loadBar");

        // loadingText
        this.addText(-264, -10, "LOADING", { font: "CCComicrazy", size: 24, color: "#ffffff", align: "center", width: 528 });
        this.target = null;
        this.progress.visible = false;
    }

    show() {
        this.scene.tweens.killTweensOf(this.blackout);
        this.blackout.visible = true;
        this.blackout.alpha = 1;
        this.progress.visible = true;
        this.loadBar.scaleX = 0;
    }

    fadeOut() {
        this.progress.visible = false;
        this.scene.tweens.add({
            targets: this.blackout,
            alpha: 0,
            delay: FADE_DELAY,
            duration: FADE_TIME,
            onComplete: () => this.blackout.setVisible(false)
        });
    }

    tick() {
        if(!this.progress.visible) {
            return;
        }

        this.spinner.angle += 18;
        this.loadBar.scaleX = this.scene.load.progress;
    }
}
