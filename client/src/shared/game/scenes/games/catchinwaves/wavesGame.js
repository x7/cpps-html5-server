import { getClip } from "../timeline/player/missingClip.js";
import { playSound } from "../timeline/timelineGameHelper.js";
import { resetCounts, runCompetition, runFreestyle, runSurvival } from "./wavesChallenges.js";
import { random, STAMPS, placeInterface, placePlayer, placeShark, placeWorld, placeSurfaces, clearWorld, camera } from "./wavesHelper.js";
import { JUDGE_COUNT, showJudgeScores, updateJudgeScores } from "./wavesJudges.js";
import { airborne, landing, rippleScale, tube } from "./wavesLanding.js";
import { balanceCheck, riskAndDanger, movement, puffleSteering, surfaceState, verticalMove, waveMove, followMouse } from "./wavesPlayer.js";
import { showResetCutscene, showWaveCutscene, playerFrame, puffleFrame, scoring } from "./wavesScripts.js";
import { resetTips, showTips } from "./wavesTips.js";
import { checkTricks, countHeldCombo } from "./wavesTricks.js";
import { placeDebris } from "./wavesWater.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { countDistance } from "./wavesPuffle.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const NORMAL_BOARD = { speedBoost: 0, frame: 0 };
const SURFBOARDS = {
    701: { name: "Flame Surfboard", speedBoost: 0.5, frame: 1 },
    702: { name: "Daisy Surfboard", speedBoost: 0.5, frame: 3 },
    703: { name: "Silver Surfboard", speedBoost: 1, frame: 2 }
};
const SOUND_NAMES = ["splash4", "achord1", "achord2", "achord3", "agliss1", "agliss2", "dchord1", "dchord2"];

const LEVEL_START = {
    gameplay: true,
    rippleIndex: -1,
    rippleFrame: 1,
    waveOffset: 0,
    waveOffsetDirection: "up",
    gravity: 1,
    onWater: false,
    cutscenePlaced: false,
    playerX: 0,
    playercamera: 480,
    playerY: 0,
    puffleX: 12,
    puffleY: 0,
    falling: false,
    flipSpeed: 0,
    flipAngle: 0,
    flipsLanded: 0,
    flipsMade: 0,
    spinSpeed: 0,
    spinsInCurrentJump: 0,
    playerSpeed: 0,
    backflipTest: 0,
    frontflipTest: 0,
    frontSpinTest: 1,
    backSpinTest: 1,
    mouseIsDown: false,
    wipeout: false,
    balance: 100,
    balanceCount: 2,
    doingTrick: false,
    doingAdvancedTrick: false,
    trickType: "none",
    lastTrick: "none",
    jumped: true,
    flipPoints: 0,
    stabilizing: false,
    puffleJumped: true,
    baseOffset: 0,
    riskLevel: 0,
    grinding: false,
    didGrind: false,
    grindPoints: 0,
    holdPoints: 0,
    waveLimitX: -2000,
    waveEnding: false,
    pointsPopupCount: 0
};

const GAME_START = {
    ...LEVEL_START,
    quit: false,
    mostFlips: 0,
    totalFlips: 0,
    mostTubePoints: 0,
    totalTubePoints: 0,
    lean: "forward",
    mostGrindPoints: 0,
    grindPointCount: 1,
    defaultGrindPointCount: 1,
    totalGrindPoints: 0,
    totalTrickGrindPoints: 0,
    mostHoldPoints: 0,
    holdPointCount: 2,
    basicTrickPoints: 0,
    totalHoldPoints: 0,
    totalSpinJumps: 0,
    totalWaveStand: 0,
    totalSitStand: 0,
    totalHandDance: 0,
    totalWaveDance: 0,
    totalBreakdance: 0,
    waveOver: false,
    totalBalance: 100,
    challengecount: 0,
    challenge1Complete: false,
    wave1Complete: false,
    challenge2Complete: false,
    wave2Complete: false,
    challenge3Complete: false,
    wave3Complete: false,
    challenge4Complete: false,
    wave4Complete: false,
    airTime: 0,
    airTimeCount: 24,
    trickWait: 0,
    pufflePointCount: 0,
    numTricksDone: 0
};

const CHALLENGES = { freestyle: runFreestyle, competition: runCompetition, survival: runSurvival };

const PODIUM = [
    { scoreAbove: 9, prize: 500, screen: "endcompetitionfirst" },
    { scoreAbove: 7, prize: 300, screen: "endcompetitionsecond" },
    { scoreAbove: 5, prize: 100, screen: "endcompetitionthird" }
];

function readItems(game) {
    const board = SURFBOARDS[game.scene.getHandItem()] ?? NORMAL_BOARD;
    game.boardupgrade = board.speedBoost;
    game.boardArt = board.frame;
    game.hasPuffle = game.scene.hasRedPuffle();
}

function titleLoop(game) {
    const title = getClip(game.root, "titlescreen");
    getClip(title, "bg").gotoAndStop(game.teaser);
    getClip(title, "checks").gotoAndStop(game.showsTips == true ? "beginner" : game.playstyle);
    getClip(title, "bg.penguin.board").gotoAndStop(game.boardArt + 1);
}

export function showTitle(scene) {
    const game = scene.gameState;
    game.stylePointsCount = 0;
    game.coinsCountEarned = 0;
    game.coinsCountTotal = 0;
    game.prizeBonusCount = 0;
    game.survivalScoreCount = 0;
    readItems(game);
    const title = getClip(game.root, "titlescreen");
    title.gotoAndPlay("title");
    game.playstyle = "freestyle";
    game.teaser = "freestyle";
    game.showsTips = false;
    const exit = game.root.attach("exitbtn", "exitbtn", 106);
    exit.x = 740;
    exit.y = 20;
    getClip(title, "board").gotoAndStop(game.boardArt + 1);
    game.root.onEnterFrame = () => titleLoop(game);
}

function pickJudges(game) {
    const used = {};
    let number = 1;
    while(number <= 9) {
        const judge = random(JUDGE_COUNT) + 1;
        game["judge" + number] = judge;
        if(used[judge] == true) {
            continue;
        }

        used[judge] = true;
        number += 1;
    }
}

export function showDrop(scene) {
    const game = scene.gameState;
    const cutscene = getClip(game.root, "cutscene");
    if(game.playstyle == "freestyle") {
        cutscene.gotoAndPlay(game.hasPuffle == true ? "liftedpuffletrue" : "liftedpufflefalse");
        getClip(cutscene, "introlaunch.competitors").visible = false;

        return;
    }

    if(game.playstyle == "competition") {
        cutscene.gotoAndStop("judges");
        pickJudges(game);

        return;
    }

    cutscene.gotoAndStop("liftedpufflefalse");
    getClip(cutscene, "introlaunch.competitors").gotoAndPlay("survival");
    if(game.hasPuffle == true) {
        game.hadPuffle = true;
        game.hasPuffle = false;
        getClip(cutscene, "introlaunch.competitors.puffle").gotoAndStop("show");
    }
}

function resetPlaystyleState(game) {
    if(game.playstyle == "freestyle") {
        resetTips(game);
    }

    if(game.playstyle == "competition") {
        for(let i = 1; i <= JUDGE_COUNT; i++) {
            game["judgerating" + i + "score"] = 0;
        }
    }

    if(game.playstyle == "survival") {
        game.distanceTravelled = 0;
        game.debris = false;
    }

    game.sharkAttack = game.playstyle == "survival";
}

export function startGameplay(scene) {
    const game = scene.gameState;
    Object.assign(game, GAME_START);
    game.tricksDone = new Set();
    resetPlaystyleState(game);
    if(game.sharkAttack == true) {
        placeShark(game);
    }

    placePlayer(game);
    placeWorld(game);
    game.defaultwavespeed = 4 + game.boardupgrade;
    game.wavespeed = game.defaultwavespeed;
    game.lastPlayerY = getClip(game.root, "player").y;
    placeInterface(game);
    if(game.hasPuffle == true) {
        earnStamp(STAMPS.puffleSurfin);
    }

    game.root.onEnterFrame = () => mainLoop(game);
}

export function playGameSound(game, name) {
    if(!SOUND_NAMES.includes(name)) {
        return;
    }

    playSound(game.scene, name);
}

function restartWave(game) {
    getClip(game.root, "cutscene").remove();
    getClip(game.root, "bg").gotoAndStop("normal");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("normal");
    if(game.lives > 0) {
        game.lives -= 1;
    }

    const lives = getClip(game.root, "screeninterface.livesRemaining");
    lives.gotoAndStop(game.lives + 1);
    getClip(lives, "boardRemaining").gotoAndStop("normal");
    Object.assign(game, LEVEL_START);
    delete game.sharkBite;
    resetCounts(game);
    if(game.sharkAttack == true) {
        const shark = getClip(game.root, "shark");
        shark.x = -3000;
        shark.y = getClip(game.root, "map.water").y + 500;
        shark.gotoAndStop("gone");
    }

    restartPlayer(game);
    restartWorld(game);
    game.wavespeed = game.defaultwavespeed;
    game.lastPlayerY = getClip(game.root, "player").y;
    game.cutscenePlaced = false;
}

function restartPlayer(game) {
    const player = game.root.attach("player", "player", 100);
    game.lean = "forward";
    player.x = 480;
    player.y = 0;
    player.angle = 0;
    const puffle = getClip(game.root, "puffle");
    puffle.x = player.x + 100;
    puffle.y = player.y - 300;
    puffle.gotoAndStop("air");
}

function restartWorld(game) {
    const map = getClip(game.root, "map");
    const water = getClip(map, "water");
    water.x = 380;
    water.y = 240;
    water.gotoAndStop("wave");
    const wave = getClip(game.root, "wave");
    const curl = getClip(game.root, "wavecurl");
    curl.x = wave.x + 1510;
    curl.y = water.y - map.y;
    placeSurfaces(game);
    const surface = getClip(game.root, "watersurface");
    surface.gotoAndStop("normal");
    getClip(surface, "watertop").gotoAndStop("show");
    surface.scaleY = 1;
    wave.x = -1400;
    wave.y = 240;
}

export function resetLevel(scene) {
    const game = scene.gameState;
    if(game.waveOver == true) {
        showWaveCutscene(game);
        return;
    }

    if(game.cutscenePlaced == false) {
        showResetCutscene(game);
        return;
    }

    restartWave(game);
}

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
    if(height < -375) {
        earnStamp(STAMPS.easyJump);
    }

    if(height < -900) {
        earnStamp(STAMPS.highJump);
    }
}

function mainLoop(game) {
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

function endFreestyle(game) {
    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.prizeBonusCount = 0;
    game.coinsCountEarned = Math.round(Number(game.stylePointsCount) / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    game.root.gotoAndStop("endnormal");
}

function endSurvival(game) {
    countDistance(game);
    game.prizeBonusCount = Math.round(game.survivalScoreCount / 10);
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    if(game.wave4Complete == true) {
        game.coinsCountTotal += 500;
        trackEarned("prize", 5000);
        earnStamp(STAMPS.survivor);
        game.root.gotoAndStop("endsurvivalgood");
    }

    if(game.wave4Complete != true) {
        game.root.gotoAndStop("endsurvivalbad");
    }

    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("showendscreen");
    }
}

function awardPlace(game, place) {
    game.prizeBonusCount = place.prize;
    trackEarned("prize", place.prize * 10);
    if(place === PODIUM[0]) {
        earnStamp(STAMPS.firstPlace);
    }

    game.root.gotoAndStop(place.screen);
    showEndPuffle(game);
    finishCompetitionCoins(game);
}

function endCompetition(game) {
    const averageScore = game.judgeScoreCount / 9;
    const place = PODIUM.find(({ scoreAbove }) => averageScore > scoreAbove);
    if(place != null) {
        awardPlace(game, place);
        return;
    }

    game.prizeBonusCount = 0;
    finishCompetitionCoins(game);
    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.root.gotoAndStop("endnormal");
}

function showEndPuffle(game) {
    const endscreen = getClip(game.root, "endscreen");
    if(game.hasPuffle == true) {
        earnStamp(STAMPS.podiumPuffle);
        endscreen.gotoAndStop("haspuffle");

        return;
    }

    endscreen.gotoAndStop("nopuffle");
}

function finishCompetitionCoins(game) {
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
}

export function finishGame(scene) {
    const game = scene.gameState;
    clearWorld(game);
    const endings = { freestyle: endFreestyle, survival: endSurvival, competition: endCompetition };
    const ending = endings[game.playstyle];
    if(ending != null) {
        ending(game);
    }
}

export function showEndScreen(scene, scoreField = "stylePoints_tf") {
    const { root, stylePointsCount, coinsCountEarned, coinsCountTotal } = scene.gameState;
    getClip(root, scoreField).text = String(stylePointsCount);
    getClip(root, "coinsEarned_tf").text = String(coinsCountEarned);
    getClip(root, "coinsTotal_tf").text = String(coinsCountTotal);
}

export function showPrizeScreen(scene, scoreField) {
    const { root, prizeBonusCount } = scene.gameState;
    showEndScreen(scene, scoreField);
    getClip(root, "prizeBonus_tf").text = String(prizeBonusCount);
}
