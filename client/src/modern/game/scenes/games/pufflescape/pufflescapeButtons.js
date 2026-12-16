import { endGame } from "./pufflescapeGame.js";
import { hideHud, showHud } from "./pufflescapeHud.js";
import { makeButton, newPart } from "./pufflescapeHelper.js";
import { hidePauseScreen, showPauseScreen } from "./pufflescapePauseScreen.js";

const DISABLED_ALPHA = 0.25;

export function createButtons(game) {
    const gameFrame = newPart(game, "ui.GameFrame");
    makeButton(gameFrame.getPart("closeButton"), () => endGame(game));

    const pauseButton = newPart(game, "ui.PauseButton");
    pauseButton.x = 33;
    pauseButton.y = 28;
    makeButton(pauseButton, () => togglePause(game));

    const hudClip = newPart(game, "ui.HUDButton");
    hudClip.x = 80;
    hudClip.y = 30;
    hudClip.mouseChildren = false;
    hudClip.stop();
    const hudButton = { clip: hudClip, art: hudClip.getPart("art"), wasClicked: false };
    disableHudButton(hudButton);

    return { gameFrame: gameFrame, pauseButton: pauseButton, hudButton: hudButton };
}

function togglePause(game) {
    if(game.ui.pauseScreen.shown) {
        hidePauseScreen(game);
        return;
    }

    showPauseScreen(game);
}

export function raiseGameFrame(game) {
    game.main.attachClip(game.ui.gameFrame);
}

function toggleHud(game) {
    if(game.hud.clip.visible) {
        hideHud(game);
        return;
    }

    showHud(game);
    const { hudButton } = game.ui;
    hudButton.wasClicked = true;
    hudButton.art.gotoAndStop(1);
}

export function resumeHudButton({ ui: { hudButton } }) {
    if(!hudButton.wasClicked && hudButton.clip.alpha === 1) {
        hudButton.art.play();
    }
}

export function enableHudButton(game) {
    const { hudButton } = game.ui;
    hudButton.art.gotoAndPlay(1);
    if(hudButton.wasClicked) {
        hudButton.art.stop();
    }

    hudButton.clip.alpha = 1;
    if(hudButton.clip.buttonMode) {
        return;
    }

    hudButton.clip.buttonMode = true;
    hudButton.clip.on("click", () => toggleHud(game));
    hudButton.clip.visible = true;
}

export function disableHudButton(hudButton) {
    hudButton.wasClicked = false;
    hudButton.art.gotoAndStop(1);
    hudButton.clip.buttonMode = false;
    hudButton.clip.off("click");
    hudButton.clip.alpha = DISABLED_ALPHA;
    hudButton.clip.visible = true;
}
