import { earnStamp } from "../../../minigames/gameStamps.js";

const SCORE_STAMPS = { 1500: 206, 2500: 208, 3500: 210 };
const TRICKS_IN_CART = ["backflip", "spin", "flap", "slam", "grind"];
const PUFFLE_STAMP_DELAY = 2000;

const STAMPS = {
    greatBalance: 212,
    mineMarvel: 214,
    mineMission: 216,
    trickMaster: 218,
    mineGrind: 220,
    surfsUp: 222,
    flipMania: 224,
    ultimateDuo: 226,
    pufflePower: 228
};

export function newTrickCounts() {
    return {
        inCart: 0,
        outOfCart: 0,
        withPuffle: 0,
        flipsInRow: 0,
        grindCorners: 0,
        surfCorners: 0,
        done: new Set()
    };
}

export function earnScoreStamps(score) {
    for(const [needed, stamp] of Object.entries(SCORE_STAMPS)) {
        if(score >= Number(needed)) {
            earnStamp(stamp);
        }
    }
}

export function countTrick(scene, trick, key) {
    const { tricks } = scene.gameState;
    tricks.flipsInRow = trick === "backflip" ? tricks.flipsInRow + 1 : 0;
    if(tricks.flipsInRow >= 20) {
        earnStamp(STAMPS.flipMania);
    }

    countUniqueTrick(tricks, trick === "spin" ? key + trick : trick);
    countCartTrick(tricks, trick);
    countPuffleTrick(scene);
}

export function countMove(scene, move, key) {
    const { tricks } = scene.gameState;
    if(key === "left" || key === "right") {
        countUniqueTrick(tricks, key + move);
    }

    if(move === "lean") {
        return;
    }

    tricks.flipsInRow = 0;
    countCartTrick(tricks, move);
    countPuffleTrick(scene);
}

function countUniqueTrick(tricks, name) {
    tricks.done.add(name);
    if(tricks.done.size >= 14) {
        earnStamp(STAMPS.trickMaster);
    }
}

function countCartTrick(tricks, name) {
    const place = TRICKS_IN_CART.includes(name) ? "inCart" : "outOfCart";
    tricks[place]++;
    if(tricks.inCart >= 10) {
        earnStamp(STAMPS.mineMarvel);
    }

    if(tricks.outOfCart >= 10) {
        earnStamp(STAMPS.mineMission);
    }
}

function countPuffleTrick(scene) {
    const { tricks } = scene.gameState;
    if(!scene.hasPuffle()) {
        return;
    }

    tricks.withPuffle++;
    if(tricks.withPuffle === 20) {
        earnStamp(STAMPS.ultimateDuo);
    }
}

export function countCorner({ gameState }) {
    const { tricks, ride } = gameState;
    if(ride.move === "grind") {
        tricks.grindCorners++;
    }

    if(ride.stance === "surfing") {
        tricks.surfCorners++;
    }

    if(tricks.grindCorners === 8) {
        earnStamp(STAMPS.mineGrind);
    }

    if(tricks.surfCorners === 8) {
        earnStamp(STAMPS.surfsUp);
    }
}

export function recoverFromWobble(scene, ride) {
    if(!ride.isWobbling) {
        return;
    }

    earnStamp(STAMPS.greatBalance);
    if(scene.hasPuffle()) {
        scene.time.delayedCall(PUFFLE_STAMP_DELAY, () => earnStamp(STAMPS.pufflePower));
    }
}
