import { getDepth, gotoAndStop, setText, swapDepths } from "./pufflelaunchMovie.js";
import { named, show } from "./pufflelaunchClips.js";
import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchPhysics.js";
import { uiData } from "./pufflelaunchData.js";

// blueprint texts per reward stage
const BLUEPRINT_TEXTS = [
    { from: 11, texts: [["blueprint.slomotxt", "txt_slomo"], ["art.gamecompletetxt", "txt_gamecomplete"], ["blueprint.besttimetxt", "txt_besttime"]] },
    { from: 10, texts: [["blueprint.dareturbotxt", "txt_dareturbo"], ["blueprint.besttimetxt", "txt_besttime"]] },
    { from: 7, texts: [["blueprint.timetrialtxt", "txt_timetrial"], ["blueprint.theclocktxt", "txt_theclock"], ["blueprint.besttimetxt", "txt_besttime"]] },
    { from: 4, texts: [["blueprint.buildcannonepictxt", "txt_buildcannonepic"], ["blueprint.nextparttxt", "txt_nextpart"]] },
    { from: -Infinity, texts: [["blueprint.buildcannontxt", "txt_buildcannon"], ["blueprint.nextparttxt", "txt_nextpart"]] }
];

const TIME_GOALS = { 7: ["blueprint.time1txt", "txt_time1"], 8: ["blueprint.time2txt", "txt_time2"], 9: ["blueprint.time3txt", "txt_time3"] };

// targetRewardN reached -> achievement
const REWARD_ACHIEVEMENTS = { 2: "buildCannon1", 4: "buildCannon2", 7: "buildCannon3", 8: "timeTrial1", 9: "timeTrial2", 10: "timeTrial3", 11: "turbo3" };

export function localize(clip, path, id) {
    setText(named(clip, path), uiData.strings[id] ?? "");
}

// the level boxes and popup use " : ", the total uses ":"
export function formatTime(seconds, spaced) {
    const minuteN = Math.floor(seconds / 60);
    const secondN = seconds - minuteN * 60;
    const parts = spaced ? [" :0", " : "] : [":0", ":"];

    return minuteN + parts[secondN < 10 ? 0 : 1] + secondN;
}

export class Menus {
    constructor(game, hud, movie, screenType) {
        this.game = game;
        this.hud = hud;
        this.movie = movie;
        this.movie._x = 0;
        this.movie._y = 0;
        this.screenType = screenType;
        gotoAndStop(this.movie, screenType);
        this.setArtVar("game", game);
        this.motionX = 0;
        this.motionY = 0;
        this.motionXscale = 0;
        this.motionYscale = 0;
        this.targetDistance = 100;
        this.rewardBarIconOver = false;
        this.rewardPopupOpen = false;
    }

    get art() {
        return named(this.movie, "art");
    }

    level(n) {
        return named(this.art, "level" + n);
    }

    get rewardBar() {
        return named(this.art, "rewardProgressBar");
    }

    get icons() {
        return named(this.rewardBar, "icons");
    }

    get popup() {
        return named(this.art, "popup.art.art");
    }

    setArtVar(name, value) {
        const art = this.art;
        if(art != null) {
            art.vars[name] = value;
        }
    }

    // TODO: members check skipped, every area is open
    setup(area, levelJustCompleted) {
        const game = this.game;
        game.inGameplay = false;
        this.popupShowing = false;
        this.popupDone = false;
        this.popupPhaseN = 0;
        this.popupPaused = false;
        this.nextPhase = 0;
        this.nextPhaseWait = 48;
        gotoAndStop(this.art, area);
        game.areaNum = area;
        this.existingLevels = game.existingLevels;
        for(let n = 1; n <= this.existingLevels; n++) {
            show(this.level(n), "box", "area" + area);
        }

        this.gamePlayerPuffleOs = 0;
        this.gameTotalPuffleOs = 0;
        this.gameBestTimeN = 0;
        this.availableLevels = game.availableLevels;
        this.fillStats();
        this.setArtVar("gameBestTime", this.gameBestTimeN > 0 ? formatTime(this.gameBestTimeN, false) : " ");
        this.updateRewardProgressBar();
        this.updateRewardIcon();
        this.updateTurboArt(game.turboMode);
        if(levelJustCompleted === true) {
            this.openPopup();
            return;
        }

        this.popupNeeded = false;
        this.popupDone = true;
        this.finishSetup();
    }

    // the two flags are never reset between levels, kept like the original
    fillStats() {
        const game = this.game;
        const mastered = game.allMastered();
        let noScore = false;
        let noTime = false;
        for(let n = 1; n <= this.availableLevels; n++) {
            const box = this.level(n);
            const stats = named(box, "stats");
            show(box, "box.lock", "circle");
            gotoAndStop(stats, "show");
            setStat(stats, "levelNum", n);
            show(stats, "icons", "scores");
            this.playerPuffleOs = game.levels[n].playerPuffleOs;
            this.totalPuffleOs = game.levels[n].totalPuffleOs;
            this.gamePlayerPuffleOs += this.playerPuffleOs;
            this.gameTotalPuffleOs += this.totalPuffleOs;
            game.gamePlayerPuffleOs = this.gamePlayerPuffleOs;
            if(this.playerPuffleOs === 0) {
                noScore = true;
            }

            setStat(stats, "ratingScore", this.playerPuffleOs === 0 ? " " : this.playerPuffleOs + " / " + this.totalPuffleOs);
            show(box, "puffleo", game.levels[n].ranking);
            const hasTime = Number.isFinite(game.levels[n].bestTime) && mastered;
            if(hasTime) {
                this.timeN = game.levels[n].bestTime;
                this.gameBestTimeN += this.timeN;
                setStat(stats, "bestTime", formatTime(this.timeN, true));
            }

            if(!hasTime) {
                setStat(stats, "bestTime", " ");
                noTime = true;
                show(stats, "icons.clock", "hide");
            }

            if(noTime && noScore) {
                show(stats, "icons", "new");
            }
        }
    }

    openPopup() {
        const game = this.game;
        this.popupNeeded = true;
        this.popupPhaseN = 0;
        this.selectingEnabled = false;
        show(this.art, "popup", "show");
        show(this.art, "fadebox", "show");
        game.levelJustCompleted = false;
        if(game.gameMode === "standardGameplay" && game.anyImprovement === true && game.saveDataOn === true) {
            game.savePlayerData();
        }
    }

    update() {
        if(this.popupNeeded === true && this.popupDone === false) {
            this.stepPopup();
        }

        this.updateCursors();
        if(this.rewardBarIconOver === true) {
            this.openRewardPopup();
        }

        if(this.rewardBarIconOver !== true && this.rewardPopupOpen === true) {
            this.checkRewardPopup();
        }

        const achievement = REWARD_ACHIEVEMENTS[this.game.targetRewardN];
        if(achievement != null) {
            this.game.achievementUnlocked(achievement);
        }

        // TODO: furniture rewards 683 and 684 aren't sent anywhere
    }

    stepPopup() {
        if(this.popupPaused === true) {
            this["popupPhase" + this.popupPhaseN]?.();
            return;
        }

        if(this.nextPhaseWait > 0) {
            this.nextPhaseWait--;
            return;
        }

        this.nextPhaseWait = 48;
        this.popupPaused = true;
        this.popupPhaseN = this.nextPhase === 0 ? this.popupPhaseN + 1 : this.nextPhase;
        this.nextPhase = 0;
    }

    updateCursors() {
        const locked = this.rewardPopupOpen === true || this.selectingEnabled === false;
        for(let n = 1; n <= this.availableLevels; n++) {
            const button = this.level(n);
            if(button != null) {
                button.useHandCursor = !locked;
            }
        }

        show(this.art, "areabtns", locked ? "hide" : "show");
    }

    openRewardPopup() {
        if(this.selectingEnabled !== true) {
            return;
        }

        const game = this.game;
        gotoAndStop(this.icons, "big");
        if(this.rewardPopupOpen !== true) {
            this.iconsDepth = getDepth(this.icons);
            swapDepths(this.icons, getDepth(named(this.rewardBar, "fillbars")) - 1);
        }

        show(this.icons, "blueprint", game.targetRewardN);
        this.rewardPopupOpen = true;
        const stage = BLUEPRINT_TEXTS.find((entry) => game.targetRewardN >= entry.from);
        for(const [path, id] of stage.texts) {
            localize(this.icons, path, id);
        }

        const goal = TIME_GOALS[game.targetRewardN];
        if(goal != null) {
            localize(this.icons, goal[0], goal[1]);
        }

        if(game.targetRewardN >= 10) {
            this.updateTurboArt(game.turboMode);
        }
    }

    // closes once the mouse leaves the popup area
    checkRewardPopup() {
        const mouseX = this.game._xmouse;
        const mouseY = this.game._ymouse;
        let inside = mouseY >= 140;
        if(mouseY < 180 && (mouseX < 320 || mouseX > 450)) {
            inside = false;
        }

        if(mouseX < 200 || mouseX > 580) {
            inside = false;
        }

        if(inside) {
            return;
        }

        gotoAndStop(this.icons, "small");
        swapDepths(this.icons, this.iconsDepth);
        this.rewardPopupOpen = false;
        this.updateRewardIcon();
    }

    popupPhase1() {
        const game = this.game;
        const statbar = named(this.popup, "statbar1");
        gotoAndStop(statbar, "show");
        show(statbar, "art.art", "currentPuffleOs");
        setStat(named(statbar, "art.art"), "tallyN", game.puffleOsFoundDisplay);
        if(game.puffleOsFoundDisplay >= game.puffleOsFound) {
            if(game.improved === true) {
                show(statbar, "art.art.recordtxt", "show");
            }

            this.popupPaused = false;
            return;
        }

        if(named(statbar, "art")?.vars.ready !== true) {
            return;
        }

        game.puffleOsFoundDisplay++;
        setStat(named(statbar, "art.art"), "tallyN", game.puffleOsFoundDisplay);
        show(this.popup, "progressbar", Math.floor(game.puffleOsFoundDisplay / game.puffleOsAround * 100));
        this.nextPhase = game.allMastered() ? 2 : 3;
    }

    popupPhase2() {
        const game = this.game;
        const statbar = named(this.popup, "statbar2");
        gotoAndStop(statbar, "show");
        show(statbar, "art.art", "currentTime");
        game.timeEarnedDisplay = formatTime(game.currentTimeDisplay, true);
        setStat(named(statbar, "art.art"), "tallyN", game.timeEarnedDisplay);
        if(game.improvedTime === true) {
            show(statbar, "art.art.recordtxt", "show");
        }

        this.popupPaused = false;
    }

    popupPhase3() {
        const game = this.game;
        const earned = this.gamePlayerPuffleOs >= game.rewardRequired(game.targetRewardN) && game.targetRewardN < 7;
        this.popupPaused = false;
        if(!earned) {
            this.nextPhaseWait = 0;
            return;
        }

        show(this.popup, "statbar1", "hide");
        show(this.popup, "statbar2", "hide");
        show(this.popup, "reward", game.targetRewardN + 1);
    }

    // popup flies into the level box it came from
    popupPhase4() {
        const popup = named(this.art, "popup");
        const target = named(named(this.hud, "menus.art"), "level" + this.game.levelNum);
        this.targetXpos = target?._x + 40;
        this.targetYpos = target?._y + 40;
        this.targetDistance = findDistance(popup._x, popup._y, this.targetXpos, this.targetYpos);
        const angle = findAngle(popup._x, popup._y, this.targetXpos, this.targetYpos);
        this.motionX += motionX(angle, this.targetDistance / 20);
        this.motionY += motionY(angle, this.targetDistance / 20);
        this.motionXscale -= 1;
        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.motionXscale *= 0.9;
        popup._x += this.motionX;
        popup._y += this.motionY;
        popup._xscale = Math.max(10, popup._xscale + this.motionXscale);
        popup._yscale = popup._xscale;
        if(popup._xscale >= 20 || this.targetDistance >= 30) {
            return;
        }

        const splosion = named(this.art, "levelSplosion");
        gotoAndStop(splosion, "show");
        if(splosion != null) {
            splosion._x = this.targetXpos - 40;
            splosion._y = this.targetYpos - 40;
        }

        this.popupPaused = false;
        this.nextPhaseWait = 0;
    }

    popupPhase5() {
        this.popupDone = true;
        this.popupNeeded = false;
        this.finishSetup();
    }

    finishSetup() {
        const game = this.game;
        this.popupDone = true;
        show(this.art, "popup", "hide");
        show(this.art, "fadebox", "hide");
        this.selectingEnabled = true;
        show(this.level(game.levelNum), "highlite", "show");
        this.advanceReward();
        this.updateRewardProgressBar();
        this.updateRewardIcon();
        if(this.rewardPopupOpen !== false) {
            return;
        }

        for(let n = 1; n <= this.availableLevels; n++) {
            this.bindLevel(n);
        }
    }

    advanceReward() {
        const game = this.game;
        const target = game.targetRewardN;
        const required = game.rewardRequired(target);
        if(target < 7 && this.gamePlayerPuffleOs >= required) {
            game.targetRewardN++;
            return;
        }

        if(target >= 7 && target < 10 && this.gameBestTimeN <= required) {
            game.targetRewardN++;
            return;
        }

        if(target === 10 && game.totalTurbosDone >= required) {
            game.targetRewardN++;
            this.switchTurbo(false);
        }
    }

    bindLevel(n) {
        const button = this.level(n);
        if(button == null) {
            return;
        }

        button.onPress = () => this.selectLevel(n);
        button.onRollOver = () => this.hoverLevel(n);
        button.onRollOut = () => this.outLevel(n);
    }

    canSelect() {
        return this.selectingEnabled === true && this.rewardPopupOpen === false;
    }

    selectLevel(num) {
        const game = this.game;
        if(!this.canSelect() || this.availableLevels < num) {
            return;
        }

        for(let n = 1; n <= 30; n++) {
            show(this.level(n), "highlite", "hide");
        }

        const levels = named(this.hud, "menus.art");
        show(named(levels, "level" + game.levelNum), "highlite", "hide");
        game.levelNum = num;
        show(named(levels, "level" + num), "highlite", "show");
        game.gameMode = "standardGameplay";
        game.gotoAndStop("gameplay");
    }

    hoverLevel(num) {
        if(!this.canSelect()) {
            return;
        }

        const box = named(this.hud, "menus.art.level" + num + ".box");
        gotoAndStop(box, "area" + this.game.areaNum);
        gotoAndStop(box, "area" + this.game.areaNum + "hover");
    }

    outLevel(num) {
        if(!this.canSelect()) {
            return;
        }

        show(named(this.hud, "menus.art.level" + num), "box", "area" + this.game.areaNum);
    }

    updateRewardProgressBar() {
        const game = this.game;
        const target = game.targetRewardN;
        let low = game.rewardRequired(target - 1);
        let high = game.rewardRequired(target);
        let value = this.gamePlayerPuffleOs;
        let mode = "puffleO";
        if(target >= 10) {
            low = 0;
            value = target === 11 ? 100 : game.totalTurbosDone;
            high = target === 11 ? 100 : high;
            mode = "turbo";
        }

        if(target >= 7 && target < 10) {
            low = target === 7 ? 21000 : low;
            value = Math.min(this.gameBestTimeN, low);
            mode = "time";
        }

        const fill = Math.floor((value - low) / (high - low) * 100) + 1;
        show(this.rewardBar, "fillbars", mode);
        show(this.rewardBar, "smallicon", mode);
        if(target === 11) {
            show(this.rewardBar, "smallicon", "hide");
        }

        show(this.rewardBar, "fillbars.fillbar", fill);
    }

    updateRewardIcon() {
        gotoAndStop(this.icons, "small");
        show(this.icons, "art", this.game.targetRewardN);
        localize(this.icons, "art.gamecompletetxt", "txt_gamecomplete");
    }

    switchTurbo(on) {
        this.game.turboMode = on;
        this.updateTurboArt(on);
    }

    updateTurboArt(on) {
        const art = named(this.icons, "blueprint.art");
        gotoAndStop(art, on === true ? "on" : "off");
        localize(art, "turbotxt", "txt_turbo");
        localize(art, on === true ? "ontxt" : "offtxt", on === true ? "txt_on" : "txt_off");
    }
}

function setStat(clip, name, value) {
    if(clip != null) {
        clip.vars[name] = value;
    }
}
