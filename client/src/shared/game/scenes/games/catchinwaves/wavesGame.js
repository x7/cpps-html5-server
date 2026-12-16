import { getClip } from "../timeline/player/missingClip.js";
import { playSound } from "../timeline/timelineGameHelper.js";
import { random } from "./wavesHelper.js";
import { mainLoop } from "./wavesLoop.js";
import { earnStamp, STAMPS } from "./wavesStamps.js";
import { GAME_START } from "./wavesState.js";
import { resetTips } from "./wavesTips.js";
import { placeInterface, placePlayer, placeShark, placeWorld } from "./wavesWorld.js";

const NORMAL_BOARD = { speedBoost: 0, frame: 0 };
const SURFBOARDS = {
    701: { name: "Flame Surfboard", speedBoost: 0.5, frame: 1 },
    702: { name: "Daisy Surfboard", speedBoost: 0.5, frame: 3 },
    703: { name: "Silver Surfboard", speedBoost: 1, frame: 2 }
};
const JUDGE_COUNT = 14;
const JUDGES_NEEDED = 9;
const SOUND_NAMES = ["splash4", "achord1", "achord2", "achord3", "agliss1", "agliss2", "dchord1", "dchord2"];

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
    while(number <= JUDGES_NEEDED) {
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
    game.stamps = new Set();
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
        earnStamp(game, STAMPS.puffleSurfin);
    }

    game.root.onEnterFrame = () => mainLoop(game);
}

export function playGameSound(game, name) {
    if(!SOUND_NAMES.includes(name)) {
        return;
    }

    playSound(game.scene, name);
}
