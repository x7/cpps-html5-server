import { playMusic, playSound, stopMusic } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { getChild } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";

const MUSIC_VOLUME = 0.2;

export function watchClip(game, clip, onDone) {
    if(clip == null) {
        return;
    }

    game.watchers.push({ clip: clip, frame: 0, onDone: onDone });
}

export function runWatchers(game) {
    for(const watcher of game.watchers.slice()) {
        if(!game.watchers.includes(watcher)) {
            continue;
        }

        if(watcher.clip.frame !== watcher.frame) {
            watcher.frame = watcher.clip.frame;
            continue;
        }

        game.watchers = game.watchers.filter((other) => other !== watcher);
        watcher.onDone(watcher.clip);
    }
}

export function addTimer(game, delay, action) {
    game.timers.push({ at: game.time + delay, action: action });
}

export function runTimers(game) {
    const due = game.timers.filter((timer) => timer.at <= game.time);
    for(const timer of due) {
        if(game.timers.includes(timer)) {
            game.timers = game.timers.filter((other) => other !== timer);
            timer.action();
        }
    }
}

export function setButton(button, { press, over, out }) {
    button.onPress = press;
    button.onRollOver = over;
    button.onRollOut = out;
}

export function child(clip, path) {
    return clip == null ? null : getChild(clip, path);
}

export function attachClip(holder, name, x = 0, y = 0) {
    const clip = holder.attach(name, null, holder.nextLayer);
    clip.x = x;
    clip.y = y;

    return clip;
}

export function playEffect(game, name) {
    if(!game.muted) {
        playSound(game.scene, name);
    }
}

export function isMusicMuted(game) {
    return game.scene.audioManager.shouldMute("music");
}

export function startMusic(game, name) {
    game.musicName = name;
    if(game.music || game.muted) {
        return;
    }

    game.music = true;
    playMusic(game.scene, name, MUSIC_VOLUME);
}

export function endMusic(game) {
    game.music = false;
    stopMusic(game.scene);
}

export function setMuted(game, muted) {
    game.muted = muted;
    if(muted) {
        endMusic(game);
        return;
    }

    if(game.musicName != null) {
        startMusic(game, game.musicName);
    }
}
