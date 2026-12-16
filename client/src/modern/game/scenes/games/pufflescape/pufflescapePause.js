import { resumeHudButton } from "./pufflescapeButtons.js";
import { getTime } from "./pufflescapeClock.js";
import { setMusicVolume } from "./pufflescapeSounds.js";

export function pausePhysics(game) {
    setMusicVolume(game, 0.5);
    game.sim.paused = true;
}

export function pauseGame(game) {
    pausePhysics(game);
    if(game.currentLevel != null) {
        stopClips(game.currentLevel.clip);
    }

    stopClips(game.puffle.animations.clip);
    game.ui.hudButton.art.stop();
}

export function resumeGame(game) {
    const { currentLevel, puffle } = game;
    setMusicVolume(game, 1);
    game.sim.paused = false;
    if(currentLevel != null) {
        startClips(game, currentLevel.clip);
        currentLevel.lastUpdateTime = getTime(game);
    }

    startClips(game, puffle.animations.clip);
    resumeHudButton(game);
}

function stopClips(clip) {
    clip.stop();
    for(const child of clip.childClips) {
        stopClips(child);
    }
}

function startClips(game, clip) {
    const { collectable } = clip.vars;
    if(clip === game.puffle.clip || isGateParked(game, clip)) {
        return;
    }

    if(collectable != null) {
        startCollectable(game, collectable);
        return;
    }

    clip.play();
    for(const child of clip.childClips) {
        startClips(game, child);
    }
}

function startCollectable(game, { kind, clip }) {
    if(kind === "key") {
        clip.play();
        return;
    }

    if(clip.currentFrame !== 1) {
        return;
    }

    if(kind === "hard") {
        startClips(game, clip.getPart("hardPuffleOIdle"));
        return;
    }

    clip.getPart("puffleOIdle")?.play();
}

function isGateParked({ currentLevel }, clip) {
    return currentLevel != null && clip === currentLevel.gate && (clip.currentFrame === 1 || clip.currentFrame === clip.totalFrames);
}
