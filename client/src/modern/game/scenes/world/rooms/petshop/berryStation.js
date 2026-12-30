import { RoomMovie, createMovieLayer } from "../../../../../../shared/game/scenes/world/rooms/roomMovie.js";

export const BERRY_FRAME = 68;
const LIGHT_COUNT = 44;

// the machine that shoots gold O'berries at walking puffles

export class BerryStation extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.isFeeding = false;
        this.open();
    }

    createLayers() {
        this.background = this.root.child("background_mc");
        this.machine = this.background.child("goldberrymachine_mc");
        for(let i = 1; i <= LIGHT_COUNT; i++) {
            this.machine.child(`light${String(i).padStart(2, "0")}`)?.gotoAndPlay(i);
        }

        return [createMovieLayer(this.scene, this.machine, 0)];
    }

    addLayer(name) {
        this.run(() => {
            this.layers.push(createMovieLayer(this.scene, this.background.child(name), 0));
            this.draw();
        });
    }

    setHover(isOver) {
        this.run(() => this.background.child("spout_mc").gotoAndStop(isOver ? "rollOver" : "rollOut"));
    }

    feed() {
        this.isFeeding = true;
        this.run(() => this.machine.gotoAndPlay(2));
    }

    tick() {
        if(!this.isFeeding || this.machine.frame < BERRY_FRAME) {
            return;
        }

        this.isFeeding = false;
        this.background.child("spout_mc.spoutFire_mc").gotoAndPlay(2);
        this.background.child("flyingBerry_mc").gotoAndPlay(2);
    }
}
