import bossRoutes from "../../../gamedata/games/pufflelaunch/bossRoutes.json";
import { Boss, getVolume } from "./pufflelaunchBosses.js";
import { findAngle, findDistance, motionX, motionY, rotatedX, rotatedY, random, contactPoint, inBox, restart } from "./pufflelaunchHelper.js";

export class ArmBoss extends Boss {
    setup() {
        super.setup();
        this.chase = false;
        this.chaseStartN = 0;
        this.phase = 1;
        this.pathFollowing = true;
        this.goingForward = true;
        this.pathWayArray = bossRoutes.armIntro;
        this.movie.x = 2020;
        this.movie.y = -1740;
        this.motionRArm = 0;
        this.armAngle = 0;
        this.attacking = true;
        this.armRotationN = 0;
    }

    update() {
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
        this.groundX = this.pathWayArray[0].x;
        this.groundY = this.pathWayArray[0].y;
        this.pathWayArray = bossRoutes.arm;
        this.attacking = false;
    }

    followArmPath() {
        if(this.targetSet === true) {
            this.checkTarget();
            return;
        }

        const length = this.pathWayArray.length;
        this.pathTargetN = (this.pathTargetN + (this.goingForward === true ? 1 : -1) + length) % length;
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

        const length = this.pathWayArray.length;
        const next = this.pathWayArray[(this.pathTargetN + 1) % length];
        const last = this.pathWayArray[(this.pathTargetN - 1 + length) % length];
        const player = this.player.movie;
        this.goingForward = findDistance(next.x, next.y, player.x, player.y) < findDistance(last.x, last.y, player.x, player.y);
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

        const arm = this.art.child("arm");
        if(arm != null) {
            arm.angle = this.armAngle + 90;
        }

        const armRotation = arm?.angle;
        this.anvilXL = this.anvilX;
        this.anvilYL = this.anvilY;
        this.anvilX = rotatedX(200, 0, this.movie.x, this.movie.y, armRotation);
        this.anvilY = rotatedY(200, 0, this.movie.x, this.movie.y, armRotation);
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
        if(findDistance(this.anvilX, this.anvilY, balloon.movie.x, balloon.movie.y) >= 120) {
            return;
        }

        const angle = findAngle(this.anvilX, this.anvilY, balloon.movie.x, balloon.movie.y);
        if(this.attacking === false && balloon.movie.y > this.anvilY - 50) {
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
        if(findDistance(this.anvilX, this.anvilY, player.movie.x, player.movie.y) >= 120) {
            return;
        }

        const angle = findAngle(this.anvilX, this.anvilY, player.movie.x, player.movie.y);
        if(this.attacking === false && player.movie.y > this.anvilY - 50) {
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

    recover() {
        super.recover();
        if(this.hp > 0) {
            this.chase = true;
            this.chaseStartN = this.timeN;
            this.attacking = true;
            this.attackEnd = this.pathTargetN;
        }
    }

    finish() {
        super.finish();
        this.game.giantPuffleOObj.hasBox = true;
    }

    toggleAttack() {
        this.attacking = !this.attacking;
    }

    swingSFX() {
        const distance = this.playerDistance();
        let name = "swing";
        if(distance >= 400) {
            name = this.player.movie.x > this.movie.x ? "swingL" : "swingR";
        }

        const volume = getVolume(distance, 500);
        if(volume != null) {
            this.game.playSfx(name + volume);
        }
    }
}

export class DragonBoss extends Boss {
    setup() {
        super.setup();
        this.phase = 1;
        this.dragonFlyX = 0;
    }

    update() {
        if(this.phase === 1 && this.playerDistance() < 320 && this.player.movie.y > this.movie.y) {
            this.phase = 2;
            this.movie.child("art.art")?.gotoAndStop("cutscene");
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
        this.breatheFire(bossRoutes.fireRounds.find((round) => this.hp > round.healthAbove));
        const newest = this.game.fireboxNewest;
        if(newest?.alive === true) {
            this.player.startX = newest.movie.x + newest.motionX * 10;
            this.player.startY = newest.movie.y - 80;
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

        for(const part of bossRoutes.dragonWeakSpots) {
            this.dragonDetectPlayer(part);
        }
    }

    breatheFire(round) {
        if(this.timeN === round.flyAt) {
            this.dragonFlyX = round.flySpeed;
        }

        if(this.timeN === 24 && round.startsAttack) {
            restart(this.movie, "art.art.art.head", "still", "attackbegin");
        }

        const shot = round.shots.find(({ time }) => time === this.timeN);
        if(shot != null) {
            this.game.generateFireBox(this.movie.x - 80, this.movie.y + 160, round.fireSpeed, random(12), shot.life ?? random(10) + 8, round.driftLeft);
        }

        if(this.timeN === 55) {
            this.timeN = 26;
        }
    }

    dragonDefeat() {
        this.timeN++;
        const finale = this.particleHolder?.child("bossfinaldefeat");
        if(finale != null) {
            finale.x = 380 - this.gameplayHolder.x - this.gameplayWorld.x;
            finale.y = 240 - this.gameplayHolder.y - this.gameplayWorld.y;
        }

        if(this.timeN === 48) {
            this.game.gameplayZoomLevel = 100;
            this.game.restoreBoxDragon(this);
            this.movie?.gotoAndStop("hide");
        }
    }

    dragonDetectPlayer(part) {
        const art = this.art;
        const area = art?.child(part.area);
        if(area == null || this.alive !== true) {
            return;
        }

        const centerX = this.movie.x + art.x + area.x;
        const centerY = this.movie.y + art.y + area.y;
        const player = this.player;
        const distance = findDistance(centerX, centerY, player.movie.x, player.movie.y);
        const point = contactPoint(player.contactPoints(), (x, y) => distance < part.halfWidth && inBox(x, y, centerX, centerY, part.halfWidth, part.halfHeight));
        if(point == null) {
            return;
        }

        const pushY = Math.sign(motionY(findAngle(point.x, point.y, centerX, centerY), 20)) * 20;
        this.pushX = 20;
        player.motionY = pushY * -1;
        player.motionX = this.pushX * -1;
        player.motionR = Math.abs(pushY);
    }

    bumpDragon() {
        const player = this.player;
        const angle = findAngle(player.movie.x, player.movie.y, this.movie.x, this.movie.y);
        this.pushX = motionX(angle, 40);
        this.pushY = motionY(angle, 20);
        if(this.pushX < 0) {
            this.pushX *= -0.5;
        }

        this.pushX += 10;
        this.knockPlayer(-0.6);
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
        this.movie.child("art.art.art.head")?.gotoAndStop("attackend");
        this.movie.child("art.art.art.crab")?.gotoAndStop("hide");
        player.motionX = 0;
        player.motionY = -27;
        giant.movie.x = this.movie.x;
        giant.movie.y = this.movie.y + 1000;
        giant.startX = this.movie.x + 1500;
        giant.startY = this.movie.y;
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;

        const finale = this.particleHolder?.attach("bossfinaldefeat", "bossfinaldefeat", 2);
        finale.x = this.movie.x + 33;
        finale.y = this.movie.y - 16;
        player.startX = this.movie.x;
        player.startY = this.movie.y - 200;
        game.playMusic("win");
    }
}

function createOrbits() {
    return bossRoutes.asteroidRings.flatMap(({ radius, spin, firstAngle }) => Array.from({ length: 8 }, (_, position) => ({
        radius: radius,
        spin: spin,
        angle: firstAngle + position * 360 / 8
    })));
}

export class OrbitBoss extends Boss {
    setup() {
        super.setup();
        this.hp = 9;
        this.phase = 1;
        this.orbits = createOrbits();
    }

    update() {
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
            this.movie.x = this.groundX;
            this.movie.y = this.groundY;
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
        const rocks = this.game.asteroidArray.slice(0, this.orbits.length);
        rocks.forEach((rock, position) => {
            const { angle } = this.orbits[position];
            rock.motionX = motionX(angle, 50);
            rock.motionY = motionY(angle, 50);
            if(shrink) {
                rock.shrinking = true;
                rock.collidable = false;
            }
        });
    }

    checkOrbitDefeat() {
        if(this.hp >= 2) {
            return;
        }

        const spin = this.particleHolder?.attach("bossspinout", "bossspinout", 2);
        spin.x = this.movie.x;
        spin.y = this.movie.y;

        const player = this.player;
        player.camTarget = spin;
        player.camTargetTimeN = 54;
        player.camLocked = false;
        this.scatterAsteroids(true);
        this.dropStairs();
        player.motionX = 0;
        player.motionY = -27;
        this.destroy();
    }

    dropStairs() {
        for(const stair of bossRoutes.stairs) {
            const box = this.game.level1obstacleArray[stair.box];
            if(box == null) {
                continue;
            }

            box.movie.x = stair.x;
            box.movie.y = stair.y;
            box.groundX = stair.x;
            box.groundY = stair.y + 800;
        }
    }

    spinOrbits() {
        this.orbits.forEach((orbit, position) => {
            orbit.angle = wrapOrbit(orbit.angle + orbit.spin * 1.5 * this.speedMod, orbit.spin);
            const rock = this.game.asteroidArray[position];
            if(rock != null) {
                rock.groundX = this.movie.x + motionX(orbit.angle, orbit.radius);
                rock.groundY = this.movie.y + motionY(orbit.angle, orbit.radius);
            }
        });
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
