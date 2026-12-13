import { ASSET_TYPES } from "../../../shared/game/assets/assetTypes.js";
import { isOwnIgloo } from "../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../penguin/clientPenguin.js";
import { sendPuffleMovePacket } from "../../network/packets/penguin/pufflePacket.js";
import { loadClothingTexture } from "../penguin/penguinClothing.js";
import { IGLOO_TYPES } from "../scenes/world/rooms/igloo/iglooTypes.js";
import { PUFFLE_COLOURS, Puffle } from "./puffle.js";

const PUFFLE_FURNITURE = {
    play: [200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 219, 221, 222, 223, 226, 227, 228, 232, 233, 618, 619, 665, 682, 786],
    rest: [210, 211, 215, 218, 220, 224, 603, 604, 617],
    feed: [212, 214, 225]
};

const NO_INTERACT_FURNITURE = [786];
const FURNITURE_COLOURS = [0x33ccff, 0xffccff, 0x666666, 0x33cc00, 0xad5fc6, 0xee4444, 0xffff00, 0xffffee, 0xff9900];
const PUFFLE_LAYERS = ["states", "pufflebehind", "pufflebody", "puffleface"];
const PUFFLE_FURNITURE_PATH = "assets/world/rooms/igloo/pufflefurniture";
const GROOMING_CUTS = 4;

export function queuePuffleAssets(scene, puffles) {
    for(const type of new Set(puffles.map((puffle) => puffle.type))) {
        const colour = PUFFLE_COLOURS[type] ?? PUFFLE_COLOURS[0];
        scene.assetManager.load({ scene, type: ASSET_TYPES.MULTIATLAS, name: `puffle_${colour}`, paths: [`assets/puffles/sprites/${colour}.json`] });
    }
}

export function createIglooPuffles(scene) {
    const owned = isOwnIgloo(ClientPenguin.getClient());
    scene.puffles = new Map();

    for(const data of scene.puffleList) {
        const puffle = new Puffle(scene, data, owned);
        puffle.createPuffle(data.x, data.y);
        scene.puffles.set(data.id, puffle);
    }

    keepPufflesInIgloo(scene);
}

export function keepPufflesInIgloo(scene) {
    for(const puffle of scene.puffles?.values() ?? []) {
        if(isPetPoint(scene, puffle.sprite.x, puffle.sprite.y)) {
            continue;
        }

        const point = getRandomPetPoint(scene);
        cancelPuffleInteraction(puffle);
        puffle.stopMoving();
        puffle.sprite.setPosition(point.x, point.y);
        puffle.updateDepth();
        if(puffle.owned) {
            sendPuffleMovePacket(puffle.data.id, point.x, point.y);
        }
    }
}

function isPetPoint(scene, x, y) {
    const area = IGLOO_TYPES[scene.igloo.type]?.pet;
    if(area == null || !x || !y) {
        return false;
    }

    const [cx, cy, width, height] = area;
    const dx = (x - cx) / (width / 2);
    const dy = (y - cy) / (height / 2);

    return dx * dx + dy * dy <= 1 && scene.collisionMap.isWalkable(x, y);
}

export function updatePuffle(scene, packet) {
    const puffle = scene.puffles?.get(packet.puffle_id);
    if(puffle == null) {
        return;
    }

    puffle.setStats(packet.puffle);
    if(packet.frame != null) {
        puffle.showFrame(packet.frame);
    }

    const item = scene.furniture[packet.furniture];
    if(packet.interact != null && item != null) {
        puffle.interact(item);
    }
}

export function movePuffle(scene, puffleId, x, y) {
    scene.puffles?.get(puffleId)?.moveTo(x, y);
}

export function showPuffleFrame(scene, puffleId, frame) {
    scene.puffles?.get(puffleId)?.showFrame(frame);
}

export function setPufflesEditing(scene, editing) {
    for(const puffle of scene.puffles?.values() ?? []) {
        cancelPuffleInteraction(puffle);
        puffle.stopMoving();
        puffle.stopBrain();
        puffle.setHidden(editing);
        if(!editing) {
            puffle.startBrain();
        }
    }
}

export function getRandomPetPoint(scene) {
    const area = IGLOO_TYPES[scene.igloo.type]?.pet;
    if(area == null) {
        return { x: 760, y: 640 };
    }

    const [x, y, width, height] = area;
    const angle = Math.random() * Math.PI * 2;

    return {
        x: Math.round(x + Math.sin(angle) * (Math.random() * (width / 2))),
        y: Math.round(y + Math.cos(angle) * (Math.random() * (height / 2)))
    };
}

export function hasInteractiveFurniture(scene, kind) {
    for(const item of scene.furniture) {
        if(PUFFLE_FURNITURE[kind].includes(item.data.id)) {
            return true;
        }
    }

    return false;
}

export function findInteractiveFurniture(scene, kind, puffle) {
    const free = [];
    for(let i = 0; i < scene.furniture.length; i++) {
        if(canInteractWith(scene, scene.furniture[i], kind, puffle)) {
            free.push(i);
        }
    }

    if(free.length === 0) {
        return -1;
    }

    return free[Math.floor(Math.random() * free.length)];
}

function canInteractWith(scene, item, kind, puffle) {
    if(!PUFFLE_FURNITURE[kind].includes(item.data.id) || item.puffleInteraction) {
        return false;
    }

    const isWalkable = scene.collisionMap.isWalkable;

    return isWalkable(puffle.sprite.x, puffle.sprite.y) && isWalkable(item.data.x, item.data.y + puffle.depthPadding);
}

export function playFurnitureInteraction(puffle, item, onComplete) {
    const id = item.data.id;
    const key = `puffle_furniture_${id}`;
    if(NO_INTERACT_FURNITURE.includes(id)) {
        return;
    }

    loadClothingTexture(puffle.scene, key, `${PUFFLE_FURNITURE_PATH}/${id}.json`, PUFFLE_FURNITURE_PATH, () => {
        if(puffle.interaction?.item !== item || !item.container.active) {
            return;
        }

        startFurnitureAnimation(puffle, item, key, onComplete);
    });
}

function startFurnitureAnimation(puffle, item, key, onComplete) {
    const scene = puffle.scene;
    const interaction = puffle.interaction;
    const texture = scene.textures.get(key);
    const frames = getInteractionFrames(texture, item.data.rotation);
    const length = frames.length;
    const ownStates = texture.has(`states/${item.data.frame}/1`);
    let frame = 0;

    interaction.layers = createPuffleLayers(puffle, item, key);
    interaction.timer = scene.time.addEvent({
        delay: puffle.frameTime,
        loop: true,
        callback: () => {
            if(!item.container.active) {
                interaction.timer.remove();
                return;
            }

            frame++;
            const artPlaying = !ownStates && showArtFrame(item, frame + 1);
            showPuffleLayers(interaction, item, frame, frames[frame - 1]);
            if(frame === length) {
                removePuffleLayers(interaction);
                onComplete();
            }

            if(frame >= length && !artPlaying) {
                interaction.timer.remove();
            }
        }
    });
}

function getInteractionFrames(texture, rotation) {
    const segments = texture.customData.segments;
    if(!segments) {
        const length = texture.customData.lengths?.[rotation] ?? 0;

        return Array.from({ length }, (_, idx) => idx + 1);
    }

    const cuts = Object.keys(segments).filter(name => name.startsWith("cut"));
    const picked = [];
    while(picked.length < GROOMING_CUTS) {
        picked.push(...cuts.splice(Math.floor(Math.random() * cuts.length), 1));
    }

    const ret = [];
    for(const segment of ["intro", ...picked, "end"]) {
        for(let idx = 1; idx <= segments[segment]; idx++) {
            ret.push(`${segment}/${idx}`);
        }
    }

    return ret;
}

function createPuffleLayers(puffle, item, key) {
    const [under, art] = item.layers;
    const layers = [];

    for(const name of PUFFLE_LAYERS) {
        const image = puffle.scene.add.image(under.x, under.y, key);
        image.setOrigin(0, 0);
        image.visible = false;
        image.layerName = name;
        item.container.addAt(image, item.container.getIndex(art) + 1 + layers.length);
        layers.push(image);
    }

    tintPuffleBody(layers.find(image => image.layerName === "pufflebody"), puffle.data.type);

    return layers;
}

function tintPuffleBody(image, type) {
    const colour = FURNITURE_COLOURS[type] ?? FURNITURE_COLOURS[0];
    const red = (colour >> 16) & 0xff;
    const green = (colour >> 8) & 0xff;
    const blue = colour & 0xff;

    image.enableFilters();
    image.filters.internal.addColorMatrix().colorMatrix.set([
        1, 0, 0, 0, red - 255,
        0, 1, 0, 0, green - 255,
        0, 0, 1, 0, blue - 255,
        0, 0, 0, 1, 0
    ]);
}

function showPuffleLayers(interaction, item, frame, puffleFrame) {
    for(const image of interaction.layers ?? []) {
        const states = image.layerName === "states";
        const name = states ? `states/${item.data.frame}/${frame}` : `${image.layerName}/${item.data.rotation}/${puffleFrame}`;
        image.visible = image.texture.has(name);
        if(image.visible) {
            image.setFrame(name);
        }

        if(states) {
            item.layers[1].visible = !image.visible;
        }
    }
}

function showArtFrame(item, frame) {
    const art = item.layers[1];
    const name = `art/${item.data.rotation}/${frame}`;
    if(!art.texture.has(name)) {
        art.setFrame(`art/${item.data.rotation}/${item.data.frame}`);
        return false;
    }

    art.setFrame(name);

    return true;
}

function removePuffleLayers(interaction) {
    for(const image of interaction.layers ?? []) {
        image.destroy();
    }

    interaction.item.layers[1].visible = true;
    interaction.layers = null;
}

export function cancelPuffleInteraction(puffle) {
    const interaction = puffle.interaction;
    if(interaction == null) {
        return;
    }

    interaction.timer?.remove();
    removePuffleLayers(interaction);
    interaction.item.puffleInteraction = false;
    if(interaction.item.container.active) {
        showArtFrame(interaction.item, interaction.item.data.frame);
    }

    puffle.interaction = null;
    puffle.updateVisible();
}
