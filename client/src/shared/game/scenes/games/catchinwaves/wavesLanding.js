import { getClip } from "../timeline/player/missingClip.js";
import { addFlipPoints, flipLabel, slowFlip, stabilizeBackflip, stabilizeFrontflip } from "./wavesFlips.js";
import { playGameSound } from "./wavesGame.js";
import { detectBackflip, detectFrontflip } from "./wavesGestures.js";
import { showPopup } from "./wavesGrind.js";
import { behindWave, waveGap } from "./wavesLoop.js";
import { steerTowardMouse } from "./wavesPhysics.js";
import { earnStampsFor, STAMPS } from "./wavesStamps.js";
import { checkDoneTrick } from "./wavesTricks.js";
import { placeRipples } from "./wavesWater.js";

const FLIP_STAMPS = [
    { atLeast: 1, stamp: STAMPS.easyFlip },
    { atLeast: 3, stamp: STAMPS.flipStar },
    { atLeast: 10, stamp: STAMPS.maxFlips }
];

const SPIN_STAMPS = [
    { atLeast: 3, stamp: STAMPS.easySpin },
    { atLeast: 7, stamp: STAMPS.superSpin },
    { atLeast: 10, stamp: STAMPS.maxSpin }
];

const GRIND_STAMPS = [
    { atLeast: 100, stamp: STAMPS.easyGrind },
    { atLeast: 700, stamp: STAMPS.superGrind },
    { atLeast: 1200, stamp: STAMPS.maxGrind }
];

const LANDING_RESETS = {
    jumped: false,
    flipSpeed: 0,
    flipAngle: 0,
    backflipTest: 1,
    frontflipTest: 1,
    backSpinTest: 1,
    frontSpinTest: 1,
    spinSpeed: 0,
    flipPoints: 0,
    grindPoints: 0,
    holdPoints: 0,
    flipsMade: 0,
    spinsInCurrentJump: 0
};

export function showScore(game) {
    getClip(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
}

function badLanding(game, view) {
    if(game.jumped != true) {
        return;
    }

    const ahead = waveGap(view, -1100) > 0;
    if(game.doingTrick == true || ahead) {
        game.balance -= 100;
    }

    if(game.doingTrick != true && !ahead) {
        game.balance -= 80;
        playGameSound(game, "agliss1");
    }

    game.doingTrick = false;
    game.doingAdvancedTrick = false;
}

function landingSound(game) {
    if(game.flipsMade < 1) {
        return;
    }

    if(game.flipsMade < 3) {
        playGameSound(game, "achord2");
        return;
    }

    playGameSound(game, game.flipsMade < 6 ? "achord3" : "achord1");
}

function landingPopup(game, view) {
    if(!(game.flipsMade + game.grindPoints + game.holdPoints > 0 && behindWave(view, -1100))) {
        return;
    }

    game.pointsPopupCount = game.flipPoints + game.grindPoints + game.holdPoints;
    game.stylePointsCount += game.pointsPopupCount;
    game.totalHoldPoints += game.holdPoints;
    game.totalGrindPoints += game.grindPoints;
    showScore(game);
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = showPopup(game, 0, -100);
    getClip(popup, "flips_mc.flips_tf").text = flipLabel(game.flipsMade);
}

function goodLanding(game, view) {
    if(behindWave(view, -1100)) {
        game.balance = 100;
        game.didGrind = false;
    }

    if(!behindWave(view, -1100)) {
        game.balance -= 100;
    }

    if(game.flipAngle < 0) {
        game.flipAngle *= -1;
    }

    game.flipsMade = Math.round(game.flipAngle / 360);
    game.totalFlips += game.flipsMade;
    earnStampsFor(game, game.flipsMade, FLIP_STAMPS);
    earnStampsFor(game, game.spinsInCurrentJump, SPIN_STAMPS);
    landingSound(game);
    addFlipPoints(game);
    landingPopup(game, view);
    if(game.mostFlips < game.flipsMade) {
        game.mostFlips = game.flipsMade;
    }

    if(game.grindPoints > 0) {
        checkDoneTrick(game, "grind");
        earnStampsFor(game, game.pointsPopupCount, GRIND_STAMPS);
    }

    if(game.flipsMade > 0) {
        checkDoneTrick(game, "flip");
    }
}

export function landing(game, view) {
    const { player } = view;
    game.backflipTest = 1;
    game.frontflipTest = 1;
    game.spinTest = 1;
    game.recordedMouseX = undefined;
    game.stabilizing = false;
    placeRipples(game);
    const tilted = player.angle > 80 || player.angle < -80;
    if(game.falling == true) {
        game.wipeout = true;
        game.balance -= 100;
    }

    if(game.falling != true && tilted) {
        badLanding(game, view);
    }

    if(game.falling != true && !tilted && game.jumped == true) {
        goodLanding(game, view);
    }

    player.angle = -1 * game.angle;
    Object.assign(game, LANDING_RESETS);
}

function startFalling(game, player) {
    if(!(game.balance < 100 && game.wipeout == false)) {
        return;
    }

    if(game.falling == false) {
        playGameSound(game, "agliss2");
    }

    game.falling = true;
    player.angle = 0;
    game.balance = 80;
}

function stabilizeFlip(game) {
    if(!(game.mouseIsDown == true && game.falling == false && game.grinding == false)) {
        game.stabilizing = false;
        return;
    }

    game.backflipTest = 0;
    game.frontflipTest = 0;
    slowFlip(game);
    steerTowardMouse(game);
    if(game.flipSpeed < 0) {
        stabilizeBackflip(game);
    }

    if(game.flipSpeed > 0) {
        stabilizeFrontflip(game);
    }

    game.stabilizing = true;
}

export function airborne(game, view) {
    const { player, wave } = view;
    startFalling(game, player);
    game.jumped = true;
    getClip(game.root, "playerswake.ripples.ripple" + (game.rippleIndex + 1)).x = 0;
    game.playerX += 1;
    if(game.puffleX < 12) {
        game.puffleX += 1;
    }

    if(game.grinding == false) {
        wave.x -= Math.round(game.riskLevel / 100);
    }

    if(game.grinding != false) {
        game.riskLevel = 0;
    }

    detectBackflip(game);
    detectFrontflip(game);
    game.flipSpeed = Math.max(-62, Math.min(62, game.flipSpeed));
    stabilizeFlip(game);
    player.angle += game.flipSpeed;
    game.flipAngle += game.flipSpeed;
}
