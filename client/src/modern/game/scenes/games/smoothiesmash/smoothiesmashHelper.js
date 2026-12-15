import { attachMovie, findNamedChild, getTotalFrames, gotoAndStop, removeMovieClip, setX, setXScale, setY, setYScale, stop } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { playSound } from "../../../../../shared/game/scenes/games/movie/movieSceneHelper.js";

const SKINS = ["skinBody", "skinFlipper1", "skinFlipper2", "skinFlipperTip"];

// clips

export function getArt(clip, levels) {
    let current = clip;
    for(let i = 0; i < levels && current != null; i++) {
        current = findNamedChild(current, "art");
    }

    return current;
}

export function setMain(item, label) {
    gotoAndStop(getArt(item.clip, 1), label);
}

export function setSub(item, label) {
    gotoAndStop(getArt(item.clip, 2), label);
}

export function isFinished(clip) {
    return clip.frame === getTotalFrames(clip);
}

export function haltClip(clip) {
    for(let level = 1; level <= 3; level++) {
        const art = getArt(clip, level);
        stop(art);
        for(const name of art == null ? [] : SKINS) {
            stop(findNamedChild(art, name));
        }
    }
}

// items

export function addItem(game, holder, name, data) {
    const clip = attachMovie(holder, name, null, ++game.depth);
    const item = Object.assign({ clip: clip, x: 0, y: 0, scaleX: 1, scaleY: 1, dead: false, isFruit: false, halts: true }, data);
    syncItem(item);
    game.items.push(item);

    return item;
}

export function syncItem(item) {
    setX(item.clip, item.x);
    setY(item.clip, item.y);
    setXScale(item.clip, item.scaleX * 100);
    setYScale(item.clip, item.scaleY * 100);
}

export function destroyItem(item) {
    if(item.dead) {
        return;
    }

    item.dead = true;
    removeMovieClip(item.clip);
}

export function getDistance(item, x, y) {
    return Math.round(Math.hypot(Math.round(x - item.x), Math.round(y - item.y)));
}

// sounds

export function playEffect(game, channelName, name) {
    const channel = game.channels[channelName];
    if(channelName === "channel1" && name === channel.name && channel.idle <= 4) {
        return;
    }

    if(channel.sound?.isPlaying) {
        channel.sound.stop();
        channel.sound.destroy();
    }

    channel.name = name;
    channel.idle = 0;
    channel.sound = playSound(game.scene, name);
}

export function playMusic(game, name) {
    const { scene } = game;
    stopMusic(game);
    if(scene.audioManager.shouldMute("music")) {
        return;
    }

    game.music = scene.sound.add(scene.assetKey + name, { loop: true });
    game.music.play();
}

export function stopMusic(game) {
    game.music?.stop();
    game.music?.destroy();
    game.music = null;
}
