import { leaveGame, loadLevel, startLevel } from "./defenderGame.js";
import { checkMember } from "../../../membership/membership.js";

const LEVEL_NAMES = ["level1", "level2", "level3", "level4", "level5", "level6"];
const MEMBER_LEVELS = ["level4", "level5"];

export function showStartScreen(game) {
    const screen = game.root.attach("startScreen", "screen", 0);
    const training = screen.child("training_btn");
    const advanced = screen.child("survival_btn");
    screen.child("animation").stop();
    showScanner(screen.child("no_attack.scan_mc.scanning_mc"));

    bindButton(screen.child("close_btn"), () => leaveGame(game));
    bindButton(advanced, () => showLevelSelect(game));
    bindButton(training, () => {
        training.visible = false;
        advanced.visible = false;
        playLevel(game, screen, "tutorial");
    });
    addHint(screen, training, "Train with G, and learn how to defend EPF computers from attack.");
    addHint(screen, advanced, "Advanced Elite Training Programs.");
}

export function bindButton(clip, onRelease) {
    clip.onRollOver = () => clip.gotoAndStop("rollover");
    clip.onRollOut = () => clip.gotoAndStop("default");
    clip.onPress = () => clip.gotoAndStop("press");
    clip.onReleaseOutside = clip.onRollOut;
    clip.onRelease = onRelease;
}

function disableButton(clip) {
    for(const handler of ["onRollOver", "onRollOut", "onPress", "onReleaseOutside", "onRelease"]) {
        clip[handler] = null;
    }
}

function showScanner(scanner) {
    const result = scanner.child("finished_scan_txt");
    result.visible = false;
    scanner.onEnterFrame = () => {
        result.visible = scanner.frame === scanner.totalFrames;
    };
}

function addHint(screen, button, text) {
    const box = screen.child("no_attack.textBox");
    const showHint = (hint) => {
        box.child("txt_mc.txt_box").setText(hint);
        box.child("not_found_anim").visible = hint === "";
    };
    showHint("");
    addHover(button, () => showHint(text), () => showHint(""));
}

function addHover(clip, onOver, onOut) {
    const { onRollOver, onRollOut } = clip;
    clip.onRollOver = () => {
        onRollOver?.();
        onOver();
    };
    clip.onRollOut = () => {
        onRollOut?.();
        onOut();
    };
    clip.onReleaseOutside = clip.onRollOut;
}

function showLevelSelect(game) {
    const screen = game.root.attach("levelSelectScreen", "screen", 0);
    screen.child("animation").stop();
    bindButton(screen.child("close"), () => showStartScreen(game));
    for(const levelName of LEVEL_NAMES) {
        const button = screen.child(levelName);
        button.onRelease = () => {
            if(MEMBER_LEVELS.includes(levelName) && !checkMember(game.scene, "game_system_defender")) {
                return;
            }

            LEVEL_NAMES.forEach((name) => disableButton(screen.child(name)));
            playLevel(game, screen, levelName);
        };
        addHover(button, () => showLevelInfo(screen, levelName), () => hideLevelInfo(screen, levelName));
    }
}

function showLevelInfo(screen, levelName) {
    screen.child(levelName).child("indicator").gotoAndStop("rollover");
    screen.child("map.levelSelectMap").gotoAndStop(levelName);
    screen.child("map.description").gotoAndStop(levelName);
}

function hideLevelInfo(screen, levelName) {
    screen.child(levelName).child("indicator").gotoAndStop("default");
    screen.child("map.levelSelectMap").gotoAndStop("default");
    screen.child("map.description").gotoAndStop("default");
}

function playLevel(game, screen, levelName) {
    const animation = screen.child("animation");
    loadLevel(game, levelName);
    disableButton(screen.child("close_btn") ?? screen.child("close"));
    animation.play();
    animation.onEnterFrame = () => {
        if(animation.frame === animation.totalFrames) {
            screen.remove();
            startLevel(game, levelName);
        }
    };
}

export function showEndScreen(game, won) {
    const isTutorial = game.levelName === "tutorial";
    const screen = game.root.attach(won ? "endScreenComplete" : "endScreenFail", "screen", game.root.nextLayer);
    bindButton(screen.child("ok_btn"), () => leaveGame(game));
    if(isTutorial) {
        screen.gotoAndStop(won ? "tutorial_complete" : "tutorial_fail");
        return;
    }

    screen.gotoAndStop(won ? "elite_good" : "elite_not_good");
    const stats = screen.child("stats");
    stats.child("time").setText(formatTime(game.time));
    stats.child("enemies_count").setText(game.killed);
    stats.child("turret_count").setText(game.towersBuilt);
    stats.child("coins_count").setText(game.killed);
}

function formatTime(time) {
    const seconds = Math.round(time / 1000);

    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
