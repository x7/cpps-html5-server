import uiData from "../../../gamedata/games/beancounters/ui.json";
import { continueLevel } from "./beancountersLevels.js";

const { text: gameText } = uiData;

export function updateHud(scene) {
    const game = scene.gameState;
    scene.livesValue.setText(String(game.lives));
    scene.truckValue.setText(String(game.level));
    scene.scoreValue.setText(String(Math.floor(game.score)));
    scene.bagDropsValue.setText(String(game.bagDropsLeft));
}

export function isRoundOver(scene) {
    return scene.gameState.levelUpFrame > 0 || scene.youWinGroup.visible || scene.gameOverText.visible;
}

function showGameOver(scene) {
    if(scene.gameOverText.visible) {
        return;
    }

    scene.gameState.lives = 0;
    scene.gameState.tryAgainFrame = 0;
    scene.tryAgainText.visible = false;
    scene.gameOverText.visible = true;
    updateHud(scene);

    scene.time.delayedCall(3000, () => {
        scene.sendGameOver(scene.gameState.score);
    });
}

function setCountdownText(scene, text) {
    scene.tryAgainText.setText(text);
    scene.tryAgainText.setScale(1);
    scene.tryAgainText.setAlpha(1);
}

function showTryAgain(scene) {
    scene.gameState.tryAgainFrame = 1;
    setCountdownText(scene, gameText.tryAgain);
    scene.tryAgainText.visible = true;
}

export function loseLife(scene) {
    scene.gameState.lives--;
    updateHud(scene);
    if(scene.gameState.lives <= 0) {
        showGameOver(scene);
        return;
    }

    showTryAgain(scene);
}

export function updateTryAgain(scene) {
    const game = scene.gameState;
    if(game.tryAgainFrame === 0) {
        return;
    }

    game.tryAgainFrame++;
    const frame = game.tryAgainFrame;
    if(frame >= 93) {
        game.tryAgainFrame = 0;
        scene.tryAgainText.visible = false;
        continueLevel(scene);
        return;
    }

    if(frame < 21) {
        return;
    }

    const step = (frame - 21) % 24;
    if(step === 0) {
        setCountdownText(scene, String(3 - (frame - 21) / 24));
        return;
    }

    const progress = step / 24;
    scene.tryAgainText.setScale(1 + progress * 0.4);
    scene.tryAgainText.setAlpha(Math.min(1, 1 - (progress - 0.8) * 5));
}
