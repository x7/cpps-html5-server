import { setCartState } from "./cartsurferGame.js";
import { countMove, countTrick, recoverFromWobble } from "./cartsurferStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const MOVES_ENDING_STANCE = ["grind", "spin", "lean"];

const MAX_MOVE_FRAMES = { grind: 28, slide: 32 };
const WOBBLE_FRAMES = { grind: 18, slide: 22, lean: 28 };

const TRICK_SCORES = {
    olie: 20,
    backflip: 100,
    slam: 30,
    spin: 80,
    handstand: 80,
    flap: 50,
    running: 80,
    grind: 80,
    slide: 40,
    lean: 10
};

const KEY_ORDER = [
    { code: 37, key: "left" },
    { code: 39, key: "right" },
    { code: 38, key: "up" },
    { code: 40, key: "down" },
    { code: 32, key: "space" }
];

const KEY_ACTIONS = {
    surfing: {
        left: { type: "move", name: "slide", cart: "slideLeft" },
        right: { type: "move", name: "slide", cart: "slideRight" },
        space: { type: "trick", name: "olie", cart: "olie" },
        up: { type: "trick", name: "handstand", cart: "handstand" },
        down: { type: "noStance" }
    },
    wheelie: {
        left: { type: "move", name: "grind", cart: "grindLeft" },
        right: { type: "move", name: "grind", cart: "grindRight" },
        down: { type: "trick", name: "running", cart: "running" },
        space: { type: "trick", name: "backflip", cart: "backflip" },
        up: { type: "noStance" }
    },
    jumping: {
        left: { type: "trick", name: "spin", cart: "spinLeft" },
        right: { type: "trick", name: "spin", cart: "spinRight" },
        up: { type: "trick", name: "flap", cart: "flap" },
        down: { type: "trick", name: "slam", cart: "slam" }
    },
    none: {
        left: { type: "move", name: "lean", cart: "leanLeft" },
        right: { type: "move", name: "lean", cart: "leanRight" },
        up: { type: "stance", name: "surfing", cart: "startSurfing" },
        down: { type: "stance", name: "wheelie", cart: "startWheelie" },
        space: { type: "stance", name: "jumping", cart: "jumping" }
    }
};

const ACTIONS = {
    move: (scene, ride, name) => {
        ride.isMove = true;
        ride.move = name;
    },
    trick: (scene, ride, name) => {
        ride.isTrick = true;
        ride.trick = name;
        ride.trickKey = ride.keyDown;
    },
    stance: (scene, ride, name) => {
        ride.stance = name;
    },
    noStance: resetStance
};

export function handleAction(scene, ride) {
    const { heldKeys } = scene.gameState;
    const heldKey = KEY_ORDER.find(({ code }) => heldKeys.has(code));
    ride.keyDown = heldKey?.key ?? ride.keyDown;

    const action = KEY_ACTIONS[ride.stance][ride.keyDown];
    if(action == null) {
        return;
    }

    ACTIONS[action.type](scene, ride, action.name);
    if(action.cart != null) {
        setCartState(scene, action.cart);
    }
}

function cartForStance(stance) {
    return stance === "none" ? "riding" : stance;
}

export function resetStance(scene) {
    const { ride } = scene.gameState;
    ride.isTrick = false;
    ride.trick = null;
    ride.isMove = false;
    ride.move = null;
    ride.moveFrames = 0;
    ride.stance = "none";
    setCartState(scene, "riding");
}

export function checkMoveTime(ride) {
    if(!ride.isMove || ride.isCorner) {
        return null;
    }

    ride.moveFrames++;

    const { move, moveFrames, keyDown } = ride;
    if(moveFrames > 38 || (moveFrames > 32 && move === "slide")) {
        return keyDown === "left" ? "leftCrash" : "rightCrash";
    }

    const isGrindTooLong = move === "grind" && moveFrames > 28 && moveFrames <= 32;

    return isGrindTooLong ? "midCrash" : null;
}

export function isMoveWobbling({ move, moveFrames }) {
    return moveFrames >= WOBBLE_FRAMES[move];
}

export function showPoints({ gameState }, points) {
    gameState.pointFrame = 2;
    gameState.pointPlaying = true;
    gameState.ride.points = points;
    gameState.score += points;
    trackEarned("trick", points);
}

export function finishTrick(scene) {
    const { ride } = scene.gameState;
    if(ride == null || !ride.isTrick || ride.isCrashed) {
        return;
    }

    const { trick, lastTrick, trickKey } = ride;
    const fullScore = TRICK_SCORES[trick];
    ride.isTrick = false;
    ride.trick = null;
    ride.lastTrick = trick;
    ride.stance = trick === "olie" || trick === "handstand" ? "surfing" : "none";
    setCartState(scene, cartForStance(ride.stance));
    showPoints(scene, lastTrick === trick ? Math.floor(fullScore / 2) : fullScore);
    countTrick(scene, trick, trickKey);
    recoverFromWobble(scene, ride);
    ride.isWobbling = false;
}

export function stopMove(scene, ride) {
    const { isMove, move, moveFrames, bonusPoints } = ride;
    const maxFrames = MAX_MOVE_FRAMES[move];
    if(isMove && maxFrames != null && (moveFrames > 10 || bonusPoints > 0)) {
        showPoints(scene, Math.round(moveFrames / maxFrames * TRICK_SCORES[move]) + bonusPoints);
        ride.bonusPoints = 0;
    }

    if(isMove) {
        countMove(scene, move, ride.keyDown);
        recoverFromWobble(scene, ride);
        ride.isMove = false;
        ride.move = null;
        ride.moveFrames = 0;
        setCartState(scene, cartForStance(ride.stance));
    }

    ride.isWobbling = false;
    if(MOVES_ENDING_STANCE.includes(move)) {
        resetStance(scene);
    }
}
