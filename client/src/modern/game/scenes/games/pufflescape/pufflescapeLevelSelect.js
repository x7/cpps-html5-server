import { raiseGameFrame } from "./pufflescapeButtons.js";
import { config, libraries, localize } from "./pufflescapeData.js";
import { showInstructions } from "./pufflescapeInstructions.js";
import { LevelIcon } from "./pufflescapeLevelIcon.js";
import { makeButton, newPart } from "./pufflescapeParts.js";
import { playIntroMusic, setMusicVolume } from "./pufflescapeSounds.js";

const TEXTS = ["levelselect_part1_text", "levelselect_part2_text", "levelselect_part3_text", "levelselect_instructions_button_text"];
const STAMP_UNLOCKS = [
    { stamp: 437, levels: 23 },
    { stamp: 436, levels: 23 },
    { stamp: 435, levels: 18 },
    { stamp: 434, levels: 13 },
    { stamp: 433, levels: 9 },
    { stamp: 432, levels: 5 }
];

export function createLevelSelect(game) {
    const clip = newPart(game, "ui.LevelSelectScreen");
    const panel = clip.getPart("levelSelectUI");
    panel.getPart("tabShadows").stop();
    panel.getPart("tabShadows").mouseEnabled = false;
    for(const name of TEXTS) {
        const label = panel.getPart(name);
        label.text = localize(name);
        label.mouseEnabled = false;
    }

    panel.attachClip(newPart(game, "LevelSelectLogo", libraries.locale_en));
    for(const badge of [panel.getPart("badge0"), panel.getPart("badge1")]) {
        badge.mouseChildren = false;
        badge.mouseEnabled = false;
    }

    addInstructionsButton(game, panel.getPart("instructionsButton"));

    return { clip: clip, panel: panel, coins: 0, unlockedLevels: 0, currentTab: null };
}

function addInstructionsButton(game, button) {
    let wasClicked = false;
    const stopFlashing = () => {
        button.gotoAndStop(1);
        button.getPart("background").stop();
    };

    makeButton(button, () => {
        wasClicked = true;
        stopFlashing();
        showInstructions(game);
    });

    button.on("mouseOut", () => {
        if(wasClicked) {
            stopFlashing();
        }
    });
}

export function fillLevelSelect(game) {
    const { levelSelect, normalLevelIcons, levelIcons } = game.ui;
    const firstTab = levelSelect.panel.getPart("tab0");
    const unlock = STAMP_UNLOCKS.find(({ stamp }) => game.stamps.has(stamp));
    levelSelect.unlockedLevels = unlock?.levels ?? 0;
    levelSelect.currentTab = firstTab;
    for(let i = 0; i < config.acts.length; i++) {
        const tab = levelSelect.panel.getPart("tab" + i);
        addLevelIcons(game, tab, config.acts[i].levels);
        tab.stop();
        tab.getPart("tabButton").mouseChildren = false;
        tab.getPart("tabButton").buttonMode = true;
        tab.getPart("tabButton").on("click", () => changeTab(levelSelect, tab));
    }

    for(const icon of normalLevelIcons) {
        const challengeIcon = levelIcons[icon.name + "Challenge"];
        if(challengeIcon != null) {
            icon.clip.parent.swapClips(icon.clip, challengeIcon.clip);
        }
    }

    changeTab(levelSelect, firstTab);
}

function takeIconMarkers(tab) {
    const markers = [];
    for(let marker = tab.getPart("iconLocation0"); marker != null; marker = tab.getPart("iconLocation" + markers.length)) {
        marker.detach();
        markers.push(marker);
    }

    return markers;
}

function addLevelIcons(game, tab, levels) {
    const markers = takeIconMarkers(tab);
    for(let i = 0; i < levels.length; i++) {
        const icon = new LevelIcon(game, levels[i]);
        tab.attachClip(icon.clip);
        icon.setup();
        icon.clip.x = markers[i].x;
        icon.clip.y = markers[i].y;
        icon.clip.angle = markers[i].angle;
    }
}

function changeTab(levelSelect, tab) {
    const { panel } = levelSelect;
    panel.swapClips(levelSelect.currentTab, tab);
    levelSelect.currentTab = tab;
    panel.getPart("tabShadows").gotoAndStop({ tab0: 1, tab1: 2, tab2: 3 }[tab.name]);
}

export function showLevelSelect(game) {
    playIntroMusic(game);
    setMusicVolume(game, 0.5);
    game.main.attachClip(game.ui.levelSelect.clip);
    raiseGameFrame(game);
}

export function hideLevelSelect(game) {
    game.ui.levelSelect.clip.detach();
}
