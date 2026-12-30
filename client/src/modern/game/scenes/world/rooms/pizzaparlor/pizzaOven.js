import { RoomMovie, createMovieLayer } from "../../../../../../shared/game/scenes/world/rooms/roomMovie.js";
import { StatsBar } from "../../../../puffles/puffleStatsBar.js";

export const FIRE_FRAME = 130;

// makes the pizzas that puffles order from the menu

export class PizzaOven extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.isBaking = false;
        this.open();
    }

    createLayers() {
        const { scene, root } = this;
        this.station = root.child("background_mc.careStation_mc");
        this.statsBar = new StatsBar(scene, root);

        return [createMovieLayer(scene, this.station, 0), this.statsBar.layer];
    }

    setHover(isOver) {
        this.run(() => {
            this.station.child("careStation_btn").state = isOver ? "o" : "u";
            this.station.child("spout_mc").gotoAndStop(isOver ? "rollOver" : "rollOut");
        });
    }

    bake() {
        this.isBaking = true;
        this.run(() => this.station.gotoAndPlay(1));
    }

    showStats(...stats) {
        this.run(() => this.statsBar.show(...stats));
    }

    tick() {
        if(this.isBaking && this.station.frame >= FIRE_FRAME) {
            this.isBaking = false;
            this.station.child("spout_mc.spoutFire_mc").gotoAndPlay(1);
            this.station.child("flyingPizza_mc").gotoAndPlay(1);
        }

        this.statsBar.tick();
    }
}
