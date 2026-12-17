import Phaser from "phaser";
import { ASSET_TYPES } from "./assetTypes.js";

const MEGABYTE = 1024 * 1024;
const SCENE_MEMORY_LIMIT = 400 * MEGABYTE;
const CLOTHING_MEMORY_LIMIT = 300 * MEGABYTE;
const UNLOADABLE_FOLDERS = /assets\/(world\/rooms|catalogs|closeups|games|unlockitems|interfaces\/(library|newsarchive|newspaper|stampbook))\//;

const FILE_TYPES = {
    audio: ASSET_TYPES.AUDIO,
    image: ASSET_TYPES.IMAGE,
    json: ASSET_TYPES.JSON
};

// scenes that use the same files share an asset key, like a game and its menu
function getOwner(scene) {
    return scene.assetKey ?? scene.sys.settings.key;
}

// closed scenes and old clothes stay loaded until they take up too much memory, the oldest go first
export class AssetMemory {
    constructor(game, loadedAssets) {
        this.game = game;
        this.loadedAssets = loadedAssets;
        this.assets = new Map();
        this.recentOwners = [];
        this.recentClothing = new Set();
    }

    track(scene, type, name, path) {
        if(type === ASSET_TYPES.FONT || !UNLOADABLE_FOLDERS.test(path)) {
            return;
        }

        if(!this.assets.has(name)) {
            this.assets.set(name, { type: type, owners: new Set() });
        }

        this.assets.get(name).owners.add(getOwner(scene));
    }

    trackLoader(scene) {
        scene.load.on("addfile", (name, fileType, loader, file) => {
            if(FILE_TYPES[fileType] != null && typeof file.url === "string") {
                this.track(scene, FILE_TYPES[fileType], name, file.url);
            }
        });
    }

    trackClothing(name) {
        this.recentClothing.delete(name);
        this.recentClothing.add(name);
    }

    leaveScene(scene) {
        const left = getOwner(scene);
        this.recentOwners = this.recentOwners.filter((owner) => owner !== left);
        this.recentOwners.push(left);

        for(const owner of this.recentOwners.filter((recent) => !this.isOpen(recent))) {
            if(this.getUsedMemory() <= SCENE_MEMORY_LIMIT) {
                return;
            }

            this.unloadOwner(owner);
        }
    }

    isOpen(owner) {
        return this.game.scene.scenes.some((scene) => {
            const { status } = scene.sys.settings;

            return getOwner(scene) === owner && status >= Phaser.Scenes.START && status < Phaser.Scenes.SHUTDOWN;
        });
    }

    getUsedMemory() {
        let memory = 0;
        for(const [name, asset] of this.assets) {
            memory += asset.type === ASSET_TYPES.AUDIO ? this.getAudioMemory(name) : this.getTextureMemory(name);
        }

        return memory;
    }

    getAudioMemory(name) {
        const audio = this.game.cache.audio.get(name);

        return (audio?.length ?? 0) * (audio?.numberOfChannels ?? 0) * 4;
    }

    getTextureMemory(name) {
        if(!this.game.textures.exists(name)) {
            return 0;
        }

        let memory = 0;
        for(const source of this.game.textures.get(name).source) {
            memory += source.width * source.height * 4;
        }

        return memory;
    }

    unloadOwner(owner) {
        this.recentOwners = this.recentOwners.filter((recent) => recent !== owner);

        const unused = [];
        for(const [name, asset] of this.assets) {
            if(asset.owners.delete(owner) && asset.owners.size === 0) {
                unused.push(name);
            }
        }

        this.unload(unused);
    }

    unloadOldClothing() {
        const unused = [];
        let memory = 0;
        for(const name of [...this.recentClothing].reverse()) {
            memory += this.getTextureMemory(name);
            if(memory > CLOTHING_MEMORY_LIMIT) {
                unused.push(name);
            }
        }

        this.unload(unused);
    }

    unload(names) {
        const { anims, cache, sound, textures } = this.game;
        for(const name of names) {
            this.assets.delete(name);
            this.recentClothing.delete(name);
            this.loadedAssets.delete(name);
            sound.removeByKey(name);
            cache.audio.remove(name);
            cache.json.remove(name);
            if(textures.exists(name)) {
                textures.remove(name);
            }
        }

        for(const animation of anims.anims.getArray()) {
            if(names.includes(animation.frames[0]?.textureKey)) {
                anims.remove(animation.key);
            }
        }
    }
}
