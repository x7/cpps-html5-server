import { FOREGROUND_DEPTH, getRoomDepth } from "../../../roomDepth.js";
import { countTicks } from "../../games/movie/movieGameHelper.js";
import { createMovieView, destroyMasks, renderLayers, runWithMovie, tickMovie } from "../../games/movie/moviePlayer.js";
import { startScriptedMovie } from "../../games/movie/movieSceneHelper.js";

export function setRoomMovie(scene, { assetKey, assetPath, groups }) {
    Object.assign(scene, {
        movie: null,
        tickAccumulator: 0,
        assetKey: assetKey,
        assetPath: assetPath,
        fontPath: "assets/fonts",
        firstGroups: groups,
        movieOptions: { masks: "groups", keepFieldText: true },
        getGroupFolder: () => ({ path: assetPath, prefix: "" }),
        createShell: () => ({}),
        createExtras: () => ({}),
        prepareScripts: (scripts) => {
            scripts.playSound = (name) => scene.audioManager.play(name);
        }
    });
}

// a movie that plays inside a room, between the penguins

export class RoomMovie {
    constructor(scene) {
        this.scene = scene;
        this.layers = [];
    }

    open() {
        const { scene } = this;
        scene.ui = scene.cache.json.get(scene.assetKey + "ui");
        this.run(() => {
            this.root = startScriptedMovie(scene, scene.children).root;
            this.layers = this.createLayers();
            this.draw();
        });

        scene.events.once("shutdown", () => {
            for(const { view } of this.layers) {
                destroyMasks(view);
            }
        });
    }

    run(action) {
        runWithMovie(this.scene, action);
    }

    update(delta) {
        const { scene } = this;
        const ticks = countTicks(scene, delta);
        if(ticks === 0) {
            return;
        }

        this.run(() => {
            for(let i = 0; i < ticks; i++) {
                this.tick();
                tickMovie(scene.movie);
            }

            this.draw();
        });
    }

    draw() {
        renderLayers(this.scene.movie, this.layers);
    }
}

export function createMovieLayers(scene, clips) {
    const layers = clips.map((clip) => createMovieLayer(scene, clip, getClipDepth(clip)));

    return layers.sort((first, second) => first.depth - second.depth);
}

export function createMovieLayer(scene, clip, depth) {
    const view = createMovieView(scene, scene.children);
    view.container.setDepth(depth);

    return { clip, view, depth };
}

function getClipDepth(clip) {
    if(clip.name === "interface_mc") {
        return FOREGROUND_DEPTH + 1;
    }

    if(clip.name === "foreground_mc") {
        return FOREGROUND_DEPTH;
    }

    if(clip.x > 0 && clip.y > 0) {
        return getRoomDepth(clip.y * 2, Math.floor(clip.x));
    }

    return clip.depth / 10000;
}
