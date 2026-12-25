import { earnStamp } from "../../../../../shared/game/minigames/gameStamps.js";

export const LEVELS_PER_AREA = 12;
export const SLOW_MOTION_REWARD = 11;
const TIME_GOALS = [35 * 60, 25 * 60, 18 * 60];

export const PUFFLE_COLORS = ["blue", "pink", "black", "green", "purple", "red", "yellow", "white", "orange", "brown", "rainbow"];

export class LaunchProgress {
    loadLevels() {
        const save = this.penguin;
        this.levels = [null];
        this.gameBestTimeN = 0;
        this.totalTurbosDone = 0;
        for(let number = 1; number <= this.existingLevels; number++) {
            const saved = save["level" + number] ?? {};
            const level = {
                totalPuffleOs: this.scene.ui.levelTotals[number - 1],
                playerPuffleOs: isNumber(saved.playerPuffleOs) ? saved.playerPuffleOs : 0,
                bestTime: isNumber(saved.bestTime) ? saved.bestTime : 600,
                turboDone: saved.turboDone === true
            };

            this.gameBestTimeN += level.bestTime;
            if(level.turboDone) {
                this.totalTurbosDone++;
            }

            this.levels.push(level);
        }

        this.availableLevels = 1;
        this.completedLevels = 0;
        for(let number = 1; number <= this.existingLevels; number++) {
            this.rankLevel(this.levels[number]);
        }
    }

    rankLevel(level) {
        level.locked = level.playerPuffleOs <= 0;
        level.ranking = "empty";
        if(level.locked) {
            return;
        }

        this.availableLevels = Math.min(this.availableLevels + 1, this.existingLevels);
        this.completedLevels++;
        level.ranking = rankingFor(level.playerPuffleOs / level.totalPuffleOs * 100, level.turboDone, "normal");
    }

    areaLevels(area) {
        const first = (area - 1) * LEVELS_PER_AREA + 1;

        return this.levels.slice(first, first + LEVELS_PER_AREA);
    }

    countAreas() {
        this.gamePlayerPuffleOs = 0;
        for(let area = 1; area <= 3; area++) {
            const levels = this.areaLevels(area);
            this["area" + area + "TotalPuffleOs"] = levels.reduce((total, level) => total + level.totalPuffleOs, 0);
            this["area" + area + "EarnedPuffleOs"] = levels.reduce((total, level) => total + level.playerPuffleOs, 0);
            this["area" + area + "LevelsMastered"] = this["area" + area + "EarnedPuffleOs"] === this["area" + area + "TotalPuffleOs"];
            this.gamePlayerPuffleOs += this["area" + area + "EarnedPuffleOs"];
        }
    }

    allMastered() {
        return this.area1LevelsMastered === true && this.area2LevelsMastered === true && this.area3LevelsMastered === true;
    }

    setupRewards() {
        const totals = this.levels.map((level) => level?.totalPuffleOs ?? 0);
        const upTo = (last) => totals.slice(1, last + 1).reduce((total, value) => total + value, 0);
        this.rewards = [0, upTo(4), upTo(8), upTo(12), upTo(20), upTo(28), upTo(36), ...TIME_GOALS, this.existingLevels];
        this.targetRewardN = this.startingReward();
        this.currentRewardGoal = this.rewardRequired(this.targetRewardN);
    }

    rewardRequired(number) {
        return this.rewards[number];
    }

    startingReward() {
        if(this.allMastered()) {
            const time = this.gameBestTimeN;
            const goalsBeaten = TIME_GOALS.filter((goal) => time < goal).length;

            return 7 + goalsBeaten;
        }

        for(let number = 5; number >= 1; number--) {
            if(this.gamePlayerPuffleOs > this.rewardRequired(number)) {
                return number + 1;
            }
        }

        return 1;
    }

    resetAchievements() {
        for(const name of Object.keys(this.scene.ui.stamps)) {
            this[name + "Done"] = false;
        }
    }

    startupAchievements() {
        const level = (number) => this.levels[number];
        if(this.gamePlayerPuffleOs >= this.rewardRequired(1)) {
            this.achievementUnlocked("buildCannon1");
        }

        if(this.gamePlayerPuffleOs >= this.rewardRequired(3)) {
            this.achievementUnlocked("buildCannon2");
        }

        if(this.gamePlayerPuffleOs >= this.rewardRequired(6)) {
            this.achievementUnlocked("buildCannon3");
        }

        if(this.allMastered()) {
            this.timeAchievements();
        }

        if(level(12).playerPuffleOs > 0 || level(24).playerPuffleOs > 0 || level(36).playerPuffleOs > 0) {
            this.achievementUnlocked("boss1");
        }

        if(this.totalTurbosDone > 0) {
            this.achievementUnlocked("turbo1");
        }

        if(level(12).turboDone || level(24).turboDone || level(36).turboDone) {
            this.achievementUnlocked("turbo2");
        }

        if(this.totalTurbosDone >= 36) {
            this.achievementUnlocked("turbo3");
        }
    }

    timeAchievements() {
        TIME_GOALS.forEach((goal, position) => {
            if(this.gameBestTimeN <= goal) {
                this.achievementUnlocked(`timeTrial${position + 1}`);
            }
        });
    }

    achievementUnlocked(name) {
        const id = this.scene.ui.stamps[name];
        if(id == null || this[name + "Done"] !== false) {
            return;
        }

        this[name + "Done"] = true;
        this.detectAchievement(Number(id));
    }

    detectAchievement(id) {
        this["achievement" + id + "Done"] = true;
        earnStamp(id);
    }

    unlockNext() {
        if(this.existingLevels > this.levelNum && this.availableLevels < this.levelNum + 1) {
            this.availableLevels = this.levelNum + 1;
        }
    }

    savePlayerData() {
        const save = {};
        for(let number = 1; number <= this.existingLevels; number++) {
            const level = this.levels[number];
            save["level" + number] = { playerPuffleOs: level.playerPuffleOs, bestTime: level.bestTime, turboDone: level.turboDone };
        }

        this.penguin = save;
        this.scene.saveProgress(save);
    }

    levelComplete() {
        const level = this.levels[this.levelNum];
        this.anyImprovement = false;
        this.improved = this.puffleOsFound > level.playerPuffleOs;
        if(this.improved) {
            this.recordImprovement(level);
        }

        this.oldPuffleOsFoundDisplay = this.oldPuffleOsFound;
        this.puffleOsFoundDisplay = 0;
        this.coinsEarned = Math.round(this.puffleOsFound);
        this.coinsEarnedDisplay = 0;
        level.totalPuffleOs = this.puffleOsAround;
        this.currentTimeDisplay = Math.round(this.trackPlayTimeN / 24);
        this.improvedTime = this.currentTimeDisplay < level.bestTime || !isNumber(level.bestTime);
        if(this.improvedTime) {
            level.bestTime = this.currentTimeDisplay;
            this.anyImprovement = true;
        }

        if(level.ranking === "empty") {
            this.anyImprovement = true;
        }

        this.updateRanking(level);
        this.runLevelCompletion = true;
        this.levelJustCompleted = true;
        this.gotoAndStop("menus");
        if(this.turboMode === true) {
            this.achievementUnlocked("turbo1");
        }
    }

    recordImprovement(level) {
        const area = this.areaNum;
        this.anyImprovement = true;
        this["area" + area + "EarnedPuffleOs"] += this.puffleOsFound - level.playerPuffleOs;
        if(this["area" + area + "EarnedPuffleOs"] === this["area" + area + "TotalPuffleOs"]) {
            this["area" + area + "LevelsMastered"] = true;
        }

        this.oldPuffleOsFound = level.playerPuffleOs;
        level.playerPuffleOs = this.puffleOsFound;
    }

    updateRanking(level) {
        const percent = level.playerPuffleOs / level.totalPuffleOs * 100;
        const firstTurbo = percent === 100 && this.turboMode === true && level.turboDone === false;
        if(firstTurbo) {
            level.turboDone = true;
            this.totalTurbosDone++;
            this.anyImprovement = true;
        }

        level.ranking = rankingFor(percent, percent === 100 && this.turboMode === true, "empty");
        if(level.turboDone === true) {
            level.ranking = "turbo";
        }
    }
}

function rankingFor(percent, turbo, none) {
    if(percent === 100) {
        return turbo ? "turbo" : "gold";
    }

    if(percent >= 50) {
        return "silver";
    }

    if(percent > 0) {
        return "normal";
    }

    return none;
}

export function readPuffles(puffles) {
    const result = puffles.map((puffle) => ({ id: puffle.id, name: puffle.name, typeID: PUFFLE_COLORS.indexOf(puffle.colour) }));

    return result.filter((puffle) => puffle.typeID >= 0);
}

// progress used to be kept in the browser, the first penguin to play gets it
export function takeBrowserSave() {
    const key = "pufflelaunch.save.1";
    const save = JSON.parse(localStorage.getItem(key));
    localStorage.removeItem(key);

    return save;
}

function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
}
