import { getClip } from "../timeline/player/missingClip.js";
import { playSound } from "../timeline/timelineGameHelper.js";
import { finishGame, showEndScreen, showPrizeScreen } from "./wavesEnding.js";
import { showTitle, showDrop, startGameplay } from "./wavesGame.js";
import { endWaveJudges, JUDGE_SCRIPTS, judgeStops } from "./wavesJudgeScripts.js";
import { resetLevel } from "./wavesReset.js";
import { TRICK_SCRIPTS } from "./wavesTrickScripts.js";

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
