import { getClip } from "../timeline/player/missingClip.js";
import { holdTick, showPopup } from "./wavesGrind.js";

const SLOW_DOWN_STEPS = [
    { above: 20, amount: 10 },
    { above: 10, amount: 5 },
    { above: 0, amount: 1 }
];

const STABILIZE_STEPS = [
    { above: 120, fastTurn: 120, slowTurn: 40 },
    { above: 60, fastTurn: 60, slowTurn: 20 },
    { above: 30, fastTurn: 30, slowTurn: 10 },
    { above: 10, fastTurn: 10, slowTurn: 4 }
];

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

export function slowFlip(game) {
    const step = SLOW_DOWN_STEPS.find(({ above }) => Math.abs(game.flipSpeed) > above);
    if(step != null) {
        game.flipSpeed -= Math.sign(game.flipSpeed) * step.amount;
    }
}

function stabilizeSide(game, player, direction, side) {
    const step = STABILIZE_STEPS.find(({ above }) => player.angle * side > above);
    if(step != null) {
        const turn = game.flipSpeed * direction > 20 ? step.fastTurn : step.slowTurn;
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
