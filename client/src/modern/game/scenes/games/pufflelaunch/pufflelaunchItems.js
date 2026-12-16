import { distanceTo, restart } from "./pufflelaunchClips.js";
import { findAngle, isNumber, motionX, motionY, random, spring } from "./pufflelaunchPhysics.js";

const FULL_SCREEN_ART = 51;
const STAGE_WIDTH = 760;
const STAGE_HEIGHT = 480;

export class WorldItem {
    constructor(game, holder, exportName, id, posX, posY, settingN) {
        this.game = game;
        this.gameplayWorld = game.gameplayWorld;
        this.gameplayHolder = game.gameplayHolder;
        this.idNumber = id;
        this.settingN = settingN;
        this.movie = holder.attach(exportName, "Obj" + id, id);
        this.movie.x = posX;
        this.movie.y = posY;
    }

    measure(extraX = 0, extraY = 0) {
        this.movie.gotoAndStop(this.settingN);
        this.sizeX = this.movie.width + extraX;
        this.sizeY = this.movie.height + extraY;
        this.movie.gotoAndStop("hide");
        this.hidden = true;
    }

    isOnScreen() {
        const left = -this.gameplayHolder.x - this.gameplayWorld.x;
        const top = -this.gameplayHolder.y - this.gameplayWorld.y;
        const movie = this.movie;
        if(movie.x + this.sizeX <= left || movie.x - this.sizeX >= left + STAGE_WIDTH) {
            return false;
        }

        return movie.y + this.sizeY > top && movie.y - this.sizeY < top + STAGE_HEIGHT;
    }

    updateVisibility(visible, showFrame = this.settingN) {
        if(visible) {
            this.showArt(showFrame);
            return;
        }

        if(this.hidden === false) {
            this.movie.gotoAndStop("hide");
            this.hidden = true;
            this.onHide();
        }
    }

    showArt(showFrame) {
        if(this.hidden !== true || showFrame == null) {
            return;
        }

        this.movie.gotoAndStop(showFrame);
        this.hidden = false;
        this.onShow();
    }

    onShow() {
    }

    onHide() {
    }

    get player() {
        return this.game.playerObj;
    }

    distanceToPlayer() {
        return distanceTo(this.movie, this.player.getPosX(), this.player.getPosY());
    }

    pullToGround(strength, speedMod, slack = 1) {
        this.motionX += spring(this.movie.x, this.groundX, strength * speedMod, slack);
        this.motionY += spring(this.movie.y, this.groundY, strength * speedMod, slack);
    }

    drift(friction, speedMod) {
        this.motionX *= 1 - friction * speedMod;
        this.motionY *= 1 - friction * speedMod;
        this.movie.x += this.motionX * speedMod;
        this.movie.y += this.motionY * speedMod;
    }

    bouncePlayer(angle, strength, scaleX, scaleY) {
        const pushX = motionX(angle, strength);
        const pushY = motionY(angle, strength);
        const player = this.player;
        player.motionX = pushX * scaleX;
        player.motionY = pushY * scaleY;
        player.motionR = Math.abs(pushX) + Math.abs(pushY);

        return { x: pushX, y: pushY };
    }

    destroy() {
        this.movie?.remove();
    }
}

export class PuffleOItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, puffleOHolder, id, posX, posY, settingN) {
        super(game, puffleOHolder, "puffleO", id, posX, posY, settingN);
        this.groundX = posX;
        this.groundY = posY;
        this.collected = false;
        this.motionX = 0;
        this.motionY = 0;
        this.movie.vars.master = this;
        this.measure();
        this.donePoofing = false;
    }

    artFrame() {
        if(this.collected === false) {
            return "still";
        }

        if(this.donePoofing === true) {
            return "done";
        }

        return null;
    }

    updateGameplay() {
        const frame = this.artFrame();
        if(frame != null) {
            this.updateVisibility(this.isOnScreen(), frame);
        }

        if(this.collected === false && this.distanceToPlayer() < 40) {
            this.game.collectPuffleO();
            this.movie.gotoAndStop("collected");
            this.collected = true;
        }

        if(this.collected === false && this.game.magnetism === true && this.game.magnet.alive === true) {
            this.pullToMagnet(this.game.magnet);
        }
    }

    pullToMagnet(magnet) {
        const targetX = magnet.movie.x + this.game.magnetOffsetX;
        const targetY = magnet.movie.y + this.game.magnetOffsetY;
        const distance = distanceTo(this.movie, targetX, targetY);
        if(distance < 300) {
            const angle = findAngle(this.movie.x, this.movie.y, targetX, targetY);
            this.motionX += motionX(angle, (300 - distance) / 100);
            this.motionY += motionY(angle, (300 - distance) / 100);
        }

        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.movie.x += this.motionX;
        this.movie.y += this.motionY;
        if(distance >= 40) {
            return;
        }

        this.movie.gotoAndStop("collected");
        this.collected = true;
        if(magnet.collidable === true) {
            restart(magnet.movie, "art.art", 1, "laugh");
        }
    }

    resetPosition() {
        this.movie.x = this.groundX;
        this.movie.y = this.groundY;
        this.donePoofing = true;
    }
}

export class BgArtItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, bgArtHolder, id, posX, posY, settingN) {
        super(game, bgArtHolder, "bgArt", id, posX, posY, settingN);
        this.measure();
        if(settingN === FULL_SCREEN_ART) {
            this.sizeX = 100000;
            this.sizeY = 100000;
        }
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
    }
}

export class StartIcon {
    constructor(game, iconHolder, posX, posY) {
        this.game = game;
        this.movie = iconHolder.attach("iconstart", "iconstart", 1);
        this.movie.x = isNumber(posX) ? posX : 0;
        this.movie.y = isNumber(posY) ? posY : 0;
    }

    hidden() {
        this.movie.visible = false;
    }
}

export class GiantPuffleO {
    constructor(game, iconHolder, posX, posY) {
        this.game = game;
        this.movie = iconHolder.attach("giantPuffleO", "giantPuffleO", 2);
        this.movie.x = isNumber(posX) ? posX : 0;
        this.movie.y = isNumber(posY) ? posY : 0;
        this.startX = posX;
        this.startY = posY;
        this.motionX = 0;
        this.motionY = 0;
        this.moveSpeed = 0.01;
        this.hasBox = false;
    }

    updateGameplay() {
        const player = this.game.playerObj;
        if(player.inCannon === false && distanceTo(this.movie, player.getPosX(), player.getPosY()) < 50) {
            this.reach(player);
        }

        this.motionX += spring(this.movie.x, this.startX, this.moveSpeed);
        this.motionY += spring(this.movie.y, this.startY, this.moveSpeed);
        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.movie.x += this.motionX;
        this.movie.y += this.motionY;
    }

    reach(player) {
        this.game.forceSlowMode = false;
        this.game.exitSloMo();
        this.movie?.gotoAndStop(this.hasBox === true ? "completebox" : "complete");
        this.movie.vars.game = this.game;
        this.game.gamePaused = true;
        player.movie.visible = false;
    }

    destroy() {
        this.movie?.remove();
    }
}

export class FallZone {
    constructor(game, posY, sky, depth) {
        this.game = game;
        this.skyN = sky;
        this.movie = game.gameplayHolder.child("fallZoneHolder").attach("fallZone", "fallZone", depth);
        this.movie.y = isNumber(posY) ? posY : 0;
        this.movie.gotoAndStop(game.gameMode);
        this.movie.child("art")?.gotoAndStop(this.skyN);
    }

    updateGameplay() {
        const holder = this.game.gameplayHolder.child("fallZoneHolder");
        if(holder != null) {
            holder.x = this.game.gameplayHolder.x * -1;
        }
    }

    hidden() {
        this.movie.visible = false;
    }

    destroy() {
        this.movie?.remove();
    }
}

export class Debris {
    constructor(game, particleHolder, id, posX, posY, settingN, startX, startY) {
        this.game = game;
        this.idNumber = id;
        this.settingN = settingN;
        this.movie = particleHolder?.attach("debris", "Obj" + id, id);
        this.movie.x = posX;
        this.movie.y = posY;
        this.movie?.gotoAndStop(settingN);
        this.motionX = startX * random(15) / 10;
        this.motionY = startY * random(15) / 10;
        this.motionR = Math.abs(this.motionX) + Math.abs(this.motionY);
    }

    updateGameplay() {
        this.motionY += 1;
        this.motionX *= 0.98;
        this.motionY *= 0.98;
        this.motionR *= 0.98;
        this.movie.x += this.motionX;
        this.movie.y += this.motionY;
        this.movie.angle += this.motionR;
        if(this.movie.y > this.game.fallZoneObj.movie.y) {
            this.game.removeObject(this, this.game.debrisArray);
        }
    }
}
