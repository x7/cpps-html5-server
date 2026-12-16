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

export function createHub(scene, movieHolder) {
    scene.movie = startMovie(scene, movieHolder, { frames: {}, playSound: (name) => playSound(scene, name) });
    const { root } = scene.movie;
    const loading = root.attach("loadbar", "loadbar", 10);
    loading.setPosition((scene.ui.width / 2 - loading.width) / 2, (scene.ui.height / 2 - loading.height) / 2);
    loading.visible = false;

    const hub = {
        scene: scene,
        root: root,
        screens: createScreens(root),
        frame: root.attach("GameFrameView", "frame", 20),
        loading: loading,
        mode: null,
        drill: null,
        drillName: null,
        challenge: null,
        hasSeenPractice: false,
        updates: new Map()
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

    return Object.fromEntries(names.map((name, index) => [name, root.attach(name, name, index)]));
}

export function updateHub(hub) {
    hub.drill?.step();
    for(const update of [...hub.updates.values()]) {
        update();
    }
}

// runs once the animation reaches its last frame
export function afterAnimation(hub, clip, onDone) {
    hub.updates.set(clip, () => {
        if(clip.frame === clip.totalFrames) {
            hub.updates.delete(clip);
            onDone();
        }
    });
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

export function showScreen(hub, name, { fullFrame = false } = {}) {
    for(const [screenName, screen] of Object.entries(hub.screens)) {
        screen.visible = screenName === name;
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
    showScreen(hub, "TitleScreenView");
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
    for(const [name, { button }] of Object.entries(DRILLS)) {
        bindButton(hub, select.child(button), () => {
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
    const select = showScreen(hub, "PracticeGameSelectView", { fullFrame: true });
    const buttons = Object.values(DRILLS).map(({ button }) => select.child(button));
    if(hub.hasSeenPractice) {
        buttons.forEach((button) => button.gotoAndStop("_up"));
        return;
    }

    // the drills load in one by one the first time
    hub.hasSeenPractice = true;
    buttons.forEach((button) => button.gotoAndPlay("start"));
    select.children.filter(({ name }) => name?.endsWith("TextClip")).forEach((label) => label.gotoAndPlay(2));
}

function showPracticeEnd(hub, won) {
    const end = showScreen(hub, "PracticeGameEndView");
    end.gotoAndStop(won ? "success" : "fail");
    const animations = won ? ["checkmarkAnim", "successTextAnim"] : ["failAnim", "failTextAnim"];
    for(const name of animations) {
        end.child(name).gotoAndPlay(1);
    }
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

export function launchDrill(hub, name) {
    const { scene } = hub;
    closeDrill(hub);
    showScreen(hub, null);
    hub.drillName = name;
    hub.loading.visible = !hasGroup(scene, name);
    loadGroups(scene, [name], () => {
        // closed or swapped while it was loading
        if(hub.drillName !== name || hub.drill != null) {
            return;
        }

        hub.loading.visible = false;
        releaseGroups(scene, ["hub", name]);
        startDrill(hub, name);
    });
}

function startDrill(hub, name) {
    const { scene, root } = hub;
    const { Drill } = DRILLS[name];
    const stage = root.createEmpty("drill", 11);
    stage.load(name);
    stage.setScale(scene.ui.width / 2 / 480, scene.ui.height / 2 / 300);

    hub.drill = new Drill(scene, stage, name, (won) => endDrill(hub, won));
    hub.drill.showInstructions();
    if(hub.mode === "challenge") {
        hub.drill.skipInstructions();
    }
}

function closeDrill(hub) {
    stopAllSounds(hub.scene);
    hub.loading.visible = false;
    hub.drill?.stage.remove();
    hub.drill = null;
    hub.drillName = null;
}

function endDrill(hub, won) {
    const name = hub.drillName;
    closeDrill(hub);
    hub.drillName = name;
    playHubSound(hub, won ? "success" : "fail");
    if(hub.mode === "challenge") {
        finishDrill(hub, won);
        return;
    }

    showPracticeEnd(hub, won);
}
