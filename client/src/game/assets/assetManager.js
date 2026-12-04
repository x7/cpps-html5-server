import Phaser from 'phaser';
import { ASSET_TYPES, ALLOWED_ASSET_EXTENSIONS } from './assetTypes.js';

// Todo: Validate the paths exist after verifying the extensions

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

        switch(type) {
            case ASSET_TYPES.AUDIO: {
                return this.loadAudio({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }

            case ASSET_TYPES.BITMAP_FONT: {
                return this.loadBitmapFont({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }

            case ASSET_TYPES.FONT: {
                return this.loadFont({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }

            case ASSET_TYPES.JSON: {
                return this.loadJson({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }

            case ASSET_TYPES.PACK: {
                return this.loadPack({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }

            case ASSET_TYPES.IMAGE: {
                return this.loadImage({
                    scene: scene,
                    name: name,
                    paths: paths
                });
            }
        }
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

        if(type !== ASSET_TYPES.PACK) {
            this.game.textures.remove(name);
            this.game.cache.json.remove(name);
            removedTextures.add(name);
            return;
        }

        const pack = this.game.cache.json.get(name);
        this.game.cache.json.remove(name);
        if(pack == null) {
            return;
        }

        for(const section of Object.values(pack)) {
            if(section == null || section.files == null) {
                continue;
            }

            for(const file of section.files) {
                this.removePackFile(file, removedTextures);
            }
        }
    }

    removePackFile(file, removedTextures) {
        if(file.type === "audio") {
            this.removeAudio(file.key);
            return;
        }

        if(file.type === "json") {
            this.game.cache.json.remove(file.key);
            return;
        }

        this.game.textures.remove(file.key);
        removedTextures.add(file.key);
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

    loadAudio({ scene, name, paths }) {
        const audioPath = paths[0];

        if(audioPath == null) {
            console.log(`Missing paths for ${name}. Unable to load audio`);
            return;
        }

        const audioPathExtension = this.getExtension(audioPath);
        if(!ALLOWED_ASSET_EXTENSIONS.AUDIO.includes(audioPathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load audio`);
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

        if(fontPath == null) {
            console.log(`Missing paths for ${name}. Unable to load font`);
            return;
        }

        const fontPathExtension = this.getExtension(fontPath);
        if(!ALLOWED_ASSET_EXTENSIONS.FONT.includes(fontPathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load font`);
            return;
        }

        scene.load.font(name, fontPath);
    }

    loadJson({ scene, name, paths }) {
        const jsonPath = paths[0];

        if(jsonPath == null) {
            console.log(`Missing paths for ${name}. Unable to load json`);
            return;
        }

        const jsonPathExtension = this.getExtension(jsonPath);
        if(!ALLOWED_ASSET_EXTENSIONS.JSON.includes(jsonPathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load json`);
            return;
        }

        scene.load.json(name, jsonPath);
    }

    loadPack({ scene, name, paths }) {
        const packPath = paths[0];

        if(packPath == null) {
            console.log(`Missing paths for ${name}. Unable to load pack`);
            return;
        }

        const packPathExtension = this.getExtension(packPath);
        if(!ALLOWED_ASSET_EXTENSIONS.PACK.includes(packPathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load pack`);
            return;
        }

        scene.load.pack(name, packPath);
    }

    loadImage({ scene, name, paths }) {
        const imagePath = paths[0];

        if(imagePath == null) {
            console.log(`Missing paths for ${name}. Unable to load image`);
            return;
        }

        const imagePathExtension = this.getExtension(imagePath);
        if(!ALLOWED_ASSET_EXTENSIONS.IMAGE.includes(imagePathExtension)) {
            console.log(`Invalid paths provided for ${name}. Unable to load image`);
            return;
        }

        scene.load.image(name, imagePath);
    }
    // All loading assets end here
}