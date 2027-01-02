import mines from "../../../gamedata/games/cartsurfer/mines.json";
import { checkMoveTime, finishTrick, handleAction, isMoveWobbling, resetStance, showPoints, stopMove } from "./cartsurferMoves.js";
import { drawGame, getCart, getTrackItems, LAST_POINT_FRAME } from "./cartsurferView.js";
import { countCorner, earnScoreStamps, newTrickCounts } from "./cartsurferStamps.js";
import { recordEvent, recordStep } from "../../../minigames/gameRecorder.js";
import { SPACE } from "../keys.js";

const FRAME_DURATION = 1000 / 24;

const TRACK_CALLS = {
    nextSeg: enterNextSegment,
    startCorner: startCorner,
    stopCorner: stopCorner,
    finish: finishTrack
};

const CART_CALLS = {
    stopTrick: finishTrick,
    noStance: resetStance,
    cornerLoop: loopCorner
};

export function resetGameState(scene) {
    const mine = Math.floor(Math.random() * mines.length);
    scene.gameState = {
        lives: 4,
        score: 0,
        shownScore: 0,
        mine: mine,
        segments: mines[mine],
        currentSegment: 0,
        lastSafeSegment: 0,
        ride: null,
        tricks: newTrickCounts(),
        isListening: false,
        isRiding: false,
        isGameOver: false,
        track: "straight",
        trackFrame: 1,
        trackStopped: false,
        cartState: "riding",
        cartFrame: 1,
        cartStopped: false,
        pointFrame: 1,
        pointPlaying: false,
        messageFrame: 1,
        messagePlaying: false,
        heldKeys: new Set()
    };
}

function startRide(scene) {
    const state = scene.gameState;
    scene.livesHolder.setVisible(true);
    scene.scoreHolder.setVisible(true);
    state.ride = {
        isCorner: false,
        isCrashed: false,
        isTrick: false,
        trick: null,
        lastTrick: null,
        isMove: false,
        move: null,
        moveFrames: 0,
        stance: "none",
        keyDown: null,
        points: 0,
        bonusPoints: 0,
        isWobbling: false
    };
    state.currentSegment = state.lastSafeSegment;
    state.isListening = true;
    state.isRiding = true;
    resetStance(scene);
    showSegment(state);
    setCartState(scene, "enter");
}

export function startPlaying(scene) {
    recordEvent("start", scene.gameState.mine);
    startRide(scene);
    scene.startScreen.setVisible(false);
}

function showSegment(state) {
    const track = state.segments[state.currentSegment];
    if(track !== state.track) {
        state.track = track;
        state.trackFrame = 1;
    }
}

export function setCartState({ gameState }, cartState) {
    if(cartState === gameState.cartState) {
        return;
    }

    gameState.cartState = cartState;
    gameState.cartFrame = 1;
    gameState.cartStopped = false;
}

export function handleKeyDown(scene, { keyCode }) {
    const state = scene.gameState;
    const isRestartReady = state.messageFrame >= 50 && state.messageFrame < 65;
    recordEvent("down", keyCode);
    state.heldKeys.add(keyCode);
    if(keyCode === SPACE && isRestartReady) {
        state.messageFrame = 65;
        state.messagePlaying = true;
        startRide(scene);

        return;
    }

    if(state.isListening && !state.ride.isTrick && !state.ride.isCrashed) {
        handleAction(scene, state.ride);
    }
}

export function handleKeyUp(scene, { keyCode }) {
    const { heldKeys, isListening, ride } = scene.gameState;
    recordEvent("up", keyCode);
    heldKeys.delete(keyCode);
    if(isListening && !ride.isCrashed) {
        stopMove(scene, ride);
        ride.keyDown = null;
    }
}

function updateRide(scene, ride) {
    if(ride.isCrashed) {
        return;
    }

    const moveCrash = checkMoveTime(ride);
    if(moveCrash != null) {
        crash(scene, moveCrash);
        return;
    }

    ride.isWobbling = ride.isWobbling || isMoveWobbling(ride);

    const { segments, currentSegment, tricks } = scene.gameState;
    const cornerKey = segments[currentSegment] === "rightCorner" ? "right" : "left";
    if(ride.isCorner && (ride.isTrick || ride.keyDown !== cornerKey)) {
        tricks.flipsInRow = 0;
        crash(scene, "midCrash");
    }
}

function crash(scene, cartState) {
    const state = scene.gameState;
    state.ride.isCrashed = true;
    state.lives--;
    setCartState(scene, cartState);
    if(state.lives === 0) {
        finishGame(scene);
        return;
    }

    state.isListening = false;
    state.isRiding = false;
    state.messageFrame = 20;
    state.messagePlaying = true;
}

export function finishGame(scene) {
    const state = scene.gameState;
    if(state.isGameOver) {
        return;
    }

    state.isGameOver = true;
    state.isListening = false;
    state.isRiding = false;
    scene.sendGameOver(Math.floor(state.score / 10));
}

function enterNextSegment({ gameState }) {
    const { ride, segments, currentSegment, isGameOver } = gameState;
    if(segments[currentSegment] === "straight") {
        gameState.lastSafeSegment = currentSegment;
    }

    const isStuck = ride == null || ride.isCrashed || isGameOver;
    gameState.currentSegment = isStuck ? gameState.lastSafeSegment : currentSegment + 1;
    showSegment(gameState);
}

function startCorner({ gameState }) {
    if(gameState.ride != null) {
        gameState.ride.isCorner = true;
    }
}

function stopCorner(scene) {
    const { ride } = scene.gameState;
    if(ride == null) {
        return;
    }

    ride.isCorner = false;
    if(ride.isCrashed) {
        return;
    }

    countCorner(scene);
    if(ride.move === "grind" || ride.move === "slide") {
        ride.bonusPoints = 10;
        return;
    }

    showPoints(scene, 10);
}

function loopCorner({ gameState }) {
    if(gameState.ride?.isCorner) {
        gameState.cartFrame = 4;
    }
}

function finishTrack(scene) {
    finishGame(scene);
    scene.gameState.trackStopped = true;
    for(const holder of [scene.cartView.container, scene.livesHolder, scene.scoreHolder, scene.pointHolder]) {
        holder.setVisible(false);
    }
}

function playTrack(scene) {
    const { gameState, trackData } = scene;
    if(gameState.trackStopped) {
        return;
    }

    const { clip } = getTrackItems(scene).find((item) => item.clip != null);
    gameState.trackFrame = gameState.trackFrame % trackData.clips[clip].length + 1;

    const event = trackData.trackEvents[clip]?.[gameState.trackFrame];
    if(event != null) {
        TRACK_CALLS[event.call](scene);
    }
}

function playCart(scene) {
    const { gameState, trackData } = scene;
    if(gameState.cartStopped) {
        return;
    }

    const { clip, frames } = getCart(scene);
    gameState.cartFrame = gameState.cartFrame % trackData.clips[clip].length + 1;

    const event = trackData.cartEvents[clip]?.[(gameState.cartFrame - 1) % frames + 1];
    if(event == null) {
        return;
    }

    if(event.sound != null) {
        scene.sound.play(event.sound, { volume: 1 });
    }

    if(event.stop) {
        gameState.cartStopped = true;
    }

    CART_CALLS[event.call]?.(scene);
}

function playPoints({ gameState, pointText }) {
    if(!gameState.pointPlaying) {
        return;
    }

    gameState.pointFrame++;
    if(gameState.pointFrame > LAST_POINT_FRAME) {
        gameState.pointFrame = 1;
        gameState.pointPlaying = false;
    }

    if(gameState.pointFrame === 3 && gameState.ride.points > 0) {
        pointText.setText(String(gameState.ride.points));
    }
}

function playMessages({ gameState }) {
    if(!gameState.messagePlaying) {
        return;
    }

    gameState.messageFrame++;
    if(gameState.messageFrame === 60) {
        gameState.messagePlaying = false;
    }

    if(gameState.messageFrame >= 71) {
        gameState.messageFrame = 1;
        gameState.messagePlaying = false;
    }
}

function updateScore({ gameState, scoreFront, scoreBack }) {
    const missing = gameState.score - gameState.shownScore;
    const step = [20, 10, 0].find((limit) => missing > limit);
    gameState.shownScore += step === 0 ? 1 : step ?? 0;

    const shownScore = String(gameState.shownScore);
    scoreFront.setText(shownScore);
    scoreBack.setText(shownScore.padStart(6, "0"));
    earnScoreStamps(gameState.score);
}

function playFrame(scene) {
    recordStep(0);
    playTrack(scene);
    playCart(scene);
    if(scene.gameState.isRiding) {
        updateRide(scene, scene.gameState.ride);
        updateScore(scene);
    }

    playPoints(scene);
    playMessages(scene);
    drawGame(scene);
}

export function updateGame(scene, delta) {
    scene.unplayedTime = Math.min(scene.unplayedTime + delta, FRAME_DURATION * 5);
    while(scene.unplayedTime >= FRAME_DURATION) {
        scene.unplayedTime -= FRAME_DURATION;
        playFrame(scene);
    }
}
