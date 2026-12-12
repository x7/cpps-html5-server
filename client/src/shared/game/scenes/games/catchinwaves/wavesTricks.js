import { mc, isKeyDown, random } from "./wavesHelper.js";
import { attachMovie, hitTestClip } from "./wavesClip.js";
import { wavesData } from "./wavesData.js";

const BASIC_TRICK_FLAGS = { wave: "didWaveTrickDone", sit: "didSitTrickDone", handstand: "didHandstandTrickDone", dance: "didDanceTrickDone" };

const ADVANCED_TOTALS = {
    waveWavestand: "totalwavestand", handstandWavestand: "totalwavestand",
    sitSitstand: "totalsitstand", handstandSitstand: "totalsitstand",
    danceHanddance: "totalhanddance", handstandHanddance: "totalhanddance",
    danceWavedance: "totalwavedance", waveWavedance: "totalwavedance",
    danceBreakdance: "totalbreakdance", sitBreakdance: "totalbreakdance",
    sitSitwave: "totalsitwave", waveSitwave: "totalsitwave"
};

const HOLD_TOTALS = {
    wavestandjump: ["totalwavestand", "didIcebreakerTrickDone"], handstandWavestand: ["totalwavestand", "didIcebreakerTrickDone"], waveWavestand: ["totalwavestand", "didIcebreakerTrickDone"],
    sitstandjump: ["totalsitstand", "didBackstandTrickDone"], handstandSitstand: ["totalsitstand", "didBackstandTrickDone"], sitSitstand: ["totalsitstand", "didBackstandTrickDone"],
    handdancejump: ["totalhanddance", "didCoastalkickTrickDone"], handstandHanddance: ["totalhanddance", "didCoastalkickTrickDone"], danceHanddance: ["totalhanddance", "didCoastalkickTrickDone"],
    wavedancejump: ["totalwavedance", "didSurffeverTrickDone"], waveWavedance: ["totalwavedance", "didSurffeverTrickDone"], danceWavedance: ["totalwavedance", "didSurffeverTrickDone"],
    breakdancejump: ["totalbreakdance", "didBlenderTrickDone"], danceBreakdance: ["totalbreakdance", "didBlenderTrickDone"], sitBreakdance: ["totalbreakdance", "didBlenderTrickDone"],
    sitwavejump: ["totalsitwave", "didLazywaveTrickDone"], waveSitwave: ["totalsitwave", "didLazywaveTrickDone"], sitSitwave: ["totalsitwave", "didLazywaveTrickDone"]
};

function applyTrickRow(game, row) {
    const [mode, first, second] = row;
    if(game.balance != 100) {
        game.balance -= 100;
        return;
    }

    game.doingtrick = true;
    if(mode === "advanced") {
        game.doingAdvancedTrick = true;
    }

    if(mode === "air") {
        airTrick(game, first, second);
        return;
    }

    if(game.onwater == true) {
        game.trickType = first;
        return;
    }

    if(mode !== "water") {
        game.trickType = second;
    }
}

function airTrick(game, trickType, lastTrick) {
    if(game.onwater == false) {
        game.trickType = trickType;
        game.lastTrick = lastTrick;
    }
}

export function tricksfunction(game) {
    const tricks = wavesData.tricks;
    if(game.trickwait > 0) {
        game.trickwait -= 1;
    }

    for(const key of tricks.keys) {
        const row = tricks.rows[key][game.trickType];
        if(row != null && isKeyDown(game, key)) {
            applyTrickRow(game, row);
            return;
        }
    }

    if(!tricks.ending.includes(game.trickType) && game.doingtrick == true && game.onwater == true) {
        game.trickType += "end";
    }
}

export function holdTrickTotals(game) {
    const hold = HOLD_TOTALS[game.trickType];
    if(hold == null) {
        return;
    }

    const [total, flag] = hold;
    game[total] += 1;
    if(game[flag] == false) {
        game[flag] = true;
    }
}

export function didspinjump(scene) {
    const game = scene.gameState;
    game.totalspinjumps += 1;
    game.spinsInCurrentJump++;
}

function weakPopup(game, points) {
    const player = mc(game.root, "player");
    const wake = mc(game.root, "playerswake");
    const popup = attachMovie(game.root, "weakpopuppoints", "popup", 200);
    mc(popup, "pointsContainer_mc.points_tf").text = String(points);
    popup.x = player.x - wake.x;
    popup.y = player.y - wake.y - 60;
    game.stylePointsCount += points;
    mc(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
    checkDoneTrick(game, game.trickType);
}

export function weaktrick(scene) {
    const game = scene.gameState;
    weakPopup(game, 10);
    const flag = BASIC_TRICK_FLAGS[game.trickType];
    if(flag != null && game[flag] == false) {
        game[flag] = true;
    }
}

export function weaktrickAdvanced(scene) {
    const game = scene.gameState;
    weakPopup(game, 20);
    const total = ADVANCED_TOTALS[game.trickType];
    if(game.playstyle == "competition" && total != null) {
        game[total] += 5;
    }
}

export function detectAchievement(game, idNum) {
    if(game["achievement" + idNum + "Done"] == false) {
        game["achievement" + idNum + "Done"] = true;
    }
}

export function checkDoneTrick(game, trickType) {
    if(game.tricksDone[trickType] == "DONE") {
        return;
    }

    game.tricksDone[trickType] = "DONE";
    game.numTricksDone++;
    if(game.numTricksDone == 13) {
        detectAchievement(game, 99);
    }

    if(game.numTricksDone == 1) {
        detectAchievement(game, 93);
    }
}

function debrisX(game, ripples) {
    if(game.debrisWarning == false) {
        return 1280 - ripples.x;
    }

    if(game.debrisWarning == true) {
        return 1600 - ripples.x;
    }

    return undefined;
}

function placePiece(game, ripples, debri, hazardName, hazardDepth) {
    debri.x = debrisX(game, ripples);
    debri.y = random(300) + 301;
    debri.gotoAndStop(random(3) + 1);
    const hazard = attachMovie(game.root, "hazard", hazardName, hazardDepth);
    hazard.x = 700;
    hazard.y = debri.y + ripples.y;
}

function spawnDebris(game, ripples, flag, name, depth) {
    if(game[flag] != true) {
        return;
    }

    const debri = attachMovie(ripples, "debrisice", name, depth);
    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", depth);
    game[flag] = "placed";
}

function recycleDebris(game, ripples, flag, name) {
    const debri = mc(ripples, name);
    if(!(debri.x < -800 - ripples.x) || game[flag] == false) {
        return;
    }

    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", 6000);
}

function debrisHit(game, name) {
    const debri = mc(game.root, "playerswake.ripples." + name);
    const player = mc(game.root, "player");
    if(debri.removed || !hitTestClip(debri, mc(player, "board"))) {
        return;
    }

    if(game.doingtrick == true) {
        game.balance -= 100;
        return;
    }

    game.balance -= player.x < 200 ? 20 : 10;
}

export function placedebris(game) {
    if(!(game.gameplay == true && game.wipeout == false)) {
        return;
    }

    const ripples = mc(game.root, "playerswake.ripples");
    if(ripples.removed) {
        return;
    }

    spawnDebris(game, ripples, "debris", "debri", 6000);
    spawnDebris(game, ripples, "debris2", "debri2", 6001);
    recycleDebris(game, ripples, "debris", "debri");
    recycleDebris(game, ripples, "debris2", "debri2");
    debrisHit(game, "debri");
    debrisHit(game, "debri2");
}
