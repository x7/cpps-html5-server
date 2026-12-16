import { getClip } from "../timeline/player/missingClip.js";
import { A, D, DOWN, LEFT, RIGHT, S, UP, W } from "../keys.js";
import { isKeyDown } from "./wavesHelper.js";
import { earnStamp, STAMPS } from "./wavesStamps.js";

const TRICK_KEYS = {
    wave: [W, UP],
    sit: [S, DOWN],
    handstand: [A, LEFT],
    dance: [D, RIGHT]
};

const COMBOS = {
    wave: { sit: "Sitwave", handstand: "Wavestand", dance: "Wavedance" },
    sit: { wave: "Sitwave", handstand: "Sitstand", dance: "Breakdance" },
    handstand: { wave: "Wavestand", sit: "Sitstand", dance: "Handdance" },
    dance: { wave: "Wavedance", sit: "Breakdance", handstand: "Handdance" }
};

const COMBO_TOTALS = {
    Sitwave: "totalSitWave",
    Wavestand: "totalWaveStand",
    Wavedance: "totalWaveDance",
    Sitstand: "totalSitStand",
    Breakdance: "totalBreakdance",
    Handdance: "totalHandDance"
};

const COMBO_NAMES = Object.entries(COMBOS).flatMap(([firstTrick, combos]) => {
    return Object.values(combos).map((combo) => firstTrick + combo);
});

const TRICKS_TO_MASTER = 13;

function findNextTrick(currentTrick, pressedTrick) {
    if(currentTrick === "none") {
        return { onWater: `${pressedTrick}start`, inAir: `${pressedTrick}jump` };
    }

    if(currentTrick === pressedTrick) {
        return { onWater: pressedTrick };
    }

    const firstTrick = Object.keys(COMBOS).find((trick) => currentTrick.startsWith(trick));
    const combo = COMBOS[firstTrick]?.[pressedTrick];
    if(combo == null) {
        return null;
    }

    if(currentTrick === `${firstTrick}end`) {
        return { onWater: `start${firstTrick}${combo}`, inAir: `${pressedTrick}jump`, isAdvanced: true };
    }

    if(currentTrick === `${firstTrick}jumpend`) {
        return { inAir: `${combo.toLowerCase()}jump`, lastTrick: `${firstTrick}end` };
    }

    return null;
}

function startTrick(game, nextTrick) {
    if(game.balance != 100) {
        game.balance -= 100;
        return;
    }

    game.doingTrick = true;
    game.doingAdvancedTrick = nextTrick.isAdvanced ?? game.doingAdvancedTrick;
    if(game.onWater == true) {
        game.trickType = nextTrick.onWater ?? game.trickType;
        return;
    }

    game.trickType = nextTrick.inAir ?? game.trickType;
    game.lastTrick = nextTrick.lastTrick ?? game.lastTrick;
}

function findPressedTrick(game) {
    for(const [trick, keys] of Object.entries(TRICK_KEYS)) {
        const nextTrick = keys.some((key) => isKeyDown(game, key)) ? findNextTrick(game.trickType, trick) : null;
        if(nextTrick != null) {
            return nextTrick;
        }
    }

    return null;
}

function canEndOnWater(trickType) {
    if(trickType === "none" || trickType === "sitjumpend" || COMBO_NAMES.includes(trickType)) {
        return false;
    }

    if(trickType.endsWith("jump")) {
        return trickType === "sitjump";
    }

    return !Object.keys(TRICK_KEYS).some((trick) => trickType === `${trick}start` || trickType === `${trick}end`);
}

export function checkTricks(game) {
    if(game.trickWait > 0) {
        game.trickWait -= 1;
    }

    const nextTrick = findPressedTrick(game);
    if(nextTrick != null) {
        startTrick(game, nextTrick);
        return;
    }

    if(game.doingTrick == true && game.onWater == true && canEndOnWater(game.trickType)) {
        game.trickType += "end";
    }
}

function findComboTotal(trickType) {
    const combo = Object.keys(COMBO_TOTALS).find((name) => {
        return trickType === `${name.toLowerCase()}jump` || (trickType.endsWith(name) && COMBO_NAMES.includes(trickType));
    });

    return COMBO_TOTALS[combo];
}

export function countHeldCombo(game) {
    const total = findComboTotal(game.trickType);
    if(total != null) {
        game[total] += 1;
    }
}

export function countSpinJump(scene) {
    const game = scene.gameState;
    game.totalSpinJumps += 1;
    game.spinsInCurrentJump++;
}

function weakPopup(game, points) {
    const player = getClip(game.root, "player");
    const wake = getClip(game.root, "playerswake");
    const popup = game.root.attach("weakpopuppoints", "popup", 200);
    getClip(popup, "pointsContainer_mc.points_tf").text = String(points);
    popup.x = player.x - wake.x;
    popup.y = player.y - wake.y - 60;
    game.stylePointsCount += points;
    getClip(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
    checkDoneTrick(game, game.trickType);
}

export function showWeakTrick(scene) {
    weakPopup(scene.gameState, 10);
}

export function showWeakAdvancedTrick(scene) {
    const game = scene.gameState;
    weakPopup(game, 20);
    const total = findComboTotal(game.trickType);
    if(game.playstyle == "competition" && total != null) {
        game[total] += 5;
    }
}

export function checkDoneTrick(game, trickType) {
    game.tricksDone.add(trickType);
    earnStamp(game, STAMPS.firstTrick);
    if(game.tricksDone.size >= TRICKS_TO_MASTER) {
        earnStamp(game, STAMPS.trickStar);
    }
}
