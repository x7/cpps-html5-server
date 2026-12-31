import { createBoard, doneStage, updateBoard, updateResiduals } from "./bitsandboltsBoard.js";
import { showGameOver } from "./bitsandboltsGame.js";
import { addTimer, attachClip, child, isMusicMuted, playEffect, setMuted, startMusic, watchClip } from "./bitsandboltsHelper.js";
import { createMachines, pauseMachines, pullLever, resumeMachines, setBotType, updateEarl, updateOutfeed } from "./bitsandboltsMachine.js";
import { updatePuffles } from "./bitsandboltsPuffle.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { trackEarned } from "../../../../../shared/game/minigames/gameTracker.js";

export const SPACE_KEY = 32;
const GAME_OVER_DELAY = 1500;
const CONTINUE_STAGE = 6;

export function startPlay(game, holder) {
    game.play = {
        holder: holder,
        stageN: 1,
        unpaused: false,
        betweenLevels: false,
        canPause: false,
        playerScore: 0,
        ptsSinceTally: 0,
        gameOverTimer: 0,
        pauseTime: 0,
        pausePage: null,
        message: null
    };
    createMachines(game, holder);
    createBoard(game, holder);
    game.play.hud = attachClip(holder, "interfaces");
    showSign(game);
    if(!isMusicMuted(game)) {
        startMusic(game, "music");
    }

    pullLever(game);
    addTimer(game, 500, () => resumeStartup(game));
}

function getHud(game, path) {
    return child(game.play.hud, path);
}

function setLevelText(game) {
    getHud(game, "level_txt").setText(game.play.stageN);
}

function resumeStartup(game) {
    const { play } = game;
    doneStage(game, play.stageN);
    play.unpaused = true;
    game.board.simonCheckAllowed = true;
    setLevelText(game);
    playEffect(game, "sound3");
    transition(game);
    play.canPause = true;
}

export function updatePlay(game) {
    const { play, board } = game;
    if(play.gameOverTimer > 0 && play.gameOverTimer < game.time) {
        showGameOver(game);
        return;
    }

    updateOutfeed(game);
    updateEarl(game);
    if(play.ptsSinceTally > 0) {
        play.ptsSinceTally--;
        board.playerScore++;
        trackEarned("bolt", 1);
        getHud(game, "score").setText(board.playerScore);
    }

    if(play.unpaused) {
        updateBoard(game);
    }

    updateResiduals(game);
    updatePuffles(game);
}

export function pressPlayKey(game, keyCode) {
    if(game.play?.canPause && keyCode === SPACE_KEY) {
        togglePause(game);
    }
}

function togglePause(game) {
    const { play } = game;
    if(play.betweenLevels) {
        return;
    }

    if(play.unpaused) {
        play.unpaused = false;
        play.pausePage = attachClip(play.holder, "pause_page");
        setMuted(game, true);
        play.pauseTime = game.time;
        pauseMachines(game);

        return;
    }

    play.unpaused = true;
    play.pausePage.remove();
    play.pausePage = null;
    setMuted(game, false);
    game.board.currentTime += game.time - play.pauseTime;
    resumeMachines(game);
}

export function stageClear(game) {
    const { play } = game;
    play.betweenLevels = true;
    play.stageN++;
    transition(game);
    playEffect(game, "sound6");
}

function transition(game) {
    const { play } = game;
    setBotType(game, Math.min(7, Math.floor((play.stageN - 1) / 2)));
    if(play.stageN > 1) {
        play.message = attachClip(play.hud, "Level_Up", 366, 182);
        watchClip(game, play.message, () => levelShown(game));
    }

    if(play.stageN <= 1) {
        play.betweenLevels = false;
    }

    playEffect(game, "sound3");
}

function levelShown(game) {
    const { play } = game;
    play.message?.remove();
    play.message = null;
    if(play.stageN !== CONTINUE_STAGE) {
        resumeStage(game);
        return;
    }

    const dialog = attachClip(play.holder, "ContinueFrame", 257, 145);
    child(dialog, "score_txt").setText(getHud(game, "score").text);

    const button = child(dialog, "continue_button");
    button.onRelease = () => {
        if(!checkMember(game.scene, "game_bits_and_bolts")) {
            return;
        }

        dialog.remove();
        resumeStage(game);
    };
}

function resumeStage(game) {
    const { play } = game;
    doneStage(game, play.stageN);
    play.unpaused = true;
    play.betweenLevels = false;
    game.board.simonCheckAllowed = true;
    setLevelText(game);
}

export function updateProgress(game) {
    const { board, outfeed } = game;
    const divider = outfeed.whichBot > 2 ? 3 : 2;
    getHud(game, "progress").gotoAndStop(Math.trunc(board.microCounter / divider * 100) + 1);

    const hintClip = getHud(game, "hint_clip");
    hintClip.gotoAndStop(2);
    watchClip(game, hintClip, () => {
        watchClip(game, child(hintClip, "flasher_clip"), () => hintClip.gotoAndStop(1));
    });
}

export function showSign(game) {
    getHud(game, "hint_clip.hint_sign")?.gotoAndStop(game.outfeed.whichBot + 1);
}

export function addScore(game) {
    const { play, board } = game;
    play.playerScore = board.playerScore;
    play.ptsSinceTally = board.pts;
    playEffect(game, "sound6b");
}

export function boardGameOver(game) {
    if(game.play.gameOverTimer === 0) {
        game.play.gameOverTimer = game.time + GAME_OVER_DELAY;
    }
}
