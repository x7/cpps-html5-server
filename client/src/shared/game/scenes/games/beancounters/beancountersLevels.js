import colorData from "../../../gamedata/games/beancounters/colors.json";
import levelData from "../../../gamedata/games/beancounters/levels.json";
import { clearCandyStack } from "./beancountersBags.js";
import { updateHud } from "./beancountersHud.js";
import { clearItems } from "./beancountersItems.js";
import { showGroups } from "./beancountersMenus.js";
import { updatePenguin } from "./beancountersPenguin.js";

const DIFFICULTIES = ["hard", "expert", "extreme"];
const wheelNames = Object.keys(colorData.wheel);

export function loadLevel(scene) {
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

function getTargetColors(colorSet) {
    if(colorSet === "monochrome") {
        return [toTint(wheelNames[Math.ceil(Math.random() * 11)])];
    }

    const colors = colorData.sets[colorSet];
    const isGrouped = colorSet === "complementary" || colorSet === "analogous";

    return (isGrouped ? colors[Math.ceil(Math.random() * 5)] : colors).map(toTint);
}

function setupColors(scene, colorSet) {
    const game = scene.gameState;
    const wheelColors = wheelNames.map(toTint);
    game.targetColors = getTargetColors(colorSet);
    game.otherColors = [];
    wheelColors.forEach((color, index) => {
        scene.colorSignSections[index].visible = game.targetColors.includes(color);
    });

    const unusedColors = wheelColors.filter((color) => !game.targetColors.includes(color));
    while(game.otherColors.length < game.targetColors.length && unusedColors.length > 0) {
        const index = Math.floor(Math.random() * unusedColors.length);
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

export function nextLevel(scene) {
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

export function startGame(scene, mode, difficulty) {
    clearItems(scene);
    clearCandyStack(scene);

    const isCandy = mode === 2;
    scene.gameState = { ...structuredClone(levelData.startState), mode: mode, difficulty: difficulty, prefix: isCandy ? "candy_" : "" };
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
