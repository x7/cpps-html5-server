import { ASSET_TYPES, ALLOWED_ASSET_EXTENSIONS } from "./assetTypes.js";

// Todo: Validate the paths exist after verifying the extensions

const LOADERS = {
    [ASSET_TYPES.AUDIO]: (loader, name, [path]) => loader.audio(name, path),
    [ASSET_TYPES.BITMAP_FONT]: (loader, name, [imagePath, dataPath]) => loader.bitmapFont(name, imagePath, dataPath),
    [ASSET_TYPES.FONT]: (loader, name, [path]) => loader.font(name, path),
    [ASSET_TYPES.JSON]: (loader, name, [path]) => loader.json(name, path),
    [ASSET_TYPES.MULTIATLAS]: (loader, name, [path]) => loader.multiatlas(name, path, path.substring(0, path.lastIndexOf("/"))),
    [ASSET_TYPES.ANIMATION]: (loader, name, [path]) => loader.animation(name, path),
    [ASSET_TYPES.IMAGE]: (loader, name, [path]) => loader.image(name, path)
};

function getExtension(path) {
    return path.split("?")[0].split("#")[0].split(".").pop();
}

export class AssetManager {
    constructor(game) {
        this.game = game;
        this.loadedAssets = new Set();
        this.roomAssets = new Map();
    }

    load({ scene, type, name, paths }) {
        if(paths[0].includes("assets/world/rooms/")) {
            this.trackRoomAsset(scene, type, name);
        }

        if(this.exist(name)) {
            return;
        }

        this.loadedAssets.add(name);

        if(!paths.every((path) => ALLOWED_ASSET_EXTENSIONS[type].includes(getExtension(path)))) {
            console.log(`Invalid paths provided for ${name}. Unable to load ${type}`);
            return;
        }

        LOADERS[type](scene.load, name, paths);
    }

    trackRoomAsset(scene, type, name) {
        if(!this.roomAssets.has(name)) {
            this.roomAssets.set(name, { type: type, scenes: new Set() });
        }

        this.roomAssets.get(name).scenes.add(scene.sys.settings.key);
    }

    unloadRoomAssets(scene) {
        const sceneKey = scene.sys.settings.key;
        const removedTextures = new Set();

        for(const [name, asset] of this.roomAssets) {
            if(!asset.scenes.delete(sceneKey) || asset.scenes.size > 0) {
                continue;
            }

            this.removeAsset(name, asset.type, removedTextures);
            this.roomAssets.delete(name);
            this.loadedAssets.delete(name);
        }

        for(const animation of this.game.anims.anims.getArray()) {
            if(animation.frames.length > 0 && removedTextures.has(animation.frames[0].textureKey)) {
                this.game.anims.remove(animation.key);
            }
        }
    }

    removeAsset(name, type, removedTextures) {
        if(type === ASSET_TYPES.AUDIO) {
            this.removeAudio(name);
            return;
        }

        this.game.textures.remove(name);
        this.game.cache.json.remove(name);
        removedTextures.add(name);
    }

    removeAudio(key) {
        this.game.sound.removeByKey(key);
        this.game.cache.audio.remove(key);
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
