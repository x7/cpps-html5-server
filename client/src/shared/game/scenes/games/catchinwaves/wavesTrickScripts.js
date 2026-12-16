import { A, D, DOWN, LEFT, RIGHT, S, UP, W } from "../keys.js";
import { isKeyDown } from "./wavesHelper.js";
import { countSpinJump, showWeakTrick, showWeakAdvancedTrick } from "./wavesTricks.js";

function startTrick(trickType) {
    return (clip, game) => {
        game.trickType = trickType;
        if(game.canDoWeakTrick == true) {
            showWeakTrick(game.scene);
        }
    };
}

function startCombo(trickType) {
    return (clip, game) => {
        game.trickType = trickType;
        if(game.canDoWeakTrick == true) {
            showWeakAdvancedTrick(game.scene);
        }
    };
}

function loopWhileHeld(...keys) {
    return (clip, game) => {
        if(keys.some((key) => isKeyDown(game, key))) {
            clip.gotoAndPlay(1);
        }
    };
}

function finishCombo(nextTrick) {
    return (clip, game) => {
        game.trickType = nextTrick;
        game.doingAdvancedTrick = false;
    };
}

function holdTrick(trickType) {
    return (clip, game) => {
        if(game.grinding == false) {
            game.trickType = trickType;
        }
    };
}

function stopTrick(clip, game) {
    game.trickType = "none";
    game.doingTrick = false;
}

function finishJump(trickType) {
    return (clip, game) => {
        game.trickType = `${trickType}jumpend`;
        countSpinJump(game.scene);
    };
}

function finishComboJump(clip, game) {
    game.doingAdvancedTrick = true;
    countSpinJump(game.scene);
}

function landOnWater(getTrick) {
    return (clip, game) => {
        if(game.onWater == true) {
            game.trickType = getTrick(game);
        }
    };
}

export const TRICK_SCRIPTS = {
    "puffleTricks:end": (clip) => {
        clip.stop();
        clip.parent.gotoAndStop("air");
    },
    "basicTricks:1": (clip, game) => {
        game.doingAdvancedTrick = false;
    },

    "waveStart:end": startTrick("wave"),
    "waveStop:end": stopTrick,
    "waveHold:end": holdTrick("wave"),
    "waveJump:7": finishJump("wave"),
    "waveJump:end": landOnWater(() => "waveend"),

    "sitStart:end": startTrick("sit"),
    "sitStop:end": stopTrick,
    "sitHold:end": holdTrick("sit"),
    "sitJump:7": finishJump("sit"),
    "sitJump:end": landOnWater(() => "sitend"),

    "handstandStart:end": startTrick("handstand"),
    "handstandStop:end": stopTrick,
    "handstandHold:end": holdTrick("handstand"),
    "handstandJump:7": finishJump("handstand"),
    "handstandJump:end": landOnWater(() => "handstandend"),

    "danceStart:end": startTrick("dance"),
    "danceStop:end": stopTrick,
    "danceHold:end": holdTrick("dance"),
    "danceJump:7": finishJump("dance"),
    "danceJump:end": landOnWater(() => "danceend"),

    "waveWavestandStart:end": startCombo("waveWavestand"),
    "waveWavestandLoop:27": loopWhileHeld(A, LEFT),
    "waveWavestandLoop:end": finishCombo("wave"),
    "handstandWavestandStart:end": startCombo("handstandWavestand"),
    "handstandWavestandLoop:27": loopWhileHeld(W, UP),
    "handstandWavestandLoop:end": finishCombo("handstand"),

    "waveWavedanceStart:end": startCombo("waveWavedance"),
    "waveWavedanceLoop:17": loopWhileHeld(D, RIGHT),
    "waveWavedanceLoop:end": finishCombo("wave"),
    "danceWavedanceStart:end": startCombo("danceWavedance"),
    "danceWavedanceLoop:18": loopWhileHeld(W, UP),
    "danceWavedanceLoop:end": finishCombo("dance"),

    "handstandHanddanceStart:end": startCombo("handstandHanddance"),
    "handstandHanddanceLoop:7": loopWhileHeld(D, RIGHT),
    "handstandHanddanceLoop:end": finishCombo("handstand"),
    "danceHanddanceStart:end": startCombo("danceHanddance"),
    "danceHanddanceLoop:7": loopWhileHeld(A, LEFT),
    "danceHanddanceLoop:end": finishCombo("dance"),

    "handstandSitstandStart:end": startCombo("handstandSitstand"),
    "handstandSitstandLoop:7": loopWhileHeld(S, DOWN),
    "handstandSitstandLoop:end": finishCombo("handstand"),
    "sitSitstandStart:end": startCombo("sitSitstand"),
    "sitSitstandLoop:5": loopWhileHeld(A, LEFT),
    "sitSitstandLoop:end": finishCombo("sit"),

    "sitBreakdanceStart:end": startCombo("sitBreakdance"),
    "sitBreakdanceLoop:13": loopWhileHeld(D, RIGHT),
    "sitBreakdanceLoop:end": finishCombo("sit"),
    "danceBreakdanceStart:end": startCombo("danceBreakdance"),
    "danceBreakdanceLoop:13": loopWhileHeld(S, DOWN),
    "danceBreakdanceLoop:end": finishCombo("dance"),

    "waveSitwaveStart:end": startCombo("waveSitwave"),
    "waveSitwaveLoop:9": loopWhileHeld(S, DOWN),
    "waveSitwaveLoop:end": finishCombo("wave"),
    "sitSitwaveStart:end": startCombo("sitSitwave"),
    "sitSitwaveLoop:9": loopWhileHeld(W, UP),
    "sitSitwaveLoop:end": finishCombo("sit"),

    "wavestandJump:7": finishComboJump,
    "wavestandJump:end": landOnWater(() => "handstandend"),
    "comboJumps:7": finishComboJump,
    "comboJumps:end": landOnWater((game) => game.lastTrick)
};
