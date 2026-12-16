import { restart } from "./pufflelaunchClips.js";
import { GameplayObstacle } from "./pufflelaunchObstacles.js";
import { findAngle, findDistance, motionX, motionY, rotatePoint, spring } from "./pufflelaunchPhysics.js";
import { DOWN, LEFT, RIGHT } from "../../../../../shared/game/scenes/games/keys.js";

export class SlingShot extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.inCannon = false;
        // cannon isn't there yet so this is NaN in the original too
        this.groundX = NaN;
        this.groundY = NaN;
        this.pullX = 0;
        this.pullY = 0;
        this.pullingX = false;
        this.pullingY = false;
        this.noFire = true;
        this.measure();
    }

    get cannon() {
        return this.movie.child("art.cannon");
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        const cannon = this.cannon;
        if(cannon == null) {
            this.motionX *= 0.8;
            this.motionY *= 0.8;

            return;
        }

        if(this.loose() && this.inCannon === false) {
            this.catchPlayer(cannon);
        }

        this.readPull(cannon);
        this.motionX += spring(cannon.x, 0, 0.5, 4);
        this.motionY += spring(cannon.y, 0, 0.5, 4);
        this.motionX += this.applyPull("X");
        this.motionY += this.applyPull("Y");
        this.motionX *= 0.8;
        this.motionY *= 0.8;
        cannon.x = Math.max(-98, Math.min(98, cannon.x + this.motionX));
        cannon.y = Math.min(166, cannon.y + this.motionY);
        this.stretchRope("ropeL", cannon);
        this.stretchRope("ropeR", cannon);
        if(this.inCannon === true) {
            this.holdPlayer(cannon);
        }
    }

    catchPlayer(cannon) {
        const player = this.player;
        const cannonX = this.movie.x + cannon.x;
        const cannonY = this.movie.y + cannon.y;
        if(findDistance(cannonX, cannonY, player.getPosX(), player.getPosY()) >= 40) {
            return;
        }

        player.inCannon = true;
        this.inCannon = true;
        this.motionX += player.motionX;
        this.motionY += player.motionY;
        if(this.motionY < -10) {
            this.motionY = -10;
        }

        player.motionX = 0;
        player.motionY = 0;
        player.movie.x = cannonX;
        player.movie.y = cannonY;
        this.art.gotoAndStop("still");
        cannon.child("window.puffle")?.gotoAndStop(this.game.playerColor);
        player.isIn = this;
    }

    readPull(cannon) {
        this.pullingX = false;
        this.pullingY = false;
        if(this.inCannon !== true) {
            return;
        }

        if(this.game.isDown(DOWN)) {
            this.pullY = this.pullOrStop(cannon.y < 166, this.pullY, 3, "motionY");
            this.pullingY = true;
        }

        if(this.game.isDown(LEFT)) {
            this.pullX = this.pullOrStop(cannon.x > -98, this.pullX, -2, "motionX");
            this.pullingX = true;
        }

        if(this.game.isDown(RIGHT)) {
            this.pullX = this.pullOrStop(cannon.x < 98, this.pullX, 2, "motionX");
            this.pullingX = true;
        }
    }

    pullOrStop(canPull, pull, step, motionName) {
        if(canPull) {
            return pull + step;
        }

        this[motionName] = 0;

        return pull;
    }

    applyPull(axis) {
        if(this["pulling" + axis] !== true) {
            this["pull" + axis] = 0;
            return 0;
        }

        this["pull" + axis] *= 0.98;

        return this["pull" + axis];
    }

    stretchRope(name, cannon) {
        const rope = this.art.child(name);
        if(rope == null) {
            return;
        }

        rope.angle = findAngle(rope.x, rope.y, cannon.x, cannon.y - 15);
        rope.scaleX = findDistance(rope.x, rope.y, cannon.x, cannon.y - 15) / 100;
    }

    holdPlayer(cannon) {
        const player = this.player;
        player.movie.x = this.movie.x + cannon.x;
        player.movie.y = this.movie.y + cannon.y;
        if(this.motionY >= -20 || cannon.y >= -4) {
            return;
        }

        this.inCannon = false;
        player.inCannon = false;
        cannon.child("window.puffle")?.gotoAndStop("none");
        player.motionX = this.motionX / 5;
        player.motionY = this.motionY;
        player.movie.x += this.motionX;
        player.movie.y += this.motionY;
        player.motionR = Math.abs(this.motionX) + Math.abs(this.motionY);
        player.skipNextBlur = true;
        player.blurCharged = true;
    }
}

export class PortalBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor(0.35);
        this.portalLinked = false;
        this.linkedPortal = this;
        this.waitN = 0;
        this.linkArtN = 1;
        this.measure();
        this.animating = false;
        this.movie.vars.master = this;
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen() || this.animating === true);
        if(this.portalLinked === false) {
            this.linkPortal();
        }

        if(this.ready() && this.loose() && this.distanceToPlayer() < 50) {
            this.touch();
        }

        this.springBack(speedMod, 0.2);
        this.movie.child("art.art.idart")?.gotoAndStop(this.linkArtN);
    }

    // every second portal in the array pairs with the one before it
    linkPortal() {
        const portals = this.game.portalArray;
        const index = portals.indexOf(this);
        const other = portals[index - 1];
        if(index < 1 || other.portalLinked !== false) {
            return;
        }

        this.linkedPortal = other;
        other.linkedPortal = this;
        other.portalLinked = true;
        this.portalLinked = true;
        this.game.linkedPortalN++;
        if(this.game.linkedPortalN > 20) {
            this.game.linkedPortalN = 1;
        }

        this.linkArtN = this.game.linkedPortalN;
        other.linkArtN = this.linkArtN;
    }

    touch() {
        const player = this.player;
        let angle = findAngle(player.movie.x - player.motionX, player.movie.y - player.motionY, this.movie.x, this.movie.y);
        if(angle >= 180) {
            angle -= 360;
        }

        let facing = this.movie.angle;
        if(facing < -180) {
            facing += 360;
        }

        facing += 90;
        if(facing >= 180) {
            facing -= 360;
        }

        let diff = Math.abs(angle - facing);
        if(diff > 60 && Math.sign(angle || 1) !== Math.sign(facing || 1)) {
            angle += Math.sign(facing || 1) * 360;
            diff = Math.abs(angle - facing);
        }

        if(diff <= 60) {
            this.teleport();
            return;
        }

        const push = this.bouncePlayer(this.angleFrom({ x: player.getPosX(), y: player.getPosY() }), 20, -0.9, -1.2);
        this.motionX += push.x;
        this.motionY += push.y;
        restart(this.movie, "art", "still", "bump");
        this.waitN += 3;
    }

    teleport() {
        const player = this.player;
        const other = this.linkedPortal;
        restart(this.movie, "art", "still", "bumpin");
        this.motionY += player.motionY;
        other.animating = true;
        other.movie.gotoAndStop(this.settingN);
        restart(other.movie, "art", "still", "bumpout");
        other.waitN += 6;

        const distance = findDistance(this.movie.x, this.movie.y, player.movie.x, player.movie.y);
        const angle = findAngle(this.movie.x, this.movie.y, player.movie.x, player.movie.y) - this.movie.angle + other.movie.angle;
        player.movie.x = other.movie.x + motionX(angle, distance);
        player.movie.y = other.movie.y + motionY(angle, distance);
        player.blurCharged = true;
        player.skipNextBlur = true;

        const turned = rotatePoint(player.motionX, player.motionY, other.movie.angle - this.movie.angle - 180);
        player.motionX = turned.x;
        player.motionY = turned.y * 1.3;
        if(player.motionY > 60 && this.game.gravityInverted === false) {
            player.motionY = 60;
        }

        if(player.motionY < -60 && this.game.gravityInverted === true) {
            player.motionY = -60;
        }

        player.motionR += Math.abs(player.motionY) + Math.abs(player.motionX);
        player.camLocked = false;
        player.camChasePull = 20;
        player.camChaseFriction = 0.7;
    }
}
