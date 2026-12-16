import { disableHudButton } from "./pufflescapeButtons.js";
import { getTime } from "./pufflescapeClock.js";
import { updateCollectable } from "./pufflescapeCollect.js";
import { cancelDrag } from "./pufflescapeDrag.js";
import { createRaceStart } from "./pufflescapeEffects.js";
import { addForceArrow, clearHud } from "./pufflescapeHud.js";
import { buildLevel } from "./pufflescapeLevelBuilder.js";
import { newEmptyClip, newLevelRoot } from "./pufflescapeParts.js";
import { pausePhysics, resumeGame } from "./pufflescapePause.js";
import { closePauseScreen } from "./pufflescapePauseScreen.js";
import { resetPuffle } from "./pufflescapePuffle.js";
import { playIntroMusic, playMusic, setMusicVolume } from "./pufflescapeSounds.js";
import { hideWinScreen } from "./pufflescapeWinScreen.js";

export function createLevel(game, levelInfo) {
    const name = levelInfo.Name;
    const art = newLevelRoot(game, name);
    const level = {
        name: name,
        art: art,
        isChallenge: name.includes("Challenge"),
        exitsLeft: levelInfo.ExitToLeft === "true",
        clip: newEmptyClip(game),
        background: art.getPart("background"),
        foreground: art.getPart("foreground"),
        collectableLayer: newEmptyClip(game),
        gate: null,
        gateBody: null,
        bodies: {},
        joints: {},
        skins: {},
        timedCollectables: [],
        totalCollectables: 0,
        collectedCount: 0,
        collectedHardCount: 0,
        hasKey: false,
        isKeyCollected: false,
        hasHints: true,
        startTime: 0,
        lastUpdateTime: 0,
        onUpdate: null
    };
    level.clip.attachClip(level.background);
    level.clip.attachClip(game.puffle.clip);
    level.foreground.mouseEnabled = false;
    level.foreground.mouseChildren = false;
    addForceArrow(game, game.puffle.body);
    buildLevel(game, level);
    level.clip.attachClip(level.foreground);
    level.gate?.stop();
    level.gate?.addFrameScript(140, () => level.gate.stop());
    resetPuffle(game, art.getPart("spawn"));

    return level;
}

export function startLevel(game, level) {
    if(level.isChallenge) {
        startRace(game);
    }

    if(!level.isChallenge) {
        resumeGame(game);
        playIntroMusic(game);
        setMusicVolume(game, 1);
    }

    level.background.getPart("exit")?.gotoAndStop(1);
}

function startRace(game) {
    createRaceStart(game, () => {
        if(!game.ui.pauseScreen.shown) {
            resumeGame(game);
        }
    });
    pausePhysics(game);
    playMusic(game, "FastGameplayLoop", true);
}

export function updateLevel(game, level) {
    const now = getTime(game);
    for(const collectable of level.timedCollectables) {
        updateCollectable(game, collectable, now - level.lastUpdateTime);
    }

    level.lastUpdateTime = now;
    level.onUpdate?.();
}

export function endLevel(game) {
    const { currentLevel, sim, ui } = game;
    clearHud(game);
    disableHudButton(ui.hudButton);
    cancelDrag(game);
    sim.sensorContacts = [];
    clearWorld(game);
    sim.levelEnding = false;
    currentLevel.clip.visible = false;
    currentLevel.clip.detach();
    game.currentLevel = null;
    if(ui.pauseScreen.shown) {
        closePauseScreen(game);
    }

    if(ui.winScreen.shown) {
        hideWinScreen(game);
    }
}

function clearWorld({ sim, puffle }) {
    const { world } = sim;
    for(let body = world.GetBodyList(); body != null; body = body.GetNext()) {
        if(body !== puffle.body) {
            world.DestroyBody(body);
        }
    }

    for(let joint = world.GetJointList(); joint != null; joint = joint.GetNext()) {
        world.DestroyJoint(joint);
    }

    if(sim.buoyancy != null) {
        world.DestroyController(sim.buoyancy);
        sim.buoyancy = null;
    }
}
