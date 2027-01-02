import colorData from "../../../gamedata/games/beancounters/colors.json";
import levelData from "../../../gamedata/games/beancounters/levels.json";
import { updateReturnBag, clearCandyStack, playSound } from "./beancountersHelper.js";
import { isRoundOver, updateTryAgain, updateHud, showGroups } from "./beancountersHud.js";
import { smoothItems, spawnItems, updateEffects, updateItems, clearItems } from "./beancountersItems.js";
import { GROUNDED, HOLD_FRAME_LIMIT, knockOut, movePenguin, updatePenguin, updateShield } from "./beancountersPenguin.js";
import { recordEvent, recordStep } from "../../../minigames/gameRecorder.js";
import { createSeededRandom, pickSeed } from "../../../minigames/seededRandom.js";

const TICK_DURATION = 1000 / 24;
const TRUCK_RETURNS_FRAME = 56;
const TRUCK_BACK_FRAME = 97;

export const TRUCK_X = 1350;

const DIFFICULTIES = ["hard", "expert", "extreme"];
const wheelNames = Object.keys(colorData.wheel);

export function updateGame(scene, delta) {
    if(!scene.playing) {
        return;
    }

    const game = scene.gameState;
    movePenguin(scene);

    game.unplayedTime += delta;
    while(game.unplayedTime >= TICK_DURATION) {
        game.unplayedTime -= TICK_DURATION;
        updateTick(scene);
    }

    smoothItems(scene, game.unplayedTime / TICK_DURATION);
}

function updateTick(scene) {
    const game = scene.gameState;
    recordStep(game.pengX);
    updateShield(scene);
    if(game.pengFrame === 5 || game.pengFrame === 6) {
        game.cryTick++;
        updatePenguin(scene);
    }

    if(game.pengFrame > HOLD_FRAME_LIMIT && knockOut(scene)) {
        return;
    }

    updateTryAgain(scene);
    if(updateLevelUp(scene)) {
        return;
    }

    updateTruck(scene);
    updateReturnBag(scene);
    updateEffects(scene);

    if(game.matchColorsFrame > 0) {
        game.matchColorsFrame = (game.matchColorsFrame + 1) % 59;
        scene.matchColorsText.visible = game.matchColorsFrame > 0;
    }

    if(!isRoundOver(scene)) {
        spawnItems(scene);
    }

    updateItems(scene);
}

function updateLevelUp(scene) {
    const game = scene.gameState;
    if(game.truckUnloaded && game.levelUpFrame === 0 && !scene.youWinGroup.visible) {
        game.truckUnloaded = false;
        if(game.level === 5) {
            scene.youWinGroup.visible = true;
            game.airborne = GROUNDED;

            return true;
        }

        game.levelUpFrame = 1;
        game.truckFrame = 2;
        scene.levelUpText.setText("TRUCK UNLOADED!!");
        scene.levelUpText.visible = true;
        playSound(scene, "sound_truck", 1);
    }

    if(game.levelUpFrame === 0) {
        return false;
    }

    game.airborne = GROUNDED;
    game.levelUpFrame++;
    if(game.levelUpFrame === 63) {
        scene.levelUpText.setText("NEXT TRUCK!!");
    }

    if(game.levelUpFrame >= 89) {
        game.levelUpFrame = 0;
        scene.levelUpText.visible = false;
        nextLevel(scene);
    }

    return false;
}

function getTruckOffset(frame) {
    if(frame <= 44) {
        return frame / 44 * 450;
    }

    if(frame < TRUCK_RETURNS_FRAME) {
        return 450;
    }

    return (TRUCK_BACK_FRAME - frame) / (TRUCK_BACK_FRAME - TRUCK_RETURNS_FRAME) * 450;
}

function updateTruck(scene) {
    const game = scene.gameState;
    if(game.truckFrame === 0) {
        return;
    }

    if(game.truckFrame === TRUCK_RETURNS_FRAME) {
        playSound(scene, "sound_truckReverse", 1);
    }

    scene.truck.x = TRUCK_X + getTruckOffset(game.truckFrame);
    game.truckFrame = (game.truckFrame + 1) % (TRUCK_BACK_FRAME + 1);
}

function loadLevel(scene) {
    const game = scene.gameState;
    updateHud(scene);
    updatePenguin(scene);

    if(game.mode === 1) {
        game.levelConfig = levelData.normal[game.level - 1];
        return;
    }

    game.levelConfig = levelData[DIFFICULTIES[game.difficulty - 1]][game.level - 1];
    game.shieldMax = game.levelConfig.shields;
    setupColors(scene, game.levelConfig.colors);
}

function toTint(name) {
    return parseInt(colorData.wheel[name].slice(1), 16);
}

function getTargetColors(colorSet, random) {
    if(colorSet === "monochrome") {
        return [toTint(wheelNames[Math.ceil(random() * 11)])];
    }

    const colors = colorData.sets[colorSet];
    const isGrouped = colorSet === "complementary" || colorSet === "analogous";

    return (isGrouped ? colors[Math.ceil(random() * 5)] : colors).map(toTint);
}

function setupColors(scene, colorSet) {
    const game = scene.gameState;
    const wheelColors = wheelNames.map(toTint);
    game.targetColors = getTargetColors(colorSet, game.random);
    game.otherColors = [];
    wheelColors.forEach((color, index) => {
        scene.colorSignSections[index].visible = game.targetColors.includes(color);
    });

    const unusedColors = wheelColors.filter((color) => !game.targetColors.includes(color));
    while(game.otherColors.length < game.targetColors.length && unusedColors.length > 0) {
        const index = Math.floor(game.random() * unusedColors.length);
        game.otherColors.push(...unusedColors.splice(index, 1));
    }

    game.matchColorsFrame = 2;
    scene.matchColorsText.visible = true;
}

function restartRound(scene) {
    Object.assign(scene.gameState, { spawnCount: 1, airborne: 0, hazardsOut: {} });
    clearItems(scene);
}

export function continueLevel(scene) {
    const game = scene.gameState;
    game.pengFrame = 1;
    game.heldColors = [];
    game.lostLife = false;
    restartRound(scene);
    updateHud(scene);
    updatePenguin(scene);
}

function nextLevel(scene) {
    const game = scene.gameState;
    if(game.bagActivity > 1) {
        game.bagActivity -= 3;
    }

    if(game.difficulty === 1 ? game.level > 2 : game.level !== 2) {
        game.maxAirborne++;
    }

    game.level++;
    game.fishMax += 4;
    game.maxBagDrops += 10;
    Object.assign(game, {
        rightStacked: 0,
        wrongStacked: 0,
        oneUpReady: true,
        shieldReady: true,
        shieldCount: 0,
        fishCount: 0,
        bagDropsLeft: game.maxBagDrops,
        truckUnloaded: false
    });
    scene.stackSprite.visible = false;
    clearCandyStack(scene);
    restartRound(scene);
    loadLevel(scene);
}

export function newGameState() {
    return {
        level: 1,
        score: 0,
        lives: 3,
        heldColors: [],
        rightStacked: 0,
        wrongStacked: 0,
        stackX: 0,
        stackY: 0,
        bagDropsLeft: 10,
        maxBagDrops: 10,
        bagActivity: 10,
        maxAirborne: 1,
        airborne: 0,
        spawnCount: 1,
        oneUpReady: true,
        shieldReady: true,
        shieldCount: 0,
        shieldMax: 0,
        shieldActive: false,
        shieldTicks: 0,
        fishCount: 0,
        fishMax: 2,
        hazardsOut: {},
        lostLife: false,
        truckUnloaded: false,
        unplayedTime: 0,
        levelUpFrame: 0,
        tryAgainFrame: 0,
        matchColorsFrame: 0,
        truckFrame: 0,

        returnFrame: 0,
        pengFrame: 1,
        cryTick: 0,
        pengX: 783,
        stackFrame: 1,
        effects: {},
        targetColors: [],
        otherColors: [],
        items: [],
        stackBags: []
    };
}

export function startGame(scene, mode, difficulty) {
    clearItems(scene);
    clearCandyStack(scene);

    const isCandy = mode === 2;
    const seed = pickSeed();
    recordEvent("start", mode, difficulty, seed);
    scene.gameState = { ...newGameState(), random: createSeededRandom(seed), mode: mode, difficulty: difficulty, prefix: isCandy ? "candy_" : "" };
    scene.playing = true;
    scene.player = isCandy ? scene.candyPengSprite : scene.pengSprite;
    scene.truck = isCandy ? scene.candyTruckSprite : scene.truckSprite;
    showGroups(scene, [scene.gameGroup]);

    const hidden = [scene.pengSprite, scene.candyPengSprite, scene.truckSprite, scene.candyTruckSprite, scene.stackSprite, scene.returnBagSprite, scene.levelUpText, scene.tryAgainText, scene.matchColorsText, scene.gameOverText, scene.youWinGroup, ...Object.values(scene.effectSprites)];
    hidden.forEach((sprite) => {
        sprite.visible = false;
    });

    scene.player.visible = true;
    scene.truck.visible = true;
    scene.colorSignGroup.visible = isCandy;
    scene.bagDropsValue.parentContainer.visible = isCandy && difficulty === 3;
    loadLevel(scene);
}
