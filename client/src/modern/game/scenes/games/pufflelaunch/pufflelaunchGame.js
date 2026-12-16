import { bosses, obstacles } from "../../../gamedata/games/pufflelaunch/levelItems.json";
import movieNames from "../../../gamedata/games/pufflelaunch/movieNames.json";
import { isKeyDown, playMusic, playSound, startMovie, stopAllSounds, stopMusic } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { createButtonActions, createFrameScripts, OPS } from "./pufflelaunchFrames.js";
import { LaunchLevel, LOAD_BATCH } from "./pufflelaunchLevel.js";
import { Menus } from "./pufflelaunchMenus.js";
import { BoxDragon, FireBox } from "./pufflelaunchCreatures.js";
import { LEVELS_PER_AREA, SLOW_MOTION_REWARD } from "./pufflelaunchProgress.js";
import { readPuffles, readSave, SAVE_KEY } from "./pufflelaunchSave.js";
import { A } from "../../../../../shared/game/scenes/games/keys.js";

const MUSIC = { gameplay: "music124", boss: "music123", win: "music122" };
export const ROOM_IDS = { 310: "petshop", petshop: "petshop" };

const BOSSES_TO_BEAT = [bosses.runner, bosses.pacer, bosses.magnet, bosses.arm, bosses.gravity, bosses.dragon];

class LaunchGame extends LaunchLevel {
    constructor(scene) {
        super();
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
        return this.scene.movie.root.children.find((child) => child.key === String(movieNames.sprites.game));
    }

    get hud() {
        return this.clip.child("hud");
    }

    get sfx() {
        return this.clip.child("sfx");
    }

    get mouse() {
        return this.scene.movie.mouse;
    }

    gotoAndStop(frame) {
        this.clip.gotoAndStop(frame);
    }

    isDown(code) {
        return isKeyDown(this.scene, code);
    }

    playSfx(name) {
        this.sfx.child(name).gotoAndPlay("on");
    }

    init() {
        this.clip.stop();
        this.penguin = readSave(this.saveKey);
        this.saveDataOn = true;
        this.clip.gotoAndPlay("begin");
    }

    begin() {
        this.clip.stop();
        this.QAMode = false;
        this.pufflePlayTimeN = 0;
        this.bossDefeatsN = 0;
        for(const settingN of BOSSES_TO_BEAT) {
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

        const hud = this.clip.createEmpty("hud", 100);
        const menus = hud.createEmpty("menus", 10);
        menus.load("menus");
        this.resetAchievements();
        this.startupAchievements();
        this.clip.play();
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
            playMusic(this.scene, MUSIC[track]);
        }

        this.musicTrack = track;
    }

    titleScreen() {
        this.clip.stop();
        const menus = this.hud.child("menus");
        this.menusObj = new Menus(this, this.hud, menus, "titlescreen");
        menus.vars.game = this;
    }

    levelSelect() {
        this.clip.stop();
        this.clip.child("gameplayWorld")?.remove();
        this.clip.child("bg")?.remove();
        this.hud.child("editorMenu")?.remove();
        this.hud.child("effect")?.remove();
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

        this.hud.child("menus").gotoAndStop("levelselect");
        this.hud.createEmpty("menuPuffleOs", 12);
    }

    gameplay() {
        this.clip.stop();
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
        this.newLevel = this.scene.ui.levels[this.levelNum - 1];
        this.prefetchSky(this.newLevel.sky);
        this.clip.onEnterFrame = () => this.enterFrame();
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

    stepTime() {
        const slowKey = this.isDown(A) && this.targetRewardN >= SLOW_MOTION_REWARD;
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
            this.hud.attach("effectSlowmo", "effect", 5);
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
                this.hud.child("effect.weakening")?.gotoAndStop("effect");
            }

            return;
        }

        this.hud.child("effect")?.gotoAndStop("slowfade");
        if(this.speedMod >= 1) {
            this.forceSlowMode = false;
        }

        if(this.speedMod < 1) {
            this.speedMod = Math.min(1, this.speedMod + 0.015);
        }
    }

    easeZoom() {
        const world = this.gameplayWorld;
        if(world.scaleX * 100 < this.gameplayZoomLevel) {
            this.gameplayZoomMotion += 0.2;
        }

        if(world.scaleX * 100 > this.gameplayZoomLevel) {
            this.gameplayZoomMotion -= 0.2;
        }

        this.gameplayZoomMotion *= 0.8;
        world.scaleX = Math.min(1, Math.max(0.01, world.scaleX + this.gameplayZoomMotion / 100));
        world.scaleY = world.scaleX;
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
            for(let index = 0; index < list.length; index++) {
                list[index].updateGameplay(speedMod);
            }
        }
    }

    collectPuffleO() {
        this.scoreN++;
        this.puffleOsFound++;
        this.hud.child("gameMenu.puffleOprogress")?.gotoAndStop(Math.floor(this.puffleOsFound / this.puffleOsAround * 100));
    }

    exitSloMo() {
        this.slowMode = false;
        this.hud.child("effect")?.gotoAndStop("fade");
    }

    generateFireBox(posX, posY, startX, startY, timehp, floatX) {
        this.obstacleIdNumber++;
        this.fireBoxObj = new FireBox(this, this.obstacleHolder, this.obstacleIdNumber, posX, posY, 0, obstacles.fireBox, startX, startY, timehp, floatX);
        this.level1obstacleArray.push(this.fireBoxObj);
    }

    restoreBoxDragon(master) {
        this.obstacleIdNumber++;
        const dragon = new BoxDragon(this, this.obstacleHolder, this.obstacleIdNumber, master.movie.x + 660, master.movie.y + 200, 0, obstacles.boxDragon);
        this.level1obstacleArray.push(dragon);
        dragon.movie.scaleX *= -1;
        dragon.flippedX = true;
        this.boxDragonObj = dragon;
    }

    removeObject(object, list) {
        const position = list.findLastIndex((item) => item.idNumber === object.idNumber);
        list.splice(Math.max(position, 0), 1);
        object.movie?.remove();
    }

    sendGameOver() {
        if(this.windowShown) {
            return;
        }

        this.windowShown = true;
        this.scene.sendGameOver(Math.round(this.scoreN));
    }
}

function destroyAll(list) {
    for(const item of list ?? []) {
        item?.destroy();
    }
}

export function startGame(scene, movieHolder) {
    scene.gameState = new LaunchGame(scene);
    startMovie(scene, movieHolder, {
        frames: createFrameScripts(scene),
        buttons: createButtonActions(scene),
        ops: OPS,
        playSound: (sound) => playGameSound(scene, sound)
    }, { names: movieNames });
}

function playGameSound(scene, sound) {
    if(typeof sound === "string") {
        playSound(scene, sound);
        return;
    }

    playSound(scene, sound.n, { volume: sound.v, pan: sound.p });
}
