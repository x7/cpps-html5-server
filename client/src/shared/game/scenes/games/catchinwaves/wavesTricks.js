import { A, D, DOWN, LEFT, RIGHT, S, UP, W } from "../keys.js";
import { getClip } from "../timeline/player/missingClip.js";
import { isKeyDown, STAMPS } from "./wavesHelper.js";
import { holdTick, showPopup } from "./wavesLanding.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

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

const DOWN_LEFT = { x: -1, y: 1 };
const DOWN_RIGHT = { x: 1, y: 1 };
const UP_LEFT = { x: -1, y: -1 };
const UP_RIGHT = { x: 1, y: -1 };

const BACKFLIP_CIRCLE = [DOWN_LEFT, DOWN_RIGHT, UP_RIGHT, UP_LEFT];
const FRONTFLIP_CIRCLE = [DOWN_RIGHT, DOWN_LEFT, UP_LEFT, UP_RIGHT];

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

function countSpinJump(scene) {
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
    trackEarned("smallTrick", points);
    getClip(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
    checkDoneTrick(game, game.trickType);
}

function showWeakTrick(scene) {
    weakPopup(scene.gameState, 10);
}

function showWeakAdvancedTrick(scene) {
    const game = scene.gameState;
    weakPopup(game, 20);
    const total = findComboTotal(game.trickType);
    if(game.playstyle == "competition" && total != null) {
        game[total] += 5;
    }
}

export function checkDoneTrick(game, trickType) {
    game.tricksDone.add(trickType);
    earnStamp(STAMPS.firstTrick);
    if(game.tricksDone.size >= 13) {
        earnStamp(STAMPS.trickStar);
    }
}

function gestureStep(game, state, steps, direction) {
    const stage = game[state.test];
    const corner = steps[stage - 2];
    const movedX = corner.x < 0 ? game.mouseX < game[state.x] - 1 : game.mouseX > game[state.x] + 1;
    const movedY = corner.y < 0 ? game.mouseY < game[state.y] - 1 : game.mouseY > game[state.y] + 1;
    if(!(movedX && movedY)) {
        if(stage == 2) {
            game[state.test] = 1;
        }

        return;
    }

    game[state.x] = game.mouseX;
    game[state.y] = game.mouseY;
    if(stage < 5) {
        game[state.test] = stage + 1;
        game.flipSpeed += direction * state.step(game);

        return;
    }

    game[state.test] = 2;
    game.flipSpeed += direction * 4;
    game[state.other] = 0;
}

function detectGesture(game, state, steps, direction) {
    const stage = game[state.test];
    if(stage == 1 && game.falling == false && game.grinding == false && game.didGrind == false) {
        game[state.x] = game.mouseX;
        game[state.y] = game.mouseY;
        game[state.test] = 2;

        return;
    }

    if(stage >= 2 && stage <= 5) {
        gestureStep(game, state, steps, direction);
    }
}

export function detectBackflip(game) {
    const mouseCircle = {
        test: "backflipTest",
        other: "frontflipTest",
        x: "recordmouseX",
        y: "recordmouseY",
        step: () => 2
    };
    detectGesture(game, mouseCircle, BACKFLIP_CIRCLE, -1);
}

export function detectFrontflip(game) {
    const mouseCircle = {
        test: "frontflipTest",
        other: "backflipTest",
        x: "recordmouseXF",
        y: "recordmouseYF",
        step: ({ boardupgrade }) => 2 + boardupgrade * 2
    };
    detectGesture(game, mouseCircle, FRONTFLIP_CIRCLE, 1);
}

export function addFlipPoints(game) {
    let count = game.flipsMade;
    while(count > 0) {
        game.flipPoints += count * (game.doingTrick == true ? 20 : 10);
        count -= 1;
    }
}

export function flipLabel(flipsMade) {
    if(flipsMade == 1) {
        return flipsMade + " FLIP";
    }

    if(flipsMade > 0) {
        return flipsMade + " FLIPS";
    }

    return " ";
}

export function flyThroughAir(game) {
    game.onWater = false;
    game.grinding = false;
    if(game.doingTrick == true) {
        holdTick(game);
    }

    addFlipPoints(game);
    if(!(game.flipPoints + game.holdPoints + game.grindPoints > 0)) {
        return;
    }

    game.pointsPopupCount = game.flipPoints + game.grindPoints + game.holdPoints;
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = showPopup(game, 0, -100);
    game.flipPoints = 0;
    getClip(popup, "flips_mc.flips_tf").text = "";
}

function getSlowDown(speed) {
    if(speed > 20) {
        return 10;
    }

    return speed > 10 ? 5 : 1;
}

export function slowFlip(game) {
    const speed = Math.abs(game.flipSpeed);
    if(speed > 0) {
        game.flipSpeed -= Math.sign(game.flipSpeed) * getSlowDown(speed);
    }
}

function stabilizeSide(game, player, direction, side) {
    const fastTurn = [120, 60, 30, 10].find((angle) => player.angle * side > angle);
    if(fastTurn != null) {
        const slowTurn = fastTurn === 10 ? 4 : fastTurn / 3;
        const turn = game.flipSpeed * direction > 20 ? fastTurn : slowTurn;
        player.angle += direction * turn;
        game.flipAngle += direction * turn;

        return true;
    }

    if(!(Math.round(player.angle) * side > 0)) {
        return false;
    }

    game.flipAngle -= Math.round(player.angle);
    if(direction > 0 || side > 0) {
        player.angle = 0;
    }

    game.flipSpeed = 0;

    return true;
}

function stabilize(game, direction) {
    const player = getClip(game.root, "player");
    game.flipSpeed += direction;
    if(stabilizeSide(game, player, direction, direction)) {
        return;
    }

    stabilizeSide(game, player, direction, -direction);
}

export function stabilizeBackflip(game) {
    stabilize(game, -1);
}

export function stabilizeFrontflip(game) {
    stabilize(game, 1);
}

function playTrick(trickType) {
    return (clip, game) => {
        game.trickType = trickType;
        if(game.canDoWeakTrick == true) {
            showWeakTrick(game.scene);
        }
    };
}

function startCombo(trickType) {
    return (clip, game) => {
        game.trickType = trickType;
        if(game.canDoWeakTrick == true) {
            showWeakAdvancedTrick(game.scene);
        }
    };
}

function loopWhileHeld(...keys) {
    return (clip, game) => {
        if(keys.some((key) => isKeyDown(game, key))) {
            clip.gotoAndPlay(1);
        }
    };
}

function finishCombo(nextTrick) {
    return (clip, game) => {
        game.trickType = nextTrick;
        game.doingAdvancedTrick = false;
    };
}

function holdTrick(trickType) {
    return (clip, game) => {
        if(game.grinding == false) {
            game.trickType = trickType;
        }
    };
}

function stopTrick(clip, game) {
    game.trickType = "none";
    game.doingTrick = false;
}

function finishJump(trickType) {
    return (clip, game) => {
        game.trickType = `${trickType}jumpend`;
        countSpinJump(game.scene);
    };
}

function finishComboJump(clip, game) {
    game.doingAdvancedTrick = true;
    countSpinJump(game.scene);
}

function landOnWater(getTrick) {
    return (clip, game) => {
        if(game.onWater == true) {
            game.trickType = getTrick(game);
        }
    };
}

export const TRICK_SCRIPTS = {
    "puffleTricks:end": (clip) => {
        clip.stop();
        clip.parent.gotoAndStop("air");
    },
    "basicTricks:1": (clip, game) => {
        game.doingAdvancedTrick = false;
    },

    "waveStart:end": playTrick("wave"),
    "waveStop:end": stopTrick,
    "waveHold:end": holdTrick("wave"),
    "waveJump:7": finishJump("wave"),
    "waveJump:end": landOnWater(() => "waveend"),

    "sitStart:end": playTrick("sit"),
    "sitStop:end": stopTrick,
    "sitHold:end": holdTrick("sit"),
    "sitJump:7": finishJump("sit"),
    "sitJump:end": landOnWater(() => "sitend"),

    "handstandStart:end": playTrick("handstand"),
    "handstandStop:end": stopTrick,
    "handstandHold:end": holdTrick("handstand"),
    "handstandJump:7": finishJump("handstand"),
    "handstandJump:end": landOnWater(() => "handstandend"),

    "danceStart:end": playTrick("dance"),
    "danceStop:end": stopTrick,
    "danceHold:end": holdTrick("dance"),
    "danceJump:7": finishJump("dance"),
    "danceJump:end": landOnWater(() => "danceend"),

    "waveWavestandStart:end": startCombo("waveWavestand"),
    "waveWavestandLoop:27": loopWhileHeld(A, LEFT),
    "waveWavestandLoop:end": finishCombo("wave"),
    "handstandWavestandStart:end": startCombo("handstandWavestand"),
    "handstandWavestandLoop:27": loopWhileHeld(W, UP),
    "handstandWavestandLoop:end": finishCombo("handstand"),

    "waveWavedanceStart:end": startCombo("waveWavedance"),
    "waveWavedanceLoop:17": loopWhileHeld(D, RIGHT),
    "waveWavedanceLoop:end": finishCombo("wave"),
    "danceWavedanceStart:end": startCombo("danceWavedance"),
    "danceWavedanceLoop:18": loopWhileHeld(W, UP),
    "danceWavedanceLoop:end": finishCombo("dance"),

    "handstandHanddanceStart:end": startCombo("handstandHanddance"),
    "handstandHanddanceLoop:7": loopWhileHeld(D, RIGHT),
    "handstandHanddanceLoop:end": finishCombo("handstand"),
    "danceHanddanceStart:end": startCombo("danceHanddance"),
    "danceHanddanceLoop:7": loopWhileHeld(A, LEFT),
    "danceHanddanceLoop:end": finishCombo("dance"),

    "handstandSitstandStart:end": startCombo("handstandSitstand"),
    "handstandSitstandLoop:7": loopWhileHeld(S, DOWN),
    "handstandSitstandLoop:end": finishCombo("handstand"),
    "sitSitstandStart:end": startCombo("sitSitstand"),
    "sitSitstandLoop:5": loopWhileHeld(A, LEFT),
    "sitSitstandLoop:end": finishCombo("sit"),

    "sitBreakdanceStart:end": startCombo("sitBreakdance"),
    "sitBreakdanceLoop:13": loopWhileHeld(D, RIGHT),
    "sitBreakdanceLoop:end": finishCombo("sit"),
    "danceBreakdanceStart:end": startCombo("danceBreakdance"),
    "danceBreakdanceLoop:13": loopWhileHeld(S, DOWN),
    "danceBreakdanceLoop:end": finishCombo("dance"),

    "waveSitwaveStart:end": startCombo("waveSitwave"),
    "waveSitwaveLoop:9": loopWhileHeld(S, DOWN),
    "waveSitwaveLoop:end": finishCombo("wave"),
    "sitSitwaveStart:end": startCombo("sitSitwave"),
    "sitSitwaveLoop:9": loopWhileHeld(W, UP),
    "sitSitwaveLoop:end": finishCombo("sit"),

    "wavestandJump:7": finishComboJump,
    "wavestandJump:end": landOnWater(() => "handstandend"),
    "comboJumps:7": finishComboJump,
    "comboJumps:end": landOnWater((game) => game.lastTrick)
};
