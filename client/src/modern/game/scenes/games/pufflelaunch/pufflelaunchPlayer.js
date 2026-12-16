import { frameOffset, TAP_FRAMES } from "./pufflelaunchCannon.js";
import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchPhysics.js";
import { LEFT, RIGHT, SPACE } from "../../../../../shared/game/scenes/games/keys.js";

const BLUR_MAX = 20;

function createKey() {
    return { up: true, down: false, press: false };
}

function readKey(key, isDown) {
    if(!isDown) {
        key.up = true;
        key.down = false;
        key.press = false;

        return false;
    }

    const pressed = key.up === true;
    if(pressed) {
        key.press = true;
    }

    key.up = false;
    key.down = true;

    return pressed;
}

export class Player {
    constructor(game, gameplayWorld, gameplayHolder, blurHolder, posX, posY, playerColor, ground, skyN) {
        this.game = game;
        this.gameplayWorld = gameplayWorld;
        this.gameplayHolder = gameplayHolder;
        this.gameplayHolder.x = 0;
        this.gameplayHolder.y = 0;
        this.blurHolder = blurHolder;
        this.playerColor = playerColor;
        this.spaceKey = createKey();
        this.leftKey = createKey();
        this.rightKey = createKey();
        this.inCannon = false;
        this.blurN = 2;
        this.blurMax = BLUR_MAX;
        this.blurCharged = false;
        this.skipNextBlur = true;
        this.alive = true;
        this.pushX = 0;
        this.pushY = 0;
        this.motionX = 0;
        this.motionY = 0;
        this.motionR = 0;
        this.movie = gameplayHolder.attach("player", "player", 9);
        this.startX = posX;
        this.startY = posY;
        this.movie.x = this.startX;
        this.movie.y = this.startY;
        this.halfPosX = this.startX;
        this.halfPosY = this.startY;
        this.movie.gotoAndStop(this.playerColor);
        this.ground = ground;
        this.skyN = skyN;
        this.camLocked = true;
        this.camMotionX = 0;
        this.camMotionY = 0;
        this.camChasePull = 20;
        this.camChaseFriction = 0.7;
        this.camTarget = this.movie;
        this.camTargetTimeN = 0;
        this.taps = new Array(TAP_FRAMES).fill(false);
    }

    getPosX() {
        return this.movie.x;
    }

    getPosY() {
        return this.movie.y;
    }

    contactPoints() {
        return [
            { x: this.movie.x, y: this.movie.y },
            { x: this.halfPosX, y: this.halfPosY },
            { x: this.onethirdPosX, y: this.onethirdPosY }
        ];
    }

    fire(speedMod) {
        if(this.isIn.noFire === true) {
            return;
        }

        this.inCannon = false;
        const angle = this.isIn.movie.angle;
        const shotX = motionX(angle, 50);
        const shotY = motionY(angle, 50);
        this.motionX = shotX * 0.8;
        this.motionY = shotY * 0.8;
        this.motionR = Math.abs(shotX) + Math.abs(shotY);
        this.movie.x += shotX;
        this.movie.y += shotY;
        this.skipNextBlur = true;
        this.blurCharged = true;
        this.isIn.shoot();
    }

    resetYar() {
        this.movie.x = this.startX;
        this.movie.y = this.startY;
        this.movie.angle = 0;
        this.motionX = 0;
        this.motionY = 0;
        this.motionR = 0;
        this.gameplayHolder.x = 0;
        this.gameplayHolder.y = 0;
        this.inCannon = false;
        this.movie.visible = true;
        this.alive = true;
        this.skipNextBlur = true;
        this.blurCharged = false;
        this.camLocked = true;
    }

    readKeys() {
        this.taps.pop();
        this.taps.unshift(false);
        readKey(this.spaceKey, this.game.isDown(SPACE));
        if(readKey(this.leftKey, this.game.isDown(LEFT))) {
            this.taps[0] = true;
        }

        if(readKey(this.rightKey, this.game.isDown(RIGHT))) {
            this.taps[0] = true;
        }
    }

    updateGameplay(speedMod) {
        this.readKeys();
        if(this.inCannon === false) {
            this.fly(speedMod);
        }

        if(this.inCannon === true && this.spaceKey.press && this.game.inCutscene === false) {
            this.fire(speedMod);
        }

        const stepX = this.motionX * speedMod;
        const stepY = this.motionY * speedMod;
        this.halfPosX = this.movie.x + stepX / 2;
        this.halfPosY = this.movie.y + stepY / 2;
        this.onethirdPosX = this.movie.x + stepX / 2 + stepX / 3;
        this.onethirdPosY = this.movie.y + stepY / 2 + stepY / 3;
        this.movie.angle += this.motionR * speedMod;
        this.movie.x += stepX;
        this.movie.y += stepY;
        this.updateCamera();
        this.dropBlur();
        this.spaceKey.press = false;
        this.rightKey.press = false;
        this.leftKey.press = false;
    }

    fly(speedMod) {
        if(Math.abs(this.motionX) < 5 && Math.abs(this.motionY) < 5) {
            this.blurCharged = false;
        }

        if(this.game.gravityInverted === false) {
            this.motionY += speedMod;
        }

        if(this.game.gravityInverted === true) {
            this.motionY -= speedMod;
        }

        this.motionX *= 1 - 0.02 * speedMod;
        this.motionY *= 1 - 0.02 * speedMod;
        this.motionR *= 1 - 0.02 * speedMod;
        this.steer(this.leftKey, -1, speedMod);
        this.steer(this.rightKey, 1, speedMod);
        this.checkFall();
    }

    steer(key, side, speedMod) {
        if(!key.down || this.game.inCutscene !== false) {
            return;
        }

        if(key.press && this.taps.includes(true)) {
            this.motionX += side * 0.9 / speedMod;
        }

        this.motionX += side * 0.8 / speedMod;
        this.movie.scaleX = side;
        this.motionR += 0.4;
    }

    checkFall() {
        if(this.alive !== true) {
            return;
        }

        if(this.game.gravityInverted === false) {
            if(this.movie.y > this.ground) {
                this.fallout("down");
            }

            return;
        }

        if(this.movie.y >= this.game.ceilingY) {
            return;
        }

        if(this.game.skyN === 3) {
            this.fallout("up");
            return;
        }

        this.game.gravityInverted = false;
    }

    updateCamera() {
        let holderX = this.gameplayHolder.x;
        let holderY = this.gameplayHolder.y;
        if(this.camTargetTimeN > 0) {
            this.camTargetTimeN--;
            if(this.camTargetTimeN === 0) {
                this.camTarget = this.movie;
                this.camLocked = false;
                this.camChasePull = 20;
                this.camChaseFriction = 0.7;
            }
        }

        holderY += frameOffset(this.camTarget.y + holderY + this.gameplayWorld.y, 200, 280);
        holderX += frameOffset(this.camTarget.x + holderX + this.gameplayWorld.x, 300, 460);
        if(this.camLocked === true) {
            this.lockCamera(holderX, holderY);
            return;
        }

        this.chaseCamera(holderX, holderY);
    }

    lockCamera(holderX, holderY) {
        if(this.alive !== true) {
            return;
        }

        this.gameplayHolder.x = holderX;
        this.gameplayHolder.y = holderY;
        this.camMotionX = 0;
        this.camMotionY = 0;
    }

    chaseCamera(holderX, holderY) {
        const holder = this.gameplayHolder;
        let distance = findDistance(holder.x, holder.y, holderX, holderY);
        if(distance > 10) {
            const angle = findAngle(holder.x, holder.y, holderX, holderY);
            this.camMotionX += motionX(angle, distance * 2 / this.camChasePull);
            this.camMotionY += motionY(angle, distance * 2 / this.camChasePull);
        }

        this.camMotionX *= this.camChaseFriction;
        this.camMotionY *= this.camChaseFriction;
        holder.x += this.camMotionX;
        holder.y += this.camMotionY;
        if(this.camChasePull > 2) {
            this.camChasePull -= 0.375;
        }

        if(this.camChaseFriction > 0.4) {
            this.camChaseFriction -= 0.00625;
        }

        distance = findDistance(holder.x, holder.y, holderX, holderY);
        if(distance <= 10) {
            this.camLocked = true;
        }
    }

    dropBlur() {
        if(this.blurCharged !== true) {
            return;
        }

        let previous = this.blurN;
        if(this.blurN >= this.blurMax) {
            this.blurN = 1;
            previous = this.blurMax - 1;
        }

        if(this.inCannon !== false) {
            return;
        }

        this.blurN++;
        const blur = this.blurHolder.attach("blur", "blur" + this.blurN, this.blurN);
        blur.x = this.movie.x;
        blur.y = this.movie.y;
        blur.child("art")?.gotoAndStop(this.playerColor);

        const last = this.blurHolder.child("blur" + previous);
        blur.angle = findAngle(blur.x, blur.y, last?.x, last?.y);
        blur.scaleX *= findDistance(blur.x, blur.y, last?.x, last?.y) / 6;
        if(this.skipNextBlur === true) {
            this.skipNextBlur = false;
            blur.visible = false;
            blur.x = this.movie.x;
            blur.y = this.movie.y;
        }
    }

    fallout(direction) {
        this.alive = false;
        this.game.forceSlowMode = false;
        this.game.gravityInverted = false;
        this.motionX = 0;
        this.motionY = 0;
        this.movie.visible = false;

        const splash = this.gameplayHolder.child("particleHolder").attach("splash", "splash", 1);
        splash.vars.player = this;
        splash.x = this.movie.x;
        splash.y = this.movie.y;
        if(direction === "up") {
            splash.scaleY = -1;
        }

        splash.gotoAndStop(this.skyN);
    }

    destroy() {
        this.movie?.remove();
    }
}
