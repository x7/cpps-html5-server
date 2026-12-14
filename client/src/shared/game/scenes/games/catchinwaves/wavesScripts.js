import { mc, isKeyDown, playSound, setBodyColor } from "./wavesHelper.js";
import { removeMovieClip } from "./wavesClip.js";
import { resetLevel, endtheGame, showDrop, startGameplay, showEndScreen, initTitle } from "./wavesGame.js";
import { weaktrick, weaktrickAdvanced, didspinjump } from "./wavesTricks.js";

const LANDING_CLIPS = { "25": 23, "26": 23, "37": 21, "46": 23, "50": 25, "52": 30 };

const TRICK_STARTS = [
    ["211", 6, "wave", false], ["297", 7, "sit", false], ["336", 8, "handstand", false], ["355", 4, "dance", false],
    ["361", 8, "waveWavestand", true], ["370", 4, "handstandWavestand", true], ["377", 7, "waveWavedance", true],
    ["386", 7, "danceWavedance", true], ["393", 10, "handstandHanddance", true], ["398", 10, "danceHanddance", true],
    ["409", 5, "handstandSitstand", true], ["418", 7, "sitSitstand", true], ["420", 5, "sitBreakdance", true],
    ["428", 5, "danceBreakdance", true], ["431", 11, "waveSitwave", true], ["438", 4, "sitSitwave", true]
];

const ADVANCED_OFF = ["87", "212", "298", "337", "356"];

const TRICK_STOPS = [["213", 6], ["299", 7], ["338", 8], ["357", 4]];

const TRICK_HOLDS = [["222", 9, "wave"], ["306", 9, "sit"], ["343", 9, "handstand"], ["358", 9, "dance"]];

const JUMP_ENDS = [["268", "wave"], ["322", "sit"], ["354", "handstand"], ["360", "dance"]];

const SPIN_LANDINGS = ["372", "388", "400", "430", "440"];

const KEY_LOOPS = [
    ["366", 27, 65, 37], ["371", 27, 87, 38], ["383", 17, 68, 39], ["387", 18, 87, 38], ["395", 7, 68, 39],
    ["399", 7, 65, 37], ["410", 7, 83, 40], ["419", 5, 65, 37], ["425", 13, 68, 39], ["429", 13, 83, 40],
    ["432", 9, 83, 40], ["439", 9, 87, 38]
];

const LOOP_ENDS = [
    ["366", 32, "wave"], ["371", 31, "handstand"], ["383", 22, "wave"], ["387", 22, "dance"], ["395", 10, "handstand"],
    ["399", 16, "dance"], ["410", 10, "handstand"], ["419", 10, "sit"], ["425", 18, "sit"], ["429", 18, "dance"],
    ["432", 19, "wave"], ["439", 12, "sit"]
];

const JUDGE_REVEALS = [
    ["912", 29, true, 1], ["918", 28, true, 2], ["924", 26, true, 3], ["928", 27, true, 4], ["932", 25, true, 5],
    ["937", 25, false, 6], ["943", 27, true, 7], ["946", 26, false, 8], ["948", 28, true, 9], ["950", 25, true, 10],
    ["953", 27, true, 11], ["956", 28, true, 12], ["958", 26, true, 13], ["968", 30, true, 14]
];

const HUD_JUDGE_FRAMES = { 1: 1, 3: 2, 5: 3, 7: 4, 9: 5, 11: 6, 13: 7, 14: 7, 15: 8, 17: 9, 19: 10, 21: 11, 23: 12, 25: 13, 27: 14 };

const BOARD_SCRIPTS = [
    ["148", [27], "board"], ["515", [1], "arm.board"], ["539", [1], "arm.board"], ["577", [1], "arm.board"],
    ["583", [1], "arm.board"], ["983", [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "arm.board"],
    ["1132", [1], "board"], ["1133", [16], "board"], ["1159", [1, 18], "board"], ["1165", [1], "board"],
    ["1166", [16], "board"], ["1173", [1, 18], "board"], ["1604", [1, 42, 45], "board"],
    ["1642", [1], "board"], ["1643", [1], "board"], ["1647", [1], "board"], ["1648", [1], "board"],
    ["1649", [1, 21, 28, 39, 46, 47], "board"]
];

const WAKE_STEPS = [[100, 14, 42], [150, 12, 38], [200, 10, 34], [250, 8, 22], [300, 6, 18], [350, 4, 12], [400, 3, 9]];

const CLIP_SCRIPTS = {};

function addScript(key, frame, script) {
    if(CLIP_SCRIPTS[key] == null) {
        CLIP_SCRIPTS[key] = {};
    }

    CLIP_SCRIPTS[key][frame] = script;
}

function ancestor(clip, levels) {
    let target = clip;
    for(let i = 0; i < levels; i++) {
        target = target?.parent ?? null;
    }

    return target;
}

function boardFrame(game) {
    return game.boardart + 1;
}

function setTrick(game, trickType, advanced) {
    game.trickType = trickType;
    if(game.candoweaktrick != true) {
        return;
    }

    if(advanced) {
        weaktrickAdvanced(game.scene);
        return;
    }

    weaktrick(game.scene);
}

function loopWhileHeld(clip, game, first, second) {
    if(isKeyDown(game, first) || isKeyDown(game, second)) {
        clip.gotoAndPlay(1);
    }
}

function showJudgeName(clip, game, impress, judge) {
    const nameAndScore = mc(clip, "nameAndScore");
    if(impress && Number(mc(nameAndScore, "scoreBoard").text) > 5) {
        mc(clip, "judgeface").gotoAndStop("impressed");
    }

    mc(nameAndScore, "trickName").text = game.locale["game_hud_judge" + judge];
    nameAndScore.visible = true;
}

function wipeoutEnd(game) {
    if(game.waveending != true) {
        return;
    }

    if(game.lives > 1) {
        resetLevel(game.scene);
        return;
    }

    endtheGame(game.scene);
}

function wakeStep(clip, game) {
    const offset = mc(game.root, "player").y - mc(game.root, "map.water").y;
    for(const [limit, rise, angle] of WAKE_STEPS) {
        if(offset < limit) {
            clip.y -= rise;
            clip.rotation = angle;

            return;
        }
    }
}

function stormWatch(clip, game) {
    if(game.wipeout == true && clip.vars.wipeout == false) {
        clip.vars.wipeout = true;
        clip.gotoAndStop("end");
        clip.play();
    }
}

function judgeStops(clip, game, slots) {
    const names = ["judgeone", "judgefrontone", "judgetwo", "judgefronttwo", "judgethree", "judgefrontthree"];
    for(let i = 0; i < names.length; i++) {
        mc(clip, names[i]).gotoAndStop(game[slots[Math.floor(i / 2)]]);
    }
}

function sharkTurn(clip, game) {
    if(game.sharkenergy > 0) {
        game.sharkenergy -= 1;
    }

    const shark = mc(game.root, "shark");
    const player = mc(game.root, "player");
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
    if(clip.vars.pointcounter < 1) {
        clip.vars.pointcounter += 0.4;
        return;
    }

    clip.vars.pointcounter = 0;
    const penguin = mc(clip, "waveallmovie.penguin");
    if(!penguin.removed && penguin.vars != null) {
        penguin.vars.pointtext = (penguin.vars.pointtext ?? 0) + 1;
    }
}

function resetCompetitionTotals(game) {
    const totals = ["totalgrindpoints", "totaltubepoints", "totalflips", "basictrickpoints", "totalspinjumps", "totaltrickgrindpoints", "totalwavestand", "totalsitstand", "totalhanddance", "totalwavedance", "totalbreakdance", "totalsitwave", "challengecount"];
    for(const name of totals) {
        game[name] = 0;
    }

    game.totalbalance = 100;
}

function endWaveJudges(clip, game) {
    clip.stop();
    const cutscene = mc(clip, "cutscene");
    if(game.wave2Complete == true) {
        judgeStops(cutscene, game, ["judge7", "judge8", "judge9"]);
        resetCompetitionTotals(game);

        return;
    }

    if(game.wave1Complete == true) {
        judgeStops(cutscene, game, ["judge4", "judge5", "judge6"]);
    }

    resetCompetitionTotals(game);
}

function registerPatterns() {
    for(const key in LANDING_CLIPS) {
        addScript(key, LANDING_CLIPS[key], (clip) => {
            clip.stop();
            clip.parent.gotoAndStop("air");
        });
    }

    for(const [key, frame, trickType, advanced] of TRICK_STARTS) {
        addScript(key, frame, (clip, game) => setTrick(game, trickType, advanced));
    }

    for(const key of ADVANCED_OFF) {
        addScript(key, 1, (clip, game) => {
            game.doingAdvancedTrick = false;
        });
    }

    for(const [key, frame] of TRICK_STOPS) {
        addScript(key, frame, (clip, game) => {
            game.trickType = "none";
            game.doingtrick = false;
        });
    }

    for(const [key, frame, trickType] of TRICK_HOLDS) {
        addScript(key, frame, (clip, game) => {
            if(game.grinding == false) {
                game.trickType = trickType;
            }
        });
    }

    for(const [key, trickType] of JUMP_ENDS) {
        addScript(key, 7, (clip, game) => {
            game.trickType = trickType + "jumpend";
            didspinjump(game.scene);
        });

        addScript(key, 8, (clip, game) => {
            if(game.onwater == true) {
                game.trickType = trickType + "end";
            }
        });
    }

    for(const key of SPIN_LANDINGS) {
        addScript(key, 7, (clip, game) => {
            game.doingAdvancedTrick = true;
            didspinjump(game.scene);
        });

        addScript(key, 8, (clip, game) => {
            if(game.onwater == true) {
                game.trickType = key === "372" ? "handstandend" : game.lastTrick;
            }
        });
    }

    for(const [key, frame, first, second] of KEY_LOOPS) {
        addScript(key, frame, (clip, game) => loopWhileHeld(clip, game, first, second));
    }

    for(const [key, frame, trickType] of LOOP_ENDS) {
        addScript(key, frame, (clip, game) => {
            game.trickType = trickType;
            game.doingAdvancedTrick = false;
        });
    }

    for(const [key, frame, impress, judge] of JUDGE_REVEALS) {
        addScript(key, 1, (clip) => {
            mc(clip, "nameAndScore").visible = false;
        });

        addScript(key, frame, (clip, game) => showJudgeName(clip, game, impress, judge));
    }

    for(const frame in HUD_JUDGE_FRAMES) {
        addScript("852", Number(frame), (clip, game) => {
            mc(clip, "label").text = game.locale["game_hud_judge" + HUD_JUDGE_FRAMES[frame]];
        });
    }

    for(const [key, frames, path] of BOARD_SCRIPTS) {
        for(const frame of frames) {
            addScript(key, frame, (clip, game) => mc(clip, path).gotoAndStop(boardFrame(game)));
        }
    }

    for(const key of ["1188", "1191"]) {
        addScript(key, 24, (clip) => removeMovieClip(clip));
    }

    for(const key of ["200", "471"]) {
        addScript(key, 25, (clip, game) => wipeoutEnd(game));
        addScript(key, 74, (clip, game) => {
            if(game.lives <= 1) {
                endtheGame(game.scene);
            }
        });

        addScript(key, 75, (clip, game) => {
            if(game.hasPuffle == true) {
                mc(clip, "puffle").gotoAndStop("show");
            }
        });

        addScript(key, 138, (clip, game) => {
            clip.stop();
            if(game.lives > 1) {
                resetLevel(game.scene);
            }
        });
    }

    for(const key of ["1586", "1596"]) {
        addScript(key, 60, (clip, game) => {
            clip.stop();
            clip.vars.wipeout = false;
            clip.onEnterFrame = () => stormWatch(clip, game);
        });

        addScript(key, 120, (clip) => {
            clip.stop();
            clip.parent.gotoAndStop("normal");
        });
    }

    for(const key of ["1489", "1491", "1493"]) {
        addScript(key, 310, (clip) => clip.gotoAndPlay(55));
    }

    for(const key of ["567", "584"]) {
        addScript(key, 75, (clip, game) => {
            clip.stop();
            resetLevel(game.scene);
        });
    }

    for(const key of ["1174", "1175"]) {
        addScript(key, 75, (clip) => {
            clip.stop();
            clip.parent.parent.gotoAndStop("gameplay");
        });
    }

    for(const frame of [9, 108]) {
        addScript("472", frame, (clip, game) => {
            clip.stop();
            clip.onEnterFrame = () => {
                mc(clip, "wipeout.board").gotoAndStop(boardFrame(game));
                mc(clip, "wipeout.agent.agent.board").gotoAndStop(boardFrame(game));
            };
        });
    }
}

function registerSingles() {
    addScript("200", 1, (clip, game) => {
        playSound(game.scene, "splash4");
        game.flipTimes = " ";
    });

    addScript("471", 1, (clip, game) => {
        game.flipTimes = " ";
    });

    addScript("471", 13, (clip, game) => playSound(game.scene, "splash4"));

    addScript("717", 1, (clip, game) => {
        const wake = clip.timelineChild(1);
        if(wake != null) {
            wake.onEnterFrame = () => wakeStep(wake, game);
        }
    });

    addScript("717", 49, (clip) => {
        const wake = clip.timelineChild(1);
        if(wake != null) {
            wake.onEnterFrame = () => {
                wake.y -= 10;
            };
        }
    });

    addScript("753", 2, (clip) => clip.stop());

    addScript("763", 29, (clip, game) => {
        const gap = mc(game.root, "wave").x - mc(game.root, "player").x;
        if(game.steeringtest > 40 || gap < -2400) {
            clip.gotoAndStop("transition");
            clip.play();
        }
    });

    addScript("763", 53, (clip, game) => {
        clip.stop();
        game.steeringtest = 401;
        if(mc(game.root, "wave").x - mc(game.root, "player").x < -2400) {
            game.pulledahead = true;
        }
    });

    addScript("764", 52, (clip, game) => {
        if(game.tubepoints >= 6 && game.playerhasCompletedleanforwardback == true) {
            clip.gotoAndStop("transition");
            clip.play();
        }
    });

    addScript("764", 53, (clip) => clip.gotoAndPlay(50));

    addScript("764", 70, (clip, game) => {
        clip.stop();
        game.shotthetube = true;
    });

    for(const key of ["769", "770"]) {
        addScript(key, 1, (clip, game) => {
            game.showmouseuparrow = false;
        });

        addScript(key, 16, (clip, game) => {
            game.showmouseuparrow = true;
        });

        addScript(key, 58, (clip, game) => {
            game.showmouseuparrow = false;
        });
    }

    addScript("769", 104, (clip, game) => {
        if(game.didabackflip == true) {
            game.doneabackflip = true;
        }
    });

    addScript("770", 104, (clip, game) => {
        if(game.didafrontflip == true) {
            clip.gotoAndStop("transition");
            clip.play();

            return;
        }

        clip.gotoAndPlay(1);
    });

    addScript("770", 124, (clip, game) => {
        clip.stop();
        game.doneafrontflip = true;
    });

    addScript("781", 80, (clip, game) => {
        if(game.playerhasCompletedtips == false) {
            clip.gotoAndStop("freestyletips");
        }
    });

    addScript("1111", 22, (clip, game) => {
        if(game.wave4Complete == false) {
            clip.stop();
        }
    });

    addScript("1159", 58, (clip) => clip.parent.gotoAndStop("droppedpuffletrue"));
    addScript("1173", 58, (clip) => clip.parent.gotoAndStop("droppedpufflefalse"));

    addScript("1176", 1, (clip, game) => {
        clip.stop();
        judgeStops(clip, game, ["judge1", "judge2", "judge3"]);
    });

    addScript("1185", 101, (clip, game) => endWaveJudges(clip, game));

    addScript("1196", 24, (clip, game) => {
        game.flipTimes = " ";
        removeMovieClip(clip);
    });

    addScript("1238", 96, (clip, game) => sharkTurn(clip, game));

    addScript("1252", 5, (clip, game) => {
        if(game.debrisWarning == false) {
            clip.stop();
        }
    });

    addScript("1541", 295, (clip) => clip.parent.gotoAndPlay("set5"));
    addScript("1549", 350, (clip) => clip.parent.gotoAndPlay("set1"));

    addScript("1548", 49, (clip) => {
        clip.vars.pointtext = 0;
    });

    addScript("1550", 787, (clip) => {
        clip.stop();
        clip.vars.pointcounter = 0;
        clip.onEnterFrame = () => titlePoints(clip);
    });

    const rootScripts = { 1: initTitle, 2: showDrop, 3: startGameplay };
    for(let frame = 1; frame <= 9; frame++) {
        addScript("root", frame, (clip, game) => {
            clip.stop();
            const script = rootScripts[frame] ?? showEndScreen;
            script(game.scene, frame);
        });
    }
}

registerPatterns();
registerSingles();

export function runFrameScript(scene, clip, frame) {
    const def = clip.def;
    const game = scene.gameState;
    if(def.stops != null && def.stops.includes(frame)) {
        clip.stop();
    }

    if(def.plays != null && def.plays.includes(frame)) {
        clip.play();
    }

    const script = CLIP_SCRIPTS[clip.key]?.[frame];
    if(script != null) {
        script(clip, game);
    }

    if(def.jumps != null && def.jumps[frame] != null) {
        clip.gotoAndPlay(def.jumps[frame]);
    }
}

function chooseMode(game, playstyle, teaser, showtips) {
    game.playstyle = playstyle;
    game.teaser = teaser;
    game.showtips = showtips;
    game.root.gotoAndPlay("drop");
}

const BUTTON_SCRIPTS = {
    "1002": (owner, game) => {
        if(owner.parent?.vars.wave3Complete == true) {
            endtheGame(game.scene);
            return;
        }

        owner.gotoAndStop("newjudges");
    },
    "1088": (owner, game) => {
        owner.gotoAndStop(game.hasPuffle == true ? "liftedpuffletrue" : "liftedpufflefalse");
        owner.play();
    },
    "1163": (owner) => owner.parent.gotoAndStop("gameplay"),
    "1183": (owner, game) => resetLevel(game.scene),
    "1243": (owner, game) => {
        game.quit = true;
        getCoins(game);
    },
    "1359": (owner, game) => chooseMode(game, "freestyle", "beginner", true),
    "1372": (owner, game) => chooseMode(game, "freestyle", "freestyle", false),
    "1407": (owner, game) => chooseMode(game, "survival", "survival", false),
    "1423": (owner, game) => chooseMode(game, "competition", "competition", false),
    "1453": (owner) => owner.gotoAndStop("howtoplay1"),
    "1498": (owner) => {
        owner.gotoAndStop("main");
        owner.play();
    },
    "1505": (owner) => owner.nextFrame(),
    "1521": (owner) => owner.prevFrame(),
    "1522": (owner) => owner.nextFrame(),
    "1621": (owner, game) => getCoins(game)
};

function getCoins(game) {
    game.scene.sendGameOver(game.coinsCountTotal ?? 0);
}

export function runButtonScript(scene, button) {
    const script = BUTTON_SCRIPTS[button.key];
    if(script == null) {
        return;
    }

    script(button.parent, scene.gameState);
}

export function bodyColorFor(scene, node) {
    setBodyColor(scene, node);
}
