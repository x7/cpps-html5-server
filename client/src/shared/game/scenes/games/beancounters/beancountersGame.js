import uiData from "../../../gamedata/games/beancounters/ui.json";
import { updateReturnBag } from "./beancountersBags.js";
import { playSound } from "./beancountersHelper.js";
import { isRoundOver, updateTryAgain } from "./beancountersHud.js";
import { smoothItems, spawnItems, updateEffects, updateItems } from "./beancountersItems.js";
import { nextLevel } from "./beancountersLevels.js";
import { GROUNDED, HOLD_FRAME_LIMIT, knockOut, movePenguin, updatePenguin, updateShield } from "./beancountersPenguin.js";

const TICK_DURATION = 1000 / 24;
const LAST_LEVEL = 5;
const TRUCK_LEFT_FRAME = 44;
const TRUCK_RETURNS_FRAME = 56;
const TRUCK_BACK_FRAME = 97;
const TRUCK_DRIVE_DISTANCE = 450;

export const TRUCK_X = 1350;

const { text: gameText } = uiData;

export function updateGame(scene, delta) {
    if(!scene.playing) {
        return;
    }

    const game = scene.gameState;
    updateShield(scene, delta);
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
        if(game.level === LAST_LEVEL) {
            scene.youWinGroup.visible = true;
            game.airborne = GROUNDED;
            return true;
        }

        game.levelUpFrame = 1;
        game.truckFrame = 2;
        scene.levelUpText.setText(gameText.truckUnloaded);
        scene.levelUpText.visible = true;
        playSound(scene, "sound_truck", 1);
    }

    if(game.levelUpFrame === 0) {
        return false;
    }

    game.airborne = GROUNDED;
    game.levelUpFrame++;
    if(game.levelUpFrame === 63) {
        scene.levelUpText.setText(gameText.nextTruck);
    }

    if(game.levelUpFrame >= 89) {
        game.levelUpFrame = 0;
        scene.levelUpText.visible = false;
        nextLevel(scene);
    }

    return false;
}

function getTruckOffset(frame) {
    if(frame <= TRUCK_LEFT_FRAME) {
        return frame / TRUCK_LEFT_FRAME * TRUCK_DRIVE_DISTANCE;
    }

    if(frame < TRUCK_RETURNS_FRAME) {
        return TRUCK_DRIVE_DISTANCE;
    }

    return (TRUCK_BACK_FRAME - frame) / (TRUCK_BACK_FRAME - TRUCK_RETURNS_FRAME) * TRUCK_DRIVE_DISTANCE;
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
