import { attachMovie, gotoAndStop, removeMovieClip } from "./pufflelaunchMovie.js";
import { Debris } from "./pufflelaunchItems.js";
import { contactPoint, inBox, named, restart, show } from "./pufflelaunchClips.js";
import { findAngle, findDistance, motionX, motionY, random, rotatedX, rotatedY, spring } from "./pufflelaunchPhysics.js";

const MAGNET_PATH = [[-1900, 250], [-1800, 250], [-1600, 250], [-1200, 250], [-1000, 250], [-800, 250], [-400, 250], [-100, 200], [-100, 15], [490, 15], [912, 15], [1503, 48], [1823, 52], [2193, 30], [2528, 68], [2968, -47], [3448, 0], [3598, -378], [3397, -630], [3286, -853], [3428, -1086], [3325, -1301], [3511, -1545], [3316, -1893], [3735, -2151], [4237, -2150], [4703, -2146], [4750, -1000], [4750, 0], [4750, 1000]];
const ARM_INTRO_PATH = [[653, -1540], [-665, -1603], [-675.05, -1325]];
const ARM_PATH = [[130, -325], [460.05, -320], [760.05, -310], [985.05, -80], [1135.05, 200], [950.05, 430], [625.05, 505], [300, 500], [-10, 490], [-320, 490], [-635, 480], [-810, 230], [-680, -55], [-510, -280], [-210, -335]];

// rings of asteroids: first index, last index, radius, spin direction, start angles
const ORBITS = [
    { from: 0, to: 8, radius: 800, spin: 1, angles: [0, 45, 90, 135, 180, 225, 270, 315] },
    { from: 8, to: 16, radius: 500, spin: -1, angles: [23, 68, 113, 158, 203, 248, 293, 338] },
    { from: 16, to: 24, radius: 1000, spin: -1, angles: [0, 45, 90, 135, 180, 225, 270, 315] }
];

// boxes thrown up as stairs once the orbit boss falls: obstacle index, x, start y, ground y
const ORBIT_STAIRS = [[25, 480, -1650, -850], [26, 610, -2260, -1460], [27, 760, -2840, -2040], [28, 930, -3430, -2630], [29, 1110, -4000, -3200]];

// reach, half width, half height
const DRAGON_PARTS = [null, [136, 136, 103], [123, 123, 69], [188, 188, 139], [119, 119, 113]];

// dragon fire rounds by hp: frame, speed x, life, float
const FIRE_ROUNDS = [
    { above: 6, fly: [24, 10], shots: [[25, -5, 48, 0], [45, -5, 48, 0], [55, -5, 48, 0]] },
    { above: 4, fly: [25, 10], shots: [[25, -5, 48, 0.1], [45, -5, 18, 0.1], [55, -5, 48, 0.1]] },
    { above: 2, fly: [25, 11], shots: [[25, -5, 48, 0.2], [45, -5, 18, 0.2], [55, -5, 18, 0.2]] },
    { above: -Infinity, fly: [25, 12], shots: [[25, -7, null, 0.3], [35, -7, null, 0.3], [45, -7, null, 0.3], [50, -7, null, 0.3], [55, -7, null, 0.3]] }
];

const SFX_RANGES = [[200, 100], [300, 80], [400, 60], [500, 40], [600, 20]];
const SWING_RANGES = [[400, 100], [500, 100], [600, 80], [700, 60], [800, 40], [900, 20]];

const BOSS_ACHIEVEMENTS = { 1: "boss1", 3: "boss2", 6: "boss3" };

const UPDATES = {
    23: "updateRunner",
    24: "updateIntro",
    25: "updatePacer",
    26: "updateMagnet",
    27: "updateArm",
    28: "updateGravity",
    29: "updateOrbit",
    38: "updateDragon"
};

export class BossCrabby {
    constructor(game, gameplayWorld, gameplayHolder, bossHolder, idn, posX, posY, posR, settingN) {
        this.game = game;
        this.gameplayWorld = gameplayWorld;
        this.gameplayHolder = gameplayHolder;
        this.bossHolder = bossHolder;
        this.idNumber = idn;
        this.settingN = settingN;
        this.movie = attachMovie(bossHolder, "obstacle", "Obj" + idn, idn);
        this.movie._x = posX;
        this.movie._y = posY;
        gotoAndStop(this.movie, settingN);
        this.debrisN = 1;
        this.groundX = this.movie._x;
        this.groundY = this.movie._y;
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
            gotoAndStop(named(this.movie, "art"), "gameplay");
            this.setup(settingN);
        }
    }

    setup(settingN) {
        this.pathFollowing = false;
        if(settingN === 26) {
            this.pathFollowing = true;
            this.goingForward = true;
            this.pathWayArray = MAGNET_PATH;
            this.game.magnetism = true;
            this.game.magnet = this;
            this.game.magnetOffsetX = 0;
            this.game.magnetOffsetY = 120;
        }

        if(settingN === 27) {
            this.chase = false;
            this.chaseStartN = 0;
            this.phase = 1;
            this.pathFollowing = true;
            this.goingForward = true;
            this.pathWayArray = ARM_INTRO_PATH;
            this.movie._x = 2020;
            this.movie._y = -1740;
            this.motionRArm = 0;
            this.armAngle = 0;
            this.attacking = true;
            this.armRotationN = 0;
        }

        if(settingN === 28) {
            this.playerFellDuring = false;
            this.changingGravity = false;
            this.tooClose = false;
        }

        if(settingN === 29) {
            this.hp = 9;
            this.phase = 1;
            this.orbitR = ORBITS.flatMap((ring) => ring.angles);
        }

        if(settingN === 38) {
            this.phase = 1;
            this.dragonFlyX = 0;
        }
    }

    get player() {
        return this.game.playerObj;
    }

    get art() {
        return named(this.movie, "art.art");
    }

    get particleHolder() {
        return named(this.gameplayHolder, "particleHolder");
    }

    playerDistance(offsetX = 0, offsetY = 0) {
        return findDistance(this.movie._x + offsetX, this.movie._y + offsetY, this.player.movie._x, this.player.movie._y);
    }

    startIntro() {
        this.game.inCutscene = true;
        this.game.forceSlowMode = true;
    }

    endIntro() {
        this.alive = false;
        this.game.inCutscene = false;
        this.game.forceSlowMode = false;
        removeMovieClip(this.movie);
    }

    updateGameplay(speedMod) {
        this.speedMod = speedMod;
        if(this.alive === true) {
            this.tickEngine();
        }

        this[UPDATES[this.settingN]]?.();
        for(let idx = 0; idx < this.game.debrisArray.length; idx++) {
            this.game.debrisArray[idx].updateGameplay();
        }

        // TODO: the original passes the wrong array here, so a fallen boss eats one debris a frame
        if(this.alive === false && this.movie._y > this.game.fallZoneObj.movie._y + 100) {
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

    // shared bits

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

    // 27 and 29 share the same intro timing
    introTimeline(onDone) {
        const time = this.timeN;
        if(time === 1) {
            this.game.inCutscene = true;
            this.player.motionX = 0;
            this.player.movie._x = this.player.startX;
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

    // 23: runs off after one hit

    updateRunner() {
        const player = this.player;
        const giant = this.game.giantPuffleOObj;
        if(player.inCannon === false && this.alive === true && findDistance(player.movie._x, player.movie._y, giant.movie._x, giant.movie._y) < 50) {
            show(this.movie, "art.art", "lose");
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

    // 24: cutscene only, the clip calls endIntro

    updateIntro() {
        if(this.alive === true) {
            this.game.inCutscene = true;
        }
    }

    // 25: paces left and right

    updatePacer() {
        this.checkHit();
        this.fallIfDead();
        this.move();
        if(this.alive === true) {
            this.swapSides(500);
        }
    }

    // 26: drags puffle os along a path

    updateMagnet() {
        this.checkHit();
        this.fallIfDead();
        if(this.alive === true && this.pathFollowing === true) {
            this.followMagnetPath();
        }

        this.move();
    }

    // runs one past the end of the path, then ground is undefined and it just drifts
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

    setTarget(point) {
        this.groundX = point?.[0];
        this.groundY = point?.[1];
        this.targetSet = true;
    }

    checkTarget() {
        if(findDistance(this.movie._x, this.movie._y, this.groundX, this.groundY) < 100) {
            this.targetSet = false;
        }
    }

    // 27: swings an anvil arm around a loop

    updateArm() {
        this.timeN++;
        if(this.phase === 1) {
            this.introTimeline(() => this.startArmLoop());
        }

        this.checkHit();
        this.fallIfDead();
        if(this.alive === false) {
            this.attacking = false;
        }

        if(this.alive === true && this.pathFollowing === true) {
            this.followArmPath();
        }

        if(this.phase === 2 && this.alive === true) {
            this.chasePlayer();
        }

        this.move();
        this.swingArm();
        this.anvilHits();
    }

    startArmLoop() {
        this.phase = 2;
        this.pathTargetN = 0;
        this.groundX = this.pathWayArray[0][0];
        this.groundY = this.pathWayArray[0][1];
        this.pathWayArray = ARM_PATH;
        this.attacking = false;
    }

    followArmPath() {
        if(this.targetSet === true) {
            this.checkTarget();
            return;
        }

        const len = this.pathWayArray.length;
        this.pathTargetN = (this.pathTargetN + (this.goingForward === true ? 1 : -1) + len) % len;
        if(this.pathTargetN === this.attackEnd) {
            this.attacking = false;
        }

        this.setTarget(this.pathWayArray[this.pathTargetN]);
    }

    chasePlayer() {
        const distance = this.playerDistance();
        this.moveSpeed = 0.003;
        if(distance > 600) {
            this.moveSpeed = 0.006;
        }

        if(distance > 1000) {
            this.moveSpeed = 0.01;
        }

        if(distance > 1500) {
            this.moveSpeed = 0.02;
        }

        if(this.player.alive === false) {
            this.attacking = true;
            this.attackEnd = this.pathTargetN;
        }

        if(this.chase !== true) {
            return;
        }

        if(this.chaseStartN + 120 < this.timeN) {
            this.chase = false;
        }

        const len = this.pathWayArray.length;
        const next = this.pathWayArray[(this.pathTargetN + 1) % len];
        const last = this.pathWayArray[(this.pathTargetN - 1 + len) % len];
        const player = this.player.movie;
        this.goingForward = findDistance(next[0], next[1], player._x, player._y) < findDistance(last[0], last[1], player._x, player._y);
    }

    swingArm() {
        if(this.attacking === true) {
            this.motionRArm += this.motionX > 0 ? 4 : -4;
        }

        this.motionRArm += this.motionX / 10;
        this.armRotationN += Math.abs(this.motionRArm);
        if(this.armRotationN > 360) {
            this.armRotationN = 0;
            if(Math.abs(this.motionRArm) > 10) {
                this.swingSFX();
            }
        }

        if(this.armAngle !== 0 && this.attacking === false) {
            this.motionRArm -= this.armAngle / 10;
        }

        this.motionRArm *= 0.9;
        this.armAngle += this.motionRArm;
        if(this.armAngle > 360) {
            this.armAngle -= 360;
        }

        if(this.armAngle < -360) {
            this.armAngle += 360;
        }

        const arm = named(this.art, "arm");
        if(arm != null) {
            arm._rotation = this.armAngle + 90;
        }

        const armRotation = arm?._rotation;
        this.anvilXL = this.anvilX;
        this.anvilYL = this.anvilY;
        this.anvilX = rotatedX(200, 0, this.movie._x, this.movie._y, armRotation);
        this.anvilY = rotatedY(200, 0, this.movie._x, this.movie._y, armRotation);
    }

    anvilHits() {
        if(this.alive !== true || this.collidable !== true) {
            return;
        }

        const swing = findAngle(this.anvilXL, this.anvilYL, this.anvilX, this.anvilY);
        for(const balloon of this.game.sodaBalloonArray) {
            this.anvilBalloon(balloon, swing);
        }

        if(this.player.inCannon === false) {
            this.anvilPlayer(swing);
        }
    }

    anvilBalloon(balloon, swing) {
        if(findDistance(this.anvilX, this.anvilY, balloon.movie._x, balloon.movie._y) >= 120) {
            return;
        }

        const angle = findAngle(this.anvilX, this.anvilY, balloon.movie._x, balloon.movie._y);
        if(this.attacking === false && balloon.movie._y > this.anvilY - 50) {
            balloon.motionX = motionX(angle, 50);
            balloon.motionY = motionY(angle, 50);
            balloon.setElasticPull(0.001);
        }

        if(this.attacking === true) {
            balloon.motionX = motionX(angle, 50) + motionX(swing, 100);
            balloon.motionY = motionY(angle, 50) + motionY(swing, 100);
            balloon.setElasticPull(0.001);
        }
    }

    anvilPlayer(swing) {
        const player = this.player;
        if(findDistance(this.anvilX, this.anvilY, player.movie._x, player.movie._y) >= 120) {
            return;
        }

        const angle = findAngle(this.anvilX, this.anvilY, player.movie._x, player.movie._y);
        if(this.attacking === false && player.movie._y > this.anvilY - 50) {
            player.motionX = motionX(angle, 25);
            player.motionY = motionY(angle, 25);
            this.game.playSfx("anvil100");
        }

        if(this.attacking === true) {
            player.motionX = motionX(angle, 25) + motionX(swing, 50);
            player.motionY = motionY(angle, 25) + motionY(swing, 50);
            this.game.playSfx("anvil100");
        }
    }

    // 28: flips gravity under the player

    updateGravity() {
        const player = this.player;
        if(player.alive === false) {
            this.playerFellDuring = true;
        }

        this.keepDistance(player.movie._x);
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
        if(Math.abs(playerX - this.movie._x) >= 200) {
            return;
        }

        this.groundX += this.movie._x < playerX ? -400 : 400;
        this.tooClose = true;
    }

    watchFall(player) {
        const landing = player.movie._y + player.motionY * 16;
        const below = this.game.gravityInverted === false && landing > this.movie._y;
        const above = this.game.gravityInverted === true && landing < this.movie._y;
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

        this.bumpGravityBox(named(this.art, "art.box"));
        const angle = findAngle(player.movie._x, player.movie._y, this.movie._x + 120, this.movie._y);
        const pushX = motionX(angle, 20);
        const pushY = motionY(angle, 20);
        this.motionX = pushX;
        this.motionY = pushY;
        player.motionX = pushX * -0.9;
        player.motionY = pushY * -1.2;
        player.motionR = Math.abs(pushX) + Math.abs(pushY);
    }

    smashShatterBox(box) {
        if(box.breakN >= 4 || findDistance(this.movie._x, this.movie._y, box.movie._x, box.movie._y) >= 120) {
            return;
        }

        const angle = findAngle(box.movie._x, box.movie._y, this.movie._x, this.movie._y);
        this.motionX = motionX(angle, 20);
        this.motionY = motionY(angle, 20);
        box.shatter();
    }

    // 29: asteroids orbit around it

    updateOrbit() {
        this.timeN++;
        if(this.phase === 1) {
            this.groundX += 10;
            this.orbitIntro();
        }

        if(this.checkHit()) {
            this.scatterAsteroids(false);
            this.checkOrbitDefeat();
        }

        if(this.alive === true) {
            this.spinOrbits();
        }

        this.move();
        if(this.phase === 2 && this.alive === true) {
            this.swapSides(300);
        }
    }

    orbitIntro() {
        if(this.timeN === 1) {
            this.movie._x = this.groundX;
            this.movie._y = this.groundY;
        }

        this.introTimeline(() => {
            this.phase = 2;
            this.groundX = 250;
            this.groundY = -940;
            this.startX = this.groundX;
            this.startY = this.groundY;
        });
    }

    scatterAsteroids(shrink) {
        for(let idx = 0; idx < 24; idx++) {
            const rock = this.game.asteroidArray[idx];
            if(rock == null) {
                continue;
            }

            rock.motionX = motionX(this.orbitR[idx], 50);
            rock.motionY = motionY(this.orbitR[idx], 50);
            if(shrink) {
                rock.shrinking = true;
                rock.collidable = false;
            }
        }
    }

    checkOrbitDefeat() {
        if(this.hp >= 2) {
            return;
        }

        const spin = attachMovie(this.particleHolder, "bossspinout", "bossspinout", 2);
        spin._x = this.movie._x;
        spin._y = this.movie._y;

        const player = this.player;
        player.camTarget = spin;
        player.camTargetTimeN = 54;
        player.camLocked = false;
        this.scatterAsteroids(true);
        for(const [idx, posX, posY, groundY] of ORBIT_STAIRS) {
            const box = this.game.level1obstacleArray[idx];
            if(box == null) {
                continue;
            }

            box.movie._x = posX;
            box.movie._y = posY;
            box.groundX = posX;
            box.groundY = groundY;
        }

        player.motionX = 0;
        player.motionY = -27;
        this.destroy();
    }

    spinOrbits() {
        for(const ring of ORBITS) {
            for(let idx = ring.from; idx < ring.to; idx++) {
                this.orbitR[idx] = wrapOrbit(this.orbitR[idx] + ring.spin * 1.5 * this.speedMod, ring.spin);
                this.placeOrbiter(idx, ring.radius);
            }
        }
    }

    placeOrbiter(idx, radius) {
        const rock = this.game.asteroidArray[idx];
        if(rock == null) {
            return;
        }

        rock.groundX = this.movie._x + motionX(this.orbitR[idx], radius);
        rock.groundY = this.movie._y + motionY(this.orbitR[idx], radius);
    }

    // 38: crab riding the box dragon

    updateDragon() {
        if(this.phase === 1 && this.playerDistance() < 320 && this.player.movie._y > this.movie._y) {
            this.phase = 2;
            show(this.movie, "art.art", "cutscene");
        }

        if(this.phase === 2) {
            this.dragonCutscene();
        }

        if(this.phase === 3) {
            this.dragonFight();
        }

        if(this.phase === 4) {
            this.dragonDefeat();
        }

        this.move();
    }

    dragonCutscene() {
        this.timeN++;
        if(this.timeN === 1) {
            this.game.inCutscene = true;
            this.startIntro();
        }

        if(this.timeN === 48) {
            for(const cannon of [...this.game.level1cannonArray]) {
                cannon.destroy();
            }
        }

        if(this.timeN === 192) {
            this.game.inCutscene = false;
            this.game.forceSlowMode = false;
            this.phase = 3;
            this.timeN = 0;
            this.dragonFlyX = 6;
        }
    }

    dragonFight() {
        this.timeN++;
        this.breatheFire(FIRE_ROUNDS.find((round) => this.hp > round.above));
        const newest = this.game.fireboxNewest;
        if(newest?.alive === true) {
            this.player.startX = newest.movie._x + newest.motionX * 10;
            this.player.startY = newest.movie._y - 80;
        }

        const distance = this.playerDistance(33, -16);
        let zoom = Math.round(100 - distance / 10);
        if(zoom < 50) {
            zoom = 50;
            this.game.gameplayZoomMotion = 0;
        }

        this.game.gameplayZoomLevel = zoom;
        if(this.player.inCannon === false && this.alive === true && this.collidable === true && distance < 70) {
            restart(this.movie, "art.art.art.crab", "still", "hit");
            this.bumpDragon();
            this.dragonDamage();
        }

        this.groundX += this.dragonFlyX;
        if(this.player.inCannon !== false) {
            return;
        }

        for(let n = 1; n <= 4; n++) {
            this.dragonDetectPlayer(n);
        }
    }

    breatheFire(round) {
        const [flyTime, flySpeed] = round.fly;
        if(this.timeN === flyTime) {
            this.dragonFlyX = flySpeed;
        }

        if(this.timeN === 24 && round.above === 6) {
            restart(this.movie, "art.art.art.head", "still", "attackbegin");
        }

        for(const [time, speedX, life, floatX] of round.shots) {
            if(this.timeN !== time) {
                continue;
            }

            this.game.generateFireBox(this.movie._x - 80, this.movie._y + 160, speedX, random(12), life ?? random(10) + 8, floatX);
        }

        if(this.timeN === 55) {
            this.timeN = 26;
        }
    }

    dragonDefeat() {
        this.timeN++;
        const finale = named(this.particleHolder, "bossfinaldefeat");
        if(finale != null) {
            finale._x = 380 - this.gameplayHolder._x - this.gameplayWorld._x;
            finale._y = 240 - this.gameplayHolder._y - this.gameplayWorld._y;
        }

        if(this.timeN === 48) {
            this.game.gameplayZoomLevel = 100;
            this.game.restoreBoxDragon(this);
            gotoAndStop(this.movie, "hide");
        }
    }

    dragonDetectPlayer(n) {
        const art = this.art;
        const part = named(art, "c" + n);
        if(part == null || this.alive !== true) {
            return;
        }

        const centerX = this.movie._x + art._x + part._x;
        const centerY = this.movie._y + art._y + part._y;
        const [reach, halfWidth, halfHeight] = DRAGON_PARTS[n];
        const player = this.player;
        const distance = findDistance(centerX, centerY, player.movie._x, player.movie._y);
        const point = contactPoint(player.contactPoints(), (x, y) => distance < reach && inBox(x, y, centerX, centerY, halfWidth, halfHeight));
        if(point == null) {
            return;
        }

        const pushY = Math.sign(motionY(findAngle(point.x, point.y, centerX, centerY), 20)) * 20;
        this.pushX = 20;
        player.motionY = pushY * -1;
        player.motionX = this.pushX * -1;
        player.motionR = Math.abs(pushY);
    }

    // knockbacks

    bumpDragon() {
        const player = this.player;
        const angle = findAngle(player.movie._x, player.movie._y, this.movie._x, this.movie._y);
        this.pushX = motionX(angle, 40);
        this.pushY = motionY(angle, 20);
        if(this.pushX < 0) {
            this.pushX *= -0.5;
        }

        this.pushX += 10;
        this.knockPlayer(-0.6);
    }

    bumpPuffle() {
        const player = this.player;
        const angle = findAngle(player.movie._x, player.movie._y, this.movie._x, this.movie._y);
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
        this.motionX += spring(this.movie._x, this.groundX, pull);
        this.motionY += spring(this.movie._y, this.groundY, pull);
    }

    updatePosition() {
        this.motionX *= 1 - 0.1 * this.speedMod;
        this.motionY *= 1 - 0.1 * this.speedMod;
        this.movie._x += this.motionX * this.speedMod;
        this.movie._y += this.motionY * this.speedMod;
    }

    // damage

    hitPlayerFx(scale) {
        const biff = attachMovie(this.particleHolder, "biff", "biff", 1);
        biff._x = this.player.movie._x + this.pushX * scale;
        biff._y = this.player.movie._y + this.pushY * scale;
        this.dropDebris(0, 0);
    }

    dragonDamage() {
        if(this.hp <= 0) {
            return;
        }

        this.hp--;
        this.hitPlayerFx(3);
        if(this.hp === 0) {
            this.dragonDown();
            this.countDefeat();
        }
    }

    dragonDown() {
        const game = this.game;
        const player = this.player;
        const giant = game.giantPuffleOObj;
        this.alive = false;
        this.phase = 4;
        this.timeN = 0;
        this.dragonFlyX = 0;
        show(this.movie, "art.art.art.head", "attackend");
        show(this.movie, "art.art.art.crab", "hide");
        player.motionX = 0;
        player.motionY = -27;
        giant.movie._x = this.movie._x;
        giant.movie._y = this.movie._y + 1000;
        giant.startX = this.movie._x + 1500;
        giant.startY = this.movie._y;
        this.groundX = this.movie._x;
        this.groundY = this.movie._y;

        const finale = attachMovie(this.particleHolder, "bossfinaldefeat", "bossfinaldefeat", 2);
        finale._x = this.movie._x + 33;
        finale._y = this.movie._y - 16;
        player.startX = this.movie._x;
        player.startY = this.movie._y - 200;
        game.playMusic("win");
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
        show(this.movie, "art.art", "still");
        if(this.settingN === 27) {
            this.chase = true;
            this.chaseStartN = this.timeN;
            this.attacking = true;
            this.attackEnd = this.pathTargetN;
        }
    }

    finish() {
        const giant = this.game.giantPuffleOObj;
        this.alive = false;
        show(this.movie, "art.art", "finish");
        giant.movie._x = this.movie._x;
        giant.movie._y = this.movie._y;
        giant.startX = this.startX;
        giant.startY = this.startY;
        if(this.settingN === 27) {
            giant.hasBox = true;
        }
    }

    toggleAttack() {
        this.attacking = !this.attacking;
    }

    dropDebris(offsetX, offsetY) {
        for(let idx = 0; idx < 5; idx++) {
            this.debrisN++;
            const debris = new Debris(this.game, this.particleHolder, this.debrisN, this.movie._x + offsetX, this.movie._y + offsetY, random(5) + 1, this.motionX + (random(41) - 20), this.motionY - 40);
            this.game.debrisArray.push(debris);
        }
    }

    // sounds get quieter with distance

    playSFX(name) {
        const volume = rangeVolume(SFX_RANGES, this.playerDistance());
        if(volume != null) {
            this.game.playSfx(name + volume);
        }
    }

    swingSFX() {
        const distance = this.playerDistance();
        let name = "swing";
        if(distance >= 400) {
            name = this.player.movie._x > this.movie._x ? "swingL" : "swingR";
        }

        const volume = rangeVolume(SWING_RANGES, distance);
        if(volume != null) {
            this.game.playSfx(name + volume);
        }
    }

    invertGravity(value) {
        if(this.playerFellDuring === false) {
            this.game.gravityInverted = value;
        }

        this.changingGravity = false;
    }

    bumpGravityBox(box) {
        gotoAndStop(box, "bump");
        show(box, "art.art", this.game.gravityInverted ? "down" : "up");
    }

    setBoxArrow() {
        show(this.movie, "art.art.art.box.art", this.game.gravityInverted ? "up" : "down");
    }

    destroy() {
        removeMovieClip(this.movie);
    }
}

function wrapOrbit(angle, spin) {
    if(spin > 0 && angle >= 360) {
        return angle - 360;
    }

    if(spin < 0 && angle <= 0) {
        return angle + 360;
    }

    return angle;
}

function rangeVolume(ranges, distance) {
    const match = ranges.find(([limit]) => distance < limit);

    return match?.[1];
}
