import { findNamedChild } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { playMusic, playSound, stopMusic, stopSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";

const SKINS = ["skinBody", "skinFlipper1", "skinFlipper2", "skinFlipperTip"];

export function getArt(clip, levels) {
    let current = clip;
    for(let i = 0; i < levels && current != null; i++) {
        current = findNamedChild(current, "art");
    }

    return current;
}

export function setMain(item, label) {
    getArt(item.clip, 1).gotoAndStop(label);
}

export function setSub(item, label) {
    getArt(item.clip, 2)?.gotoAndStop(label);
}

export function isFinished(clip) {
    return clip.frame === clip.totalFrames;
}

export function haltClip(clip) {
    for(let level = 1; level <= 3; level++) {
        const art = getArt(clip, level);
        art?.stop();
        for(const name of art == null ? [] : SKINS) {
            findNamedChild(art, name)?.stop();
        }
    }
}

export function addItem(game, holder, name, data) {
    const clip = holder.attach(name, null, ++game.depth);
    const item = Object.assign({ clip: clip, x: 0, y: 0, scaleX: 1, scaleY: 1, dead: false, isFruit: false, halts: true }, data);
    syncItem(item);
    game.items.push(item);

    return item;
}

export function syncItem(item) {
    item.clip.x = item.x;
    item.clip.y = item.y;
    item.clip.scaleX = item.scaleX;
    item.clip.scaleY = item.scaleY;
}

export function destroyItem(item) {
    if(item.dead) {
        return;
    }

    item.dead = true;
    item.clip.remove();
}

export function getDistance(item, x, y) {
    return Math.round(Math.hypot(Math.round(x - item.x), Math.round(y - item.y)));
}

export function playEffect(game, channelName, name) {
    const channel = game.channels[channelName];
    if(channelName === "channel1" && name === channel.name && channel.idle <= 4) {
        return;
    }

    stopSound(channel.sound);
    channel.name = name;
    channel.idle = 0;
    channel.sound = playSound(game.scene, name);
}

export function startMusic({ scene }, name) {
    stopMusic(scene);
    if(!scene.audioManager.shouldMute("music")) {
        playMusic(scene, name);
    }
}
