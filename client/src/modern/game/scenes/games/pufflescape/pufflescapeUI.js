import { newSymbol, classHooks } from "./pufflescapeClip.js";
import { localize, config } from "./pufflescapeData.js";
import { Timer, requestFPS, playEffect, playOrContinue, changeVolume } from "./pufflescapeRuntime.js";
import { pauseSim, resumeSim, destroyLevel } from "./pufflescapePhysics.js";
import { setPuffleColor } from "./pufflescapePuffle.js";
import { hideHud, showHud, hudVisible } from "./pufflescapeHud.js";
import { loadLevel, reloadLevel, startNextLevel, getNextLevelXML } from "./pufflescapeLevel.js";
import { endGame } from "./pufflescapeMain.js";

const CC = "com.clubpenguin.games.collisioncourse.";
const PROGRESS_FRAMES = 400;
const PROGRESS_LEVELS = 25;
const TOTAL_LEVELS = 23;
const NUM_ACTS = 3;
const COLOR_FRAMES = { blue: 1, pink: 2, black: 3, green: 4, purple: 5, red: 6, yellow: 7, white: 8, orange: 9, brown: 10, rainbow: 11 };
const LOCKED_CHALLENGES = true;
const LOCKED_ORDER = true;

function kid(clip, name) {
    return clip.getChildByName(name);
}

function onClick(clip, fn) {
    clip.addEventListener("click", fn);
}

// MovieClip buttons: buttonMode, no mouse children, parked on frame 1
function makeButton(clip, fn) {
    clip.buttonMode = true;
    clip.mouseChildren = false;
    clip.stop();
    onClick(clip, fn);
}

export function createUI(game) {
    return {
        gameFrame: null,
        puffleSelect: null,
        levelSelect: null,
        instructions: null,
        pauseButton: null,
        hudButton: null,
        pauseScreen: { clip: null, shown: false },
        winScreen: { clip: null, shown: false },
        winScreenFinal: { clip: null, shown: false },
        winUI: null,
        winUIFinal: null,
        finalScore: { normalCollectables: 0, totalNormalCollectables: 21, hardCollectable: false, timeToComplete: null },
        levelIcons: {},
        levelIconArray: [],
        normalLevelIconArray: [],
        stamps: loadStamps(game)
    };
}

// stamps -------------------------------------------------------------------------

function loadStamps(game) {
    return new Set(game.ownedStamps);
}

// TODO: send earned stamps to the server
export function earnStamp(game, id) {
    game.ui.stamps.add(id);
}

function hasStamp(game, id) {
    return game.ui.stamps.has(id);
}

// GameFrame ------------------------------------------------------------------------

function createGameFrame(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.GameFrame");
    const frame = { clip: clip, closeButtonPressed: false };
    makeButton(kid(clip, "closeButton"), () => {
        frame.closeButtonPressed = true;
        endGame(game);
    });

    return frame;
}

function frameToTop(game) {
    game.main.addChild(game.ui.gameFrame.clip);
}

// PauseButton / HUDButton ---------------------------------------------------------------

function createPauseButton(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.PauseButton");
    clip.mouseChildren = false;
    clip.buttonMode = true;
    onClick(clip, () => {
        if(game.ui.pauseScreen.shown) {
            hidePauseScreen(game);
            return;
        }

        showPauseScreen(game);
    });

    clip.gotoAndStop(1);
    clip.x = 33;
    clip.y = 28;

    return { clip: clip };
}

export function setPauseButtonEnabled(game, enabled) {
    game.ui.pauseButton.clip.mouseEnabled = enabled;
}

function createHudButton(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.HUDButton");
    const button = { clip: clip, hasBeenClicked: false, handler: null };
    clip.mouseChildren = false;
    clip.buttonMode = true;
    button.handler = () => {
        hudButtonClick(game);
    };

    onClick(clip, button.handler);
    clip.stop();
    clip.x = 80;
    clip.y = 30;

    return button;
}

function hudArt(game) {
    return kid(game.ui.hudButton.clip, "art");
}

function hudButtonClick(game) {
    if(hudVisible(game)) {
        hideHud(game);
        return;
    }

    showHud(game);
    game.ui.hudButton.hasBeenClicked = true;
    hudArt(game).gotoAndStop(0);
}

export function pauseHudButton(game) {
    hudArt(game).stop();
}

export function resumeHudButton(game) {
    const button = game.ui.hudButton;
    if(!button.hasBeenClicked && button.clip.alpha === 1) {
        hudArt(game).play();
    }
}

export function enableHudButton(game) {
    const button = game.ui.hudButton;
    if(!button.hasBeenClicked) {
        hudArt(game).gotoAndPlay(0);
    }

    if(button.hasBeenClicked) {
        hudArt(game).gotoAndStop(0);
    }

    button.clip.alpha = 1;
    button.clip.buttonMode = true;
    if(button.clip.hasEventListener("click")) {
        return;
    }

    onClick(button.clip, button.handler);
    button.clip.visible = true;
}

export function disableHudButton(game) {
    const button = game.ui.hudButton;
    button.hasBeenClicked = false;
    hudArt(game).gotoAndStop(0);
    button.clip.buttonMode = false;
    button.clip.removeEventListener("click", button.handler);
    button.clip.alpha = 0.25;
    button.clip.visible = true;
}

// PuffleSelectScreen -------------------------------------------------------------------

// none means the white default
function playerPuffles(game) {
    return game.puffleColours.filter((color) => COLOR_FRAMES[color] != null).slice(0, 22);
}

function createPuffleSelect(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.PuffleSelectScreen");
    const screen = { clip: clip, puffles: playerPuffles(game), mcs: [], current: null };
    kid(clip, "puffleNameText").text = localize("puffleselect_choose") + localize("puffleselect_yourpuffle");
    kid(clip, "nextButton").visible = false;
    clip.stop();
    for(let i = 0; i < 22; i++) {
        const mc = kid(clip, "puffle" + i);
        mc.stop();
        kid(mc, "art").stop();
        mc.visible = false;
        mc.graphics.beginFill(0xffffff, 0);
        mc.graphics.drawRect(-75, -88, 149, 152);
        mc.graphics.endFill();
        screen.mcs.push(mc);
    }

    if(screen.puffles.length === 0) {
        setupColorPuffle(game, screen, screen.mcs[0], "white", "DEFAULT", 3);
        return screen;
    }

    screen.puffles.forEach((color, idx) => {
        setupColorPuffle(game, screen, screen.mcs[idx], color, color.charAt(0).toUpperCase() + color.slice(1), 2);
    });

    return screen;
}

function setupColorPuffle(game, screen, mc, color, name, mood) {
    mc.visible = true;
    mc.puffleName = name;
    mc.puffleColor = color;
    mc.mouseChildren = false;
    onClick(mc, () => {
        puffleClick(game, screen, mc);
    });

    mc.addEventListener("mouseOver", () => {
        puffleOver(game, screen, mc);
    });

    mc.gotoAndStop(COLOR_FRAMES[color]);
    const art = kid(mc, "art");
    art.gotoAndStop(mood);
    const inner = kid(art, "art");
    inner.gotoAndStop(Math.floor(inner.totalFrames * Math.random()) + 1);
    mc.states = kid(inner, "art");
}

// the state clip holds a shadow (1 frame) and the animated puffle
function nonShadow(states) {
    const first = states.getChildAt(0);
    const second = states.getChildAt(1);
    if(first.totalFrames === 1) {
        return second;
    }

    if(second.totalFrames === 1) {
        return first;
    }

    return null;
}

function playState(mc, label) {
    mc.states.gotoAndStop(label);
    const anim = nonShadow(mc.states);
    anim.gotoAndPlay(1);
    anim.addFrameScript(anim.totalFrames - 1, () => {
        mc.states.gotoAndStop("still");
    });
}

function puffleOver(game, screen, mc) {
    playState(mc, "over");
    kid(screen.clip, "puffleNameText").text = localize("puffleselect_choose") + mc.puffleName;
}

const INTROS = { black: "IntroBlack", blue: "IntroBlue", brown: "IntroBrown", green: "IntroGreen", orange: "IntroOrange", pink: "IntroPink", purple: "IntroPurple", red: "IntroRed", white: "IntroWhite", yellow: "IntroYellow" };

function puffleClick(game, screen, mc) {
    screen.current = mc;
    playState(mc, "press");
    setPuffleColor(game.puffle, mc.puffleColor);
    hidePuffleSelect(game);
    destroyPuffleSelect(game);
    requestFPS(game, 24);
    const intro = INTROS[mc.puffleColor];
    if(intro != null) {
        game.main.addChild(createIntro(game, intro));
    }
}

function createIntro(game, name) {
    const clip = newSymbol(game.scene, "Main", CC + "art." + name);
    clip.x = 375;
    clip.y = 200;
    clip.addFrameScript(clip.totalFrames - 1, () => {
        clip.stop();
        requestFPS(game, 45);
        clip.parent?.removeChild(clip);
    });

    return clip;
}

export function showPuffleSelect(game) {
    const screen = game.ui.puffleSelect;
    requestFPS(game, 24);
    screen.clip.visible = true;
    game.main.addChild(screen.clip);
    frameToTop(game);
    if(screen.puffles.length === 0) {
        puffleClick(game, screen, screen.mcs[0]);
    }

    playOrContinue(game, "GameplayIntro", false);
    changeVolume(game, "GameplayIntro", 0.5);
}

function hidePuffleSelect(game) {
    const clip = game.ui.puffleSelect.clip;
    requestFPS(game, 45);
    clip.visible = false;
    if(clip.parent === game.main) {
        game.main.removeChild(clip);
    }
}

function destroyPuffleSelect(game) {
    const clip = game.ui.puffleSelect.clip;
    if(game.main.contains(clip)) {
        game.main.removeChild(clip);
    }
}

// LevelSelectScreen / LevelSelectUI ------------------------------------------------------

function createLevelSelect(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.LevelSelectScreen");
    const ui = kid(clip, "levelSelectUI");
    const select = { clip: clip, ui: ui, coins: 0, unlockUpTo: 0, currentTab: null, iconPositions: [], iconRotations: [], instructionsClicked: false };
    kid(ui, "tabShadows").stop();
    kid(ui, "tabShadows").mouseEnabled = false;
    for(const name of ["levelselect_part1_text", "levelselect_part2_text", "levelselect_part3_text", "levelselect_instructions_button_text"]) {
        const field = kid(ui, name);
        field.text = localize(name);
        field.mouseEnabled = false;
    }

    ui.addChild(newSymbol(game.scene, "locale_en", "LevelSelectLogo"));
    for(const name of ["badge0", "badge1"]) {
        kid(ui, name).mouseChildren = false;
        kid(ui, name).mouseEnabled = false;
    }

    const button = kid(ui, "instructionsButton");
    makeButton(button, () => {
        button.gotoAndStop(1);
        select.instructionsClicked = true;
        kid(button, "background").stop();
        showInstructions(game);
    });

    button.addEventListener("mouseOut", () => {
        if(select.instructionsClicked) {
            button.gotoAndStop(1);
            kid(button, "background").stop();
        }
    });

    return select;
}

function initLevelSelect(game) {
    const select = game.ui.levelSelect;
    select.currentTab = kid(select.ui, "tab0");
    unlockStampProgress(game, select);
    createLevelIcons(game, select);
    fixIconDisplayOrder(game);
    setupTabs(game, select);
    changeTab(game, kid(select.ui, "tab0"));
}

const STAMP_UNLOCKS = [[437, 23], [436, 23], [435, 18], [434, 13], [433, 9], [432, 5]];

function unlockStampProgress(game, select) {
    select.unlockUpTo = 0;
    for(const [stamp, upTo] of STAMP_UNLOCKS) {
        if(hasStamp(game, stamp)) {
            select.unlockUpTo = upTo;
            return;
        }
    }
}

function createLevelIcons(game, select) {
    const ui = game.ui;
    let idx = 0;
    let normalId = 0;
    config.acts.forEach((act, actIdx) => {
        const tab = kid(select.ui, "tab" + actIdx);
        collectIconLocations(select, tab);
        for(const xml of act.levels) {
            const icon = new LevelIcon(game);
            tab.addChild(icon.clip);
            icon.name = xml.Name;
            icon.challenge = icon.name.search("Challenge") > -1;
            if(xml.NumberOfNormalPuffleOs) {
                icon.currentScore.totalNormalCollectables = Number(xml.NumberOfNormalPuffleOs);
            }

            icon.id = icon.challenge ? ui.levelIcons[icon.name.split("Challenge")[0]].id : normalId;
            ui.levelIcons[icon.name] = icon;
            ui.levelIconArray.push(icon);
            icon.init();
            icon.clip.x = select.iconPositions[idx].x;
            icon.clip.y = select.iconPositions[idx].y;
            icon.clip.rotation = select.iconRotations[idx];
            if(!icon.challenge) {
                normalId++;
                ui.normalLevelIconArray[icon.id] = icon;
            }

            idx++;
        }
    });
}

function collectIconLocations(select, tab) {
    for(let i = 0; kid(tab, "iconLocation" + i) != null; i++) {
        const spot = kid(tab, "iconLocation" + i);
        tab.removeChild(spot);
        select.iconPositions.push({ x: spot.x, y: spot.y });
        select.iconRotations.push(spot.rotation);
    }
}

function fixIconDisplayOrder(game) {
    for(const icon of game.ui.normalLevelIconArray) {
        const twin = game.ui.levelIcons[icon.name + "Challenge"];
        if(twin != null) {
            icon.clip.parent.swapChildren(icon.clip, twin.clip);
        }
    }
}

function setupTabs(game, select) {
    for(let i = 0; i < NUM_ACTS; i++) {
        const tab = kid(select.ui, "tab" + i);
        tab.stop();
        const button = kid(tab, "tabButton");
        button.mouseChildren = false;
        button.buttonMode = true;
        // the player counts as a member, every tab opens
        onClick(button, () => {
            changeTab(game, tab);
        });
    }
}

function changeTab(game, tab) {
    const select = game.ui.levelSelect;
    select.ui.swapChildren(select.currentTab, tab);
    select.currentTab = tab;
    const frames = { tab0: 1, tab1: 2, tab2: 3 };
    kid(select.ui, "tabShadows").gotoAndStop(frames[tab.name]);
}

export function showLevelSelect(game) {
    playOrContinue(game, "GameplayIntro", false);
    changeVolume(game, "GameplayIntro", 0.5);
    changeVolume(game, "GameplayLoop", 0.5);
    game.main.addChild(game.ui.levelSelect.clip);
    frameToTop(game);
    game.ui.levelSelect.clip.visible = true;
}

export function hideLevelSelect(game) {
    const clip = game.ui.levelSelect.clip;
    if(clip.parent === game.main) {
        game.main.removeChild(clip);
    }

    clip.visible = false;
}

export function setCoins(game, coins) {
    game.ui.levelSelect.coins = coins;
}

export function levelIcon(game, name) {
    return game.ui.levelIcons[name];
}

// LevelIcon --------------------------------------------------------------------------

class LevelIcon {
    constructor(game) {
        this.game = game;
        this.clip = newSymbol(game.scene, "Main", CC + "ui.LevelIcon");
        this.name = "";
        this.id = 0;
        this.challenge = false;
        this.isFinal = false;
        this.collectableIcons = null;
        this.nextIcon = null;
        this.currentScore = { normalCollectables: 0, totalNormalCollectables: 0, hardCollectable: false, timeToComplete: null };

        const clip = this.clip;
        clip.addEventListener("mouseOver", () => {
            this.showState("_over");
            game.mouseCursor = "button";
        });

        clip.addEventListener("mouseOut", () => {
            this.showState("_up");
            game.mouseCursor = "auto";
        });

        clip.addEventListener("mouseDown", () => {
            this.showState("_down");
        });

        clip.addEventListener("mouseUp", () => {
            this.showState("_up");
            game.mouseCursor = "auto";
        });

        onClick(clip, () => {
            loadLevel(game, this.name);
            hideLevelSelect(game);
        });

        clip.stop();
        clip.mouseChildren = false;
        kid(clip, "challengeIcon").visible = false;
        kid(clip, "lockIcon").visible = false;
        clip.scaleX = 1;
        clip.scaleY = 1;
    }

    showState(label) {
        this.clip.gotoAndStop(label);
        kid(this.clip, "border").gotoAndStop(this.location());
        this.setBorderNumber();
    }

    setBorderNumber() {
        const field = kid(kid(this.clip, "border"), "levelNumber");
        if(field != null) {
            field.text = String(this.id + 1);
        }
    }

    init() {
        const clip = this.clip;
        this.isFinal = this.id + 1 === TOTAL_LEVELS;
        this.updateScore(this.currentScore);
        kid(clip, "border").gotoAndStop(this.location());
        kid(clip, "lockIcon").gotoAndStop(this.location());
        if(this.challenge && LOCKED_CHALLENGES) {
            this.disable();
        }

        if(this.id > 0 && !this.challenge && LOCKED_ORDER) {
            this.disable();
        }

        if(this.id + 1 <= this.game.ui.levelSelect.unlockUpTo && !this.challenge) {
            this.enable();
        }

        if(this.isFinal) {
            kid(clip, "challengeIcon").visible = false;
        }

        if(!this.isFinal) {
            kid(clip, "challengeIcon").gotoAndStop(this.location());
        }

        this.setBorderNumber();
        this.styleNumber();
    }

    styleNumber() {
        const field = kid(this.clip, "levelNumber");
        if(!this.challenge) {
            kid(this.clip, "startIcon").gotoAndStop("normal");
            return;
        }

        field.textColor = 0xdb1f00;
        field.setGlow({ color: 0xffffff, alpha: 1, blur: 1.5, strength: 10 });
        kid(this.clip, "startIcon").gotoAndStop("challenge");
    }

    updateScore(score) {
        if(this.collectableIcons == null) {
            this.createStaticOs(score.totalNormalCollectables);
        }

        const current = this.currentScore;
        current.totalNormalCollectables = score.totalNormalCollectables;
        current.normalCollectables = Math.max(current.normalCollectables, score.normalCollectables);
        current.hardCollectable = current.hardCollectable || score.hardCollectable;
        current.timeToComplete = score.timeToComplete;
        if(!this.isFinal) {
            kid(this.clip, "challengeIcon").visible = true;
        }

        if(current.hardCollectable) {
            kid(this.clip, "challengeIcon").gotoAndStop("on");
        }

        for(let i = 0; i < current.normalCollectables; i++) {
            if(this.collectableIcons.length > 0) {
                this.collectableIcons[i].gotoAndStop("on");
            }
        }

        const ui = this.game.ui;
        const twin = ui.levelIcons[this.name + "Challenge"];
        if(current.hardCollectable && twin != null) {
            twin.enable();
        }

        this.nextIcon = ui.normalLevelIconArray[this.id + 1] ?? null;
        if(!this.challenge && this.nextIcon != null) {
            this.nextIcon.enable();
        }
    }

    createStaticOs(count) {
        this.collectableIcons = [];
        for(let i = 0; i < count; i++) {
            const icon = newSymbol(this.game.scene, "Main", CC + "art.StaticO");
            icon.stop();
            icon.x = this.isFinal ? 190 - 15 * (i % 11) : 26 - 15 * i;
            icon.y = this.isFinal && i >= 11 ? 25.5 : 0;
            icon.gotoAndStop(this.location());
            icon.scaleX = 1;
            icon.scaleY = 1;
            this.clip.addChild(icon);
            this.collectableIcons.push(icon);
        }
    }

    enable() {
        this.setLocked(false);
        this.setBorderNumber();
    }

    disable() {
        this.setLocked(true);
        const field = kid(kid(this.clip, "lockIcon"), "levelNumber");
        if(field != null) {
            field.text = String(this.id + 1);
        }

        kid(this.clip, "challengeIcon").visible = false;
    }

    setLocked(locked) {
        const clip = this.clip;
        clip.mouseEnabled = !locked;
        kid(clip, "lockIcon").visible = locked;
        kid(clip, "border").visible = !locked;
        kid(clip, "levelNumber").visible = !locked;
        kid(clip, "startIcon").visible = !locked;
        if(!locked && !this.isFinal) {
            kid(clip, "challengeIcon").visible = true;
        }

        for(let i = 0; i < this.currentScore.totalNormalCollectables; i++) {
            this.collectableIcons[i].visible = !locked;
        }
    }

    location() {
        if(this.id >= 22) {
            return "final";
        }

        const tabs = ["tab0", "tab1", "tab2"];
        const tab = tabs[Math.min(2, Math.floor(this.id / 8))];

        return tab + (this.challenge ? "Bottom" : "Top");
    }
}

export function normalIcons(game) {
    return game.ui.normalLevelIconArray;
}

// InstructionsScreen ----------------------------------------------------------------------

const INSTRUCTION_TEXTS = ["instructions_tomove_text", "instructions_move_text", "instructions_tointeract_text", "instructions_interact_text", "instructions_togoodstuff_text", "instructions_goodstuff_text", "instructions_tohints_text", "instructions_hints_text"];

function createInstructions(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.InstructionsScreen");
    clip.visible = false;
    clip.stop();
    makeButton(kid(clip, "playButton"), () => {
        hideInstructions(game);
    });

    for(const name of INSTRUCTION_TEXTS) {
        kid(clip, name).text = localize(name);
    }

    return { clip: clip };
}

function showInstructions(game) {
    kid(game.ui.gameFrame.clip, "closeButton").visible = false;
    game.ui.instructions.clip.visible = true;
    game.main.addChild(game.ui.instructions.clip);
    frameToTop(game);
}

function hideInstructions(game) {
    kid(game.ui.gameFrame.clip, "closeButton").visible = true;
    game.ui.instructions.clip.visible = false;
    game.main.removeChild(game.ui.instructions.clip);
}

// PauseScreen ------------------------------------------------------------------------------

function createPauseScreen(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.PauseScreen");
    clip.x = 0;
    clip.y = 240;
    clip.visible = false;
    clip.addFrameScript(26, () => {
        clip.stop();
    });

    clip.addFrameScript(48, () => {
        clip.stop();
        hidePauseScreen(game, false);
    });

    game.ui.pauseScreen.clip = clip;
}

function showPauseScreen(game) {
    const screen = game.ui.pauseScreen;
    const clip = screen.clip;
    game.main.addChild(clip);
    clip.mouseEnabled = true;
    clip.mouseChildren = true;
    clip.visible = true;
    screen.shown = true;

    const menu = kid(clip, "pauseMenu");
    kid(menu, "sleepingPuffle").gotoAndStop(game.puffle.puffleColors.currentLabel);
    const num = Math.min(levelIcon(game, game.levelManager.currentLevel.name).id + 1, 23);
    kid(menu, "levelText").text = localize("pausescreen_levelnum_text") + num;
    clip.gotoAndPlay("start");
    pauseSim(game);
}

export function hidePauseScreen(game, animate = true) {
    const screen = game.ui.pauseScreen;
    const clip = screen.clip;
    if(clip.parent === game.main && !animate) {
        game.main.removeChild(clip);
    }

    clip.mouseChildren = false;
    clip.mouseEnabled = false;
    screen.shown = false;
    if(animate) {
        clip.gotoAndPlay("back");
    }

    if(!animate) {
        clip.visible = false;
    }

    resumeSim(game);
}

// ReloadButton / LevelSelectButton are linked classes the pause menu and the key screen place
function reloadButtonHook(clip) {
    const game = clip.scene.gameState;
    clip.mouseChildren = false;
    clip.buttonMode = true;
    onClick(clip, () => {
        reloadLevel(game, game.levelManager.currentLevel);
        hidePauseScreen(game, false);
        resumeSim(game);
    });

    clip.stop();
}

function levelSelectButtonHook(clip) {
    const game = clip.scene.gameState;
    clip.stop();
    clip.mouseChildren = false;
    clip.buttonMode = true;
    onClick(clip, () => {
        showLevelSelect(game);
        destroyLevel(game, game.levelManager.currentLevel);
        hidePauseScreen(game);
    });
}

classHooks[CC + "ui.ReloadButton"] = reloadButtonHook;
classHooks[CC + "ui.LevelSelectButton"] = levelSelectButtonHook;

// no stop() in the swf, they'd cycle their frames forever
function parkHook(clip) {
    clip.stop();
}

classHooks[CC + "ui.ResumeButton"] = parkHook;
classHooks[CC + "art.StaticOBunch"] = parkHook;

// KeyExpiredUI
export function showKeyExpired(game) {
    const clip = newSymbol(game.scene, "Main", CC + "ui.KeyExpiredUI");
    game.main.addChild(clip);
    clip.x = 380;
    clip.y = 240;
    pauseSim(game);
    kid(clip, "keyexpired_timesup_text").text = localize("keyexpired_timesup_text");
    const close = () => {
        clip.parent?.removeChild(clip);
    };

    onClick(kid(clip, "levelSelectButton"), close);
    onClick(kid(clip, "reloadButton"), close);
}

// ProgressBar -------------------------------------------------------------------------------

function progressBarHook(clip) {
    const bar = kid(kid(clip, "progressBar"), "bar");
    const container = kid(bar, "puffleContainer");
    container.gotoAndStop(2);
    container.gotoAndStop(1);
    clip.progress = { inner: kid(clip, "progressBar") };
}

classHooks[CC + "ui.ProgressBar"] = progressBarHook;

function setProgress(barClip, level) {
    barClip.progress.inner.gotoAndStop((level - 1) * (PROGRESS_FRAMES / PROGRESS_LEVELS));
}

// the enter-frame check that should stop the bar is never hooked up, so it runs on to the end
function animateProgress(barClip, from) {
    barClip.progress.inner.gotoAndPlay((from - 1) * (PROGRESS_FRAMES / PROGRESS_LEVELS));
}

// WinScreen / WinUI ---------------------------------------------------------------------------

function createWinScreen(game, key, name) {
    const clip = newSymbol(game.scene, "Main", CC + name);
    clip.visible = false;
    clip.addFrameScript(26, () => {
        clip.stop();
    });

    clip.addFrameScript(48, () => {
        clip.stop();
    });

    game.ui[key].clip = clip;
}

function winUIHook(clip) {
    const game = clip.scene.gameState;
    const win = { clip: clip, icons: [], bunch: null, score: null, popTimer: null, popped: 0 };
    game.ui.winUI = win;
    makeButton(kid(clip, "retryButton"), () => {
        kid(clip, "retryButton").gotoAndStop("_up");
        reloadLevel(game, game.levelManager.currentLevel);
        hideWinScreen(game, false);
    });

    makeButton(kid(clip, "nextLevelButton"), () => {
        kid(clip, "nextLevelButton").gotoAndStop("_up");
        startNextLevel(game);
        hideWinScreen(game, false);
    });

    makeButton(kid(clip, "levelSelectButton"), () => {
        kid(clip, "levelSelectButton").gotoAndStop("_up");
        showLevelSelect(game);
        destroyLevel(game, game.levelManager.currentLevel);
        hideWinScreen(game, false);
    });

    win.bunch = newSymbol(game.scene, "Main", CC + "art.PopInPuffleOBunch");
    win.bunch.addFrameScript(6, () => {
        win.bunch.stop();
    });

    win.bunch.x = 403;
    win.bunch.y = 244;
    win.bunch.scaleX = 2.2;
    win.bunch.scaleY = 2.2;
    win.bunch.gotoAndStop("off");
    clip.addChild(win.bunch);
    kid(clip, "challengeUnlockText").visible = false;
    kid(clip, "challengeUnlockIcon").visible = false;
    kid(clip, "challengeUnlockText").text = localize("winscreen_unlock_text");
    kid(clip, "winscreen_goal_text").text = localize("winscreen_goal_text");
}

classHooks[CC + "ui.WinUI"] = winUIHook;

function newPopIn(game, x, y) {
    const pop = newSymbol(game.scene, "Main", CC + "art.PopInPuffleO");
    pop.addFrameScript(6, () => {
        pop.stop();
    });

    pop.scaleX = 2.2;
    pop.scaleY = 2.2;
    pop.x = x;
    pop.y = y;
    pop.gotoAndStop("off");

    return pop;
}

const WIN_STAMPS = { 4: 432, 8: 433, 12: 434, 17: 435, 22: 436 };

function showWinUI(game) {
    const win = game.ui.winUI;
    const level = game.levelManager.currentLevel;
    win.clip.visible = true;
    pauseSim(game);
    kid(win.clip, "winningPuffle").gotoAndStop(game.puffle.puffleColors.currentLabel);
    const last = getNextLevelXML(game) == null;
    const frozen = level.name === "LevelFrozenWater";
    const challenge = level.name.indexOf("Challenge") !== -1;
    const stamp = WIN_STAMPS[levelIcon(game, level.name).id + 1];
    if(stamp != null) {
        earnStamp(game, stamp);
    }

    if(last) {
        earnStamp(game, 437);
    }

    kid(win.clip, "nextLevelButton").visible = !(last || challenge || frozen);
}

function hideWinUI(game) {
    const win = game.ui.winUI;
    for(const icon of win.icons) {
        win.clip.removeChild(icon);
    }

    win.icons = [];
    win.popTimer?.stop();
    kid(win.clip, "challengeUnlockText").visible = false;
    kid(win.clip, "challengeUnlockIcon").visible = false;
    win.clip.visible = false;
    resumeSim(game);
}

function pad2(num) {
    return String(num).padStart(2, "0");
}

// Date.getMinutes / getSeconds of the elapsed time
function formatTime(ms) {
    const date = new Date(ms);

    return pad2(date.getMinutes()) + ":" + pad2(date.getSeconds());
}

export function showWinScore(game, score) {
    const win = game.ui.winUI;
    const level = game.levelManager.currentLevel;
    const num = levelIcon(game, level.name).id + 1;
    const bar = kid(win.clip, "progressBar");
    setProgress(bar, num);
    win.icons = [];
    win.popped = 0;
    win.bunch.gotoAndStop("off");
    win.score = score;
    kid(win.clip, "timeText").text = formatTime(score.timeToComplete);
    kid(win.clip, "winscreen_level_text").text = localize("winscreen_level_text") + num + localize("winscreen_complete_text");
    for(let i = 0; i < score.totalNormalCollectables; i++) {
        const pop = newPopIn(game, 286 + 32 * i, 244);
        win.clip.addChild(pop);
        win.icons.push(pop);
    }

    if(score.normalCollectables) {
        win.popTimer = startPopTimer(game, score.normalCollectables, () => {
            popIn(game, win, bar, num);
        });

        return;
    }

    if(score.hardCollectable) {
        win.popTimer = startPopTimer(game, 1, () => {
            popInBunch(game, win, bar, num);
        });

        return;
    }

    animateProgress(bar, num);
}

function startPopTimer(game, count, fn) {
    const timer = new Timer(game, 500, count);
    timer.addEventListener("timer", fn);
    timer.start();

    return timer;
}

function popIn(game, win, bar, num) {
    win.icons[win.popped].gotoAndPlay(1);
    playEffect(game, "PuffleOSingle");
    if(win.popped + 1 === win.score.normalCollectables) {
        win.popTimer.stop();
        if(win.score.hardCollectable) {
            win.popTimer = startPopTimer(game, 1, () => {
                popInBunch(game, win, bar, num);
            });
        }

        if(!win.score.hardCollectable) {
            animateProgress(bar, num);
        }
    }

    win.popped++;
}

function popInBunch(game, win, bar, num) {
    win.bunch.gotoAndPlay(1);
    playEffect(game, "PuffleOBunch");
    win.popTimer.stop();
    if(game.levelManager.currentLevel.name.indexOf("Challenge") === -1) {
        kid(win.clip, "challengeUnlockText").visible = true;
        kid(win.clip, "challengeUnlockIcon").visible = true;
    }

    animateProgress(bar, num);
}

export function showWinScreen(game) {
    const screen = game.ui.winScreen;
    requestFPS(game, 24);
    game.main.addChild(screen.clip);
    screen.clip.mouseEnabled = true;
    screen.clip.mouseChildren = true;
    screen.clip.visible = true;
    screen.shown = true;
    screen.clip.gotoAndPlay("start");
    showWinUI(game);
}

export function hideWinScreen(game, animate = true) {
    hideWinLike(game, game.ui.winScreen, animate);
    hideWinUI(game);
}

function hideWinLike(game, screen, animate) {
    requestFPS(game, 45);
    if(screen.clip.parent === game.main) {
        game.main.removeChild(screen.clip);
    }

    screen.clip.mouseChildren = false;
    screen.clip.mouseEnabled = false;
    screen.shown = false;
    if(animate) {
        screen.clip.gotoAndPlay("back");
    }

    if(!animate) {
        screen.clip.visible = false;
    }
}

// WinScreenFinal / WinUIFinal ------------------------------------------------------------------

function winUIFinalHook(clip) {
    const game = clip.scene.gameState;
    const win = { clip: clip, icons: [], popTimer: null, popped: 0 };
    game.ui.winUIFinal = win;
    makeButton(kid(clip, "levelSelectButton"), () => {
        showLevelSelect(game);
        destroyLevel(game, game.levelManager.currentLevel);
        hideWinScreenFinal(game, false);
    });

    kid(clip, "winscreen_goal_text").text = localize("winscreen_goal_text");
    kid(clip, "winscreen_congratulations_text").text = localize("winscreen_congratulations_text");
}

classHooks[CC + "ui.WinUIFinal"] = winUIFinalHook;

export function showWinScreenFinal(game) {
    const screen = game.ui.winScreenFinal;
    requestFPS(game, 24);
    game.main.addChild(screen.clip);
    screen.clip.mouseEnabled = true;
    screen.clip.mouseChildren = true;
    screen.clip.visible = true;
    screen.shown = true;
    screen.clip.gotoAndPlay("start");

    const win = game.ui.winUIFinal;
    kid(win.clip, "winningPuffle").gotoAndStop(game.puffle.puffleColors.currentLabel);
    win.clip.visible = true;
    pauseSim(game);
    earnStamp(game, 437);
}

function hideWinScreenFinal(game, animate) {
    hideWinLike(game, game.ui.winScreenFinal, animate);
    const win = game.ui.winUIFinal;
    for(const icon of win.icons) {
        win.clip.removeChild(icon);
    }

    win.icons = [];
    win.popTimer?.stop();
    win.clip.visible = false;
    resumeSim(game);
}

export function showFinalScore(game, score) {
    const win = game.ui.winUIFinal;
    const bar = kid(win.clip, "progressBar");
    const final = game.ui.finalScore;
    setProgress(bar, 23);
    win.icons = [];
    win.popped = 0;
    for(let i = 0; i < final.totalNormalCollectables; i++) {
        const pop = newPopIn(game, 260 + 44 * (i % 7), 247 + (Math.floor(i / 7) - 1) * 52);
        win.clip.addChild(pop);
        win.icons.push(pop);
    }

    if(!final.normalCollectables) {
        return;
    }

    win.popTimer = new Timer(game, 100, final.normalCollectables);
    win.popTimer.addEventListener("timer", () => {
        finalPopIn(game, win, bar);
    });

    win.popTimer.start();
}

function finalPopIn(game, win, bar) {
    win.icons[win.popped].gotoAndPlay(1);
    playEffect(game, "PuffleOSingle");
    if(win.popped + 1 === game.ui.finalScore.normalCollectables) {
        win.popTimer.stop();
        animateProgress(bar, 23);
    }

    win.popped++;
}

// Main.setup -------------------------------------------------------------------------------

export function createScreens(game) {
    const ui = game.ui;
    ui.hudButton = createHudButton(game);
    ui.pauseButton = createPauseButton(game);
    ui.levelSelect = createLevelSelect(game);
    ui.gameFrame = createGameFrame(game);
    ui.instructions = createInstructions(game);
    ui.puffleSelect = createPuffleSelect(game);
    game.main.addChild(ui.hudButton.clip);
    game.main.addChild(ui.pauseButton.clip);
    game.main.addChild(ui.levelSelect.clip);
    game.main.addChild(ui.gameFrame.clip);
}

export function initScreens(game) {
    disableHudButton(game);
    createPauseScreen(game);
    initLevelSelect(game);
    createWinScreen(game, "winScreen", "ui.WinScreen");
    createWinScreen(game, "winScreenFinal", "ui.WinScreenFinal");
}
