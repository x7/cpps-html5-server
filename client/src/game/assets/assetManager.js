import Phaser from 'phaser';
import { ASSET_TYPES, ALLOWED_ASSET_EXTENSIONS } from './assetTypes.js';

// Todo: Validate the paths exist after verifying the extensions

const LOADERS = Object.freeze({
    [ASSET_TYPES.AUDIO]: "loadAudio",
    [ASSET_TYPES.BITMAP_FONT]: "loadBitmapFont",
    [ASSET_TYPES.FONT]: "loadFont",
    [ASSET_TYPES.JSON]: "loadJson",
    [ASSET_TYPES.MULTIATLAS]: "loadMultiAtlas",
    [ASSET_TYPES.ANIMATION]: "loadAnimation",
    [ASSET_TYPES.IMAGE]: "loadImage"
});

export class AssetManager {
    constructor(game) {
        this.game = game;
        this.loadedAssets = new Set();
        this.roomAssets = new Map();
    }

    load({ scene, type, name, paths }) {
        if(scene == null || !(scene instanceof Phaser.Scene)) {
            return;
        }

        if(ASSET_TYPES[type] == null) {
            console.log("Invalid asset type provided.");
            return;
        }

        if(paths[0].startsWith("assets/world/rooms/")) {
            this.trackRoomAsset(scene, type, name);
        }

        if(this.exist(name)) {
            console.log("Asset is already loaded. Saving duplication of loading asset");
            return;
        }

        this.loadedAssets.add(name);

        const loader = LOADERS[type];

        return this[loader]({
            scene: scene,
            name: name,
            paths: paths
        });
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

    getExtension(path) {
        return path.split("?")[0].split("#")[0].split(".").pop();
    }

    isValidPath(type, name, path) {
        const label = type.toLowerCase();
        if(path == null) {
            console.log(`Missing paths for ${name}. Unable to load ${label}`);
            return false;
        }

        if(!ALLOWED_ASSET_EXTENSIONS[type].includes(this.getExtension(path))) {
            console.log(`Invalid paths provided for ${name}. Unable to load ${label}`);
            return false;
        }

        return true;
    }

    loadAudio({ scene, name, paths }) {
        const audioPath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.AUDIO, name, audioPath)) {
            return;
        }

        // const audio = scene.load.audio(name, audioPath);
        // if(this.audios.has(name)) {
        //     return;
        // }

        // this.audios.set(name, audio);
        scene.load.audio(name, audioPath);
    }

    // Todo: Make it so theres 2 arrays 1 for valid image paths
    // 1 for valid data paths
    loadBitmapFont({ scene, name, paths }) {
        const [imagePath, dataPath] = paths;

        if(imagePath === null || dataPath === null) {
            console.log(`Missing paths for ${name}. Unable to load bitmapfont`);
            return;
        }

        const imagePathExtension = this.getExtension(imagePath);
        const dataPathExtension = this.getExtension(dataPath);

        if(!ALLOWED_ASSET_EXTENSIONS.BITMAP_FONT.includes(imagePathExtension) || !ALLOWED_ASSET_EXTENSIONS.BITMAP_FONT.includes(dataPathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load bitmapfont`);
            return;
        }

        scene.load.bitmapFont(name, imagePath, dataPath);
    }

    loadFont({ scene, name, paths }) {
        const fontPath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.FONT, name, fontPath)) {
            return;
        }

        scene.load.font(name, fontPath);
    }

    loadJson({ scene, name, paths }) {
        const jsonPath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.JSON, name, jsonPath)) {
            return;
        }

        scene.load.json(name, jsonPath);
    }

    loadAnimation({ scene, name, paths }) {
        const animationPath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.ANIMATION, name, animationPath)) {
            return;
        }

        scene.load.animation(name, animationPath);
    }

    loadMultiAtlas({ scene, name, paths }) {
        const atlasPath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.MULTIATLAS, name, atlasPath)) {
            return;
        }

        scene.load.multiatlas(name, atlasPath, atlasPath.substring(0, atlasPath.lastIndexOf("/")));
    }

    loadImage({ scene, name, paths }) {
        const imagePath = paths[0];
        if(!this.isValidPath(ASSET_TYPES.IMAGE, name, imagePath)) {
            return;
        }

        scene.load.image(name, imagePath);
    }
    // All loading assets end here
}