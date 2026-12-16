import uiData from "../../../gamedata/games/cartsurfer/ui.json";
import { setCartState } from "./cartsurferGame.js";

const MOVES_ENDING_STANCE = ["grind", "spin", "lean"];

const { rules, keyOrder, keyActions } = uiData;

const MAX_MOVE_FRAMES = { grind: rules.maxGrindMoveCounter, slide: rules.maxSlideMoveCounter };

// TODO: stamps (tricks in a row, wobbling, puffle) are not tracked
const ACTIONS = {
    move: (scene, ride, name) => {
        ride.isMove = true;
        ride.move = name;
    },
    trick: (scene, ride, name) => {
        ride.isTrick = true;
        ride.trick = name;
    },
    stance: (scene, ride, name) => {
        ride.stance = name;
    },
    noStance: resetStance
};

export function handleAction(scene, ride) {
    const { heldKeys } = scene.gameState;
    const heldKey = keyOrder.find(({ code }) => heldKeys.has(code));
    ride.keyDown = heldKey?.key ?? ride.keyDown;

    const action = keyActions[ride.stance][ride.keyDown];
    if(action == null) {
        return;
    }

    ACTIONS[action.type](scene, ride, action.name);
    if(action.cart != null) {
        setCartState(scene, action.cart);
    }
}

export function resetStance(scene) {
    const { ride } = scene.gameState;
    ride.isTrick = false;
    ride.trick = null;
    ride.isMove = false;
    ride.move = null;
    ride.moveFrames = 0;
    ride.stance = "none";
    setCartState(scene, rules.stanceCarts.none);
}

export function checkMoveTime(ride) {
    const { maxMoveCounter, maxSlideMoveCounter, maxGrindMoveCounter } = rules;
    if(!ride.isMove || ride.isCorner) {
        return null;
    }

    ride.moveFrames++;

    const { move, moveFrames, keyDown } = ride;
    if(moveFrames > maxMoveCounter || (moveFrames > maxSlideMoveCounter && move === "slide")) {
        return keyDown === "left" ? "leftCrash" : "rightCrash";
    }

    const isGrindTooLong = move === "grind" && moveFrames > maxGrindMoveCounter && moveFrames <= maxSlideMoveCounter;

    return isGrindTooLong ? "midCrash" : null;
}

export function showPoints({ gameState }, points) {
    gameState.pointFrame = 2;
    gameState.pointPlaying = true;
    gameState.ride.points = points;
    gameState.score += points;
}

export function finishTrick(scene) {
    const { ride } = scene.gameState;
    if(ride == null || !ride.isTrick || ride.isCrashed) {
        return;
    }

    const { trick, lastTrick } = ride;
    const fullScore = rules.scores[trick];
    ride.isTrick = false;
    ride.trick = null;
    ride.lastTrick = trick;
    ride.stance = rules.trickDone[trick];
    setCartState(scene, rules.stanceCarts[ride.stance]);
    showPoints(scene, lastTrick === trick ? Math.floor(fullScore / 2) : fullScore);
}

export function stopMove(scene, ride) {
    const { isMove, move, moveFrames, bonusPoints } = ride;
    const maxFrames = MAX_MOVE_FRAMES[move];
    if(isMove && maxFrames != null && (moveFrames > rules.minMoveCounter || bonusPoints > 0)) {
        showPoints(scene, Math.round(moveFrames / maxFrames * rules.scores[move]) + bonusPoints);
        ride.bonusPoints = 0;
    }

    if(isMove) {
        ride.isMove = false;
        ride.move = null;
        ride.moveFrames = 0;
        setCartState(scene, rules.stanceCarts[ride.stance]);
    }

    if(MOVES_ENDING_STANCE.includes(move)) {
        resetStance(scene);
    }
}
