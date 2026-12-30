import { ASSET_TYPES } from "../../../shared/game/assets/assetTypes";
import { FOREGROUND_DEPTH } from "../../../shared/game/roomDepth.js";
import { queueMovie } from "../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { RoomMovie, createMovieLayer, setRoomMovie } from "../../../shared/game/scenes/world/rooms/roomMovie.js";
import { updateWalkingPuffle } from "./puffleHelper";

const FILL_FRAME = 43;
const FILL_TICKS = 12;
const STATS_SOUND = "pizzaparlor_sound_stats";

// fills up above the puffle after a care station

export class StatsBar {
    constructor(scene, root) {
        this.clip = root.attach("statsBar", "statsBar", 1);
        this.clip.visible = false;
        this.layer = createMovieLayer(scene, this.clip, FOREGROUND_DEPTH + 1);
        this.fill = null;
    }

    show(stat, penguin, before, after) {
        const { clip } = this;
        this.fill = { from: before[stat] / 100, to: after[stat] / 100, ticks: 0 };
        clip.gotoAndPlay("animate");
        clip.child("pointIcon").gotoAndStop(stat);
        clip.child("bar").visible = false;
        clip.setPosition(penguin.getX() / 2, penguin.getY() / 2);
        clip.visible = true;
    }

    tick() {
        const { clip, fill } = this;
        clip.visible &&= clip.frame < clip.totalFrames;
        if(fill == null || clip.frame < FILL_FRAME) {
            return;
        }

        fill.ticks++;
        const progress = getEase(fill.ticks / FILL_TICKS);
        const bar = clip.child("bar");
        bar.visible = true;
        bar.scaleX = fill.from + (fill.to - fill.from) * progress;
        if(fill.ticks === FILL_TICKS) {
            this.fill = null;
            clip.gotoAndPlay("animateOut");
        }
    }
}

export class RoomStatsBar extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.open();
    }

    createLayers() {
        this.statsBar = new StatsBar(this.scene, this.root);

        return [this.statsBar.layer];
    }

    show(...stats) {
        this.run(() => this.statsBar.show(...stats));
    }

    tick() {
        this.statsBar.tick();
    }
}

export function preloadStatsBar(scene) {
    setRoomMovie(scene, { assetKey: "pizzaoven", assetPath: "assets/world/rooms/pizzaparlor/oven", groups: ["stats"] });
    queueMovie(scene);

    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.AUDIO,
        name: STATS_SOUND,
        paths: [`assets/world/rooms/pizzaparlor/${STATS_SOUND}.mp3`]
    });
}

export function handlePuffleStation({ owner, puffle, stat }) {
    const update = updateWalkingPuffle(owner, puffle);
    if(!update?.penguin.isLocalPlayer()) {
        return;
    }

    const { penguin, before } = update;
    penguin.walkingPuffle.holder?.scene.statsBar?.show(stat, penguin, before, puffle);
}

function getEase(progress) {
    if(progress < 0.5) {
        return 2 * progress ** 2;
    }

    return 1 - 2 * (1 - progress) ** 2;
}
