import { Boss } from "./pufflelaunchBoss.js";
import { restart } from "./pufflelaunchClips.js";
import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchPhysics.js";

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
