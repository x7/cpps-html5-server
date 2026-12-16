import { getClip } from "../timeline/player/missingClip.js";
import { balanceCheck, riskAndDanger } from "./wavesBalance.js";
import { camera } from "./wavesCamera.js";
import { runCompetition, runFreestyle, runSurvival } from "./wavesChallenges.js";
import { playerFrame, puffleFrame, scoring } from "./wavesFrames.js";
import { updateJudgeScores, showJudgeScores } from "./wavesJudges.js";
import { airborne, landing } from "./wavesLanding.js";
import { movement, puffleSteering, surfaceState, verticalMove, waveMove } from "./wavesMovement.js";
import { followMouse } from "./wavesPhysics.js";
import { placeDebris } from "./wavesDebris.js";
import { earnStamp, STAMPS } from "./wavesStamps.js";
import { showTips } from "./wavesTips.js";
import { checkTricks, countHeldCombo } from "./wavesTricks.js";
import { rippleScale, tube } from "./wavesTube.js";

const EASY_JUMP_HEIGHT = -375;
const HIGH_JUMP_HEIGHT = -900;
const CHALLENGES = { freestyle: runFreestyle, competition: runCompetition, survival: runSurvival };

function nodes(game) {
    const root = game.root;

    return {
        player: getClip(root, "player"),
        puffle: getClip(root, "puffle"),
        wave: getClip(root, "wave"),
        map: getClip(root, "map"),
        water: getClip(root, "map.water")
    };
}

export function waveGap(view, offset) {
    return view.wave.x - (offset + view.player.x - 480);
}

export function behindWave(view, offset) {
    return waveGap(view, offset) < 0;
}

function waveFinished(game, view) {
    if(game.playerX < 20 && game.wipeout == false) {
        game.playerX = 20;
    }

    if(!(view.wave.x > 100 && game.gameplay == true)) {
        return;
    }

    game.gameplay = false;
    view.water.gotoAndStop("shallow");
    getClip(game.root, "watersurface.watertop").gotoAndStop("hide");
    const ripples = getClip(game.root, "playerswake.ripples");
    ripples.x -= 1000;
    getClip(ripples, "debri").y += 1000;
    getClip(ripples, "debri2").y += 1000;
}

function playstyleTick(game, view) {
    if(game.playstyle == "freestyle") {
        showTips(game);
    }

    if(game.playstyle == "competition") {
        updateJudgeScores(game);
        showJudgeScores(game);
    }

    if(game.playstyle == "survival") {
        placeDebris(game);
    }

    if(game.gameplay == true && game.waveEnding == false) {
        getClip(game.root, "watersurface").y = view.water.y + 502;
    }

    const height = view.player.y - (view.water.y - view.map.y);
    if(height < EASY_JUMP_HEIGHT) {
        earnStamp(game, STAMPS.easyJump);
    }

    if(height < HIGH_JUMP_HEIGHT) {
        earnStamp(game, STAMPS.highJump);
    }
}

export function mainLoop(game) {
    if(game.gameplay == true) {
        CHALLENGES[game.playstyle](game);
    }

    const view = nodes(game);
    surfaceState(game, view);
    puffleSteering(game, view);
    if(game.onWater == true && game.wipeout == false) {
        followMouse(game);
    }

    if(game.gameplay == true) {
        checkTricks(game);
        countHeldCombo(game);
    }

    movement(game);
    camera(game, view.player);
    verticalMove(game, view);
    waveMove(game, view);
    if(game.onWater == true && game.wipeout == false) {
        landing(game, view);
    }

    if(game.onWater == false) {
        airborne(game, view);
    }

    rippleScale(game, view.player);
    tube(game, view);
    riskAndDanger(game, view);
    balanceCheck(game, view);
    scoring(game);
    playerFrame(game, view.player);
    getClip(view.player, "board").gotoAndStop(game.boardArt + 1);
    puffleFrame(game, view);
    waveFinished(game, view);
    playstyleTick(game, view);
}
