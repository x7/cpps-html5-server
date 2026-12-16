import { getClip } from "../timeline/player/missingClip.js";
import { playGameSound } from "./wavesGame.js";
import { shootTube } from "./wavesGrind.js";
import { showScore } from "./wavesLanding.js";
import { waveGap } from "./wavesLoop.js";
import { earnStampsFor, STAMPS } from "./wavesStamps.js";
import { checkDoneTrick } from "./wavesTricks.js";

const TUBE_STAMPS = [
    { atLeast: 100, stamp: STAMPS.easyTube },
    { atLeast: 1000, stamp: STAMPS.superTube },
    { atLeast: 5000, stamp: STAMPS.maxTube }
];

const TUBE_RESETS = {
    pointsPopupCount: 0,
    shootingthetube: false,
    tubePoints: 0,
    tubePointCount: 10,
    defaultTubePointCount: 10
};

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
    showScore(game);
    game.totalTubePoints += game.tubePoints;
    if(game.mostTubePoints < game.tubePoints) {
        game.mostTubePoints = game.tubePoints;
    }

    checkDoneTrick(game, "shootingthetube");
    earnStampsFor(game, game.tubePoints, TUBE_STAMPS);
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
