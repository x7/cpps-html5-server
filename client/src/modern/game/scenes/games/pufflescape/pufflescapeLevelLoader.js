import { getTime } from "./pufflescapeClock.js";
import { enableHudButton } from "./pufflescapeButtons.js";
import { CUSTOM_LEVELS } from "./pufflescapeCustomLevels.js";
import { addLibrary, ASSET_KEY, ASSET_PATH, config, libraries } from "./pufflescapeData.js";
import { createLevel, startLevel } from "./pufflescapeLevel.js";
import { hideLevelSelect } from "./pufflescapeLevelSelect.js";
import { changePuffleScale, PUFFLE_SCALE } from "./pufflescapePuffle.js";

const SCREENSHOT_KEY = "pufflescape_screenshot";
const WAIT_DELAY = 16;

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
