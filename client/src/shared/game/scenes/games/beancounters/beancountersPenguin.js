import Phaser from "phaser";
import heldBags from "../../../gamedata/games/beancounters/heldBags.json";
import { playSound, setFrameAt } from "./beancountersHelper.js";
import { isRoundOver, loseLife } from "./beancountersHud.js";

export const PENGUIN_START_X = 783;
export const PENGUIN_Y = 691;
export const HOLD_FRAME_LIMIT = 6;
export const GROUNDED = 1000;
const SHIELD_SECONDS = 15;
const SHIELD_WARNING_SECONDS = 5;
const CRY_FRAMES = { 5: 6, 6: 4 };

function setShieldTint({ player }, isTinted) {
    if(isTinted) {
        player.setTint(0x99ffff);
        return;
    }

    player.clearTint();
}

export function updatePenguin(scene) {
    const game = scene.gameState;
    const cryFrames = CRY_FRAMES[game.pengFrame];
    const frame = `${game.prefix}peng_${game.pengFrame}`;
    setFrameAt(scene.player, cryFrames == null ? frame : `${frame}_${game.cryTick % cryFrames + 1}`, game.pengX, PENGUIN_Y);
    if(game.mode === 1) {
        return;
    }

    setShieldTint(scene, game.shieldActive);

    const offsets = heldBags[game.pengFrame] ?? [];
    scene.heldBags.forEach((heldBag, index) => {
        heldBag.visible = index < offsets.length && index < game.heldColors.length;
        if(heldBag.visible) {
            setFrameAt(heldBag, "candy_held_bag", game.pengX + offsets[index].x, PENGUIN_Y + offsets[index].y);
            heldBag.setTint(game.heldColors[index]);
        }
    });
}

export function updateShield(scene, delta) {
    const game = scene.gameState;
    if(!game.shieldActive) {
        return;
    }

    game.shieldTime += delta / 1000;
    const timeLeft = SHIELD_SECONDS - Math.ceil(game.shieldTime);
    if(timeLeft <= 0 || game.tryAgainFrame > 0 || game.levelUpFrame > 0) {
        game.shieldActive = false;
        updatePenguin(scene);
        return;
    }

    if(timeLeft <= SHIELD_WARNING_SECONDS) {
        setShieldTint(scene, game.shieldTime % 1 < 0.5);
    }
}

export function movePenguin(scene) {
    const game = scene.gameState;
    const x = Phaser.Math.Clamp(scene.input.activePointer.x, 380, 1110);
    if(game.pengFrame > HOLD_FRAME_LIMIT || isRoundOver(scene) || x === game.pengX) {
        return;
    }

    game.pengX = x;
    updatePenguin(scene);
}

export function knockOut(scene) {
    const game = scene.gameState;
    if(game.lostLife || scene.gameOverText.visible) {
        return false;
    }

    if(game.pengFrame === 7) {
        playSound(scene, "sound_toonhit", 1);
    }

    game.lostLife = true;
    game.airborne = GROUNDED;
    loseLife(scene);

    return scene.gameOverText.visible;
}
