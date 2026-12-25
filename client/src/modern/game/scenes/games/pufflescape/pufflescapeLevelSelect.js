import { raiseGameFrame } from "./pufflescapeButtons.js";
import { playIntroMusic, setMusicVolume } from "./pufflescapeEffects.js";
import { config, libraries, localize, makeButton, newPart, placePart } from "./pufflescapeHelper.js";
import { loadLevel } from "./pufflescapeLevel.js";
import { showInstructions } from "./pufflescapePauseScreen.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { hasStamp } from "../../../../../shared/game/minigames/gameStamps.js";

const TEXTS = ["levelselect_part1_text", "levelselect_part2_text", "levelselect_part3_text", "levelselect_instructions_button_text"];

export const TOTAL_LEVELS = 23;
const LEVELS_UNLOCKED_BY_STAMP = { 432: 5, 433: 9, 434: 13, 435: 18, 436: 23, 437: 23 };
const LEVELS_PER_TAB = 8;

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
    const unlocks = Object.entries(LEVELS_UNLOCKED_BY_STAMP).filter(([stamp]) => hasStamp(Number(stamp)));
    levelSelect.unlockedLevels = Math.max(0, ...unlocks.map(([, levels]) => levels));
    levelSelect.currentTab = firstTab;
    for(let i = 0; i < config.acts.length; i++) {
        const tab = levelSelect.panel.getPart("tab" + i);
        addLevelIcons(game, tab, config.acts[i].levels);
        tab.stop();
        tab.getPart("tabButton").mouseChildren = false;
        tab.getPart("tabButton").buttonMode = true;
        tab.getPart("tabButton").on("click", () => clickTab(game, tab));
    }

    for(const icon of normalLevelIcons) {
        const challengeIcon = levelIcons[icon.name + "Challenge"];
        if(challengeIcon != null) {
            icon.clip.parent.swapClips(icon.clip, challengeIcon.clip);
        }
    }

    for(const [name, score] of Object.entries(game.scene.savedLevels)) {
        levelIcons[name]?.showScore(score);
    }

    changeTab(levelSelect, firstTab);
}

function keepBest(best, score) {
    best.normalCollectables = Math.max(best.normalCollectables, score.normalCollectables);
    best.hardCollectable ||= score.hardCollectable;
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

function clickTab(game, tab) {
    if(tab.name !== "tab0" && !checkMember(game.scene, "game_pufflescape")) {
        return;
    }

    changeTab(game.ui.levelSelect, tab);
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

class LevelIcon {
    constructor(game, levelInfo) {
        const { levelIcons, normalLevelIcons } = game.ui;
        this.game = game;
        this.clip = newPart(game, "ui.LevelIcon");
        this.name = levelInfo.Name;
        this.isChallenge = this.name.includes("Challenge");
        this.id = this.isChallenge ? levelIcons[this.name.replace("Challenge", "")].id : normalLevelIcons.length;
        this.isFinal = this.id + 1 === TOTAL_LEVELS;
        this.score = { normalCollectables: 0, totalNormalCollectables: Number(levelInfo.NumberOfNormalPuffleOs ?? 0), hardCollectable: false };
        this.earned = { normalCollectables: 0, hardCollectable: false };
        this.collectableIcons = [];
        this.clip.stop();
        this.clip.mouseChildren = false;
        this.clip.getPart("challengeIcon").visible = false;
        this.addMouseEvents();
        levelIcons[this.name] = this;
        if(!this.isChallenge) {
            normalLevelIcons.push(this);
        }
    }

    get region() {
        if(this.id >= TOTAL_LEVELS - 1) {
            return "final";
        }

        return `tab${Math.floor(this.id / LEVELS_PER_TAB)}${this.isChallenge ? "Bottom" : "Top"}`;
    }

    get nextIcon() {
        return this.isChallenge ? null : this.game.ui.normalLevelIcons[this.id + 1];
    }

    addMouseEvents() {
        const labels = { mouseOver: "_over", mouseOut: "_up", mouseDown: "_down", mouseUp: "_up" };
        for(const [type, label] of Object.entries(labels)) {
            this.clip.on(type, () => {
                this.clip.gotoAndStop(label);
                this.showBorder();
            });
        }

        this.clip.on("mouseOver", () => this.setHandCursor(true));
        this.clip.on("mouseOut", () => this.setHandCursor(false));
        this.clip.on("mouseUp", () => this.setHandCursor(false));
        this.clip.on("click", () => loadLevel(this.game, this.name));
    }

    setHandCursor(shown) {
        this.game.handCursor = shown;
    }

    showBorder() {
        const border = this.clip.getPart("border");
        border.gotoAndStop(this.region);
        this.setNumber(border);
    }

    setNumber(parent) {
        const label = parent.getPart("levelNumber");
        if(label != null) {
            label.text = this.id + 1;
        }
    }

    setup() {
        const { clip, isChallenge, isFinal, region } = this;
        this.addCollectableIcons();
        clip.getPart("lockIcon").gotoAndStop(region);
        this.showBorder();
        this.setLocked(isChallenge || (this.id > 0 && this.id >= this.game.ui.levelSelect.unlockedLevels));
        if(!isFinal) {
            clip.getPart("challengeIcon").gotoAndStop(region);
        }

        clip.getPart("startIcon").gotoAndStop(isChallenge ? "challenge" : "normal");
        if(isChallenge) {
            const label = clip.getPart("levelNumber");
            label.setTextColor(0xdb1f00);
            label.setGlow({ color: 0xffffff, blur: 1.5, strength: 10 });
        }
    }

    addCollectableIcons() {
        for(let i = 0; i < this.score.totalNormalCollectables; i++) {
            const icon = newPart(this.game, "art.StaticO");
            const x = this.isFinal ? 190 - 15 * (i % 11) : 26 - 15 * i;
            placePart(icon, x, this.isFinal && i >= 11 ? 25.5 : 0);
            icon.gotoAndStop(this.region);
            this.clip.attachClip(icon);
            this.collectableIcons.push(icon);
        }
    }

    updateScore(score) {
        this.score.totalNormalCollectables = score.totalNormalCollectables;
        keepBest(this.earned, score);
        this.showScore(score);
    }

    // saved levels only go through here, so their coins aren't paid again
    showScore(score) {
        const { levelIcons } = this.game.ui;
        const challengeIcon = this.clip.getPart("challengeIcon");
        keepBest(this.score, score);
        if(!this.isFinal) {
            challengeIcon.visible = true;
        }

        if(this.score.hardCollectable) {
            challengeIcon.gotoAndStop("on");
            levelIcons[this.name + "Challenge"]?.setLocked(false);
        }

        for(const icon of this.collectableIcons.slice(0, this.score.normalCollectables)) {
            icon.gotoAndStop("on");
        }

        this.nextIcon?.setLocked(false);
    }

    setLocked(locked) {
        const { clip } = this;
        clip.mouseEnabled = !locked;
        clip.getPart("lockIcon").visible = locked;
        for(const name of ["border", "levelNumber", "startIcon"]) {
            clip.getPart(name).visible = !locked;
        }

        clip.getPart("challengeIcon").visible = !locked && !this.isFinal;
        for(const icon of this.collectableIcons) {
            icon.visible = !locked;
        }

        this.setNumber(clip.getPart(locked ? "lockIcon" : "border"));
    }
}
