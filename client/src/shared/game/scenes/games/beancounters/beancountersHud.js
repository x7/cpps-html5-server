import uiData from "../../../gamedata/games/beancounters/ui.json";
import { continueLevel, startGame } from "./beancountersGame.js";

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

export function showGroups(scene, groups) {
    const allGroups = [scene.titleGroup, scene.normGroup, scene.normInstGroup, scene.advGroup, scene.advInstGroup, scene.gameGroup];
    for(const group of allGroups) {
        group.visible = groups.includes(group);
    }
}

export function showMenu(scene, menu) {
    const menus = {
        title: scene.normGroup,
        instructions: scene.normInstGroup,
        advanced: scene.advGroup,
        advancedInstructions: scene.advInstGroup
    };

    showGroups(scene, [scene.titleGroup, menus[menu]]);
}

export function showAdvPage(scene, difficulty, page) {
    scene.difficulty = difficulty;
    scene.advPage = page;
    showMenu(scene, "advancedInstructions");
    scene.advPages.forEach((advPage, index) => {
        advPage.visible = index === page;
    });

    scene.advNextLabel.setText(page === 0 ? gameText.next : gameText.start);
}

export function nextAdvPage(scene) {
    if(scene.advPage === 0) {
        showAdvPage(scene, scene.difficulty, scene.difficulty);
        return;
    }

    startGame(scene, 2, scene.difficulty);
}

export function backAdvPage(scene) {
    if(scene.advPage === 0) {
        showMenu(scene, "advanced");
        return;
    }

    showAdvPage(scene, scene.difficulty, 0);
}
