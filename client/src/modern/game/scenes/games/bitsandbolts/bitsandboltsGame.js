import { hitTestPoint } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { attachClip, child, endMusic, playEffect, runTimers, runWatchers, setButton, watchClip } from "./bitsandboltsHelper.js";
import { startPlay, updatePlay } from "./bitsandboltsPlay.js";

const TICK_TIME = 1000 / 24;

export function createGame(scene) {
    const { root } = scene.movie;
    const game = {
        scene: scene,
        root: root,
        time: 0,
        timers: [],
        watchers: [],
        muted: false,
        music: false,
        musicName: null,
        state: null,
        over: false,
        finalScore: 0,
        startTime: 0,
        play: null,
        board: null
    };
    showTitle(game);
    game.frame = attachClip(root, "game_frame");
    child(game.frame, "close_btn").onRelease = () => closeGame(game);
    root.onEnterFrame = () => updateGame(game);

    return game;
}

function newState(game, state) {
    game.state = state;
    game.timers = [];
    game.watchers = [];
    game.play = null;
    game.board = null;

    return game.root.createEmpty("stateHolder", 1);
}

function updateGame(game) {
    game.time += TICK_TIME;
    runTimers(game);
    if(game.play != null) {
        updatePlay(game);
    }

    runWatchers(game);
}

function showTitle(game) {
    const holder = newState(game, "title");
    const title = attachClip(holder, "title_clip", 380, 240);
    attachClip(child(title, "title_image"), "title_image");
    watchClip(game, title, () => readyTitle(game, title));
}

function hoverTitle(game, title, buttonClip, isOver) {
    child(title, buttonClip).gotoAndStop(isOver ? 2 : 1);
    title.gotoAndStop(isOver ? "wake" : "sleep");
    if(isOver) {
        playEffect(game, "sound9");
    }
}

function readyTitle(game, title) {
    const playButton = child(title, "play_btn");
    setButton(playButton, {
        press: () => startTitleGame(game, title, playButton),
        over: () => hoverTitle(game, title, "start_clip", true),
        out: () => hoverTitle(game, title, "start_clip", false)
    });
    setButton(child(title, "help_btn"), {
        press: () => {
            child(title, "instructions_clip").gotoAndStop(1);
            showHelp(game);
        },
        over: () => hoverTitle(game, title, "instructions_clip", true),
        out: () => hoverTitle(game, title, "instructions_clip", false)
    });
}

function startTitleGame(game, title, playButton) {
    child(title, "start_clip").gotoAndStop(3);
    playButton.onRollOver = null;
    playButton.onRollOut = null;
    title.gotoAndPlay("walk");
    watchClip(game, title, () => showGame(game));
    child(title, "factory.door").gotoAndPlay(2);
    playEffect(game, "sound2");
}

function hoverLabel(game, clip, isOver) {
    clip.gotoAndStop(isOver ? 2 : 1);
    if(isOver) {
        playEffect(game, "sound9");
    }
}

function showHelp(game) {
    const help = attachClip(newState(game, "help"), "help_clip");
    const startClip = child(help, "start_clip");
    setButton(child(help, "play_btn"), {
        press: () => showGame(game),
        over: () => hoverLabel(game, startClip, true),
        out: () => hoverLabel(game, startClip, false)
    });
    playEffect(game, "sound15");
}

function showGame(game) {
    const holder = newState(game, "play");
    game.startTime = game.time;
    startPlay(game, holder);
}

function formatTime(spent) {
    const seconds = Math.trunc(spent / 1000);
    const minutes = Math.trunc(seconds / 60);

    return `${minutes}:${String(seconds - minutes * 60).padStart(2, "0")}`;
}

export function showGameOver(game) {
    const { play, board } = game;
    const level = play.stageN;
    const tiles = board.tileCount;
    game.finalScore = play.playerScore;
    endMusic(game);

    const clip = attachClip(newState(game, "over"), "game_over_clip");
    child(clip, "level").setText(level);
    child(clip, "tiles").setText(tiles);
    child(clip, "score").setText(game.finalScore);
    child(clip, "time").setText(formatTime(game.time - game.startTime));
    attachClip(clip, "game_over_title");

    const doneClip = child(clip, "done_clip");
    setButton(child(clip, "play_btn"), {
        press: () => finishGame(game),
        over: () => hoverLabel(game, doneClip, true),
        out: () => hoverLabel(game, doneClip, false)
    });
}

function closeGame(game) {
    if(game.state === "play") {
        game.finalScore = game.play.playerScore;
        showGameOver(game);

        return;
    }

    finishGame(game);
}

function finishGame(game) {
    if(game.over) {
        return;
    }

    game.over = true;
    game.scene.endGame(game.finalScore);
}

export function pressStage(game, isDown) {
    const { board } = game;
    if(board == null) {
        return;
    }

    const { mouse } = game.scene.movie;
    if(isDown && hitTestPoint(game.frame, mouse.x, mouse.y)) {
        return;
    }

    board.mouseIsPress = isDown;
}
