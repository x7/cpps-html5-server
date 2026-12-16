import bossRoutes from "../../../gamedata/games/pufflelaunch/bossRoutes.json";
import { Boss, getVolume } from "./pufflelaunchBoss.js";
import { findAngle, findDistance, motionX, motionY, rotatedX, rotatedY } from "./pufflelaunchPhysics.js";

const SWING_LOUD_DISTANCE = 500;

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

        const volume = getVolume(distance, SWING_LOUD_DISTANCE);
        if(volume != null) {
            this.game.playSfx(name + volume);
        }
    }
}
