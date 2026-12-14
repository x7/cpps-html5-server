import { uiData } from "./pufflelaunchData.js";
import { createSound, groupKey, loadGroups, startMusicById, stopAllSounds, stopMusic } from "./pufflelaunchHelper.js";
import { Menus } from "./pufflelaunchMenus.js";
import { BgArtItem, CannonItem, FallZone, GiantPuffleO, Player, PuffleOItem, StartIcon } from "./pufflelaunchItems.js";
import * as Obstacles from "./pufflelaunchObstacles.js";
import { BossCrabby } from "./pufflelaunchBoss.js";
import { attach, named, remove, show } from "./pufflelaunchClips.js";
import { random } from "./pufflelaunchPhysics.js";
import {
    attachMovie,
    createEmptyMovieClip,
    createMovie,
    createMovieView,
    gotoAndPlay,
    gotoAndStop,
    listGroups,
    loadMovie,
    play,
    releaseGroup,
    removeMovieClip,
    renderMovie,
    resolvePath,
    setText,
    stop,
    tickMovie
} from "./pufflelaunchMovie.js";

const SAVE_KEY = "pufflelaunch.save";
const LEVELS_PER_AREA = 12;
const LOAD_BATCH = 21;
const MUSIC = { gameplay: 124, boss: 123, win: 122 };
const PUFFLE_COLORS = ["blue", "pink", "black", "green", "purple", "red", "yellow", "white", "orange", "brown", "rainbow"];
const ROOM_IDS = { 310: "petshop", petshop: "petshop" };

const OBSTACLES = {
    1: Obstacles.Piano,
    2: Obstacles.Cactus,
    3: Obstacles.FattyBird,
    4: Obstacles.Piano,
    5: Obstacles.Piano,
    6: Obstacles.Piano,
    9: Obstacles.PoofyCloud,
    10: Obstacles.FattyBirdRed,
    11: Obstacles.SlingShot,
    12: Obstacles.AirFans,
    13: Obstacles.AirFans,
    14: Obstacles.AirFans,
    15: Obstacles.AirFans,
    16: Obstacles.AirFans,
    17: Obstacles.Asteroid,
    19: Obstacles.Anvil,
    20: Obstacles.Anvil,
    21: Obstacles.Anvil,
    22: Obstacles.Anvil,
    30: Obstacles.PortalBox,
    31: Obstacles.PopperBox,
    32: Obstacles.GravityBox,
    33: Obstacles.ShapeBox,
    34: Obstacles.ShatterBox,
    36: Obstacles.BabushkaBox,
    37: Obstacles.BoxDragon,
    39: Obstacles.FireBox
};

// TODO: BossOwl (7, 8), SpaceTube (18) and WreckingBox (35) are never placed by a level so they aren't ported
const BOSSES = [23, 24, 25, 26, 27, 28, 29, 38];
const OBSTACLE_LISTS = { 10: "sodaBalloonArray", 17: "asteroidArray", 30: "portalArray", 34: "shatterBoxArray" };
const BOSS_FLAGS = [23, 25, 26, 27, 28, 38];

// the game only knows the 11 original colours
function readPuffles(puffles) {
    const ret = puffles.map((puffle) => ({ id: puffle.id, name: puffle.name, typeID: PUFFLE_COLORS.indexOf(puffle.colour) }));

    return ret.filter((puffle) => puffle.typeID >= 0);
}

function readSave(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? {};
    } catch(e) {
        return {};
    }
}

function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
}

export function resetGameState(scene) {
    scene.gameState = new LaunchGame(scene);
}

export class LaunchGame {
    constructor(scene) {
        this.scene = scene;
        this.puffles = readPuffles(scene.puffles);
        this.roomId = "petshop";
        this.cannonId = 0;
        // TODO: progress is saved per browser, not on the server yet
        this.saveKey = `${SAVE_KEY}.${scene.penguinId}`;
        this.stamps = [];
        this.windowShown = false;
        this.musicTrack = "none";
    }

    get clip() {
        return this.scene.movie.root.children.find((child) => child.key === "1797");
    }

    get hud() {
        return named(this.clip, "hud");
    }

    get sfx() {
        return named(this.clip, "sfx");
    }

    get _xmouse() {
        return this.scene.movie.mouse.x;
    }

    get _ymouse() {
        return this.scene.movie.mouse.y;
    }

    gotoAndStop(frame) {
        gotoAndStop(this.clip, frame);
    }

    isDown(code) {
        return this.scene.keys[code]?.isDown === true;
    }

    playSfx(name) {
        gotoAndPlay(named(this.sfx, name), "on");
    }

    // frame 1

    init() {
        stop(this.clip);
        this.penguin = readSave(this.saveKey);
        this.saveDataOn = true;
        gotoAndPlay(this.clip, "begin");
    }

    // frame 2

    begin() {
        stop(this.clip);
        this.QAMode = false;
        this.pufflePlayTimeN = 0;
        this.bossDefeatsN = 0;
        for(const settingN of BOSS_FLAGS) {
            this["b" + settingN + "Defeat"] = false;
        }

        this.wonNormalCannon = false;
        this.wonEpicCannon = false;
        this.musicTrack = "none";
        this.playerColor = "red";
        this.gameMode = "notStarted";
        this.levelJustCompleted = false;
        this.levelNum = 1;
        this.areaNum = 1;
        this.scoreN = 0;
        this.existingLevels = LEVELS_PER_AREA * 3;
        this.loadLevels();
        this.countAreas();
        this.setupRewards();
        this.turboMode = false;

        const hud = createEmptyMovieClip(this.clip, "hud", 100);
        const menus = createEmptyMovieClip(hud, "menus", 10);
        loadMovie(menus, "menus");
        this.resetAchievements();
        this.startupAchievements();
        play(this.clip);
    }

    loadLevels() {
        const save = this.penguin;
        this.levels = [null];
        this.gameBestTimeN = 0;
        this.totalTurbosDone = 0;
        for(let n = 1; n <= this.existingLevels; n++) {
            const saved = save["level" + n] ?? {};
            const level = {
                totalPuffleOs: uiData.levelTotals[n - 1],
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
        for(let n = 1; n <= this.existingLevels; n++) {
            this.rankLevel(this.levels[n]);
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
            this["area" + area + "TotalPuffleOs"] = levels.reduce((sum, level) => sum + level.totalPuffleOs, 0);
            this["area" + area + "EarnedPuffleOs"] = levels.reduce((sum, level) => sum + level.playerPuffleOs, 0);
            this["area" + area + "LevelsMastered"] = this["area" + area + "EarnedPuffleOs"] === this["area" + area + "TotalPuffleOs"];
            this.gamePlayerPuffleOs += this["area" + area + "EarnedPuffleOs"];
        }
    }

    allMastered() {
        return this.area1LevelsMastered === true && this.area2LevelsMastered === true && this.area3LevelsMastered === true;
    }

    // 1-6 are puffle o totals, 7-9 time goals, 10 the turbo count
    setupRewards() {
        const totals = this.levels.map((level) => level?.totalPuffleOs ?? 0);
        const upTo = (last) => totals.slice(1, last + 1).reduce((sum, value) => sum + value, 0);
        this.rewards = [0, upTo(4), upTo(8), upTo(12), upTo(20), upTo(28), upTo(36), 2100, 1500, 1080, this.existingLevels];
        this.targetRewardN = this.startingReward();
        this.currentRewardGoal = this.rewardRequired(this.targetRewardN);
    }

    rewardRequired(n) {
        return this.rewards[n];
    }

    startingReward() {
        if(this.allMastered()) {
            const time = this.gameBestTimeN;
            const goals = [[1080, 10], [1500, 9], [2100, 8]];

            return goals.find(([limit]) => time < limit)?.[1] ?? 7;
        }

        for(let n = 5; n >= 1; n--) {
            if(this.gamePlayerPuffleOs > this.rewardRequired(n)) {
                return n + 1;
            }
        }

        return 1;
    }

    resetAchievements() {
        for(const name of Object.keys(uiData.stamps)) {
            this[name + "Done"] = false;
        }
    }

    startupAchievements() {
        const level = (n) => this.levels[n];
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
        const goals = [["timeTrial1", 7], ["timeTrial2", 8], ["timeTrial3", 9]];
        for(const [name, reward] of goals) {
            if(this.gameBestTimeN <= this.rewardRequired(reward)) {
                this.achievementUnlocked(name);
            }
        }
    }

    achievementUnlocked(name) {
        const id = uiData.stamps[name];
        if(id == null || this[name + "Done"] !== false) {
            return;
        }

        this[name + "Done"] = true;
        this.detectAchievement(Number(id));
    }

    detectAchievement(id) {
        this["achievement" + id + "Done"] = true;
        // TODO: stamps are only collected here, nothing saves them yet
        this.stamps.push(id);
    }

    playMusic(track) {
        if(this.musicTrack === track) {
            return;
        }

        stopAllSounds(this.scene);
        if(track === "none") {
            stopMusic(this.scene);
        }

        if(MUSIC[track] != null) {
            startMusicById(this.scene, MUSIC[track]);
        }

        this.musicTrack = track;
    }

    // frame 4

    titleScreen() {
        stop(this.clip);
        const menus = named(this.hud, "menus");
        this.menusObj = new Menus(this, this.hud, menus, "titlescreen");
        menus.vars.game = this;
    }

    // frame 5

    levelSelect() {
        stop(this.clip);
        removeMovieClip(named(this.clip, "gameplayWorld"));
        removeMovieClip(named(this.clip, "bg"));
        removeMovieClip(named(this.hud, "editorMenu"));
        removeMovieClip(named(this.hud, "effect"));
        this.playerObj?.destroy();
        this.playerObj = null;
        this.giantPuffleOObj?.destroy();
        this.giantPuffleOObj = null;
        this.fallZoneObj?.destroy();
        this.fallZoneObj = null;
        for(const list of [this.level1bgArtArray, this.level1cannonArray, this.level1obstacleArray, this.level1puffleOArray]) {
            destroyAll(list);
        }

        if(this.runLevelCompletion === true) {
            this.runLevelCompletion = false;
            this.unlockNext();
        }

        gotoAndStop(named(this.hud, "menus"), "levelselect");
        createEmptyMovieClip(this.hud, "menuPuffleOs", 12);
    }

    unlockNext() {
        if(this.existingLevels > this.levelNum && this.availableLevels < this.levelNum + 1) {
            this.availableLevels = this.levelNum + 1;
        }
    }

    savePlayerData() {
        const save = {};
        for(let n = 1; n <= this.existingLevels; n++) {
            const level = this.levels[n];
            save["level" + n] = { playerPuffleOs: level.playerPuffleOs, bestTime: level.bestTime, turboDone: level.turboDone };
        }

        this.penguin = save;
        localStorage.setItem(this.saveKey, JSON.stringify(save));
    }

    // frame 6

    gameplay() {
        stop(this.clip);
        this.debrisArray = [];
        this.asteroidArray = [];
        this.portalArray = [];
        this.sodaBalloonArray = [];
        this.shatterBoxArray = [];
        this.gamePaused = true;
        this.gameLoaded = false;
        this.loadPhase = 1;
        this.loadLoopN = 0;
        this.loadLoopMaxN = LOAD_BATCH;
        this.phaseLoaded = false;
        this.slowMode = false;
        this.forceSlowMode = false;
        this.trackPlayTimeN = 0;
        this.gameplayZoomLevel = 100;
        this.gameplayZoomMotion = 0;
        this.gravityInverted = false;
        this.ceilingY = 0;
        this.linkedPortalN = 0;
        this.magnetism = false;
        this.magnet = "none";
        this.magnetOffsetX = 0;
        this.magnetOffsetY = 0;
        this.speedMod = 0;
        this.sloTimeLimit = 0;
        this.inGameplay = false;
        this.buildEnvironment();
        this.settingSkyArray = [1, 2, 3];
        this.newLevel = uiData.levels[this.levelNum - 1];
        this.prefetchSky(this.newLevel.sky);
        this.clip.onEnterFrame = () => this.enterFrame();
    }

    prefetchSky(sky) {
        const keep = uiData.commonGroups.concat(["menus"], uiData.skyGroups[sky]);
        for(const group of listGroups()) {
            if(!keep.includes(group) && this.scene.textures.exists(groupKey(group))) {
                releaseGroup(this.scene.movie, group);
            }
        }

        loadGroups(this.scene, uiData.skyGroups[sky], () => {});
    }

    buildEnvironment() {
        const clip = this.clip;
        this.gameplayWorld = createEmptyMovieClip(clip, "gameplayWorld", 10);
        this.gameplayWorld._x += 300;
        this.gameplayWorld._y += 240;
        this.gameplayHolder = createEmptyMovieClip(this.gameplayWorld, "gameplayHolder", 10);
        this.gameplayHolder._x -= 300;
        this.gameplayHolder._y -= 240;
        this.bg = attachMovie(clip, "bg", "bg", 5);

        const holders = { bgArtHolder: 4, bossHolder: 5, blurHolder: 8, puffleOHolder: 7, cannonHolder: 20, obstacleHolder: 30, particleHolder: 40, iconHolder: 100 };
        for(const [name, depth] of Object.entries(holders)) {
            this[name] = createEmptyMovieClip(this.gameplayHolder, name, depth);
        }

        this.bgArtIdNumber = 0;
        this.puffleOIdNumber = 0;
        this.cannonIdNumber = 0;
        this.obstacleIdNumber = 0;
        this.settingSkyLimit = 3;
    }

    setLevelSky(levelNum, skyNum) {
        this.settingSkyArray[levelNum - 1] = Number.isNaN(Number(skyNum)) ? 1 : skyNum;
    }

    enterFrame() {
        if(this.gamePaused === true && this.gameLoaded === false) {
            this.loadStep();
        }

        if(this.gameLoaded !== true || this.gamePaused !== false || this.gameMode !== "standardGameplay") {
            return;
        }

        this.stepTime();
        this.easeZoom();
    }

    // loading, 21 items a frame like the original

    loadStep() {
        if(this.phaseLoaded === true) {
            this.loadPhase++;
            this.loadLoopN = 0;
            this.loadLoopMaxN = LOAD_BATCH;
            this.phaseLoaded = false;
        }

        const phases = [null, this.loadSky, this.loadBgArt, this.loadCannons, this.loadObstacles, this.loadPuffleOs, this.loadDone];
        phases[this.loadPhase]?.call(this);
    }

    loadSky() {
        const level = this.newLevel;
        const hud = this.hud;
        gotoAndStop(named(hud, "menus"), "hide");
        attachMovie(hud, "popupfade", "popup", 200);
        this.setLevelSky(this.levelNum, level.sky);
        this.skyN = this.settingSkyArray[this.levelNum - 1];
        gotoAndStop(this.bg, this.skyN);
        show(hud, "popup.waitscreen", this.skyN);
        this.startIconObj = new StartIcon(this, this.iconHolder, level.startIconX, level.startIconY);
        this.giantPuffleOObj = new GiantPuffleO(this, this.iconHolder, level.endIconX, level.endIconY);
        createEmptyMovieClip(this.gameplayHolder, "fallZoneHolder", 6);
        this.fallZoneObj = new FallZone(this, level.ground, this.skyN, 1);
        this.ceilingY = level.startIconY;
        this.phaseLoaded = true;
    }

    loadBatch(listName, items, create) {
        if(this.loadLoopN === 0) {
            this[listName] = [];
        }

        while(this.loadLoopN < items.length) {
            const item = items[this.loadLoopN];
            const made = create(item);
            if(made != null) {
                this[listName].push(made);
            }

            this.loadLoopN++;
            if(item[2] < this.ceilingY) {
                this.ceilingY = item[2];
            }

            if(this.loadLoopN >= this.loadLoopMaxN) {
                this.loadLoopMaxN += LOAD_BATCH;
                break;
            }
        }

        if(this.loadLoopN < items.length) {
            return false;
        }

        this.phaseLoaded = true;
        this.loadLoopN = 0;

        return true;
    }

    loadBgArt() {
        this.loadBatch("level1bgArtArray", this.newLevel.bgArt, ([settingN, posX, posY]) => {
            this.bgArtIdNumber++;

            return new BgArtItem(this, this.gameplayWorld, this.gameplayHolder, this.bgArtHolder, this.bgArtIdNumber, posX, posY, settingN);
        });
    }

    loadCannons() {
        this.loadBatch("level1cannonArray", this.newLevel.cannon, ([settingN, posX, posY, posR]) => {
            this.cannonIdNumber++;

            return new CannonItem(this, this.gameplayWorld, this.gameplayHolder, this.cannonHolder, this.cannonIdNumber, posX, posY, posR, settingN);
        });
    }

    loadObstacles() {
        this.loadBatch("level1obstacleArray", this.newLevel.obstacle, ([settingN, posX, posY, posR]) => {
            this.obstacleIdNumber++;

            return this.createObstacle(this.obstacleIdNumber, settingN, posX, posY, posR);
        });
    }

    createObstacle(idn, settingN, posX, posY, posR) {
        if(BOSSES.includes(settingN)) {
            return new BossCrabby(this, this.gameplayWorld, this.gameplayHolder, this.bossHolder, idn, posX, posY, posR, settingN);
        }

        const Type = OBSTACLES[settingN];
        if(Type == null) {
            return null;
        }

        const obstacle = new Type(this, this.obstacleHolder, idn, posX, posY, posR, settingN);
        const listName = OBSTACLE_LISTS[settingN];
        if(listName != null) {
            this[listName].push(obstacle);
        }

        return obstacle;
    }

    loadPuffleOs() {
        if(this.loadLoopN === 0) {
            this.puffleOsAround = 0;
        }

        const done = this.loadBatch("level1puffleOArray", this.newLevel.puffleO, ([settingN, posX, posY]) => {
            this.puffleOIdNumber++;
            this.puffleOsAround++;

            return new PuffleOItem(this, this.gameplayWorld, this.gameplayHolder, this.puffleOHolder, this.puffleOIdNumber, posX, posY, settingN);
        });
        if(!done) {
            return;
        }

        this.ceilingY -= 500;
        if(this.skyN === 3 && this.gameMode === "standardGameplay") {
            this.ceilingZoneObj = new FallZone(this, this.ceilingY, this.skyN, 2);
            this.ceilingZoneObj.movie._yscale = -100;
        }
    }

    loadDone() {
        const level = this.newLevel;
        const hud = this.hud;
        const gameMenu = attachMovie(hud, "gameMenu", "gameMenu", 9);
        show(gameMenu, "xbutton", this.skyN);
        show(gameMenu, "puffleOprogress", 1);
        gameMenu.vars.game = this;
        this.playerObj = new Player(this, this.gameplayWorld, this.gameplayHolder, this.blurHolder, level.startIconX, level.startIconY, this.playerColor, level.ground, this.skyN);
        this.startIconObj.hidden();
        this.gameLoaded = true;
        this.gamePaused = false;
        this.inCutscene = false;
        this.puffleOsFound = 0;
        show(hud, "popup", "fade");
        this.trackPlayTimeN = 0;
        this.slowMode = false;
        this.forceSlowMode = false;
        this.inGameplay = true;
        if(this.levelNum === LEVELS_PER_AREA + 1) {
            this.areaNum = 2;
        }

        if(this.levelNum === LEVELS_PER_AREA * 2 + 1) {
            this.areaNum = 3;
        }
    }

    // gameplay loop

    stepTime() {
        const slowKey = this.isDown(65) && this.targetRewardN >= 11;
        if((slowKey && this.inCutscene === false) || this.forceSlowMode === true) {
            this.slowFrame(slowKey);
            return;
        }

        if(this.slowMode === true && (this.turboMode === true || this.inCutscene === false)) {
            this.exitSloMo();
        }

        this.updateGameplay(1);
        if(this.turboMode === true) {
            this.updateGameplay(1, true);
        }
    }

    slowFrame(slowKey) {
        if(this.slowMode === false) {
            this.slowMode = true;
            this.speedMod = 0.2;
            this.sloTimeLimit = 60;
            attachMovie(this.hud, "effectSlowmo", "effect", 5);
        }

        if(!slowKey && this.inCutscene !== true) {
            this.wearOffSlowMo();
        }

        this.updateGameplay(this.speedMod);
        if(this.playerObj != null) {
            this.playerObj.blurCharged = true;
        }
    }

    wearOffSlowMo() {
        if(this.sloTimeLimit > 0) {
            this.sloTimeLimit--;
            if(this.sloTimeLimit === 0) {
                show(this.hud, "effect.weakening", "effect");
            }

            return;
        }

        show(this.hud, "effect", "slowfade");
        if(this.speedMod >= 1) {
            this.forceSlowMode = false;
        }

        if(this.speedMod < 1) {
            this.speedMod = Math.min(1, this.speedMod + 0.015);
        }
    }

    easeZoom() {
        const world = this.gameplayWorld;
        if(world._xscale < this.gameplayZoomLevel) {
            this.gameplayZoomMotion += 0.2;
        }

        if(world._xscale > this.gameplayZoomLevel) {
            this.gameplayZoomMotion -= 0.2;
        }

        this.gameplayZoomMotion *= 0.8;
        world._xscale = Math.min(100, Math.max(1, world._xscale + this.gameplayZoomMotion));
        world._yscale = world._xscale;
    }

    updateGameplay(speedMod, skipTime) {
        if(this.inGameplay !== true) {
            return;
        }

        if(skipTime !== true) {
            this.trackPlayTimeN++;
            this.pufflePlayTimeN++;
        }

        this.playerObj.updateGameplay(speedMod);
        this.giantPuffleOObj.updateGameplay();
        this.fallZoneObj.updateGameplay();
        for(const list of [this.level1bgArtArray, this.level1cannonArray, this.level1obstacleArray, this.level1puffleOArray]) {
            for(let idx = 0; idx < list.length; idx++) {
                list[idx].updateGameplay(speedMod);
            }
        }
    }

    // called from game objects and clip scripts

    collectPuffleO() {
        this.scoreN++;
        this.puffleOsFound++;
        show(this.hud, "gameMenu.puffleOprogress", Math.floor(this.puffleOsFound / this.puffleOsAround * 100));
    }

    exitSloMo() {
        this.slowMode = false;
        show(this.hud, "effect", "fade");
    }

    generateFireBox(posX, posY, startX, startY, timehp, floatX) {
        this.obstacleIdNumber++;
        this.fireBoxObj = new Obstacles.FireBox(this, this.obstacleHolder, this.obstacleIdNumber, posX, posY, 0, 39, startX, startY, timehp, floatX);
        this.level1obstacleArray.push(this.fireBoxObj);
    }

    restoreBoxDragon(master) {
        this.obstacleIdNumber++;
        const dragon = new Obstacles.BoxDragon(this, this.obstacleHolder, this.obstacleIdNumber, master.movie._x + 660, master.movie._y + 200, 0, 37);
        this.level1obstacleArray.push(dragon);
        dragon.movie._xscale *= -1;
        dragon.flippedX = true;
        this.boxDragonObj = dragon;
    }

    // not found splices index 0, same as the original
    removeObject(object, list) {
        let found = 0;
        for(let idx = 0; idx < list.length; idx++) {
            if(object.idNumber === list[idx].idNumber) {
                found = idx;
            }
        }

        list.splice(found, 1);
        removeMovieClip(object.movie);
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

    // shell

    sendGameOver() {
        if(this.windowShown) {
            return;
        }

        this.windowShown = true;
        this.scene.sendGameOver(Math.round(this.scoreN));
    }
}

// below 50 percent counts as normal, 0 is empty only after playing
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

function destroyAll(list) {
    for(const item of list ?? []) {
        item?.destroy();
    }
}

// movie setup

export function startMovie(scene, parent) {
    const scripts = {
        frames: createFrameScripts(scene),
        clipEvents: {},
        buttons: createButtonActions(scene),
        ops: {},
        playSound: (sound) => {
            if(typeof sound === "string") {
                createSound(scene, sound).start();
                return;
            }

            createSound(scene, sound.n, sound.v * 100, sound.p).start();
        }
    };

    const movie = createMovie(scene, scripts, {});
    movie.view = createMovieView(scene, parent);

    return movie;
}

export function tick(scene) {
    tickMovie(scene.movie);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

export function loadMissing(scene) {
    const view = scene.movie.view;
    if(view.missing.size === 0 || scene.waiting) {
        return;
    }

    const groups = [...view.missing];
    scene.waiting = true;
    loadGroups(scene, groups, () => {
        scene.waiting = false;
        render(scene);
    });
}

function createFrameScripts(scene) {
    const game = () => scene.gameState;
    const shapeStill = (clip) => {
        const master = resolvePath(clip, "_parent._parent")?.vars.master;
        gotoAndStop(clip.parent, master?.shape + "still");
    };

    const fallOr = (other) => (clip) => {
        gotoAndStop(clip.parent, clip.parent?.vars.goingDown === true ? "freefall" : other);
    };

    const bestTime = (clip) => {
        const owner = resolvePath(clip, "_parent._parent._parent");
        setText(named(clip, "gameBestTimetxt"), owner?.vars.gameBestTime ?? "");
    };

    const editor = () => {};

    return {
        "1797:1": () => game().init(),
        "1797:2": () => game().begin(),
        "1797:4": () => game().titleScreen(),
        "1797:5": () => game().levelSelect(),
        "1797:6": () => game().gameplay(),
        "1000:12": (clip) => {
            resolvePath(clip, "_parent._parent._parent")?.vars.master?.bumpGravityBox(named(clip, "box"));
        },
        "1019:28": fallOr("normal"),
        "840:28": fallOr("leaving"),
        "935:28": fallOr("normal"),
        "1133:12": shapeStill,
        "1141:9": shapeStill,
        "1148:11": shapeStill,
        "457:1": editor,
        "585:1": editor,
        "597:1": editor,
        "1489:1": editor,
        "1491:1": editor,
        "menus:1": (clip) => stop(clip),
        "menus:2": (clip) => titleFrame(scene, clip),
        "menus:3": (clip) => cutsceneFrame(scene, clip),
        "menus:4": (clip) => levelSelectFrame(scene, clip),
        "M7:1": (clip) => stop(clip),
        "M1159:36": (clip) => show(clip, "blur", game().playerColor),
        "M1401:7": bestTime,
        "M1401:8": bestTime,
        "M1401:9": bestTime,
        "M1401:10": bestTime,
        "M1401:11": bestTime
    };
}

function launchLocation(game) {
    return ROOM_IDS[game.roomId] ?? "igloo";
}

function titleFrame(scene, clip) {
    const game = scene.gameState;
    const art = named(clip, "art");
    art.vars.game = game;
    show(art, "bg", launchLocation(game));
    clip.vars.superCannon = game.cannonId === 684;
    if(clip.vars.superCannon) {
        show(art, "cannon", "super");
    }

    const puffles = game.puffles.filter((puffle) => puffle.typeID !== 10);
    if(puffles.length === 0) {
        game.playerColor = "red";
        gotoAndStop(clip, "cutscene");

        return;
    }

    puffles.forEach((puffle, idx) => {
        clip.vars["puffle" + idx + "Name"] = puffle.name;
        clip.vars["puffle" + idx + "IDN"] = puffle.id;
        showPuffle(art, idx, puffle);
    });
}

// moods aren't known here so every puffle uses the default happy pose
function showPuffle(art, idx, puffle) {
    const colour = PUFFLE_COLORS[puffle.typeID] ?? "red";
    const slot = named(art, "puffle" + idx);
    if(slot == null) {
        return;
    }

    gotoAndStop(slot, colour);
    show(slot, "art", 2);
    show(slot, "art.art", random(2) + 1);
    slot.vars.idN = idx;
    slot.vars.colour = colour;
}

function cutsceneFrame(scene, clip) {
    const game = scene.gameState;
    show(clip, "cutscene.cannon.puffle", game.playerColor);
    show(clip, "cutscene.bg", launchLocation(game));
    if(clip.vars.superCannon === true) {
        show(clip, "cutscene.cannon.cannon", "super");
    }

    removeMovieClip(named(clip, "QAModeSwitch"));
}

function levelSelectFrame(scene, clip) {
    const game = scene.gameState;
    const art = named(clip, "art");
    clip.onEnterFrame = () => game.menusObj?.update();
    for(let area = 1; area <= 3; area++) {
        setText(named(art, "area" + area + "txt"), uiData.strings["txt_area" + area] ?? "");
    }

    loadMovie(named(art, "logoHolder"), "logo");
    art.vars.game = game;
    game.playMusic("gameplay");
    game.menusObj.setup(game.areaNum, game.levelJustCompleted);
}

function createButtonActions(scene) {
    const game = () => scene.gameState;
    const menus = () => scene.gameState.menusObj;
    const quit = { release: () => game().gotoAndStop("menus") };
    const area = (n) => ({ press: () => menus().setup(n, false) });

    return {
        b1604: quit,
        b1606: quit,
        b1608: quit,
        b1610: quit,
        Mb1272: { press: () => menus().finishSetup() },
        Mb1364: { press: () => menus().switchTurbo(true) },
        Mb1384: { press: () => menus().switchTurbo(false) },
        Mb1406: {
            rollOver: () => {
                menus().rewardBarIconOver = true;
            },
            rollOut: () => {
                menus().rewardBarIconOver = false;
            }
        },
        Mb1408: area(2),
        Mb1409: area(3),
        Mb1516: area(1),
        Mb1554: area(2),
        Mb168: {
            press: (clip) => show(clip.parent, "art.art.art", "press"),
            release: (clip) => {
                game().playerColor = clip.parent.vars.colour;
                gotoAndStop(named(game().hud, "menus"), "cutscene");
            },
            rollOver: (clip) => {
                const timeline = clip.parent;
                const menusClip = named(game().hud, "menus");
                show(timeline, "art.art.art", "still");
                show(timeline, "art.art.art", "over");
                menusClip.vars.puffleName = menusClip.vars["puffle" + timeline.vars.idN + "Name"];
                menusClip.vars.puffleIDN = menusClip.vars["puffle" + timeline.vars.idN + "IDN"];
            }
        },
        Mb1509: { release: () => game().sendGameOver() }
    };
}
