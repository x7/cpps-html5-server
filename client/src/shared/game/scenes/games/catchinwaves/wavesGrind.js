import { getClip } from "../timeline/player/missingClip.js";
import { addFlipPoints, flipLabel } from "./wavesFlips.js";
import { easeDefault, leanTowardAngle, lowestCount, mouseAngle } from "./wavesPhysics.js";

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

export function shootTube(game) {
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
