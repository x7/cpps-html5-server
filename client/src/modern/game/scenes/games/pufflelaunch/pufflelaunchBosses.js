import bossRoutes from "../../../gamedata/games/pufflelaunch/bossRoutes.json";
import { restart, findAngle, findDistance, motionX, motionY, random, spring } from "./pufflelaunchHelper.js";
import { Debris } from "./pufflelaunchItems.js";

const BOSS_ACHIEVEMENTS = { 1: "boss1", 3: "boss2", 6: "boss3" };

export class Boss {
    constructor(game, gameplayWorld, gameplayHolder, bossHolder, id, posX, posY, posR, settingN) {
        this.game = game;
        this.gameplayWorld = gameplayWorld;
        this.gameplayHolder = gameplayHolder;
        this.bossHolder = bossHolder;
        this.idNumber = id;
        this.settingN = settingN;
        this.movie = bossHolder.attach("obstacle", "Obj" + id, id);
        this.movie.x = posX;
        this.movie.y = posY;
        this.movie.gotoAndStop(settingN);
        this.debrisN = 1;
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;
        this.startX = this.groundX;
        this.startY = this.groundY;
        this.motionX = 0;
        this.motionY = 0;
        this.movie.vars.master = this;
        this.alive = true;
        this.hp = 8;
        this.moveSpeed = 0.003;
        this.collidable = true;
        this.leaving = false;
        this.pathTargetN = -1;
        this.targetSet = false;
        this.timeN = 0;
        this.countdown = 0;
        this.engineLoopN = 35;
        this.engineLoopDefault = this.engineLoopN;
        if(game.gameMode === "standardGameplay") {
            this.movie.child("art").gotoAndStop("gameplay");
            this.setup();
        }
    }

    setup() {
        this.pathFollowing = false;
    }

    get player() {
        return this.game.playerObj;
    }

    get art() {
        return this.movie.child("art.art");
    }

    get particleHolder() {
        return this.gameplayHolder?.child("particleHolder");
    }

    playerDistance(offsetX = 0, offsetY = 0) {
        return findDistance(this.movie.x + offsetX, this.movie.y + offsetY, this.player.movie.x, this.player.movie.y);
    }

    startIntro() {
        this.game.inCutscene = true;
        this.game.forceSlowMode = true;
    }

    endIntro() {
        this.alive = false;
        this.game.inCutscene = false;
        this.game.forceSlowMode = false;
        this.movie.remove();
    }

    updateGameplay(speedMod) {
        this.speedMod = speedMod;
        if(this.alive === true) {
            this.tickEngine();
        }

        this.update();
        for(const debris of this.game.debrisArray) {
            debris.updateGameplay();
        }

        // TODO: the original passes the wrong array here, so a fallen boss eats one debris a frame
        if(this.alive === false && this.movie.y > this.game.fallZoneObj.movie.y + 100) {
            this.game.removeObject(this, this.game.debrisArray);
        }
    }

    tickEngine() {
        if(this.engineLoopN > 0) {
            this.engineLoopN--;
            return;
        }

        this.engineLoopN = this.engineLoopDefault;
        this.playSFX("vroom");
    }

    checkHit() {
        if(this.player.inCannon !== false || this.alive !== true || this.collidable !== true) {
            return false;
        }

        if(this.playerDistance() >= 50) {
            return false;
        }

        restart(this.movie, "art.art", 1, "hit");
        this.bumpPuffle();
        this.takeDamage();

        return true;
    }

    fallIfDead() {
        if(this.alive !== false) {
            return;
        }

        this.collidable = false;
        this.motionY += 0.4;
    }

    swapSides(range) {
        if(this.countdown > 0) {
            this.countdown--;
            return;
        }

        this.countdown = 40;
        this.groundX = this.groundX > this.startX ? this.startX - range : this.startX + range;
    }

    move() {
        this.pullTowardsTarget();
        this.updatePosition();
    }

    setTarget(point) {
        this.groundX = point?.x;
        this.groundY = point?.y;
        this.targetSet = true;
    }

    checkTarget() {
        if(findDistance(this.movie.x, this.movie.y, this.groundX, this.groundY) < 100) {
            this.targetSet = false;
        }
    }

    introTimeline(onDone) {
        const time = this.timeN;
        if(time === 1) {
            this.game.inCutscene = true;
            this.player.motionX = 0;
            this.player.movie.x = this.player.startX;
        }

        if(time === 72) {
            this.startIntro();
            this.game.playMusic("none");
        }

        if(time === 96) {
            this.game.playMusic("boss");
        }

        if(time === 240) {
            this.game.inCutscene = false;
            this.game.forceSlowMode = false;
        }

        if(time === 336) {
            onDone();
        }
    }

    bumpPuffle() {
        const player = this.player;
        const angle = findAngle(player.movie.x, player.movie.y, this.movie.x, this.movie.y);
        this.pushX = motionX(angle, 20);
        this.pushY = motionY(angle, 20);
        this.motionX = this.pushX * 1.5;
        this.motionY = this.pushY * 1.5;
        this.knockPlayer(-0.2);
    }

    knockPlayer(scaleX) {
        const player = this.player;
        player.motionX = this.pushX * scaleX;
        player.motionY = this.pushY * -1;
        player.motionR = Math.abs(this.pushX) + Math.abs(this.pushY);
        if(player.motionY >= 0) {
            player.motionY = (Math.abs(this.pushY) + Math.abs(this.pushX)) * -0.5;
        }

        this.collidable = false;
    }

    pullTowardsTarget() {
        if(this.alive !== true || this.leaving === true) {
            return;
        }

        const pull = this.moveSpeed * this.speedMod;
        this.motionX += spring(this.movie.x, this.groundX, pull);
        this.motionY += spring(this.movie.y, this.groundY, pull);
    }

    updatePosition() {
        this.motionX *= 1 - 0.1 * this.speedMod;
        this.motionY *= 1 - 0.1 * this.speedMod;
        this.movie.x += this.motionX * this.speedMod;
        this.movie.y += this.motionY * this.speedMod;
    }

    hitPlayerFx(scale) {
        const biff = this.particleHolder?.attach("biff", "biff", 1);
        biff.x = this.player.movie.x + this.pushX * scale;
        biff.y = this.player.movie.y + this.pushY * scale;
        this.dropDebris(0, 0);
    }

    takeDamage() {
        if(this.hp <= 0) {
            return;
        }

        this.hp--;
        this.hitPlayerFx(6);
        if(this.hp === 0) {
            this.alive = false;
            const art = this.art;
            if(art != null) {
                art.vars.goingDown = true;
            }

            this.countDefeat();
        }
    }

    countDefeat() {
        const game = this.game;
        const flag = "b" + this.settingN + "Defeat";
        if(game[flag] !== false) {
            return;
        }

        game[flag] = true;
        game.bossDefeatsN++;
        const achievement = BOSS_ACHIEVEMENTS[game.bossDefeatsN];
        if(achievement != null) {
            game.achievementUnlocked(achievement);
        }

        if(game.turboMode === true) {
            game.achievementUnlocked("turbo2");
        }
    }

    recover() {
        if(this.hp <= 0) {
            this.finish();
            return;
        }

        this.collidable = true;
        this.movie.child("art.art")?.gotoAndStop("still");
    }

    finish() {
        const giant = this.game.giantPuffleOObj;
        this.alive = false;
        this.movie.child("art.art")?.gotoAndStop("finish");
        giant.movie.x = this.movie.x;
        giant.movie.y = this.movie.y;
        giant.startX = this.startX;
        giant.startY = this.startY;
    }

    dropDebris(offsetX, offsetY) {
        for(let piece = 0; piece < 5; piece++) {
            this.debrisN++;
            const debris = new Debris(this.game, this.particleHolder, this.debrisN, this.movie.x + offsetX, this.movie.y + offsetY, random(5) + 1, this.motionX + (random(41) - 20), this.motionY - 40);
            this.game.debrisArray.push(debris);
        }
    }

    playSFX(name) {
        const volume = getVolume(this.playerDistance(), 200);
        if(volume != null) {
            this.game.playSfx(name + volume);
        }
    }

    destroy() {
        this.movie.remove();
    }
}

export function getVolume(distance, loudDistance) {
    const steps = Math.max(0, Math.floor((distance - loudDistance) / 100) + 1);
    const volume = 100 - steps * 20;

    return volume > 0 ? volume : null;
}

export class GravityBoss extends Boss {
    setup() {
        super.setup();
        this.playerFellDuring = false;
        this.changingGravity = false;
        this.tooClose = false;
    }

    update() {
        const player = this.player;
        if(player.alive === false) {
            this.playerFellDuring = true;
        }

        this.keepDistance(player.movie.x);
        if(this.tooClose === false && this.collidable === true && this.changingGravity === false) {
            this.watchFall(player);
        }

        if(player.inCannon === false && this.alive === true && this.collidable === true) {
            this.gravityContact(player);
        }

        this.fallIfDead();
        this.move();
    }

    keepDistance(playerX) {
        this.tooClose = false;
        this.groundX = playerX - 260;
        if(Math.abs(playerX - this.movie.x) >= 200) {
            return;
        }

        this.groundX += this.movie.x < playerX ? -400 : 400;
        this.tooClose = true;
    }

    watchFall(player) {
        const landing = player.movie.y + player.motionY * 16;
        const below = this.game.gravityInverted === false && landing > this.movie.y;
        const above = this.game.gravityInverted === true && landing < this.movie.y;
        if(!below && !above) {
            return;
        }

        restart(this.movie, "art.art", 1, "invert");
        this.playerFellDuring = false;
        this.changingGravity = true;
    }

    gravityContact(player) {
        for(const box of this.game.shatterBoxArray) {
            this.smashShatterBox(box);
        }

        if(this.checkHit()) {
            this.changingGravity = false;
        }

        if(this.playerDistance(0, 120) >= 43) {
            return;
        }

        this.bumpGravityBox(this.art?.child("art.box"));
        const angle = findAngle(player.movie.x, player.movie.y, this.movie.x + 120, this.movie.y);
        const pushX = motionX(angle, 20);
        const pushY = motionY(angle, 20);
        this.motionX = pushX;
        this.motionY = pushY;
        player.motionX = pushX * -0.9;
        player.motionY = pushY * -1.2;
        player.motionR = Math.abs(pushX) + Math.abs(pushY);
    }

    smashShatterBox(box) {
        if(box.breakN >= 4 || findDistance(this.movie.x, this.movie.y, box.movie.x, box.movie.y) >= 120) {
            return;
        }

        const angle = findAngle(box.movie.x, box.movie.y, this.movie.x, this.movie.y);
        this.motionX = motionX(angle, 20);
        this.motionY = motionY(angle, 20);
        box.shatter();
    }

    invertGravity(value) {
        if(this.playerFellDuring === false) {
            this.game.gravityInverted = value;
        }

        this.changingGravity = false;
    }

    bumpGravityBox(box) {
        box.gotoAndStop("bump");
        box.child("art.art")?.gotoAndStop(this.game.gravityInverted ? "down" : "up");
    }

    setBoxArrow() {
        this.movie.child("art.art.art.box.art")?.gotoAndStop(this.game.gravityInverted ? "up" : "down");
    }
}

export class RunnerBoss extends Boss {
    update() {
        const player = this.player;
        const giant = this.game.giantPuffleOObj;
        if(player.inCannon === false && this.alive === true && findDistance(player.movie.x, player.movie.y, giant.movie.x, giant.movie.y) < 50) {
            this.movie.child("art.art")?.gotoAndStop("lose");
        }

        if(player.inCannon === false && this.alive === true && this.collidable === true && this.playerDistance() < 50) {
            this.leaving = true;
            this.checkHit();
        }

        this.fallIfDead();
        if(this.leaving === true && this.alive === true) {
            this.motionY -= 0.2;
            this.motionX -= 0.2;
        }

        if(this.leaving === false) {
            this.pullTowardsTarget();
        }

        this.updatePosition();
        if(this.alive === true && this.leaving === false) {
            this.swapSides(100);
        }
    }
}

export class IntroBoss extends Boss {
    update() {
        if(this.alive === true) {
            this.game.inCutscene = true;
        }
    }
}

export class PacerBoss extends Boss {
    update() {
        this.checkHit();
        this.fallIfDead();
        this.move();
        if(this.alive === true) {
            this.swapSides(500);
        }
    }
}

export class MagnetBoss extends Boss {
    setup() {
        super.setup();
        this.pathFollowing = true;
        this.goingForward = true;
        this.pathWayArray = bossRoutes.magnet;
        this.game.magnetism = true;
        this.game.magnet = this;
        this.game.magnetOffsetX = 0;
        this.game.magnetOffsetY = 120;
    }

    update() {
        this.checkHit();
        this.fallIfDead();
        if(this.alive === true && this.pathFollowing === true) {
            this.followMagnetPath();
        }

        this.move();
    }

    followMagnetPath() {
        if(this.targetSet === true) {
            this.checkTarget();
            return;
        }

        if(this.pathTargetN >= this.pathWayArray.length) {
            this.pathFollowing = false;
            return;
        }

        this.pathTargetN++;
        this.setTarget(this.pathWayArray[this.pathTargetN]);
    }
}
