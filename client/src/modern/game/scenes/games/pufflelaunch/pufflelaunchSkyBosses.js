import bossRoutes from "../../../gamedata/games/pufflelaunch/bossRoutes.json";
import { Boss } from "./pufflelaunchBoss.js";
import { findDistance } from "./pufflelaunchPhysics.js";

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
