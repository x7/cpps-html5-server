import { getClip } from "../timeline/player/missingClip.js";
import { playSound } from "../timeline/timelineGameHelper.js";
import { finishGame, showEndScreen, showPrizeScreen, showTitle, showDrop, startGameplay, resetLevel } from "./wavesGame.js";
import { endWaveJudges, JUDGE_SCRIPTS, judgeStops } from "./wavesJudges.js";
import { countDistance, puffleState } from "./wavesPuffle.js";
import { TRICK_SCRIPTS } from "./wavesTricks.js";
import { checkMember } from "../../../membership/membership.js";

const FAR_FROM_WAVE = -2400;

const WAKE_WAVES = [
    { closerThan: 100, rise: 14, angle: 42 },
    { closerThan: 150, rise: 12, angle: 38 },
    { closerThan: 200, rise: 10, angle: 34 },
    { closerThan: 250, rise: 8, angle: 22 },
    { closerThan: 300, rise: 6, angle: 18 },
    { closerThan: 350, rise: 4, angle: 12 },
    { closerThan: 400, rise: 3, angle: 9 }
];

export const BUTTON_SCRIPTS = {
    continueAfterJudges: (owner, game) => {
        if(owner.parent?.vars.wave3Complete == true) {
            finishGame(game.scene);
            return;
        }

        owner.gotoAndStop("newjudges");
    },
    startCompetition: (owner, game) => {
        owner.gotoAndStop(game.hasPuffle == true ? "liftedpuffletrue" : "liftedpufflefalse");
        owner.play();
    },
    skipIntro: (owner) => owner.parent.gotoAndStop("gameplay"),
    skipCutscene: (owner, game) => resetLevel(game.scene),
    exit: (owner, game) => {
        game.quit = true;
        getCoins(game);
    },
    playLesson: (owner, game) => chooseMode(game, "freestyle", "beginner", true),
    playFreestyle: (owner, game) => chooseMode(game, "freestyle", "freestyle", false),
    playSurvival: (owner, game) => chooseMemberMode(game, "survival"),
    playCompetition: (owner, game) => chooseMemberMode(game, "competition"),
    howToPlay: (owner) => owner.gotoAndStop("howtoplay1"),
    closeHowToPlay: (owner) => {
        owner.gotoAndStop("main");
        owner.play();
    },
    nextPages: (owner) => owner.nextFrame(),
    previousPage: (owner) => owner.prevFrame(),
    collectCoins: (owner, game) => getCoins(game)
};

function chooseMemberMode(game, mode) {
    if(!checkMember(game.scene, `game_waves_${mode}`)) {
        return;
    }

    chooseMode(game, mode, mode, false);
}

function boardFrame(game) {
    return game.boardArt + 1;
}

function wipeoutEnd(game) {
    if(game.waveEnding != true) {
        return;
    }

    if(game.lives > 1) {
        resetLevel(game.scene);
        return;
    }

    finishGame(game.scene);
}

function wakeStep(clip, game) {
    const offset = getClip(game.root, "player").y - getClip(game.root, "map.water").y;
    const wave = WAKE_WAVES.find(({ closerThan }) => offset < closerThan);
    if(wave != null) {
        clip.y -= wave.rise;
        clip.angle = wave.angle;
    }
}

function stormWatch(clip, game) {
    if(game.wipeout == true && clip.vars.wipeout == false) {
        clip.vars.wipeout = true;
        clip.gotoAndStop("end");
        clip.play();
    }
}

function sharkTurn(clip, game) {
    if(game.sharkEnergy > 0) {
        game.sharkEnergy -= 1;
    }

    const shark = getClip(game.root, "shark");
    const player = getClip(game.root, "player");
    clip.stop();
    if(shark.x > player.x - 1200) {
        clip.gotoAndStop("jump");
        clip.play();
    }

    if(shark.x > player.x + 600 && game.wipeout == false) {
        shark.x = player.x - 300;
    }
}

function titlePoints(clip) {
    if(clip.vars.pointCounter < 1) {
        clip.vars.pointCounter += 0.4;
        return;
    }

    clip.vars.pointCounter = 0;
    const penguin = getClip(clip, "waveallmovie.penguin");
    if(!penguin.removed && penguin.vars != null) {
        penguin.vars.pointtext = (penguin.vars.pointtext ?? 0) + 1;
    }
}

function showBoard(clip, game) {
    getClip(clip, "board").gotoAndStop(boardFrame(game));
}

function showBoardInArm(clip, game) {
    getClip(clip, "arm.board").gotoAndStop(boardFrame(game));
}

function showWipeoutBoard(clip, game) {
    clip.stop();
    clip.onEnterFrame = () => {
        getClip(clip, "wipeout.board").gotoAndStop(boardFrame(game));
        getClip(clip, "wipeout.agent.agent.board").gotoAndStop(boardFrame(game));
    };
}

const BOARD_SCRIPTS = {
    "boards:1": showBoard,
    "boardsInArm:1": showBoardInArm,
    "wipeoutRider:27": showBoard,
    "jumpingRiders:16": showBoard,
    "introLaunches:1": showBoard,
    "introLaunches:18": showBoard,
    "dropRider:42": showBoard,
    "dropRider:45": showBoard,
    "endingRider:21": showBoard,
    "endingRider:28": showBoard,
    "endingRider:39": showBoard,
    "endingRider:46": showBoard,
    "endingRider:47": showBoard,
    "player:9": showWipeoutBoard,
    "player:108": showWipeoutBoard
};

function holdBoardOnPodium() {
    const scripts = {};
    for(let frame = 4; frame <= 17; frame++) {
        scripts[`podiumRider:${frame}`] = showBoardInArm;
    }

    return scripts;
}

const WIPEOUT_SCRIPTS = {
    "wipeouts:1": (clip, game) => {
        game.flipTimes = " ";
    },
    "fallInWater:1": (clip, game) => {
        playSound(game.scene, "splash4");
        game.flipTimes = " ";
    },
    "fallFromAir:13": (clip, game) => playSound(game.scene, "splash4"),
    "wipeouts:25": (clip, game) => wipeoutEnd(game),
    "wipeouts:74": (clip, game) => {
        if(game.lives <= 1) {
            finishGame(game.scene);
        }
    },
    "wipeouts:75": (clip, game) => {
        if(game.hasPuffle == true) {
            getClip(clip, "puffle").gotoAndStop("show");
        }
    },
    "wipeouts:end": (clip, game) => {
        clip.stop();
        if(game.lives > 1) {
            resetLevel(game.scene);
        }
    }
};

const SCENERY_SCRIPTS = {
    "storms:60": (clip, game) => {
        clip.stop();
        clip.vars.wipeout = false;
        clip.onEnterFrame = () => stormWatch(clip, game);
    },
    "storms:end": (clip) => {
        clip.stop();
        clip.parent.gotoAndStop("normal");
    },
    "ripple:1": (clip, game) => {
        const wake = clip.getPlacedChild(1);
        if(wake != null) {
            wake.onEnterFrame = () => wakeStep(wake, game);
        }
    },
    "ripple:49": (clip) => {
        const wake = clip.getPlacedChild(1);
        if(wake != null) {
            wake.onEnterFrame = () => {
                wake.y -= 10;
            };
        }
    },
    "shark:end": (clip, game) => sharkTurn(clip, game),
    "hazard:5": (clip, game) => {
        if(game.debrisWarning == false) {
            clip.stop();
        }
    }
};

function goToTransition(clip) {
    clip.gotoAndStop("transition");
    clip.play();
}

function getWaveGap(game) {
    return getClip(game.root, "wave").x - getClip(game.root, "player").x;
}

const TIP_SCRIPTS = {
    "score:2": (clip) => clip.stop(),
    "steeringTip:29": (clip, game) => {
        if(game.steeringTest > 40 || getWaveGap(game) < FAR_FROM_WAVE) {
            goToTransition(clip);
        }
    },
    "steeringTip:end": (clip, game) => {
        clip.stop();
        game.steeringTest = 401;
        if(getWaveGap(game) < FAR_FROM_WAVE) {
            game.pulledAhead = true;
        }
    },
    "tubeTip:52": (clip, game) => {
        if(game.tubePoints >= 6 && game.completedLeaning == true) {
            goToTransition(clip);
        }
    },
    "tubeTip:53": (clip) => clip.gotoAndPlay(50),
    "tubeTip:end": (clip, game) => {
        clip.stop();
        game.shotTheTube = true;
    },
    "flipTips:1": (clip, game) => {
        game.showsMouseUpArrow = false;
    },
    "flipTips:16": (clip, game) => {
        game.showsMouseUpArrow = true;
    },
    "flipTips:58": (clip, game) => {
        game.showsMouseUpArrow = false;
    },
    "backflipTip:end": (clip, game) => {
        if(game.didBackflip == true) {
            game.doneBackflip = true;
        }
    },
    "frontflipTip:104": (clip, game) => {
        if(game.didFrontflip == true) {
            goToTransition(clip);
            return;
        }

        clip.gotoAndPlay(1);
    },
    "frontflipTip:end": (clip, game) => {
        clip.stop();
        game.doneFrontflip = true;
    },
    "tips:end": (clip, game) => {
        if(game.completedTips == false) {
            clip.gotoAndStop("freestyletips");
        }
    }
};

const CUTSCENE_SCRIPTS = {
    "resetCutscenes:end": (clip, game) => {
        clip.stop();
        resetLevel(game.scene);
    },
    "pufflesDropped:end": (clip) => {
        clip.stop();
        clip.parent.parent.gotoAndStop("gameplay");
    },
    "introLaunchWithPuffle:end": (clip) => clip.parent.gotoAndStop("droppedpuffletrue"),
    "introLaunchAlone:end": (clip) => clip.parent.gotoAndStop("droppedpufflefalse"),
    "survivalPuffle:22": (clip, game) => {
        if(game.wave4Complete == false) {
            clip.stop();
        }
    },
    "introCutscene:1": (clip, game) => {
        clip.stop();
        judgeStops(clip, game, ["judge1", "judge2", "judge3"]);
    },
    "waveCutscene:end": (clip, game) => endWaveJudges(clip, game)
};

const POPUP_SCRIPTS = {
    "smallPopups:end": (clip) => clip.remove(),
    "pointsPopup:end": (clip, game) => {
        game.flipTimes = " ";
        clip.remove();
    }
};

const TITLE_SCRIPTS = {
    "titleWaves:end": (clip) => clip.gotoAndPlay(55),
    "titleFirstSet:end": (clip) => clip.parent.gotoAndPlay("set5"),
    "titleLastSet:end": (clip) => clip.parent.gotoAndPlay("set1"),
    "titlePenguin:49": (clip) => {
        clip.vars.pointtext = 0;
    },
    "titleMovie:end": (clip) => {
        clip.stop();
        clip.vars.pointCounter = 0;
        clip.onEnterFrame = () => titlePoints(clip);
    }
};

function openScreen(showScreen) {
    return (clip, game) => {
        clip.stop();
        showScreen(game.scene);
    };
}

const SCREEN_SCRIPTS = {
    "root:1": openScreen(showTitle),
    "root:2": openScreen(showDrop),
    "root:3": openScreen(startGameplay),
    "root:4": openScreen((scene) => showEndScreen(scene)),
    "root:5": openScreen((scene) => showPrizeScreen(scene, "survivalScore_tf")),
    "root:6": openScreen((scene) => showPrizeScreen(scene, "survivalScore_tf")),
    "root:7": openScreen((scene) => showPrizeScreen(scene)),
    "root:8": openScreen((scene) => showPrizeScreen(scene)),
    "root:9": openScreen((scene) => showPrizeScreen(scene))
};

export const FRAME_SCRIPTS = {
    ...TRICK_SCRIPTS,
    ...JUDGE_SCRIPTS,
    ...BOARD_SCRIPTS,
    ...holdBoardOnPodium(),
    ...WIPEOUT_SCRIPTS,
    ...SCENERY_SCRIPTS,
    ...TIP_SCRIPTS,
    ...CUTSCENE_SCRIPTS,
    ...POPUP_SCRIPTS,
    ...TITLE_SCRIPTS,
    ...SCREEN_SCRIPTS
};

export function scoring(game) {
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

    countDistance(game);
    getClip(game.root, "screeninterface.displayscore.survivalScore_tf").text = String(Math.round(game.stylePointsCount) + Math.round(game.survivalScoreCount));
    game.coinsCountTotal = Math.round(game.stylePointsCount / 10) + Math.round(game.survivalScoreCount / 10);
}

function trickFrame(game, suffix, fallback) {
    return game.doingTrick == true ? game.trickType + suffix : fallback;
}

export function playerFrame(game, player) {
    const boardFrame = game.boardArt + 1;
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
        getClip(player, "penguin.board").gotoAndStop(boardFrame);

        return;
    }

    if(game.balance < 100) {
        offBalanceFrame(game, player);
        return;
    }

    if(game.doingTrick == true) {
        player.gotoAndStop(game.trickType);
        return;
    }

    if(game.doingTrick == false) {
        player.gotoAndStop("normal" + game.lean);
        game.trickType = "none";
    }
}

function offBalanceFrame(game, player) {
    if(game.onWater == true) {
        player.gotoAndStop("offbalance");
        getClip(player, "penguin").gotoAndStop(Math.round(game.balance + 1));

        return;
    }

    if(game.onWater == false) {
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

export function puffleFrame(game, view) {
    puffleMood(game, view);
    if(game.puffleOnwater == true) {
        view.puffle.angle = game.puffleY * 1.5;
    }
}

function chooseMode(game, playstyle, teaser, showsTips) {
    game.playstyle = playstyle;
    game.teaser = teaser;
    game.showsTips = showsTips;
    game.root.gotoAndPlay("drop");
}

function getCoins(game) {
    game.scene.sendGameOver(game.coinsCountTotal ?? 0);
}

function judgeTexts(game, cutscene, slots) {
    const seats = ["judgeone", "judgetwo", "judgethree"];
    seats.forEach((seat, position) => {
        const judge = game[slots[position]];
        getClip(cutscene, seat).gotoAndStop(judge);
        getClip(cutscene, `${seat}.judge.nameAndScore.scoreBoard`).text = String(game[`judgerating${judge}score`]);
    });
}

function getFinishedWaveJudges(game) {
    if(game.wave3Complete == true) {
        return ["judge7", "judge8", "judge9"];
    }

    if(game.wave2Complete == true) {
        return ["judge4", "judge5", "judge6"];
    }

    return game.wave1Complete == true ? ["judge1", "judge2", "judge3"] : null;
}

export function showWaveCutscene(game) {
    game.gameplay = false;
    getClip(game.root, "player").remove();
    const cutscene = game.root.attach("cutsceneendwave", "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
    game.waveOver = false;
    game.lives += 1;
    game.cutscenePlaced = true;
    getClip(cutscene, "stylePoints_tf").text = String(game.stylePointsCount);
    getClip(cutscene, "board").gotoAndStop(game.boardupgrade + 1);
    if(game.hasPuffle == false) {
        getClip(cutscene, "pufflejumpin").gotoAndStop("gone");
    }

    const slots = getFinishedWaveJudges(game);
    if(slots != null) {
        judgeTexts(game, cutscene, slots);
    }
}

export function showResetCutscene(game) {
    game.cutscenePlaced = true;
    game.gameplay = false;
    getClip(game.root, "player").remove();
    const symbol = game.hasPuffle == true ? "cutsceneresetpuffletrue" : "cutsceneresetpufflefalse";
    const cutscene = game.root.attach(symbol, "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
}
