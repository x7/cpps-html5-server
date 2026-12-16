import { bosses, obstacles } from "../../../gamedata/games/pufflelaunch/levelItems.json";
import { loadGroups, releaseGroups } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { ArmBoss } from "./pufflelaunchArmBoss.js";
import { CannonItem } from "./pufflelaunchCannon.js";
import { DragonBoss } from "./pufflelaunchDragonBoss.js";
import { GravityBoss } from "./pufflelaunchGravityBoss.js";
import { BgArtItem, FallZone, GiantPuffleO, PuffleOItem, StartIcon } from "./pufflelaunchItems.js";
import { AirFans, GravityBox, PopperBox, ShapeBox, ShatterBox } from "./pufflelaunchBoxes.js";
import { BabushkaBox, BoxDragon, FireBox } from "./pufflelaunchCreatures.js";
import { Anvil, Asteroid, Cactus, FattyBird, FattyBirdRed, Piano, PoofyCloud } from "./pufflelaunchHazards.js";
import { PortalBox, SlingShot } from "./pufflelaunchLaunchers.js";
import { OrbitBoss } from "./pufflelaunchOrbitBoss.js";
import { Player } from "./pufflelaunchPlayer.js";
import { IntroBoss, MagnetBoss, PacerBoss, RunnerBoss } from "./pufflelaunchSkyBosses.js";
import { LaunchProgress, LEVELS_PER_AREA } from "./pufflelaunchProgress.js";

export const LOAD_BATCH = 21;
const HOLDER_DEPTHS = {
    bgArtHolder: 4,
    bossHolder: 5,
    blurHolder: 8,
    puffleOHolder: 7,
    cannonHolder: 20,
    obstacleHolder: 30,
    particleHolder: 40,
    iconHolder: 100
};

const OBSTACLE_LISTS = {
    [obstacles.redBird]: "sodaBalloonArray",
    [obstacles.asteroid]: "asteroidArray",
    [obstacles.portal]: "portalArray",
    [obstacles.shatterBox]: "shatterBoxArray"
};

const OBSTACLES = {
    [obstacles.piano]: Piano,
    [obstacles.cactus]: Cactus,
    [obstacles.bird]: FattyBird,
    [obstacles.pianoDown]: Piano,
    [obstacles.pianoRight]: Piano,
    [obstacles.pianoUp]: Piano,
    [obstacles.cloud]: PoofyCloud,
    [obstacles.redBird]: FattyBirdRed,
    [obstacles.slingShot]: SlingShot,
    [obstacles.fan]: AirFans,
    [obstacles.fanDown]: AirFans,
    [obstacles.fanUp]: AirFans,
    [obstacles.fanLeft]: AirFans,
    [obstacles.fanRight]: AirFans,
    [obstacles.asteroid]: Asteroid,
    [obstacles.anvil]: Anvil,
    [obstacles.anvilDown]: Anvil,
    [obstacles.anvilRight]: Anvil,
    [obstacles.anvilUp]: Anvil,
    [obstacles.portal]: PortalBox,
    [obstacles.popperBox]: PopperBox,
    [obstacles.gravityBox]: GravityBox,
    [obstacles.shapeBox]: ShapeBox,
    [obstacles.shatterBox]: ShatterBox,
    [obstacles.stackedBoxes]: BabushkaBox,
    [obstacles.boxDragon]: BoxDragon,
    [obstacles.fireBox]: FireBox
};

// TODO: BossOwl (7, 8), SpaceTube (18) and WreckingBox (35) are never placed by a level so they aren't ported
const BOSSES = {
    [bosses.runner]: RunnerBoss,
    [bosses.intro]: IntroBoss,
    [bosses.pacer]: PacerBoss,
    [bosses.magnet]: MagnetBoss,
    [bosses.arm]: ArmBoss,
    [bosses.gravity]: GravityBoss,
    [bosses.orbit]: OrbitBoss,
    [bosses.dragon]: DragonBoss
};

export class LaunchLevel extends LaunchProgress {
    prefetchSky(sky) {
        const { commonGroups, skyGroups } = this.scene.ui;
        releaseGroups(this.scene, commonGroups.concat(["menus"], skyGroups[sky]));
        loadGroups(this.scene, skyGroups[sky]);
    }

    buildEnvironment() {
        const clip = this.clip;
        this.gameplayWorld = clip.createEmpty("gameplayWorld", 10);
        this.gameplayWorld.x += 300;
        this.gameplayWorld.y += 240;
        this.gameplayHolder = this.gameplayWorld.createEmpty("gameplayHolder", 10);
        this.gameplayHolder.x -= 300;
        this.gameplayHolder.y -= 240;
        this.bg = clip.attach("bg", "bg", 5);

        for(const [name, depth] of Object.entries(HOLDER_DEPTHS)) {
            this[name] = this.gameplayHolder.createEmpty(name, depth);
        }

        this.bgArtIdNumber = 0;
        this.puffleOIdNumber = 0;
        this.cannonIdNumber = 0;
        this.obstacleIdNumber = 0;
    }

    loadStep() {
        if(this.phaseLoaded === true) {
            this.loadPhase++;
            this.loadLoopN = 0;
            this.loadLoopMaxN = LOAD_BATCH;
            this.phaseLoaded = false;
        }

        const phases = [this.loadSky, this.loadBgArt, this.loadCannons, this.loadObstacles, this.loadPuffleOs, this.loadDone];
        phases[this.loadPhase - 1]?.call(this);
    }

    loadSky() {
        const level = this.newLevel;
        const hud = this.hud;
        hud.child("menus").gotoAndStop("hide");
        hud.attach("popupfade", "popup", 200);
        this.skyN = level.sky;
        this.bg.gotoAndStop(this.skyN);
        hud.child("popup.waitscreen")?.gotoAndStop(this.skyN);
        this.startIconObj = new StartIcon(this, this.iconHolder, level.startIconX, level.startIconY);
        this.giantPuffleOObj = new GiantPuffleO(this, this.iconHolder, level.endIconX, level.endIconY);
        this.gameplayHolder.createEmpty("fallZoneHolder", 6);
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
            const [, , posY] = item;
            this.ceilingY = Math.min(this.ceilingY, posY);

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

    createObstacle(id, settingN, posX, posY, posR) {
        const BossType = BOSSES[settingN];
        if(BossType != null) {
            return new BossType(this, this.gameplayWorld, this.gameplayHolder, this.bossHolder, id, posX, posY, posR, settingN);
        }

        const Type = OBSTACLES[settingN];
        if(Type == null) {
            return null;
        }

        const obstacle = new Type(this, this.obstacleHolder, id, posX, posY, posR, settingN);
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
            this.ceilingZoneObj.movie.scaleY = -1;
        }
    }

    loadDone() {
        const level = this.newLevel;
        const hud = this.hud;
        const gameMenu = hud.attach("gameMenu", "gameMenu", 9);
        gameMenu.child("xbutton")?.gotoAndStop(this.skyN);
        gameMenu.child("puffleOprogress")?.gotoAndStop(1);
        gameMenu.vars.game = this;
        this.playerObj = new Player(this, this.gameplayWorld, this.gameplayHolder, this.blurHolder, level.startIconX, level.startIconY, this.playerColor, level.ground, this.skyN);
        this.startIconObj.hidden();
        this.gameLoaded = true;
        this.gamePaused = false;
        this.inCutscene = false;
        this.puffleOsFound = 0;
        hud.child("popup")?.gotoAndStop("fade");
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
}
