import { ASSET_TYPES, ALLOWED_ASSET_EXTENSIONS } from "./assetTypes.js";
import { AssetMemory } from "./assetMemory.js";

// Todo: Validate the paths exist after verifying the extensions

const LOADERS = {
    [ASSET_TYPES.AUDIO]: (loader, name, [path]) => loader.audio(name, path),
    [ASSET_TYPES.BITMAP_FONT]: (loader, name, [imagePath, dataPath]) => loader.bitmapFont(name, imagePath, dataPath),
    [ASSET_TYPES.FONT]: (loader, name, [path]) => loader.font(name, path),
    [ASSET_TYPES.JSON]: (loader, name, [path]) => loader.json(name, path),
    [ASSET_TYPES.MULTIATLAS]: (loader, name, [path]) => loader.multiatlas(name, path, path.substring(0, path.lastIndexOf("/"))),
    [ASSET_TYPES.ANIMATION]: (loader, name, [path]) => loader.animation(name, path),
    [ASSET_TYPES.IMAGE]: (loader, name, [path]) => loader.image(name, path),
    [ASSET_TYPES.VIDEO]: (loader, name, [path]) => loader.video(name, path)
};

const REQUIRED_TYPES = [ASSET_TYPES.BITMAP_FONT, ASSET_TYPES.JSON, ASSET_TYPES.MULTIATLAS, ASSET_TYPES.IMAGE];

function isRoomMusic(type, path) {
    return type === ASSET_TYPES.AUDIO && path.includes("assets/world/rooms/") && !path.includes("/igloo/") && path.includes("music");
}

function getExtension(path) {
    return path.split("?")[0].split("#")[0].split(".").pop();
}

export class AssetManager {
    constructor(game, onLoadError) {
        this.game = game;
        this.onLoadError = onLoadError;
        this.loadedAssets = new Set();
        this.memory = new AssetMemory(game, this.loadedAssets);
    }

    load({ scene, type, name, paths }) {
        this.memory.track(scene, type, name, paths[0]);

        if(this.exist(name)) {
            return;
        }

        this.loadedAssets.add(name);

        if(!paths.every((path) => ALLOWED_ASSET_EXTENSIONS[type].includes(getExtension(path)))) {
            console.log(`Invalid paths provided for ${name}. Unable to load ${type}`);
            return;
        }

        if(isRoomMusic(type, paths[0])) {
            this.loadMusic(scene, name, paths[0]);
            return;
        }

        this.forgetIfMissing(scene, type, name);
        LOADERS[type](scene.load, name, paths);
    }

    // a scene can close or lose files before they are in, they have to load again next time
    forgetIfMissing(scene, type, name) {
        const forget = () => {
            if(this.isLoaded(type, name)) {
                return;
            }

            this.game.cache.json.remove(name);
            this.loadedAssets.delete(name);
        };

        scene.events.once("shutdown", forget);
        scene.load.once("complete", () => {
            scene.events.off("shutdown", forget);
            if(!REQUIRED_TYPES.includes(type) || this.isLoaded(type, name)) {
                return;
            }

            forget();
            this.reportLoadError(scene);
        });
    }

    reportLoadError(scene) {
        clearTimeout(this.errorTimer);
        this.errorTimer = setTimeout(() => this.onLoadError(scene), 0);
    }

    isLoaded(type, name) {
        const { audio, bitmapFont, json, video } = this.game.cache;
        if(type === ASSET_TYPES.JSON) {
            return json.exists(name);
        }

        return this.game.textures.exists(name) || audio.exists(name) || bitmapFont.exists(name) || video.exists(name);
    }

    // the room opens first, its music follows
    loadMusic(scene, name, path) {
        scene.events.once("create", () => {
            scene.load.audio(name, path);
            scene.load.start();
        });

        scene.events.once("shutdown", () => {
            if(!this.game.cache.audio.exists(name)) {
                this.loadedAssets.delete(name);
            }
        });
    }

    isAudioReady(name) {
        return this.game.cache.audio.exists(name);
    }

    runWhenAudioReady(scene, name, callback) {
        const check = () => {
            if(!this.isAudioReady(name) || !scene.sys.settings.visible) {
                return;
            }

            scene.events.off("update", check);
            callback();
        };

        scene.events.on("update", check);
        scene.events.once("shutdown", () => scene.events.off("update", check));
    }

    exist(name) {
        return this.loadedAssets.has(name);
    }

    delete(name) {
        if(!this.exist(name)) {
            return;
        }

        this.loadedAssets.delete(name);
        this.game.textures.remove(name);
    }
}
