import { FOREGROUND_DEPTH } from "../../../../../../shared/game/roomDepth.js";
import { RoomMovie, createMovieLayer } from "../../../../../../shared/game/scenes/world/rooms/roomMovie.js";

export const FIRE_FRAME = 130;
const FILL_FRAME = 43;
const FILL_TICKS = 12;

// makes the pizzas that puffles order from the menu

export class PizzaOven extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.isBaking = false;
        this.fill = null;
        this.open();
    }

    createLayers() {
        const { scene, root } = this;
        this.station = root.child("background_mc.careStation_mc");
        this.statsBar = root.attach("statsBar", "statsBar", 1);
        this.statsBar.visible = false;

        return [createMovieLayer(scene, this.station, 0), createMovieLayer(scene, this.statsBar, FOREGROUND_DEPTH + 1)];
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

    showStats(x, y, from, to) {
        const { statsBar } = this;
        this.fill = { from: from / 100, to: to / 100, ticks: 0 };
        this.run(() => {
            statsBar.gotoAndPlay("animate");
            statsBar.child("pointIcon").gotoAndStop("food");
            statsBar.child("bar").visible = false;
            statsBar.setPosition(x / 2, y / 2);
            statsBar.visible = true;
        });
    }

    tick() {
        if(this.isBaking && this.station.frame >= FIRE_FRAME) {
            this.isBaking = false;
            this.station.child("spout_mc.spoutFire_mc").gotoAndPlay(1);
            this.station.child("flyingPizza_mc").gotoAndPlay(1);
        }

        this.fillStatsBar();
    }

    fillStatsBar() {
        const { statsBar, fill } = this;
        statsBar.visible &&= statsBar.frame < statsBar.totalFrames;
        if(fill == null || statsBar.frame < FILL_FRAME) {
            return;
        }

        fill.ticks++;
        const progress = getEase(fill.ticks / FILL_TICKS);
        const bar = statsBar.child("bar");
        bar.visible = true;
        bar.scaleX = fill.from + (fill.to - fill.from) * progress;
        if(fill.ticks === FILL_TICKS) {
            this.fill = null;
            statsBar.gotoAndPlay("animateOut");
        }
    }
}

function getEase(progress) {
    if(progress < 0.5) {
        return 2 * progress ** 2;
    }

    return 1 - 2 * (1 - progress) ** 2;
}
