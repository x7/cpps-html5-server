import { createEmptyMovieClip, gotoAndStop } from "./pufflelaunchMovie.js";
import { attach, distanceTo, named, remove, restart, show } from "./pufflelaunchClips.js";
import { findAngle, findDistance, motionX, motionY, random, isNumber, spring } from "./pufflelaunchPhysics.js";

const SPACE = 32;
const LEFT = 37;
const RIGHT = 39;
const STAGE_WIDTH = 760;
const STAGE_HEIGHT = 480;
const TAP_FRAMES = 6;
const BLUR_MAX = 20;

// cannons that swing between fixed angles
const ROTATING = {
    2: { holds: [-90, 0], current: 2 },
    3: { holds: [-90, -180], current: 2 },
    4: { holds: [90, 0], current: 2 },
    5: { holds: [90, 180], current: 2 },
    6: { holds: [-90, 0, 90, 180], current: 3 },
    7: { holds: [-180, -90, 0], current: 3 },
    8: { holds: [0, 90, 180], current: 1 },
    9: { holds: [90, 180, 270], current: 1 },
    10: { holds: [-90, 0, 90], current: 1 }
};

// cannons that slide 240px and back
const SLIDING = {
    12: { axis: "_x", offset: 240, loop: false },
    13: { axis: "_y", offset: 240, loop: false },
    17: { axis: "_x", offset: -240, loop: false },
    18: { axis: "_y", offset: -240, loop: false },
    19: { axis: "_x", offset: -240, loop: true },
    20: { axis: "_y", offset: -240, loop: true },
    21: { axis: "_x", offset: 240, loop: true },
    22: { axis: "_y", offset: 240, loop: true }
};

// base

export class WorldItem {
    constructor(game, holder, exportName, idn, posX, posY, settingN) {
        this.game = game;
        this.gameplayWorld = game.gameplayWorld;
        this.gameplayHolder = game.gameplayHolder;
        this.idNumber = idn;
        this.settingN = settingN;
        this.movie = attach(holder, exportName, "Obj" + idn, idn);
        this.movie._x = posX;
        this.movie._y = posY;
    }

    measure(extraX = 0, extraY = 0) {
        gotoAndStop(this.movie, this.settingN);
        this.sizeX = this.movie._width + extraX;
        this.sizeY = this.movie._height + extraY;
        gotoAndStop(this.movie, "hide");
        this.hidden = true;
    }

    isOnScreen() {
        const left = -this.gameplayHolder._x - this.gameplayWorld._x;
        const top = -this.gameplayHolder._y - this.gameplayWorld._y;
        const movie = this.movie;
        if(movie._x + this.sizeX <= left || movie._x - this.sizeX >= left + STAGE_WIDTH) {
            return false;
        }

        return movie._y + this.sizeY > top && movie._y - this.sizeY < top + STAGE_HEIGHT;
    }

    updateVisibility(visible, showFrame = this.settingN) {
        if(visible) {
            this.showArt(showFrame);
            return;
        }

        if(this.hidden === false) {
            gotoAndStop(this.movie, "hide");
            this.hidden = true;
            this.onHide();
        }
    }

    showArt(showFrame) {
        if(this.hidden !== true || showFrame == null) {
            return;
        }

        gotoAndStop(this.movie, showFrame);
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

    // spring back to groundX/groundY
    pullToGround(strength, speedMod, slack = 1) {
        this.motionX += spring(this.movie._x, this.groundX, strength * speedMod, slack);
        this.motionY += spring(this.movie._y, this.groundY, strength * speedMod, slack);
    }

    drift(friction, speedMod) {
        this.motionX *= 1 - friction * speedMod;
        this.motionY *= 1 - friction * speedMod;
        this.movie._x += this.motionX * speedMod;
        this.movie._y += this.motionY * speedMod;
    }

    // bounce the player off, angle points from the player to this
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
        remove(this.movie);
    }
}

// player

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
        this.gameplayHolder._x = 0;
        this.gameplayHolder._y = 0;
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
        this.movie = attach(gameplayHolder, "player", "player", 9);
        this.startX = posX;
        this.startY = posY;
        this.movie._x = this.startX;
        this.movie._y = this.startY;
        this.halfPosX = this.startX;
        this.halfPosY = this.startY;
        gotoAndStop(this.movie, this.playerColor);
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
        return this.movie._x;
    }

    getPosY() {
        return this.movie._y;
    }

    // where it is, then the in-between points of the last step
    contactPoints() {
        return [
            { x: this.movie._x, y: this.movie._y },
            { x: this.halfPosX, y: this.halfPosY },
            { x: this.onethirdPosX, y: this.onethirdPosY }
        ];
    }

    fire(speedMod) {
        if(this.isIn.noFire === true) {
            return;
        }

        this.inCannon = false;
        const angle = this.isIn.movie._rotation;
        const shotX = motionX(angle, 50);
        const shotY = motionY(angle, 50);
        this.motionX = shotX * 0.8;
        this.motionY = shotY * 0.8;
        this.motionR = Math.abs(shotX) + Math.abs(shotY);
        this.movie._x += shotX;
        this.movie._y += shotY;
        this.skipNextBlur = true;
        this.blurCharged = true;
        this.isIn.shoot();
    }

    resetYar() {
        this.movie._x = this.startX;
        this.movie._y = this.startY;
        this.movie._rotation = 0;
        this.motionX = 0;
        this.motionY = 0;
        this.motionR = 0;
        this.gameplayHolder._x = 0;
        this.gameplayHolder._y = 0;
        this.inCannon = false;
        this.movie._visible = true;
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
        this.halfPosX = this.movie._x + stepX / 2;
        this.halfPosY = this.movie._y + stepY / 2;
        this.onethirdPosX = this.movie._x + stepX / 2 + stepX / 3;
        this.onethirdPosY = this.movie._y + stepY / 2 + stepY / 3;
        this.movie._rotation += this.motionR * speedMod;
        this.movie._x += stepX;
        this.movie._y += stepY;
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
        this.movie._xscale = side * 100;
        this.motionR += 0.4;
    }

    checkFall() {
        if(this.alive !== true) {
            return;
        }

        if(this.game.gravityInverted === false) {
            if(this.movie._y > this.ground) {
                this.fallout("down");
            }

            return;
        }

        if(this.movie._y >= this.game.ceilingY) {
            return;
        }

        if(this.game.skyN === 3) {
            this.fallout("up");
            return;
        }

        this.game.gravityInverted = false;
    }

    updateCamera() {
        let holderX = this.gameplayHolder._x;
        let holderY = this.gameplayHolder._y;
        if(this.camTargetTimeN > 0) {
            this.camTargetTimeN--;
            if(this.camTargetTimeN === 0) {
                this.camTarget = this.movie;
                this.camLocked = false;
                this.camChasePull = 20;
                this.camChaseFriction = 0.7;
            }
        }

        holderY += frameOffset(this.camTarget._y + holderY + this.gameplayWorld._y, 200, 280);
        holderX += frameOffset(this.camTarget._x + holderX + this.gameplayWorld._x, 300, 460);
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

        this.gameplayHolder._x = holderX;
        this.gameplayHolder._y = holderY;
        this.camMotionX = 0;
        this.camMotionY = 0;
    }

    chaseCamera(holderX, holderY) {
        const holder = this.gameplayHolder;
        let distance = findDistance(holder._x, holder._y, holderX, holderY);
        if(distance > 10) {
            const angle = findAngle(holder._x, holder._y, holderX, holderY);
            this.camMotionX += motionX(angle, distance * 2 / this.camChasePull);
            this.camMotionY += motionY(angle, distance * 2 / this.camChasePull);
        }

        this.camMotionX *= this.camChaseFriction;
        this.camMotionY *= this.camChaseFriction;
        holder._x += this.camMotionX;
        holder._y += this.camMotionY;
        if(this.camChasePull > 2) {
            this.camChasePull -= 0.375;
        }

        if(this.camChaseFriction > 0.4) {
            this.camChaseFriction -= 0.00625;
        }

        distance = findDistance(holder._x, holder._y, holderX, holderY);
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
        const blur = attach(this.blurHolder, "blur", "blur" + this.blurN, this.blurN);
        blur._x = this.movie._x;
        blur._y = this.movie._y;
        show(blur, "art", this.playerColor);

        const last = named(this.blurHolder, "blur" + previous);
        blur._rotation = findAngle(blur._x, blur._y, last?._x, last?._y);
        blur._xscale *= findDistance(blur._x, blur._y, last?._x, last?._y) / 6;
        if(this.skipNextBlur === true) {
            this.skipNextBlur = false;
            blur._visible = false;
            blur._x = this.movie._x;
            blur._y = this.movie._y;
        }
    }

    fallout(direction) {
        this.alive = false;
        this.game.forceSlowMode = false;
        this.game.gravityInverted = false;
        this.motionX = 0;
        this.motionY = 0;
        this.movie._visible = false;

        const splash = attach(named(this.gameplayHolder, "particleHolder"), "splash", "splash", 1);
        splash.vars.player = this;
        splash._x = this.movie._x;
        splash._y = this.movie._y;
        if(direction === "up") {
            splash._yscale = -100;
        }

        gotoAndStop(splash, this.skyN);
    }

    destroy() {
        remove(this.movie);
    }
}

function frameOffset(position, low, high) {
    if(position > high) {
        return high - position;
    }

    if(position < low) {
        return low - position;
    }

    return 0;
}

// cannons

export class CannonItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, cannonHolder, idn, posX, posY, posR, settingN) {
        super(game, cannonHolder, "cannon", idn, posX, posY, settingN);
        this.cannonHolder = cannonHolder;
        this.inCannon = false;
        this.movie._rotation = posR;
        this.rotClockwise = true;
        this.cannonballMotionX = 0;
        this.cannonballMotionY = 0;
        this.measure();
        this.cannonballHolder = createEmptyMovieClip(cannonHolder, "cannonballHolder", 1000);
        this.puffleON = 0;
        this.setupRotating(ROTATING[settingN]);
        this.setupSliding(SLIDING[settingN], posX, posY);
        if(settingN === 14 || settingN === 15) {
            this.motionR = 0;
            this.sizeY = this.sizeX;
        }
    }

    setupRotating(setup) {
        if(setup == null) {
            return;
        }

        this.wait = 0;
        this.waitDefault = 10;
        this.holds = setup.holds;
        this.holdsTotal = setup.holds.length;
        this.currentHold = setup.current;
        this.rot = this.hold(this.currentHold);
        this.movie._rotation = this.rot;
    }

    setupSliding(setup, posX, posY) {
        if(setup == null) {
            return;
        }

        const ground = setup.axis === "_x" ? posX : posY;
        this.slide = setup;
        this.wait = 0;
        this.waitDefault = 0;
        this.holds = [ground, ground + setup.offset];
        this.holdsTotal = 2;
        this.currentHold = 1;
    }

    hold(n) {
        return this.holds[n - 1];
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        const loaded = this.inCannon === true;
        if(!loaded) {
            this.detectPuffle();
        }

        if(this.slide != null) {
            this.updateSlide(loaded);
            return;
        }

        if(!loaded && this.settingN !== 15) {
            return;
        }

        this.updateLoaded(speedMod, loaded);
    }

    updateLoaded(speedMod, loaded) {
        const settingN = this.settingN;
        if(settingN === 1) {
            this.player.fire(speedMod);
            return;
        }

        if(this.holds != null) {
            this.updateSwing(speedMod);
            return;
        }

        if(settingN === 14) {
            this.movie._rotation += 8;
            return;
        }

        if(settingN === 15) {
            this.updateSteering(loaded);
            return;
        }

        if(settingN === 16) {
            this.player.startX = this.movie._x;
            this.player.startY = this.movie._y - 60;
            show(this.movie, "art.flaggy", "show");
            this.player.fire(speedMod);

            return;
        }

        if(settingN === 23) {
            show(this.movie, "art.art.charge", "charge");
        }
    }

    updateSwing(speedMod) {
        if(this.wait > 0) {
            this.wait--;
            return;
        }

        const target = this.hold(this.currentHold);
        if(this.rot === target) {
            this.wait = this.waitDefault;
            this.nextHold();

            return;
        }

        if(this.rot < target) {
            this.rot = Math.min(this.rot + 10 * speedMod, target);
        }

        if(this.rot > target) {
            this.rot = Math.max(this.rot - 10 * speedMod, target);
        }

        this.movie._rotation = this.rot;
    }

    nextHold() {
        if(this.rotClockwise === true && this.currentHold < this.holdsTotal) {
            this.currentHold++;
            return;
        }

        if(this.rotClockwise === false && this.currentHold > 1) {
            this.currentHold--;
            return;
        }

        if(this.holdsTotal === 3) {
            this.rotClockwise = !this.rotClockwise;
            this.currentHold += this.rotClockwise ? 1 : -1;

            return;
        }

        if(this.holdsTotal === 4) {
            this.rot *= -1;
        }

        this.currentHold = 1;
    }

    updateSlide(loaded) {
        const axis = this.slide.axis;
        if(loaded) {
            if(this.stepSlide()) {
                this.player.movie[axis] = this.movie[axis];
            }

            return;
        }

        if(this.slide.loop || this.movie[axis] !== this.hold(1)) {
            this.stepSlide();
        }
    }

    stepSlide() {
        const axis = this.slide.axis;
        const target = this.hold(this.currentHold);
        const position = this.movie[axis];
        if(position === target) {
            this.currentHold = this.currentHold < this.holdsTotal ? this.currentHold + 1 : 1;
            return false;
        }

        if(position < target) {
            this.movie[axis] = Math.min(position + 10, target);
        }

        if(position > target) {
            this.movie[axis] = Math.max(position - 10, target);
        }

        return true;
    }

    updateSteering(loaded) {
        let steering = false;
        if(loaded && this.game.isDown(LEFT)) {
            this.motionR -= 2;
            steering = true;
        }

        if(loaded && this.game.isDown(RIGHT)) {
            this.motionR += 2;
            steering = true;
        }

        this.motionR *= steering ? 0.8 : 0.7;
        this.movie._rotation += this.motionR;
    }

    shoot() {
        this.inCannon = false;
        restart(this.movie, "art", "still", "fire");
        if(this.settingN === 23) {
            this.game.forceSlowMode = true;
        }
    }

    detectPuffle() {
        const player = this.player;
        if(player.inCannon !== false || this.distanceToPlayer() >= 40) {
            return;
        }

        player.inCannon = true;
        this.inCannon = true;
        this.game.forceSlowMode = false;
        player.motionX = 0;
        player.motionY = 0;
        player.movie._x = this.movie._x;
        player.movie._y = this.movie._y;
        show(this.movie, "art", "still");
        show(this.movie, "art.art.window.puffle", this.game.playerColor);
        player.isIn = this;
    }
}

// puffle os

export class PuffleOItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, puffleOHolder, idn, posX, posY, settingN) {
        super(game, puffleOHolder, "puffleO", idn, posX, posY, settingN);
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
            gotoAndStop(this.movie, "collected");
            this.collected = true;
        }

        if(this.collected === false && this.game.magnetism === true && this.game.magnet.alive === true) {
            this.pullToMagnet(this.game.magnet);
        }
    }

    pullToMagnet(magnet) {
        const targetX = magnet.movie._x + this.game.magnetOffsetX;
        const targetY = magnet.movie._y + this.game.magnetOffsetY;
        const distance = distanceTo(this.movie, targetX, targetY);
        if(distance < 300) {
            const angle = findAngle(this.movie._x, this.movie._y, targetX, targetY);
            this.motionX += motionX(angle, (300 - distance) / 100);
            this.motionY += motionY(angle, (300 - distance) / 100);
        }

        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.movie._x += this.motionX;
        this.movie._y += this.motionY;
        if(distance >= 40) {
            return;
        }

        gotoAndStop(this.movie, "collected");
        this.collected = true;
        if(magnet.collidable === true) {
            restart(magnet.movie, "art.art", 1, "laugh");
        }
    }

    resetPosition() {
        this.movie._x = this.groundX;
        this.movie._y = this.groundY;
        this.donePoofing = true;
    }
}

// background art

export class BgArtItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, bgArtHolder, idn, posX, posY, settingN) {
        super(game, bgArtHolder, "bgArt", idn, posX, posY, settingN);
        this.measure();
        if(settingN === 51) {
            this.sizeX = 100000;
            this.sizeY = 100000;
        }
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
    }
}

// start and goal

export class StartIcon {
    constructor(game, iconHolder, posX, posY) {
        this.game = game;
        this.movie = attach(iconHolder, "iconstart", "iconstart", 1);
        this.movie._x = isNumber(posX) ? posX : 0;
        this.movie._y = isNumber(posY) ? posY : 0;
    }

    hidden() {
        this.movie._visible = false;
    }
}

export class GiantPuffleO {
    constructor(game, iconHolder, posX, posY) {
        this.game = game;
        this.movie = attach(iconHolder, "giantPuffleO", "giantPuffleO", 2);
        this.movie._x = isNumber(posX) ? posX : 0;
        this.movie._y = isNumber(posY) ? posY : 0;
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

        this.motionX += spring(this.movie._x, this.startX, this.moveSpeed);
        this.motionY += spring(this.movie._y, this.startY, this.moveSpeed);
        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.movie._x += this.motionX;
        this.movie._y += this.motionY;
    }

    reach(player) {
        this.game.forceSlowMode = false;
        this.game.exitSloMo();
        gotoAndStop(this.movie, this.hasBox === true ? "completebox" : "complete");
        this.movie.vars.game = this.game;
        this.game.gamePaused = true;
        player.movie._visible = false;
    }

    destroy() {
        remove(this.movie);
    }
}

export class FallZone {
    constructor(game, posY, sky, depth) {
        this.game = game;
        this.skyN = sky;
        this.movie = attach(named(game.gameplayHolder, "fallZoneHolder"), "fallZone", "fallZone", depth);
        this.movie._y = isNumber(posY) ? posY : 0;
        gotoAndStop(this.movie, game.gameMode);
        show(this.movie, "art", this.skyN);
    }

    updateGameplay() {
        const holder = named(this.game.gameplayHolder, "fallZoneHolder");
        if(holder != null) {
            holder._x = this.game.gameplayHolder._x * -1;
        }
    }

    hidden() {
        this.movie._visible = false;
    }

    destroy() {
        remove(this.movie);
    }
}

// boss debris

export class Debris {
    constructor(game, particleHolder, idn, posX, posY, settingN, startX, startY) {
        this.game = game;
        this.idNumber = idn;
        this.settingN = settingN;
        this.movie = attach(particleHolder, "debris", "Obj" + idn, idn);
        this.movie._x = posX;
        this.movie._y = posY;
        gotoAndStop(this.movie, settingN);
        this.motionX = startX * random(15) / 10;
        this.motionY = startY * random(15) / 10;
        this.motionR = Math.abs(this.motionX) + Math.abs(this.motionY);
    }

    updateGameplay() {
        this.motionY += 1;
        this.motionX *= 0.98;
        this.motionY *= 0.98;
        this.motionR *= 0.98;
        this.movie._x += this.motionX;
        this.movie._y += this.motionY;
        this.movie._rotation += this.motionR;
        if(this.movie._y > this.game.fallZoneObj.movie._y) {
            this.game.removeObject(this, this.game.debrisArray);
        }
    }
}
