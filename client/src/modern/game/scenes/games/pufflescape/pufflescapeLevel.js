import { disableHudButton, enableHudButton } from "./pufflescapeButtons.js";
import { updateCollectable } from "./pufflescapeCollect.js";
import { CUSTOM_LEVELS } from "./pufflescapeCustomLevels.js";
import { cancelDrag } from "./pufflescapeDrag.js";
import { createRaceStart, playIntroMusic, playMusic, setMusicVolume } from "./pufflescapeEffects.js";
import { newEmptyClip, newLevelRoot, addLibrary, ASSET_KEY, ASSET_PATH, config, libraries } from "./pufflescapeHelper.js";
import { getTime, addForceArrow, clearHud } from "./pufflescapeHud.js";
import { buildLevel } from "./pufflescapeLevelBuilder.js";
import { hideLevelSelect } from "./pufflescapeLevelSelect.js";
import { pausePhysics, resumeGame, closePauseScreen, setupLevelSelectButton, setupReloadButton } from "./pufflescapePauseScreen.js";
import { resetPuffle, changePuffleScale, PUFFLE_SCALE } from "./pufflescapePuffle.js";
import { hideWinScreen, setupProgressBar, setupWinPanel, setupFinalPanel } from "./pufflescapeWinScreen.js";

const SCREENSHOT_KEY = "pufflescape_screenshot";
const WAIT_DELAY = 16;

export const CLIP_SETUPS = {
    "ui.ReloadButton": setupReloadButton,
    "ui.LevelSelectButton": setupLevelSelectButton,
    "ui.ResumeButton": (clip) => clip.stop(),
    "art.StaticOBunch": (clip) => clip.stop(),
    "ui.ProgressBar": setupProgressBar,
    "ui.WinUI": setupWinPanel,
    "ui.WinUIFinal": setupFinalPanel
};

function createLevel(game, levelInfo) {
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

function startLevel(game, level) {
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

export function loadLevel(game, name) {
    takeScreenshot(game);
    hideLevelSelect(game);
    game.sim.levelEnding = game.currentLevel != null;
    game.loadingLevel = name;
    waitForLastLevel(game, name);
}

export function reloadLevel(game) {
    loadLevel(game, game.currentLevel.name);
}

export function getNextLevel(game) {
    const laterLevels = config.levels.slice(config.levels.indexOf(game.currentLevelInfo) + 1);

    return laterLevels.find((levelInfo) => !levelInfo.Name.includes("Challenge"));
}

export function startNextLevel(game) {
    const nextLevel = getNextLevel(game);
    if(nextLevel != null) {
        loadLevel(game, nextLevel.Name);
    }
}

function waitForLastLevel(game, name) {
    if(game.sim.levelEnding) {
        game.scene.time.delayedCall(WAIT_DELAY, () => waitForLastLevel(game, name));
        return;
    }

    fetchLevel(game, name);
}

function fetchLevel(game, name) {
    if(libraries[name] != null) {
        showLevel(game, name);
        return;
    }

    const { load, cache } = game.scene;
    const dataKey = `${ASSET_KEY}data_${name}`;
    load.json(dataKey, `${ASSET_PATH}/data/${name}.json`);
    load.multiatlas(ASSET_KEY + name, `${ASSET_PATH}/atlas/${name}.json`, `${ASSET_PATH}/atlas/`);
    load.on("progress", (progress) => game.screenshot?.cover.setFillStyle(0x000000, Math.min(1, progress)));
    load.once("complete", () => {
        load.off("progress");
        addLibrary(name, cache.json.get(dataKey));
        showLevel(game, name);
    });
    load.start();
}

function showLevel(game, name) {
    if(game.loadingLevel !== name) {
        return;
    }

    const levelInfo = config.levels.find((info) => info.Name === name);
    game.loadingLevel = null;
    game.currentLevelInfo = levelInfo;
    changePuffleScale(game.puffle, Number(levelInfo.PuffleScale ?? PUFFLE_SCALE));

    const level = createLevel(game, levelInfo);
    CUSTOM_LEVELS[name.replace("Challenge", "")]?.(game, level);
    game.currentLevel = level;
    game.main.attachClip(level.clip, 0);
    startLevel(game, level);
    level.startTime = getTime(game);
    level.lastUpdateTime = level.startTime;
    removeScreenshot(game);
    if(game.ui.levelIcons[name].score.normalCollectables > 0) {
        enableHudButton(game);
    }
}

function takeScreenshot(game) {
    const { scene } = game;
    removeScreenshot(game);
    const cover = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0);
    cover.setOrigin(0, 0);
    game.screenshot = { cover: cover, image: null };
    scene.game.renderer.snapshot((image) => {
        if(game.screenshot != null) {
            showScreenshot(scene, game.screenshot, image);
        }
    });
}

function showScreenshot(scene, screenshot, image) {
    if(scene.textures.exists(SCREENSHOT_KEY)) {
        scene.textures.remove(SCREENSHOT_KEY);
    }

    scene.textures.addImage(SCREENSHOT_KEY, image);
    screenshot.image = scene.add.image(0, 0, SCREENSHOT_KEY);
    screenshot.image.setOrigin(0, 0);
    screenshot.cover.setDepth(1);
}

function removeScreenshot(game) {
    game.screenshot?.cover.destroy();
    game.screenshot?.image?.destroy();
    game.screenshot = null;
}
