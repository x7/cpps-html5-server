import { mc, playSound, random } from "./wavesHelper.js";
import { attachMovie, removeMovieClip, hitTestPoint } from "./wavesClip.js";
import { wavesData } from "./wavesData.js";
import { mainLoop } from "./wavesLoop.js";
import { detectAchievement } from "./wavesTricks.js";

const BOARD_ITEMS = { 701: [0.5, 1], 702: [0.5, 3], 703: [1, 2] };
const SURFACE_NAMES = ["watersurface", "watersurface2", "watersurface3", "watersurface4"];
const SOUND_NAMES = ["splash4", "achord1", "achord2", "achord3", "agliss1", "agliss2", "dchord1", "dchord2"];
const ACHIEVEMENT_FLAGS = ["didWaveTrickDone", "didSitTrickDone", "didHandstandTrickDone", "didDanceTrickDone", "didIcebreakerTrickDone", "didBackstandTrickDone", "didCoastalkickTrickDone", "didSurffeverTrickDone", "didBlenderTrickDone", "didLazywaveTrickDone", "didThreeSpinDone", "didSevenSpinDone", "didTenSpinDone", "didAnyFlipDone", "didTripleFlipDone", "didTenFlipDone", "didTubeEasyDone", "didTubeMedDone", "didTubeHardDone", "didGrindEasyDone", "didGrindMedDone", "didGrindHardDone", "didLessonDone", "seeSharkDone", "didJumpEasyDone", "didJumpHardDone"];
const TIP_FLAGS = ["playerhasCompletednothing", "playerhasCompletedsteerupdown", "playerhasCompletedleanforwardback", "playerhasCompletedshootingthetube", "playerhasCompletedpullahead", "playerhasCompletedbackflip", "playerhasCompletedfrontflip", "playerhasCompletedgrinding", "playerhasCompletedwave", "playerhasCompletedsit", "playerhasCompletedhandstand", "playerhasCompleteddance", "playerhasCompletedspin", "playerhasCompletedtrickgrind", "playerhasCompletedtips"];

const GAME_START = {
    quit: false, gameplay: true, ripplei: -1, rippleframe: 1, waveoffset: 0, waveoffsetdirection: "up", gravity: 1,
    onwater: false, cutscenePlaced: false, playerX: 0, playerY: 0, puffleX: 12, puffleY: 0, falling: false,
    flipspeed: 0, spinspeed: 0, flipdegree: 0, flipslanded: 0, flippoints: 0, mostflips: 0, totalflips: 0,
    mosttubepoints: 0, totaltubepoints: 0, stabilizing: false, lean: "forward", risklevel: 0, playerspeed: 0,
    trickType: "none", lastTrick: "none", backfliptest: 0, frontfliptest: 0, frontspintest: 1, backspintest: 1,
    grinding: false, didgrind: false, mostgrindpoints: 0, grindpointcount: 1, defaultgrindpointcount: 1,
    grindpoints: 0, totalgrindpoints: 0, totaltrickgrindpoints: 0, mostholdpoints: 0, holdpointcount: 2,
    holdpoints: 0, basictrickpoints: 0, totalholdpoints: 0, totalspinjumps: 0, spinsInCurrentJump: 0,
    totalwavestand: 0, totalsitstand: 0, totalhanddance: 0, totalwavedance: 0, totalbreakdance: 0,
    puffleJumped: true, baseoffset: 0, waveXlimit: -2000, waveending: false, waveOver: false, mouseisdown: false,
    wipeout: false, balance: 100, totalbalance: 100, balancecount: 2, challengecount: 0,
    challenge1Complete: false, wave1Complete: false, challenge2Complete: false, wave2Complete: false,
    challenge3Complete: false, wave3Complete: false, challenge4Complete: false, wave4Complete: false,
    airtime: 0, airtimecount: 24, trickwait: 0, doingtrick: false, doingAdvancedTrick: false, jumped: true,
    pointsPopupCount: 0, pufflePointCount: 0, numTricksDone: 0
};

const LEVEL_RESET = {
    gameplay: true, ripplei: -1, rippleframe: 1, waveoffset: 0, waveoffsetdirection: "up", gravity: 1, onwater: false,
    cutscenePlaced: false, playerX: 0, playercamera: 480, playerY: 0, puffleX: 12, puffleY: 0, falling: false,
    flipspeed: 0, flipdegree: 0, flipslanded: 0, flipsmade: 0, spinspeed: 0, spinsInCurrentJump: 0, playerspeed: 0,
    backfliptest: 0, frontfliptest: 0, frontspintest: 1, backspintest: 1, mouseisdown: false, wipeout: false,
    balance: 100, balancecount: 2, doingtrick: false, doingAdvancedTrick: false, trickType: "none", lastTrick: "none",
    jumped: true, flippoints: 0, stabilizing: false, puffleJumped: true, baseoffset: 0, risklevel: 0, grinding: false,
    didgrind: false, grindpoints: 0, holdpoints: 0, waveXlimit: -2000, waveending: false, pointsPopupCount: 0
};

const COMPETITION_RESETS = [
    [(game) => game.challenge1Complete == false, 1000, 1000],
    [(game) => game.challenge1Complete == true && game.wave1Complete == false, 900, 900],
    [(game) => game.challenge2Complete == false && game.wave1Complete == true, 1400, 1400],
    [(game) => game.challenge2Complete == true && game.wave2Complete == false, 900, 900],
    [(game) => game.challenge3Complete == false && game.wave2Complete == true, 1400, 1400],
    [(game) => game.challenge3Complete == true && game.wave3Complete == false, 900, 900]
];

const COMPETITION_PRIZES = [[9, 500, "endcompetitionfirst", 108], [7, 300, "endcompetitionsecond", null], [5, 100, "endcompetitionthird", null]];

function readItems(game) {
    const values = BOARD_ITEMS[game.scene.getHandItem()] ?? [0, 0];
    game.boardupgrade = values[0];
    game.boardart = values[1];
    game.hasPuffle = game.scene.hasRedPuffle();
}

function titleLoop(game) {
    const title = mc(game.root, "titlescreen");
    mc(title, "bg").gotoAndStop(game.teaser);
    mc(title, "checks").gotoAndStop(game.showtips == true ? "beginner" : game.playstyle);
    mc(title, "bg.penguin.board").gotoAndStop(game.boardart + 1);
}

export function initTitle(scene) {
    const game = scene.gameState;
    game.stylePointsCount = 0;
    game.coinsCountEarned = 0;
    game.coinsCountTotal = 0;
    game.prizeBonusCount = 0;
    game.survivalScoreCount = 0;
    readItems(game);
    const title = mc(game.root, "titlescreen");
    title.gotoAndPlay("title");
    game.playstyle = "freestyle";
    game.teaser = "freestyle";
    game.showtips = false;
    const exit = attachMovie(game.root, "exitbtn", "exitbtn", 106);
    exit.x = 740;
    exit.y = 20;
    mc(title, "board").gotoAndStop(game.boardart + 1);
    game.root.onEnterFrame = () => titleLoop(game);
}

function pickJudges(game) {
    const used = {};
    let num = 1;
    while(num < 10) {
        const judge = random(14) + 1;
        game["judge" + num] = judge;
        if(used[judge] == true) {
            continue;
        }

        used[judge] = true;
        num += 1;
    }
}

export function showDrop(scene) {
    const game = scene.gameState;
    const cutscene = mc(game.root, "cutscene");
    if(game.playstyle == "freestyle") {
        cutscene.gotoAndPlay(game.hasPuffle == true ? "liftedpuffletrue" : "liftedpufflefalse");
        mc(cutscene, "introlaunch.competitors").visible = false;

        return;
    }

    if(game.playstyle == "competition") {
        cutscene.gotoAndStop("judges");
        pickJudges(game);

        return;
    }

    cutscene.gotoAndStop("liftedpufflefalse");
    mc(cutscene, "introlaunch.competitors").gotoAndPlay("survival");
    if(game.hasPuffle == true) {
        game.hadPuffle = true;
        game.hasPuffle = false;
        mc(cutscene, "introlaunch.competitors.puffle").gotoAndStop("show");
    }
}

function resetPlaystyleState(game) {
    if(game.playstyle == "freestyle") {
        game.steeringtest = 0;
        for(const flag of TIP_FLAGS) {
            game[flag] = false;
        }
    }

    if(game.playstyle == "competition") {
        for(let i = 1; i <= 14; i++) {
            game["judgerating" + i + "score"] = 0;
        }
    }

    if(game.playstyle == "survival") {
        game.distancetravelled = 0;
        game.debris = false;
    }

    game.sharkattack = game.playstyle == "survival";
}

function placeShark(game) {
    const shark = attachMovie(game.root, "shark", "shark", 102);
    shark.x = -3000;
    shark.y = mc(game.root, "map.water").y + 500;
    shark.gotoAndStop("gone");
    game.sharkspeed = 2;
    game.sharkenergy = 10;
}

function placePlayer(game) {
    const player = attachMovie(game.root, "player", "player", 100);
    player.x = 480;
    player.y = 0;
    game.playercamera = 480;
    if(game.hasPuffle != true) {
        return;
    }

    const puffle = attachMovie(game.root, "puffle", "puffle", 99);
    puffle.x = player.x + 100;
    puffle.y = player.y - 300;
    puffle.gotoAndStop("air");
    attachMovie(game.root, "puffleswap", "puffleswap", 101);
    game.pufflebehindplayer = true;
}

function placeSurfaces(game) {
    const water = mc(game.root, "map.water");
    for(const name of SURFACE_NAMES) {
        const surface = mc(game.root, name);
        surface.x = 380;
        surface.y = water.y + 502;
    }
}

function placeWorld(game) {
    const map = attachMovie(game.root, "map", "map", -1004);
    const water = mc(map, "water");
    water.x = 380;
    water.y = 240;
    attachMovie(game.root, "playerswake", "playerswake", -1002);
    const curl = attachMovie(game.root, "wavecurl", "wavecurl", -1001);
    curl.x = mc(game.root, "wave").x + 1510;
    curl.y = water.y - map.y;
    attachMovie(game.root, "watersurface", "watersurface", -1003);
    attachMovie(game.root, "watersurface2", "watersurface2", -1000);
    attachMovie(game.root, "watersurface3", "watersurface3", -999);
    attachMovie(game.root, "watersurface4", "watersurface4", -998);
    placeSurfaces(game);
    const wave = attachMovie(game.root, "wave", "wave", 103);
    wave.x = -1400;
    wave.y = 240;
}

function placeInterface(game) {
    const ui = attachMovie(game.root, "screeninterface", "screeninterface", 104);
    ui.x = 0;
    ui.y = 0;
    game.lives = 3;
    mc(ui, "livesRemaining").gotoAndStop(game.lives + 1);
    mc(ui, "displayscore.stylePoints_tf").text = String(game.stylePointsCount);
    if(game.playstyle == "freestyle" && game.showtips == false) {
        mc(ui, "tips").visible = false;
        mc(ui, "speedhelper").visible = false;
    }

    if(game.playstyle == "freestyle" && game.showtips != false) {
        mc(ui, "tips").gotoAndStop("freestyletips");
    }

    if(game.playstyle == "competition") {
        mc(ui, "judgescores").gotoAndStop("judgebars");
    }

    if(game.playstyle == "survival") {
        mc(ui, "displayscore").gotoAndStop("survival");
        mc(ui, "displayscore.survivalScore_tf").text = "0";
    }
}

export function startGameplay(scene) {
    const game = scene.gameState;
    Object.assign(game, GAME_START);
    game.tricksDone = {};
    resetPlaystyleState(game);
    if(game.sharkattack == true) {
        placeShark(game);
    }

    placePlayer(game);
    placeWorld(game);
    game.defaultwavespeed = 4 + game.boardupgrade;
    game.wavespeed = game.defaultwavespeed;
    game.lastplayerY = mc(game.root, "player").y;
    placeInterface(game);
    for(let i = 93; i <= 114; i++) {
        game["achievement" + i + "Done"] = false;
    }

    for(const flag of ACHIEVEMENT_FLAGS) {
        game[flag] = false;
    }

    if(game.hasPuffle == true) {
        detectAchievement(game, 94);
    }

    game.root.onEnterFrame = () => mainLoop(game);
}

export function playGameSound(game, name) {
    if(!SOUND_NAMES.includes(name)) {
        return;
    }

    playSound(game.scene, name);
}

function judgeTexts(game, cutscene, slots) {
    const names = ["judgeone", "judgetwo", "judgethree"];
    for(let i = 0; i < names.length; i++) {
        const judge = game[slots[i]];
        mc(cutscene, names[i]).gotoAndStop(judge);
        mc(cutscene, names[i] + ".judge.nameAndScore.scoreBoard").text = String(game["judgerating" + judge + "score"]);
    }
}

function showWaveCutscene(game) {
    game.gameplay = false;
    removeMovieClip(mc(game.root, "player"));
    const cutscene = attachMovie(game.root, "cutsceneendwave", "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
    game.waveOver = false;
    game.lives += 1;
    game.cutscenePlaced = true;
    mc(cutscene, "stylePoints_tf").text = String(game.stylePointsCount);
    mc(cutscene, "board").gotoAndStop(game.boardupgrade + 1);
    if(game.hasPuffle == false) {
        mc(cutscene, "pufflejumpin").gotoAndStop("gone");
    }

    if(game.wave1Complete == true) {
        judgeTexts(game, cutscene, ["judge1", "judge2", "judge3"]);
    }
}

function showResetCutscene(game) {
    game.cutscenePlaced = true;
    game.gameplay = false;
    removeMovieClip(mc(game.root, "player"));
    const symbol = game.hasPuffle == true ? "cutsceneresetpuffletrue" : "cutsceneresetpufflefalse";
    const cutscene = attachMovie(game.root, symbol, "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
}

function competitionCount(game) {
    for(const [test, limit, value] of COMPETITION_RESETS) {
        if(test(game)) {
            game.challengecount = game.challengecount > limit ? value : 0;
            return;
        }
    }
}

function survivalSecondCount(game) {
    if(game.challengecount > 8300) {
        game.challengecount = 8301;
    }

    game.challengecount = game.challengecount > 6999 ? 7000 : 5900;
}

function survivalFirstCount(game) {
    if(game.challengecount > 4500) {
        game.challengecount = 4501;
        return;
    }

    if(game.challengecount > 3100) {
        game.challengecount = 3101;
        game.debris = true;
        game.debrisWarning = false;

        return;
    }

    game.challengecount = 2100;
}

function survivalCount(game) {
    game.playercamera = "freeroam";
    mc(game.root, "playerswake.ripples").y = 0;
    game.debris = false;
    game.debris2 = false;
    if(game.challenge3Complete == true) {
        game.challengecount = 10000;
        return;
    }

    if(game.challenge2Complete == true) {
        survivalSecondCount(game);
        return;
    }

    if(game.challenge1Complete == true) {
        survivalFirstCount(game);
        return;
    }

    game.challengecount = game.challengecount > 1000 ? 1001 : 0;
}

function resetCounts(game) {
    if(game.playstyle == "freestyle" && game.challenge1Complete == true) {
        game.challengecount = 900;
    }

    if(game.playstyle == "competition") {
        competitionCount(game);
    }

    if(game.playstyle == "survival") {
        survivalCount(game);
    }
}

function restartWave(game) {
    removeMovieClip(mc(game.root, "cutscene"));
    mc(game.root, "bg").gotoAndStop("normal");
    mc(game.root, "wave.wave.bulk").gotoAndStop("normal");
    if(game.lives > 0) {
        game.lives -= 1;
    }

    const lives = mc(game.root, "screeninterface.livesRemaining");
    lives.gotoAndStop(game.lives + 1);
    mc(lives, "boardRemaining").gotoAndStop("normal");
    Object.assign(game, LEVEL_RESET);
    delete game.sharkBite;
    resetCounts(game);
    if(game.sharkattack == true) {
        const shark = mc(game.root, "shark");
        shark.x = -3000;
        shark.y = mc(game.root, "map.water").y + 500;
        shark.gotoAndStop("gone");
    }

    restartPlayer(game);
    restartWorld(game);
    game.wavespeed = game.defaultwavespeed;
    game.lastplayerY = mc(game.root, "player").y;
    game.cutscenePlaced = false;
}

function restartPlayer(game) {
    const player = attachMovie(game.root, "player", "player", 100);
    game.lean = "forward";
    player.x = 480;
    player.y = 0;
    player.rotation = 0;
    const puffle = mc(game.root, "puffle");
    puffle.x = player.x + 100;
    puffle.y = player.y - 300;
    puffle.gotoAndStop("air");
}

function restartWorld(game) {
    const map = mc(game.root, "map");
    const water = mc(map, "water");
    water.x = 380;
    water.y = 240;
    water.gotoAndStop("wave");
    const wave = mc(game.root, "wave");
    const curl = mc(game.root, "wavecurl");
    curl.x = wave.x + 1510;
    curl.y = water.y - map.y;
    placeSurfaces(game);
    const surface = mc(game.root, "watersurface");
    surface.gotoAndStop("normal");
    mc(surface, "watertop").gotoAndStop("show");
    surface.yscale = 100;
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

function clearWorld(game) {
    game.gameplay = false;
    for(const name of ["player", "shark", "puffle"]) {
        removeMovieClip(mc(game.root, name));
    }

    mc(game.root, "map").gotoAndStop("gone");
    for(const name of SURFACE_NAMES) {
        mc(game.root, name).gotoAndStop("gone");
    }

    mc(game.root, "playerswake").y += 9000;
    for(const name of ["wave", "screeninterface", "cutscene"]) {
        removeMovieClip(mc(game.root, name));
    }
}

function endFreestyle(game) {
    if(game.hasPuffle == true) {
        mc(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.prizeBonusCount = 0;
    game.coinsCountEarned = Math.round(Number(game.stylePointsCount) / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    game.root.gotoAndStop("endnormal");
}

function endSurvival(game) {
    game.prizeBonusCount = Math.round(game.distancetravelled / 100);
    game.prizeBonusCount *= 200;
    game.prizeBonusCount = Math.round(game.prizeBonusCount / 10);
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    if(game.wave4Complete == true) {
        game.coinsCountTotal += 500;
        detectAchievement(game, 114);
        game.root.gotoAndStop("endsurvivalgood");
    }

    if(game.wave4Complete != true) {
        game.root.gotoAndStop("endsurvivalbad");
    }

    if(game.hasPuffle == true) {
        mc(game.root, "cutscenepuffle").gotoAndStop("showendscreen");
    }
}

function awardPlace(game, prize, label, achievement) {
    game.prizeBonusCount = prize;
    if(achievement != null) {
        detectAchievement(game, achievement);
    }

    game.root.gotoAndStop(label);
    showEndPuffle(game);
    finishCompetitionCoins(game);
}

function endCompetition(game) {
    const average = game.judgeScoreCount / 9;
    const place = COMPETITION_PRIZES.find(([limit]) => average > limit);
    if(place != null) {
        awardPlace(game, place[1], place[2], place[3]);
        return;
    }

    game.prizeBonusCount = 0;
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    if(game.hasPuffle == true) {
        mc(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.root.gotoAndStop("endnormal");
    finishCompetitionCoins(game);
}

function showEndPuffle(game) {
    const endscreen = mc(game.root, "endscreen");
    if(game.hasPuffle == true) {
        detectAchievement(game, 100);
        endscreen.gotoAndStop("haspuffle");

        return;
    }

    endscreen.gotoAndStop("nopuffle");
}

function finishCompetitionCoins(game) {
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
}

export function endtheGame(scene) {
    const game = scene.gameState;
    clearWorld(game);
    const endings = { freestyle: endFreestyle, survival: endSurvival, competition: endCompetition };
    const ending = endings[game.playstyle];
    if(ending != null) {
        ending(game);
    }
}

export function showEndScreen(scene, frame) {
    const game = scene.gameState;
    const root = game.root;
    const scoreField = frame === 5 || frame === 6 ? "survivalScore_tf" : "stylePoints_tf";
    mc(root, scoreField).text = String(game.stylePointsCount);
    mc(root, "coinsEarned_tf").text = String(game.coinsCountEarned);
    mc(root, "coinsTotal_tf").text = String(game.coinsCountTotal);
    if(frame > 4) {
        mc(root, "prizeBonus_tf").text = String(game.prizeBonusCount);
    }
}

export function puffleTrick(game) {
    const puffle = mc(game.root, "puffle");
    if(game.puffleY < -10) {
        puffle.gotoAndStop(Math.round(random(7) + 2));
        return;
    }

    puffle.gotoAndStop("air");
}

function removeShark(game) {
    game.sharkattack = false;
    mc(game.root, "shark").gotoAndStop("gone");
    removeMovieClip(mc(game.root, "shark"));
    delete game.sharkcount;
}

function sharkChase(game, shark, player) {
    if(shark.x < -100) {
        shark.x = -100;
    }

    shark.x += game.wavespeed;
    shark.gotoAndStop("normal");
    if(shark.x < player.x) {
        shark.x += game.sharkspeed;
        game.sharkspeed += 0.01;

        return;
    }

    if(shark.x >= player.x) {
        game.sharkcount += 1;
    }
}

function sharkBite(game, shark, player) {
    shark.gotoAndStop("bite");
    shark.x += game.wavespeed / 2;
    if(shark.x < player.x - 1600) {
        removeShark(game);
    }

    if(game.sharkenergy < 1) {
        removeShark(game);
    }
}

function sharkMove(game, shark, player) {
    if(game.sharkcount < 1) {
        sharkChase(game, shark, player);
        return;
    }

    if(game.sharkcount < 2) {
        sharkBite(game, shark, player);
    }
}

export function challenge0(game) {
    if(game.seeSharkDone == false) {
        game.seeSharkDone = true;
        detectAchievement(game, 113);
    }

    const shark = mc(game.root, "shark");
    const player = mc(game.root, "player");
    mc(game.root, "wave").x -= 6;
    shark.y = mc(game.root, "map.water").y + 400;
    if(game.wipeout == true) {
        shark.x += 100 - game.playerX;
    }

    sharkMove(game, shark, player);
    if(hitTestPoint(mc(game.root, "shark.shark.shark"), player.x, player.y, true)) {
        game.falling = true;
        player.rotation = 0;
        game.balance = 80;
        if(game.onwater == true) {
            game.sharkBite = true;
        }
    }
}

function evaluate(game, value) {
    if(value[0] === "value") {
        return value[1];
    }

    if(value[0] === "var") {
        return game[value[1]];
    }

    return evaluate(game, value[1]) + evaluate(game, value[2]);
}

function runOp(game, op) {
    if(op[0] === "when") {
        if(game[op[1]] == op[2]) {
            runOps(game, op[3]);
        }

        return;
    }

    if(op[0] === "call") {
        const args = op[3].map((arg) => evaluate(game, arg));
        mc(game.root, op[1])[op[2]](...args);

        return;
    }

    const value = evaluate(game, op[3]);
    const operations = {
        "=": () => value,
        "+=": () => game[op[1]] + value,
        "-=": () => game[op[1]] - value
    };
    game[op[1]] = operations[op[2]]();
}

function runOps(game, ops) {
    for(const op of ops) {
        runOp(game, op);
    }
}

function runChallenge(game, name) {
    const table = wavesData.challenges[name];
    let matched = false;
    for(const [limit, ops] of table.steps) {
        if(game.challengecount < limit) {
            runOps(game, ops);
            matched = true;
            break;
        }
    }

    if(!matched) {
        runOps(game, table.otherwise);
    }

    runOps(game, table.tail);
}

function waveEndCompletion(game) {
    if(game.playstyle == "freestyle") {
        if(game.challenge1Complete == true) {
            game.wave1Complete = true;
        }

        finishOrReset(game, game.wave1Complete == true);
        return;
    }

    const last = game.playstyle == "survival" ? 4 : 3;
    for(let i = last; i >= 1; i--) {
        if(game["challenge" + i + "Complete"] == true) {
            game["wave" + i + "Complete"] = true;
            break;
        }
    }

    finishOrReset(game, game.playstyle == "survival" && game.wave4Complete == true);
}

function finishOrReset(game, finished) {
    if(finished) {
        endtheGame(game.scene);
        return;
    }

    resetLevel(game.scene);
}

function sinkWave(game) {
    const water = mc(game.root, "map.water");
    const surface = mc(game.root, "watersurface");
    water.y += 2;
    mc(game.root, "map.wave").y += 2;
    game.wavespeed -= 1;
    game.baseoffset -= 2;
    game.waveXlimit = -8000;
    water.gotoAndStop("waveend");
    if(game.grinding == true || game.onwater == true) {
        mc(game.root, "player").y += 2;
    }

    if(surface.yscale < 50) {
        surface.gotoAndStop("end");
        surface.x += game.playerX;
    }

    if(surface.yscale > 40) {
        surface.yscale -= 0.4;
        return;
    }

    if(game.gameplay == true) {
        game.waveOver = true;
        waveEndCompletion(game);
    }
}

export function waveends(game) {
    const counting = game.challengecount < 1000;
    if(counting) {
        game.challengecount += 1;
    }

    if(!counting) {
        game.waveending = true;
    }

    if(game.waveOver == false && game.wipeout == false && game.waveending == true && game.gameplay == true) {
        sinkWave(game);
    }
}

function survivalChallenge(game) {
    if(game.wave4Complete == false && game.challenge4Complete == true) {
        if(game.wipeout == false) {
            waveends(game);
        }

        return;
    }

    if(game.challenge4Complete == false && game.challenge3Complete == true) {
        survivalFinale(game);
        return;
    }

    const stages = [["challenge3Complete", "challenge2Complete", "challenge3survival"], ["challenge2Complete", "challenge1Complete", "challenge2survival"]];
    for(const [own, previous, name] of stages) {
        if(game[own] == false && game[previous] == true && game.wipeout == false) {
            runChallenge(game, name);
            return;
        }
    }

    if(game.challenge1Complete == false && game.wipeout == false) {
        runChallenge(game, "challenge1survival");
    }
}

function survivalFinale(game) {
    if(game.sharkattack == true) {
        challenge0(game);
        return;
    }

    if(game.wipeout == false) {
        game.wavespeed = game.defaultwavespeed;
        game.challenge4Complete = true;
        mc(game.root, "watersurface.watertop").gotoAndStop("show");
    }
}

export function determineChallengesurvival(game) {
    survivalChallenge(game);
    if(game.distancetravelled < game.challengecount) {
        game.distancetravelled = game.challengecount;
    }
}

const COMPETITION_STAGES = [
    [(game) => game.wave3Complete == false && game.challenge3Complete == true, null],
    [(game) => game.challenge3Complete == false && game.wave2Complete == true, "challenge3competition"],
    [(game) => game.wave2Complete == false && game.challenge2Complete == true, null],
    [(game) => game.challenge2Complete == false && game.wave1Complete == true, "challenge2competition"],
    [(game) => game.wave1Complete == false && game.challenge1Complete == true, null],
    [(game) => game.challenge1Complete == false, "challenge1competition"]
];

export function determineChallengecompetition(game) {
    if(game.wave3Complete == true) {
        if(game.wipeout == false) {
            waveends(game);
        }

        return;
    }

    for(const [test, name] of COMPETITION_STAGES) {
        if(test(game) && game.wipeout == false) {
            runStage(game, name);
            return;
        }
    }
}

function runStage(game, name) {
    if(name == null) {
        waveends(game);
        return;
    }

    runChallenge(game, name);
}

export function determineChallengefreestyle(game) {
    if(game.wave1Complete == false && game.challenge1Complete == true && game.wipeout == false) {
        const ui = mc(game.root, "screeninterface");
        mc(ui, "tips").visible = false;
        mc(ui, "speedhelper").visible = false;
        mc(ui, "gouparrow").visible = false;
        waveends(game);

        return;
    }

    if(game.challenge1Complete == false && game.wipeout == false) {
        runChallenge(game, "challenge1freestyle");
    }
}

export function puffleState(game) {
    game.pufflelaststate = game.pufflecurrentstate;
    game.pufflecurrentstate = game.puffleOnwater;
    if(!(game.pufflelaststate == false && game.pufflecurrentstate == true)) {
        return;
    }

    const wake = mc(game.root, "playerswake");
    const puffle = mc(game.root, "puffle");
    game.pufflePointCount = random(3) + 1;
    const popup = attachMovie(wake, "popuppointspuffle", "popuppuffle", 201);
    mc(popup, "points_mc.points_tf").text = String(game.pufflePointCount);
    popup.x = puffle.x - wake.x;
    popup.y = puffle.y - wake.y - 40;
    game.stylePointsCount += game.pufflePointCount;
    mc(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
}

export function puffleboundary(game) {
    const puffle = mc(game.root, "puffle");
    if(game.gameplay != true) {
        return;
    }

    if(puffle.x < -40) {
        puffle.x = -30;
        game.puffleX = 20;
        game.puffleY = 0;
    }

    if(puffle.x > 800) {
        puffle.x = 799;
    }
}
