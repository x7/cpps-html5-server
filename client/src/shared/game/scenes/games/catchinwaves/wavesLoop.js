import { mc } from "./wavesHelper.js";
import { hitTestPoint } from "./wavesClip.js";
import * as physics from "./wavesPhysics.js";
import { tricksfunction, holdTrickTotals, checkDoneTrick, detectAchievement, placedebris } from "./wavesTricks.js";
import { displaytips } from "./wavesTips.js";
import { determinejudgescores, displayjudgescores } from "./wavesJudges.js";
import { determineChallengefreestyle, determineChallengecompetition, determineChallengesurvival, puffleTrick, puffleState, puffleboundary, playGameSound } from "./wavesGame.js";

const CHALLENGES = { freestyle: determineChallengefreestyle, competition: determineChallengecompetition, survival: determineChallengesurvival };

const LANDING_ACHIEVEMENTS = [
    ["didAnyFlipDone", "flipsmade", 0, 95], ["didTripleFlipDone", "flipsmade", 2, 101], ["didTenFlipDone", "flipsmade", 9, 109],
    ["didThreeSpinDone", "spinsInCurrentJump", 2, 104], ["didSevenSpinDone", "spinsInCurrentJump", 6, 105], ["didTenSpinDone", "spinsInCurrentJump", 9, 112]
];

const GRIND_ACHIEVEMENTS = [["didGrindEasyDone", "pointsPopupCount", 99, 97], ["didGrindMedDone", "pointsPopupCount", 699, 106], ["didGrindHardDone", "pointsPopupCount", 1199, 107]];

const TUBE_ACHIEVEMENTS = [["didTubeEasyDone", "tubepoints", 99, 96], ["didTubeMedDone", "tubepoints", 999, 103], ["didTubeHardDone", "tubepoints", 4999, 111]];

const FLIP_SOUNDS = [[6, "achord1"], [3, "achord3"], [1, "achord2"]];

const LANDING_RESETS = {
    jumped: false, flipspeed: 0, flipdegree: 0, backfliptest: 1, frontfliptest: 1, backspintest: 1, frontspintest: 1,
    spinspeed: 0, flippoints: 0, grindpoints: 0, holdpoints: 0, flipsmade: 0, spinsInCurrentJump: 0
};

const TUBE_RESETS = { pointsPopupCount: 0, shootingthetube: false, tubepoints: 0, tubepointcount: 10, defaulttubepointcount: 10 };

function nodes(game) {
    const root = game.root;

    return {
        player: mc(root, "player"),
        puffle: mc(root, "puffle"),
        wave: mc(root, "wave"),
        map: mc(root, "map"),
        water: mc(root, "map.water")
    };
}

function checkAchievements(game, list) {
    for(const [flag, name, limit, id] of list) {
        if(game[flag] == false && game[name] > limit) {
            game[flag] = true;
            detectAchievement(game, id);
        }
    }
}

function showScore(game) {
    mc(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
}

function waveGap(view, offset) {
    return view.wave.x - (offset + view.player.x - 480);
}

function behindWave(view, offset) {
    return waveGap(view, offset) < 0;
}

function surfaceState(game, view) {
    const { player, puffle, water } = view;
    game.puffleOnwater = hitTestPoint(water, puffle.x, puffle.y - 20, true);
    const grindLimit = -1200 - (game.wavespeed - 4) * 10;
    const canGrind = game.mouseisdown == true && game.jumped == true && player.rotation < 80 && player.rotation > -80;
    const ready = canGrind && behindWave(view, grindLimit) && game.balance == 100 && game.waveending == false;
    if(ready && hitTestPoint(water, player.x, player.y, true)) {
        physics.grindingfunction(game);
        return;
    }

    if(game.grinding == true) {
        physics.endgrindingfunction(game);
        return;
    }

    if(hitTestPoint(water, player.x, player.y - 10, true)) {
        game.onwater = true;
        game.grinding = false;

        return;
    }

    physics.intheairfunction(game);
}

function puffleSteering(game, view) {
    const { player, puffle } = view;
    if(game.puffleOnwater == true && game.wipeout == false) {
        physics.steerpufflefunction(game);
    }

    if(game.wipeout == true) {
        puffle.x += 100 - game.playerX;
    }

    if(game.hasPuffle == true) {
        puffleboundary(game);
    }

    if(puffle.y > player.y && game.pufflebehindplayer == true) {
        physics.swappuffle(game);
        game.pufflebehindplayer = false;
    }

    if(puffle.y < player.y && game.pufflebehindplayer == false) {
        physics.swappuffle(game);
        game.pufflebehindplayer = true;
    }
}

function applyMomentum(game) {
    if(game.wipeout == false) {
        game.playerY += game.playerYmomentum;
        game.playerX += game.playerXmomentum;

        return;
    }

    game.playerYmomentum = 0;
    game.playerXmomentum = 0;
    if(Math.round(game.playerX) == 0) {
        game.playerX = 0;
        return;
    }

    if(game.playerX > 0) {
        game.playerX -= 1;
    }
}

function movement(game) {
    if(game.doingtrick == true) {
        game.basictrickpoints += 1;
    }

    if(game.playerX > 0) {
        game.playerDirection = "RIGHT";
    }

    if(game.playerX < 0) {
        game.playerDirection = "LEFT";
    }

    if(game.onwater == false && game.grinding == false) {
        game.playerY += game.gravity;
        game.playerYmomentum = 0;
        game.playerXmomentum = 0;
    }

    if(game.puffleOnwater == false) {
        game.puffleY += game.gravity;
    }

    if(game.puffleOnwater == false && game.puffleJumped == false) {
        game.puffleJumped = true;
        puffleTrick(game);
    }

    physics.calculatefriction(game);
    applyMomentum(game);
    physics.calculateplayerspeed(game);
    physics.playermovingright(game);
}

function lockedCamera(player, target) {
    if(Math.round(player.x) == target) {
        player.x = target;
        return;
    }

    player.x += player.x > target ? -1 : 1;
}

function easingCamera(game, player) {
    if(player.x > game.playercamera) {
        player.x -= (player.x - game.playercamera) / 20;
        return;
    }

    if(player.x < game.playercamera) {
        player.x += 1;
        return;
    }

    if(player.x == game.playercamera) {
        game.playercamera = "freeroam";
    }
}

function freeCamera(game, player) {
    if(game.balance < 100) {
        player.x += (game.balance - 100) / 10;
    }

    if(!(game.balance < 100) && game.playerY > 0 && game.onwater == true) {
        player.x += game.playerY / 4;
    }

    if(player.x >= 480) {
        player.x = 480;
    }

    if(!(game.challengecount < game.challengecountgoal)) {
        return;
    }

    if(player.x >= 480 && game.playerY > 0) {
        game.challengecount += Math.round(game.playerY / 10);
        return;
    }

    if(game.stylePointsCount > game.challengecount) {
        game.challengecount += 1;
    }
}

function camera(game, player) {
    if(!(game.gameplay == true && game.wipeout == false)) {
        return;
    }

    if(game.playercamera == 480) {
        lockedCamera(player, 480);
    }

    if(game.playercamera == 200) {
        easingCamera(game, player);
    }

    if(game.playercamera == "freeroam") {
        freeCamera(game, player);
    }
}

function verticalMove(game, view) {
    const { player, puffle, water } = view;
    const sinking = player.y > 380 && game.playerY > 0;
    if(sinking && water.y > -150) {
        physics.playermovingvertical(game);
    }

    const rising = !sinking && player.y < 100 && game.playerY < 0;
    if(rising) {
        physics.playermovingvertical(game);
    }

    if(!sinking && !rising) {
        player.y += game.playerY;
    }

    puffle.x += game.puffleX;
    puffle.y += game.puffleY;
}

function waveMove(game, view) {
    const { player, wave, map, water } = view;
    if(game.gameplay == false) {
        physics.wavesrising(game);
    }

    mc(game.root, "playerswake.watermask").y = water.y;
    physics.loopwatersurface(game);
    wave.y = water.y;
    wave.x += game.wavespeed + game.tubepoints / 1000;
    if(game.wipeout == false) {
        physics.pullingahead(game);
    }

    if(game.wipeout != false) {
        wave.x += 100 - game.playerX;
    }

    game.lastplayerY = player.y;
    if(wave.x < game.waveXlimit) {
        wave.x = game.waveXlimit;
    }

    const curl = mc(game.root, "wavecurl");
    curl.x = wave.x + 1510;
    curl.y = water.y - map.y;
    physics.keepcharactersonscreen(game);
    physics.playerperspective(game);
    if(game.hasPuffle == true) {
        physics.puffleperspective(game);
    }
}

function badLanding(game, view) {
    if(game.jumped != true) {
        return;
    }

    const ahead = waveGap(view, -1100) > 0;
    if(game.doingtrick == true || ahead) {
        game.balance -= 100;
    }

    if(game.doingtrick != true && !ahead) {
        game.balance -= 80;
        playGameSound(game, "agliss1");
    }

    game.doingtrick = false;
    game.doingAdvancedTrick = false;
}

function landingSound(game) {
    for(const [limit, sound] of FLIP_SOUNDS) {
        if(game.flipsmade >= limit) {
            playGameSound(game, sound);
            return;
        }
    }
}

function landingPopup(game, view) {
    if(!(game.flipsmade + game.grindpoints + game.holdpoints > 0 && behindWave(view, -1100))) {
        return;
    }

    game.pointsPopupCount = game.flippoints + game.grindpoints + game.holdpoints;
    game.stylePointsCount += game.pointsPopupCount;
    game.totalholdpoints += game.holdpoints;
    game.totalgrindpoints += game.grindpoints;
    showScore(game);
    if(game.wipeout == true) {
        game.pointsPopupCount = 0;
    }

    const popup = physics.showPopup(game, 0, -100);
    mc(popup, "flips_mc.flips_tf").text = physics.flipLabel(game.flipsmade);
}

function goodLanding(game, view) {
    if(behindWave(view, -1100)) {
        game.balance = 100;
        game.didgrind = false;
    }

    if(!behindWave(view, -1100)) {
        game.balance -= 100;
    }

    if(game.flipdegree < 0) {
        game.flipdegree *= -1;
    }

    game.flipsmade = Math.round(game.flipdegree / 360);
    game.totalflips += game.flipsmade;
    checkAchievements(game, LANDING_ACHIEVEMENTS);
    landingSound(game);
    physics.addFlipPoints(game);
    landingPopup(game, view);
    if(game.mostflips < game.flipsmade) {
        game.mostflips = game.flipsmade;
    }

    if(game.grindpoints > 0) {
        checkDoneTrick(game, "grind");
        checkAchievements(game, GRIND_ACHIEVEMENTS);
    }

    if(game.flipsmade > 0) {
        checkDoneTrick(game, "flip");
    }
}

function landing(game, view) {
    const { player } = view;
    game.backfliptest = 1;
    game.frontfliptest = 1;
    game.spintest = 1;
    game.recordmouseXS = undefined;
    game.stabilizing = false;
    physics.placeripplefunction(game);
    const tilted = player.rotation > 80 || player.rotation < -80;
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

    player.rotation = -1 * game.angle;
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
    player.rotation = 0;
    game.balance = 80;
}

function stabilizeFlip(game) {
    if(!(game.mouseisdown == true && game.falling == false && game.grinding == false)) {
        game.stabilizing = false;
        return;
    }

    game.backfliptest = 0;
    game.frontfliptest = 0;
    physics.slowflipspeed(game);
    physics.steerplayertowardmouse(game);
    if(game.flipspeed < 0) {
        physics.stabilizingbackflip(game);
    }

    if(game.flipspeed > 0) {
        physics.stabilizingfrontflip(game);
    }

    game.stabilizing = true;
}

function airborne(game, view) {
    const { player, wave } = view;
    startFalling(game, player);
    game.jumped = true;
    mc(game.root, "playerswake.ripples.ripple" + (game.ripplei + 1)).x = 0;
    game.playerX += 1;
    if(game.puffleX < 12) {
        game.puffleX += 1;
    }

    if(game.grinding == false) {
        wave.x -= Math.round(game.risklevel / 100);
    }

    if(game.grinding != false) {
        game.risklevel = 0;
    }

    physics.detectbackflipgesture(game);
    physics.detectfrontflipgesture(game);
    game.flipspeed = Math.max(-62, Math.min(62, game.flipspeed));
    stabilizeFlip(game);
    player.rotation += game.flipspeed;
    game.flipdegree += game.flipspeed;
}

function rippleScale(game, player) {
    const idx = game.ripplei == -1 ? game.ripplei - 40 : game.ripplei + 1;
    mc(game.root, "playerswake.ripples.ripple" + idx).yscale = player.yscale * 2 - 150;
}

function tubeSound(game) {
    if(game.tubepoints > 1000) {
        playGameSound(game, "dchord2");
        return;
    }

    if(game.tubepoints > 10) {
        playGameSound(game, "dchord1");
    }
}

function cashTube(game) {
    tubeSound(game);
    game.stylePointsCount += game.tubepoints;
    showScore(game);
    game.totaltubepoints += game.tubepoints;
    if(game.mosttubepoints < game.tubepoints) {
        game.mosttubepoints = game.tubepoints;
    }

    checkDoneTrick(game, "shootingthetube");
    checkAchievements(game, TUBE_ACHIEVEMENTS);
}

function tube(game, view) {
    if(waveGap(view, -1000) > 0 && game.onwater == true && game.gameplay == true) {
        physics.shootingthetubefunction(game);
        return;
    }

    if(game.gameplay == true && game.shootingthetube == true) {
        cashTube(game);
    }

    Object.assign(game, TUBE_RESETS);
}

function riskAndDanger(game, view) {
    const { player, water } = view;
    game.candoweaktrick = game.onwater == true && game.gameplay == true;
    if(game.risklevel > 0 && game.shootingthetube == false) {
        game.risklevel -= 1;
        if(game.onwater == true) {
            game.risklevel = 0;
        }
    }

    const penalty = game.doingtrick == true ? 100 : 1;
    if(waveGap(view, -550) > 0 && game.onwater == true) {
        game.balance -= penalty;
    }

    const tooDeep = player.y > 380 && water.y + game.baseoffset < -150;
    if(tooDeep) {
        game.balance -= 100;
    }

    if(!tooDeep && player.y - water.y - game.baseoffset > 410) {
        game.balance -= penalty;
    }

    if(game.balancecount > 0) {
        game.balancecount -= 1;
    }

    if(game.balance < 0) {
        game.balance = 0;
    }
}

function speedRecovery(game) {
    if(game.playerspeed <= 11) {
        return 6;
    }

    if(game.playerspeed <= 16) {
        return 4;
    }

    if(game.playerspeed <= 20) {
        return 2;
    }

    return game.balance < 50 ? -0.5 : 1;
}

function recoverBalance(game, view) {
    const { player, water } = view;
    if(game.totalbalance > 0) {
        game.totalbalance -= 0.5;
    }

    const steady = player.y - water.y < 410 && behindWave(view, -500) && game.onwater == true;
    if(steady) {
        game.balance += game.mouseisdown == true ? 4 : 0;
        game.balance += game.lean == "back" ? 4 : 0;
        game.balance += speedRecovery(game);
    }

    if(!steady && game.playerspeed > 20 && game.balance < 50) {
        game.balance -= 0.5;
    }

    game.balancecount = 2;
}

function balanceCheck(game, view) {
    if(game.balance < 1) {
        game.wipeout = true;
        view.player.rotation = 0;
        mc(game.root, "screeninterface.livesRemaining.boardRemaining").gotoAndStop("break");
    }

    if(!(game.balance < 1) && game.balance < 100 && game.balancecount <= 0) {
        recoverBalance(game, view);
    }

    if(game.balance > 100) {
        game.balance = 100;
    }
}

function scoring(game) {
    if(game.hasPuffle == true && game.gameplay == true) {
        puffleState(game);
    }

    if(game.gameplay != true) {
        return;
    }

    if(game.playstyle != "survival") {
        game.coinsCountTotal = Math.round(game.stylePointsCount / 10);
        return;
    }

    game.survivalScoreCount = Math.round(game.distancetravelled / 100) * 200;
    mc(game.root, "screeninterface.displayscore.survivalScore_tf").text = String(Math.round(game.stylePointsCount) + Math.round(game.survivalScoreCount));
    game.coinsCountTotal = Math.round(game.stylePointsCount / 10) + Math.round(game.survivalScoreCount / 10);
}

function trickFrame(game, suffix, fallback) {
    return game.doingtrick == true ? game.trickType + suffix : fallback;
}

function playerFrame(game, player) {
    const boardFrame = game.boardart + 1;
    if(game.wipeout == true) {
        player.gotoAndStop(game.sharkBite == true ? "sharkattacked" : "wipeout");
        return;
    }

    if(game.stabilizing == true) {
        player.gotoAndStop(trickFrame(game, "stabilizing", "stabilizing"));
        return;
    }

    if(game.grinding == true) {
        player.gotoAndStop(trickFrame(game, "grinding", "grinding"));
        mc(player, "penguin.board").gotoAndStop(boardFrame);

        return;
    }

    if(game.balance < 100) {
        offBalanceFrame(game, player);
        return;
    }

    if(game.doingtrick == true) {
        player.gotoAndStop(game.trickType);
        return;
    }

    if(game.doingtrick == false) {
        player.gotoAndStop("normal" + game.lean);
        game.trickType = "none";
    }
}

function offBalanceFrame(game, player) {
    if(game.onwater == true) {
        player.gotoAndStop("offbalance");
        mc(player, "penguin").gotoAndStop(Math.round(game.balance + 1));

        return;
    }

    if(game.onwater == false) {
        player.gotoAndStop("falling");
    }
}

function puffleMood(game, view) {
    const { puffle, wave } = view;
    if(wave.x > -150 && game.balance < 1) {
        puffle.gotoAndStop("gone");
        return;
    }

    if(game.puffleOnwater != true) {
        return;
    }

    const scared = game.wavespeed > game.defaultwavespeed || wave.x - puffle.x > -1500;
    puffle.gotoAndStop(scared ? "scared" : "normal");
}

function puffleFrame(game, view) {
    puffleMood(game, view);
    if(game.puffleOnwater == true) {
        view.puffle.rotation = game.puffleY * 1.5;
    }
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
    mc(game.root, "watersurface.watertop").gotoAndStop("hide");
    const ripples = mc(game.root, "playerswake.ripples");
    ripples.x -= 1000;
    mc(ripples, "debri").y += 1000;
    mc(ripples, "debri2").y += 1000;
}

function playstyleTick(game, view) {
    if(game.playstyle == "freestyle") {
        displaytips(game);
    }

    if(game.playstyle == "competition") {
        determinejudgescores(game);
        displayjudgescores(game);
    }

    if(game.playstyle == "survival") {
        placedebris(game);
    }

    if(game.gameplay == true && game.waveending == false) {
        mc(game.root, "watersurface").y = view.water.y + 502;
    }

    const height = view.player.y - (view.water.y - view.map.y);
    if(game.didJumpEasyDone == false && height < -375) {
        game.didJumpEasyDone = true;
        detectAchievement(game, 102);
    }

    if(game.didJumpHardDone == false && height < -900) {
        game.didJumpHardDone = true;
        detectAchievement(game, 110);
    }
}

export function mainLoop(game) {
    if(game.gameplay == true) {
        CHALLENGES[game.playstyle](game);
    }

    const view = nodes(game);
    surfaceState(game, view);
    puffleSteering(game, view);
    if(game.onwater == true && game.wipeout == false) {
        physics.mousecontrolling(game);
    }

    if(game.gameplay == true) {
        tricksfunction(game);
        holdTrickTotals(game);
    }

    movement(game);
    camera(game, view.player);
    verticalMove(game, view);
    waveMove(game, view);
    if(game.onwater == true && game.wipeout == false) {
        landing(game, view);
    }

    if(game.onwater == false) {
        airborne(game, view);
    }

    rippleScale(game, view.player);
    tube(game, view);
    riskAndDanger(game, view);
    balanceCheck(game, view);
    scoring(game);
    playerFrame(game, view.player);
    mc(view.player, "board").gotoAndStop(game.boardart + 1);
    puffleFrame(game, view);
    waveFinished(game, view);
    playstyleTick(game, view);
}
