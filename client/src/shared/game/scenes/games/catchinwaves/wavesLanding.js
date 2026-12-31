import { getClip } from "../timeline/player/missingClip.js";
import { playGameSound, behindWave, waveGap } from "./wavesGame.js";
import { earnStampsFor, STAMPS } from "./wavesHelper.js";
import { steerTowardMouse, easeDefault, leanTowardAngle, lowestCount, mouseAngle } from "./wavesPlayer.js";
import { addFlipPoints, flipLabel, slowFlip, stabilizeBackflip, stabilizeFrontflip, detectBackflip, detectFrontflip, checkDoneTrick } from "./wavesTricks.js";
import { placeRipples } from "./wavesWater.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const FLIP_STAMPS = {
    1: STAMPS.easyFlip,
    3: STAMPS.flipStar,
    10: STAMPS.maxFlips
};

const SPIN_STAMPS = {
    3: STAMPS.easySpin,
    7: STAMPS.superSpin,
    10: STAMPS.maxSpin
};

const GRIND_STAMPS = {
    100: STAMPS.easyGrind,
    700: STAMPS.superGrind,
    1200: STAMPS.maxGrind
};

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

const TUBE_STAMPS = {
    100: STAMPS.easyTube,
    1000: STAMPS.superTube,
    5000: STAMPS.maxTube
};

const TUBE_RESETS = {
    pointsPopupCount: 0,
    shootingthetube: false,
    tubePoints: 0,
    tubePointCount: 10,
    defaultTubePointCount: 10
};

function showScore(game) {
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
    trackEarned("trick", game.pointsPopupCount);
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
    earnStampsFor(game.flipsMade, FLIP_STAMPS);
    earnStampsFor(game.spinsInCurrentJump, SPIN_STAMPS);
    landingSound(game);
    addFlipPoints(game);
    landingPopup(game, view);
    if(game.mostFlips < game.flipsMade) {
        game.mostFlips = game.flipsMade;
    }

    if(game.grindPoints > 0) {
        checkDoneTrick(game, "grind");
        earnStampsFor(game.pointsPopupCount, GRIND_STAMPS);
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

function grindTick(game) {
    if(game.grindPointCount > 0) {
        game.grindPointCount -= 1;
        return;
    }

    game.grindPoints += 1;
    if(game.doingTrick == true) {
        game.totalTrickGrindPoints += 1;
    }

    if(game.doingAdvancedTrick == true) {
        game.grindPoints += 1;
    }

    game.lowestGrindPointCount = lowestCount(game);
    game.defaultGrindPointCount = easeDefault(game.defaultGrindPointCount, game.lowestGrindPointCount);
    game.grindPointCount = game.defaultGrindPointCount;
}

export function showPopup(game, xOffset, yOffset) {
    const wake = getClip(game.root, "playerswake");
    const player = getClip(game.root, "player");
    if(wake.removed) {
        return null;
    }

    const popup = wake.attach("popuppoints", "popup", 200);
    getClip(popup, "points_mc.points_tf").text = String(game.pointsPopupCount);
    popup.x = player.x - wake.x + xOffset;
    popup.y = player.y - wake.y + yOffset;

    return popup;
}

export function grindingfunction(game) {
    const player = getClip(game.root, "player");
    game.playerY = 0;
    game.playerYmomentum = 0;
    game.grinding = true;
    game.flipSpeed = 0;
    game.backflipTest = 1;
    game.frontflipTest = 1;
    mouseAngle(game);
    leanTowardAngle(player, game.angle);
    if(player.angle >= 80 || player.angle <= -80) {
        game.balance -= 100;
        game.wipeout = true;
        player.angle = 0;
        game.grinding = false;
    }

    if(game.flipAngle < 0) {
        game.flipAngle *= -1;
    }

    game.flipsMade = Math.round(game.flipAngle / 360);
    grindTick(game);
    addFlipPoints(game);
    if(game.grindPoints <= 0) {
        return;
    }

    game.pointsPopupCount = game.flipPoints + game.grindPoints + game.holdPoints;
    const popup = showPopup(game, 0, -100);
    game.flipPoints = 0;
    getClip(popup, "flips_mc.flips_tf").text = flipLabel(game.flipsMade);
}

export function stopGrinding(game) {
    getClip(game.root, "playerswake.popup").gotoAndStop(1);
    game.playerY = -10;
    game.grinding = false;
    game.didGrind = true;
    if(game.mostGrindPoints < game.grindPoints) {
        game.mostGrindPoints = game.grindPoints;
    }

    if(game.gameplay == false) {
        game.pointsPopupCount = 0;
    }

    game.grindPointCount = 1;
    game.defaultGrindPointCount = 1;
}

function holdCountFor(game) {
    const flipped = game.flipsMade > 0;
    if(game.doingAdvancedTrick == true) {
        return flipped ? 0 : 1;
    }

    return flipped ? 1 : 2;
}

export function holdTick(game) {
    if(game.holdPointCount > 0) {
        game.holdPointCount -= 1;
        return;
    }

    game.holdPoints += 1;
    game.holdPointCount = holdCountFor(game);
}

function tubeTick(game) {
    if(game.tubePointCount > 0) {
        game.tubePointCount -= 1;
        return;
    }

    game.riskLevel += 1;
    game.tubePoints += 1;
    for(const bonusFrom of [1000, 2000, 3000]) {
        if(game.tubePoints > bonusFrom) {
            game.tubePoints += 1;
        }
    }

    game.lowestTubePointCount = lowestCount(game);
    game.defaultTubePointCount = easeDefault(game.defaultTubePointCount, game.lowestTubePointCount);
    game.tubePointCount = game.defaultTubePointCount;
}

function shootTube(game) {
    game.shootingthetube = true;
    tubeTick(game);
    if(!(game.tubePoints > 0)) {
        return;
    }

    game.pointsPopupCount = game.tubePoints;
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = showPopup(game, 100, -20);
    getClip(popup, "flips_mc.flips_tf").text = "";
}

export function rippleScale(game, player) {
    const index = game.rippleIndex == -1 ? game.rippleIndex - 40 : game.rippleIndex + 1;
    getClip(game.root, "playerswake.ripples.ripple" + index).scaleY = player.scaleY * 2 - 1.5;
}

function tubeSound(game) {
    if(game.tubePoints > 1000) {
        playGameSound(game, "dchord2");
        return;
    }

    if(game.tubePoints > 10) {
        playGameSound(game, "dchord1");
    }
}

function cashTube(game) {
    tubeSound(game);
    game.stylePointsCount += game.tubePoints;
    trackEarned("tube", game.tubePoints);
    showScore(game);
    game.totalTubePoints += game.tubePoints;
    if(game.mostTubePoints < game.tubePoints) {
        game.mostTubePoints = game.tubePoints;
    }

    checkDoneTrick(game, "shootingthetube");
    earnStampsFor(game.tubePoints, TUBE_STAMPS);
}

export function tube(game, view) {
    if(waveGap(view, -1000) > 0 && game.onWater == true && game.gameplay == true) {
        shootTube(game);
        return;
    }

    if(game.gameplay == true && game.shootingthetube == true) {
        cashTube(game);
    }

    Object.assign(game, TUBE_RESETS);
}
