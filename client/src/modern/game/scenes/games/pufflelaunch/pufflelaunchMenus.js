import { getLocaleText } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchHelper.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";

const TIME_GOALS = { 7: "time1", 8: "time2", 9: "time3" };

const REWARD_ACHIEVEMENTS = {
    2: "buildCannon1",
    4: "buildCannon2",
    7: "buildCannon3",
    8: "timeTrial1",
    9: "timeTrial2",
    10: "timeTrial3",
    11: "turbo3"
};

function localize(clip, path, id) {
    clip?.child(path)?.setText(getLocaleText(id));
}

function formatTime(seconds, spaced) {
    const minuteN = Math.floor(seconds / 60);
    const secondN = seconds - minuteN * 60;
    if(!spaced) {
        return `${minuteN}:${String(secondN).padStart(2, "0")}`;
    }

    return secondN < 10 ? `${minuteN} :0${secondN}` : `${minuteN} : ${secondN}`;
}

export class Menus {
    constructor(game, hud, movie, screenType) {
        this.game = game;
        this.hud = hud;
        this.movie = movie;
        this.movie.x = 0;
        this.movie.y = 0;
        this.screenType = screenType;
        this.movie.gotoAndStop(screenType);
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
        return this.movie.child("art");
    }

    level(number) {
        return this.art?.child("level" + number);
    }

    get rewardBar() {
        return this.art?.child("rewardProgressBar");
    }

    get icons() {
        return this.rewardBar?.child("icons");
    }

    get popup() {
        return this.art?.child("popup.art.art");
    }

    checkArea(area) {
        if(area === 1 || checkMember(this.game.scene, "game_puffle_launch")) {
            return area;
        }

        return 1;
    }

    setArtVar(name, value) {
        const art = this.art;
        if(art != null) {
            art.vars[name] = value;
        }
    }

    setup(selectedArea, levelJustCompleted) {
        const game = this.game;
        game.inGameplay = false;
        const area = this.checkArea(selectedArea);
        this.popupShowing = false;
        this.popupDone = false;
        this.popupPhaseN = 0;
        this.popupPaused = false;
        this.nextPhase = 0;
        this.nextPhaseWait = 48;
        this.art.gotoAndStop(area);
        game.areaNum = area;
        this.existingLevels = game.existingLevels;
        for(let number = 1; number <= this.existingLevels; number++) {
            this.level(number)?.child("box")?.gotoAndStop("area" + area);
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

    fillStats() {
        const game = this.game;
        const mastered = game.allMastered();
        let noScore = false;
        let noTime = false;
        for(let number = 1; number <= this.availableLevels; number++) {
            const box = this.level(number);
            const stats = box?.child("stats");
            box?.child("box.lock")?.gotoAndStop("circle");
            stats?.gotoAndStop("show");
            setStat(stats, "levelNum", number);
            stats?.child("icons")?.gotoAndStop("scores");
            this.playerPuffleOs = game.levels[number].playerPuffleOs;
            this.totalPuffleOs = game.levels[number].totalPuffleOs;
            this.gamePlayerPuffleOs += this.playerPuffleOs;
            this.gameTotalPuffleOs += this.totalPuffleOs;
            game.gamePlayerPuffleOs = this.gamePlayerPuffleOs;
            if(this.playerPuffleOs === 0) {
                noScore = true;
            }

            setStat(stats, "ratingScore", this.playerPuffleOs === 0 ? " " : this.playerPuffleOs + " / " + this.totalPuffleOs);
            box?.child("puffleo")?.gotoAndStop(game.levels[number].ranking);
            const hasTime = Number.isFinite(game.levels[number].bestTime) && mastered;
            if(hasTime) {
                this.timeN = game.levels[number].bestTime;
                this.gameBestTimeN += this.timeN;
                setStat(stats, "bestTime", formatTime(this.timeN, true));
            }

            if(!hasTime) {
                setStat(stats, "bestTime", " ");
                noTime = true;
                stats?.child("icons.clock")?.gotoAndStop("hide");
            }

            if(noTime && noScore) {
                stats?.child("icons")?.gotoAndStop("new");
            }
        }
    }

    openPopup() {
        const game = this.game;
        this.popupNeeded = true;
        this.popupPhaseN = 0;
        this.selectingEnabled = false;
        this.art.child("popup")?.gotoAndStop("show");
        this.art.child("fadebox")?.gotoAndStop("show");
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
        for(let number = 1; number <= this.availableLevels; number++) {
            const button = this.level(number);
            if(button != null) {
                button.useHandCursor = !locked;
            }
        }

        this.art?.child("areabtns")?.gotoAndStop(locked ? "hide" : "show");
    }

    localizeBlueprint(rewardN) {
        if(rewardN >= 11) {
            localize(this.icons, "blueprint.slomotxt", "txt_slomo");
            localize(this.icons, "art.gamecompletetxt", "txt_gamecomplete");
            localize(this.icons, "blueprint.besttimetxt", "txt_besttime");

            return;
        }

        if(rewardN >= 10) {
            localize(this.icons, "blueprint.dareturbotxt", "txt_dareturbo");
            localize(this.icons, "blueprint.besttimetxt", "txt_besttime");

            return;
        }

        if(rewardN >= 7) {
            localize(this.icons, "blueprint.timetrialtxt", "txt_timetrial");
            localize(this.icons, "blueprint.theclocktxt", "txt_theclock");
            localize(this.icons, "blueprint.besttimetxt", "txt_besttime");

            return;
        }

        if(rewardN >= 4) {
            localize(this.icons, "blueprint.buildcannonepictxt", "txt_buildcannonepic");
            localize(this.icons, "blueprint.nextparttxt", "txt_nextpart");

            return;
        }

        localize(this.icons, "blueprint.buildcannontxt", "txt_buildcannon");
        localize(this.icons, "blueprint.nextparttxt", "txt_nextpart");
    }

    openRewardPopup() {
        if(this.selectingEnabled !== true) {
            return;
        }

        const game = this.game;
        this.icons?.gotoAndStop("big");
        if(this.rewardPopupOpen !== true) {
            this.iconsDepth = this.icons?.layer;
            this.icons?.setLayer(this.rewardBar?.child("fillbars")?.layer - 1);
        }

        this.icons?.child("blueprint")?.gotoAndStop(game.targetRewardN);
        this.rewardPopupOpen = true;
        this.localizeBlueprint(game.targetRewardN);

        const goal = TIME_GOALS[game.targetRewardN];
        if(goal != null) {
            localize(this.icons, `blueprint.${goal}txt`, `txt_${goal}`);
        }

        if(game.targetRewardN >= 10) {
            this.updateTurboArt(game.turboMode);
        }
    }

    checkRewardPopup() {
        const mouseX = this.game.mouse.x;
        const mouseY = this.game.mouse.y;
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

        this.icons.gotoAndStop("small");
        this.icons.setLayer(this.iconsDepth);
        this.rewardPopupOpen = false;
        this.updateRewardIcon();
    }

    popupPhase1() {
        const game = this.game;
        const statbar = this.popup?.child("statbar1");
        statbar?.gotoAndStop("show");
        statbar?.child("art.art")?.gotoAndStop("currentPuffleOs");
        setStat(statbar?.child("art.art"), "tallyN", game.puffleOsFoundDisplay);
        if(game.puffleOsFoundDisplay >= game.puffleOsFound) {
            if(game.improved === true) {
                statbar?.child("art.art.recordtxt")?.gotoAndStop("show");
            }

            this.popupPaused = false;
            return;
        }

        if(statbar?.child("art")?.vars.ready !== true) {
            return;
        }

        game.puffleOsFoundDisplay++;
        setStat(statbar?.child("art.art"), "tallyN", game.puffleOsFoundDisplay);
        this.popup?.child("progressbar")?.gotoAndStop(Math.floor(game.puffleOsFoundDisplay / game.puffleOsAround * 100));
        this.nextPhase = game.allMastered() ? 2 : 3;
    }

    popupPhase2() {
        const game = this.game;
        const statbar = this.popup?.child("statbar2");
        statbar?.gotoAndStop("show");
        statbar?.child("art.art")?.gotoAndStop("currentTime");
        game.timeEarnedDisplay = formatTime(game.currentTimeDisplay, true);
        setStat(statbar?.child("art.art"), "tallyN", game.timeEarnedDisplay);
        if(game.improvedTime === true) {
            statbar?.child("art.art.recordtxt")?.gotoAndStop("show");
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

        this.popup?.child("statbar1")?.gotoAndStop("hide");
        this.popup?.child("statbar2")?.gotoAndStop("hide");
        this.popup?.child("reward")?.gotoAndStop(game.targetRewardN + 1);
    }

    popupPhase4() {
        const popup = this.art?.child("popup");
        const target = this.hud?.child("menus.art")?.child("level" + this.game.levelNum);
        this.targetXpos = target?.x + 40;
        this.targetYpos = target?.y + 40;
        this.targetDistance = findDistance(popup.x, popup.y, this.targetXpos, this.targetYpos);
        const angle = findAngle(popup.x, popup.y, this.targetXpos, this.targetYpos);
        this.motionX += motionX(angle, this.targetDistance / 20);
        this.motionY += motionY(angle, this.targetDistance / 20);
        this.motionXscale -= 1;
        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.motionXscale *= 0.9;
        popup.x += this.motionX;
        popup.y += this.motionY;
        popup.scaleX = Math.max(0.1, popup.scaleX + this.motionXscale / 100);
        popup.scaleY = popup.scaleX;
        if(popup.scaleX >= 0.2 || this.targetDistance >= 30) {
            return;
        }

        const splosion = this.art?.child("levelSplosion");
        splosion?.gotoAndStop("show");
        if(splosion != null) {
            splosion.x = this.targetXpos - 40;
            splosion.y = this.targetYpos - 40;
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
        this.art.child("popup")?.gotoAndStop("hide");
        this.art.child("fadebox")?.gotoAndStop("hide");
        this.selectingEnabled = true;
        this.level(game.levelNum)?.child("highlite")?.gotoAndStop("show");
        this.advanceReward();
        this.updateRewardProgressBar();
        this.updateRewardIcon();
        if(this.rewardPopupOpen !== false) {
            return;
        }

        for(let number = 1; number <= this.availableLevels; number++) {
            this.bindLevel(number);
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

    bindLevel(number) {
        const button = this.level(number);
        if(button == null) {
            return;
        }

        button.onPress = () => this.selectLevel(number);
        button.onRollOver = () => this.hoverLevel(number);
        button.onRollOut = () => this.outLevel(number);
    }

    canSelect() {
        return this.selectingEnabled === true && this.rewardPopupOpen === false;
    }

    selectLevel(number) {
        const game = this.game;
        if(!this.canSelect() || this.availableLevels < number) {
            return;
        }

        for(let count = 1; count <= 30; count++) {
            this.level(count)?.child("highlite")?.gotoAndStop("hide");
        }

        const levels = this.hud.child("menus.art");
        levels.child("level" + game.levelNum)?.child("highlite")?.gotoAndStop("hide");
        game.levelNum = number;
        levels.child("level" + number).child("highlite")?.gotoAndStop("show");
        game.gameMode = "standardGameplay";
        game.gotoAndStop("gameplay");
    }

    hoverLevel(number) {
        if(!this.canSelect()) {
            return;
        }

        const box = this.hud.child("menus.art.level" + number + ".box");
        box.gotoAndStop("area" + this.game.areaNum);
        box.gotoAndStop("area" + this.game.areaNum + "hover");
    }

    outLevel(number) {
        if(!this.canSelect()) {
            return;
        }

        this.hud.child("menus.art.level" + number).child("box")?.gotoAndStop("area" + this.game.areaNum);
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
        this.rewardBar.child("fillbars")?.gotoAndStop(mode);
        this.rewardBar.child("smallicon")?.gotoAndStop(mode);
        if(target === 11) {
            this.rewardBar?.child("smallicon")?.gotoAndStop("hide");
        }

        this.rewardBar.child("fillbars.fillbar")?.gotoAndStop(fill);
    }

    updateRewardIcon() {
        this.icons.gotoAndStop("small");
        this.icons.child("art")?.gotoAndStop(this.game.targetRewardN);
        localize(this.icons, "art.gamecompletetxt", "txt_gamecomplete");
    }

    switchTurbo(on) {
        this.game.turboMode = on;
        this.updateTurboArt(on);
    }

    updateTurboArt(on) {
        const art = this.icons.child("blueprint.art");
        art?.gotoAndStop(on === true ? "on" : "off");
        localize(art, "turbotxt", "txt_turbo");
        localize(art, on === true ? "ontxt" : "offtxt", on === true ? "txt_on" : "txt_off");
    }
}

function setStat(clip, name, value) {
    if(clip != null) {
        clip.vars[name] = value;
    }
}
