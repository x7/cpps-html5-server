import { hasGroup, loadGroups, playSound, releaseGroups, startMovie, stopAllSounds } from "../movie/movieGameHelper.js";
import { finishDrill, hideChallengeScreens, showChallengeStart } from "./drillsChallenge.js";
import { ChipMaze } from "./chipMaze.js";
import { CodeBreak, CodeDecrypt } from "./codeDrills.js";
import { CircuitMatch, Firewall } from "./hackingDrills.js";
import { RhythmLock, Tumblers } from "./lockDrills.js";
import { Navigator } from "./navigator.js";
import { GridCommand, RadarStrike } from "./radarDrills.js";

const DRILLS = {
    circuitmatch: { Drill: CircuitMatch, button: "buttonCircuitMatch" },
    codebreak: { Drill: CodeBreak, button: "buttonCodeBreak" },
    firewall: { Drill: Firewall, button: "buttonFirewall" },
    passcodedecrypt: { Drill: CodeDecrypt, button: "buttonCodeDecrypt" },
    chipmaze: { Drill: ChipMaze, button: "buttonChipMaze" },
    gridcommand: { Drill: GridCommand, button: "buttonGridCommand" },
    commandline: { Drill: Navigator, button: "buttonTheNavigator" },
    radarstrike: { Drill: RadarStrike, button: "buttonRadarStrike" },
    rhythmhack: { Drill: RhythmLock, button: "buttonRhythmLock" },
    tumblers: { Drill: Tumblers, button: "buttonTumblers" }
};

export function createDrillStage(scene, movieHolder, width, height) {
    scene.movie = startMovie(scene, movieHolder, { frames: {}, playSound: (name) => playSound(scene, name) });
    const root = scene.movie.root;
    const loading = root.attach("loadbar", "loadbar", 10);
    loading.setPosition((width - loading.width) / 2, (height - loading.height) / 2);
    loading.visible = false;

    return {
        scene: scene,
        root: root,
        loading: loading,
        scaleX: width / 480,
        scaleY: height / 300,
        drill: null,
        drillName: null,
        animationWaits: new Map()
    };
}

export function createHub(scene, movieHolder) {
    const stage = createDrillStage(scene, movieHolder, scene.ui.width / 2, scene.ui.height / 2);
    const hub = {
        ...stage,
        screens: createScreens(stage.root),
        frame: stage.root.attach("GameFrameView", "frame", 20),
        mode: null,
        challenge: null,
        hasSeenPractice: false
    };
    bindTitle(hub);
    bindPractice(hub);
    hub.frame.child("closeButton").onPress = () => pressClose(hub);
    showTitle(hub);

    return hub;
}

function createScreens(root) {
    const names = [
        "TitleScreenView",
        "PracticeGameSelectView",
        "PracticeGameEndView",
        "ChallengeStartView",
        "ChallengeGameEndView",
        "ChallengeProgressView"
    ];
    const screens = {};
    for(let i = 0; i < names.length; i++) {
        screens[names[i]] = root.attach(names[i], names[i], i);
    }

    return screens;
}

export function updateHub(hub) {
    if(hub.drill != null) {
        hub.drill.step();
    }

    for(const clip of hub.animationWaits.keys()) {
        if(clip.frame === clip.totalFrames) {
            const onDone = hub.animationWaits.get(clip);
            hub.animationWaits.delete(clip);
            onDone();

            return;
        }
    }
}

export function afterAnimation(hub, clip, onDone) {
    hub.animationWaits.set(clip, onDone);
}

export function playHubSound(hub, name, config) {
    return playSound(hub.scene, `hub_${name}`, config);
}

export function bindButton(hub, button, onPress) {
    button.onRollOver = () => {
        button.gotoAndStop("_over");
        playHubSound(hub, "mouse_over");
    };
    button.onRollOut = () => button.gotoAndStop("_up");
    button.onReleaseOutside = button.onRollOut;
    button.onRelease = () => button.gotoAndStop("_over");
    button.onPress = () => {
        button.gotoAndStop("_down");
        onPress();
    };
}

export function disableButton(button) {
    for(const handler of ["onRollOver", "onRollOut", "onReleaseOutside", "onRelease", "onPress"]) {
        button[handler] = null;
    }

    button.gotoAndStop("_disabled");
}

export function showScreen(hub, name, fullFrame) {
    for(const screenName of Object.keys(hub.screens)) {
        hub.screens[screenName].visible = screenName === name;
    }

    hub.frame.gotoAndStop(fullFrame ? "fullFrame" : "closeButtonOnly");
    if(fullFrame) {
        bindButton(hub, hub.frame.child("backButton"), () => {
            playHubSound(hub, "back");
            showTitle(hub);
        });
    }

    return hub.screens[name];
}

export function showTitle(hub) {
    hub.mode = null;
    hideChallengeScreens(hub);
    showScreen(hub, "TitleScreenView", false);
}

function bindTitle(hub) {
    const title = hub.screens.TitleScreenView;
    title.child("wordmark").gotoAndStop("en");
    bindButton(hub, title.child("practiceButton"), () => {
        playHubSound(hub, "select_practice");
        showPractice(hub);
    });
    bindButton(hub, title.child("challengeButton"), () => {
        playHubSound(hub, "select_challenge");
        hub.mode = "challenge";
        showChallengeStart(hub, true);
    });
}

function bindPractice(hub) {
    const select = hub.screens.PracticeGameSelectView;
    for(const name of Object.keys(DRILLS)) {
        bindButton(hub, select.child(DRILLS[name].button), () => {
            launchDrill(hub, name);
            playHubSound(hub, "select_game");
        });
    }

    const end = hub.screens.PracticeGameEndView;
    bindButton(hub, end.child("buttonMenu"), () => showPractice(hub));
    bindButton(hub, end.child("buttonReplay"), () => launchDrill(hub, hub.drillName));
}

function showPractice(hub) {
    hub.mode = "practice";
    const select = showScreen(hub, "PracticeGameSelectView", true);
    if(hub.hasSeenPractice) {
        for(const name of Object.keys(DRILLS)) {
            select.child(DRILLS[name].button).gotoAndStop("_up");
        }

        return;
    }

    hub.hasSeenPractice = true;
    for(const name of Object.keys(DRILLS)) {
        select.child(DRILLS[name].button).gotoAndPlay("start");
    }

    for(const label of select.children) {
        if(label.name?.endsWith("TextClip")) {
            label.gotoAndPlay(2);
        }
    }
}

function showPracticeEnd(hub, won) {
    const end = showScreen(hub, "PracticeGameEndView", false);
    end.gotoAndStop(won ? "success" : "fail");
    if(won) {
        end.child("checkmarkAnim").gotoAndPlay(1);
        end.child("successTextAnim").gotoAndPlay(1);

        return;
    }

    end.child("failAnim").gotoAndPlay(1);
    end.child("failTextAnim").gotoAndPlay(1);
}

function pressClose(hub) {
    if(hub.mode === "practice" && hub.drillName != null && isPlaying(hub)) {
        closeDrill(hub);
        showPractice(hub);

        return;
    }

    hub.scene.askQuit(() => hub.scene.leaveGame());
}

function isPlaying(hub) {
    return hub.drill != null || hub.loading.visible;
}

export function launchDrill(hub, name, puzzle) {
    showScreen(hub, null, false);
    loadDrill(hub, name, (won, moves) => endDrill(hub, won, moves), puzzle);
}

export function loadDrill(hub, name, onEnd, puzzle) {
    const scene = hub.scene;
    closeDrill(hub);
    hub.drillName = name;
    hub.loading.visible = !hasGroup(scene, name);
    loadGroups(scene, [name], () => {
        if(hub.drillName !== name || hub.drill != null) {
            return;
        }

        hub.loading.visible = false;
        releaseGroups(scene, ["hub", name]);
        startDrill(hub, name, onEnd, puzzle);
    });
}

function startDrill(hub, name, onEnd, puzzle) {
    const stage = hub.root.createEmpty("drill", 11);
    stage.load(name);
    stage.setScale(hub.scaleX, hub.scaleY);

    hub.drill = new DRILLS[name].Drill(hub.scene, stage, name, onEnd, puzzle);
    hub.drill.showInstructions();
    if(hub.mode === "challenge") {
        hub.drill.skipInstructions();
    }
}

export function closeDrill(hub) {
    stopAllSounds(hub.scene);
    hub.loading.visible = false;
    if(hub.drill != null) {
        hub.drill.close();
        hub.drill.stage.remove();
    }

    hub.drill = null;
    hub.drillName = null;
}

function endDrill(hub, won, moves) {
    const name = hub.drillName;
    closeDrill(hub);
    hub.drillName = name;
    playHubSound(hub, won ? "success" : "fail");
    if(hub.mode === "challenge") {
        finishDrill(hub, won, moves);
        return;
    }

    showPracticeEnd(hub, won);
}
