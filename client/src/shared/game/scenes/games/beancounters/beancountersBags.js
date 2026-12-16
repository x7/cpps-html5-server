import uiData from "../../../gamedata/games/beancounters/ui.json";
import { addArt, addText, playSound } from "./beancountersHelper.js";
import { isRoundOver, updateHud } from "./beancountersHud.js";
import { HOLD_FRAME_LIMIT, updatePenguin } from "./beancountersPenguin.js";

const BAGS_PER_STACK = 25;
const STACK_FRAMES = 61;
const CANDY_STACK_X = 90;
const CANDY_STACK_Y = 690;
const CANDY_BAG_HEIGHT = 30;

const { styles } = uiData;

export function throwBag(scene) {
    const game = scene.gameState;
    if(!scene.playing || isRoundOver(scene) || game.tryAgainFrame > 0 || game.pengFrame < 2 || game.pengFrame > HOLD_FRAME_LIMIT) {
        return;
    }

    const isAtPlatform = game.pengX <= 460;
    const isAtTruck = game.mode === 2 && game.pengX > 800 && game.pengX <= 1140;
    if(!isAtPlatform && !isAtTruck) {
        return;
    }

    game.pengFrame--;
    playSound(scene, "sound_beanbagPlace", 0.25);

    const color = game.heldColors.pop();
    if(isAtPlatform) {
        stackBag(scene, color);
    }

    if(isAtTruck) {
        returnBag(scene, color);
    }

    updateHud(scene);
    updatePenguin(scene);
}

function addRightBag(game) {
    game.score += Math.ceil(game.levelConfig.points.stacked);
    game.rightStacked++;
    game.truckUnloaded ||= game.rightStacked === game.levelConfig.bagsToUnload;
}

function stackBag(scene, color) {
    const game = scene.gameState;
    if(game.mode === 1) {
        game.stackFrame = Math.min(STACK_FRAMES, game.stackFrame + 1);
        scene.stackSprite.visible = true;
        scene.stackSprite.setFrame(`beancounters/stack_${game.stackFrame}`);
        addRightBag(game);
        return;
    }

    const x = CANDY_STACK_X + game.stackX;
    const y = CANDY_STACK_Y - game.stackY * CANDY_BAG_HEIGHT;
    const colorBag = addArt(scene, scene.stackLayer, "stack_bag_color", x, y);
    const baseBag = addArt(scene, scene.stackLayer, "stack_bag_base", x, y);
    colorBag.setTint(color);
    game.stackBags.push(colorBag, baseBag);

    if(game.targetColors.includes(color)) {
        addRightBag(game);
        game.stackY++;
        if(game.rightStacked % BAGS_PER_STACK === 0) {
            game.stackX += 40;
            game.stackY = 0;
        }

        return;
    }

    const penalty = Math.ceil(game.levelConfig.points.wrongStacked * (1 + Math.floor(game.wrongStacked / 3)));
    game.score = Math.max(0, game.score + penalty);
    game.wrongStacked++;

    const penaltyText = addText(scene, scene.gameGroup, x + 30, y - 20, String(penalty), styles.penalty);
    fadeAway(scene, [penaltyText], 200);
    fadeAway(scene, [colorBag, baseBag], 0);
}

function fadeAway(scene, sprites, rise) {
    scene.tweens.add({
        targets: sprites,
        y: `-=${rise}`,
        alpha: 0,
        duration: 2000,
        ease: "Cubic.easeOut",
        onComplete: () => sprites.forEach((sprite) => sprite.destroy())
    });
}

function returnBag(scene, color) {
    const game = scene.gameState;
    if(!game.targetColors.includes(color)) {
        game.score += Math.ceil(game.levelConfig.points.wrongReturned);
    }

    game.returnFrame = 1;
    scene.returnBagSprite.setTint(color);
}

export function clearCandyStack(scene) {
    scene.gameState.stackBags.forEach((bag) => bag.destroy());
    scene.gameState.stackBags = [];
    scene.gameState.stackFrame = 1;
}

export function updateReturnBag(scene) {
    const game = scene.gameState;
    if(game.returnFrame === 0) {
        return;
    }

    const { path } = scene.flights.backIntoTruck;
    const { x, y } = path[game.returnFrame - 1];
    scene.returnBagSprite.setPosition(x, y);
    game.returnFrame = (game.returnFrame + 1) % (path.length + 1);
    scene.returnBagSprite.visible = game.returnFrame > 0;
}
