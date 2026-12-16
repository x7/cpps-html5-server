import Phaser from "phaser";
import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import { hasFurnitureAnimation } from "./puffleFurniture.js";

const PUFFLE_TINTS = {
    blue: 0x33ccff,
    pink: 0xffccff,
    black: 0x666666,
    green: 0x33cc00,
    purple: 0xad5fc6,
    red: 0xee4444,
    yellow: 0xffff00,
    white: 0xffffee,
    orange: 0xff9900
};

const PUFFLE_LAYERS = ["states", "pufflebehind", "pufflebody", "puffleface"];
const PUFFLE_FURNITURE_PATH = "assets/world/rooms/igloo/pufflefurniture";
const GROOMING_CUTS = 4;

export function playFurnitureInteraction(puffle, item, onComplete) {
    const id = item.data.id;
    const key = `puffle_furniture_${id}`;
    if(!hasFurnitureAnimation(id)) {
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
    const puffleFrames = getInteractionFrames(texture, item.data.rotation);
    const furnitureHasOwnFrames = texture.has(`states/${item.data.frame}/1`);
    let frame = 0;

    const showNextFrame = () => {
        if(!item.container.active) {
            interaction.timer.remove();
            return;
        }

        frame++;
        const isArtPlaying = !furnitureHasOwnFrames && showArtFrame(item, frame + 1);
        showPuffleLayers(interaction, item, frame, puffleFrames[frame - 1]);
        if(frame === puffleFrames.length) {
            removePuffleLayers(interaction);
            onComplete();
        }

        if(frame >= puffleFrames.length && !isArtPlaying) {
            interaction.timer.remove();
        }
    };

    interaction.layers = createPuffleLayers(puffle, item, key);
    interaction.timer = scene.time.addEvent({ delay: puffle.frameTime, loop: true, callback: showNextFrame });
}

function getInteractionFrames(texture, rotation) {
    const { segments, lengths } = texture.customData;
    if(segments) {
        return getGroomingFrames(segments);
    }

    const frames = [];
    for(let frame = 1; frame <= (lengths?.[rotation] ?? 0); frame++) {
        frames.push(frame);
    }

    return frames;
}

function getGroomingFrames(segments) {
    const cuts = Object.keys(segments).filter((name) => name.startsWith("cut"));
    const pickedCuts = Phaser.Utils.Array.Shuffle(cuts).slice(0, GROOMING_CUTS);
    const frames = [];
    for(const name of ["intro", ...pickedCuts, "end"]) {
        for(let frame = 1; frame <= segments[name]; frame++) {
            frames.push(`${name}/${frame}`);
        }
    }

    return frames;
}

function createPuffleLayers(puffle, item, key) {
    const { under, art } = item;
    const aboveArt = item.container.getIndex(art) + 1;
    const layers = [];

    for(const name of PUFFLE_LAYERS) {
        const image = puffle.scene.add.image(under.x, under.y, key);
        image.setOrigin(0, 0);
        image.visible = false;
        image.layerName = name;
        item.container.addAt(image, aboveArt + layers.length);
        layers.push(image);
    }

    tintPuffleBody(layers.find(image => image.layerName === "pufflebody"), puffle.getColour());

    return layers;
}

function tintPuffleBody(image, colourName) {
    const tint = Phaser.Display.Color.IntegerToColor(PUFFLE_TINTS[colourName] ?? PUFFLE_TINTS.blue);

    image.enableFilters();
    image.filters.internal.addColorMatrix().colorMatrix.set([
        1, 0, 0, 0, tint.red - 255,
        0, 1, 0, 0, tint.green - 255,
        0, 0, 1, 0, tint.blue - 255,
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
            item.art.visible = !image.visible;
        }
    }
}

function showArtFrame(item, frame) {
    const art = item.art;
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

    interaction.item.art.visible = true;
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
