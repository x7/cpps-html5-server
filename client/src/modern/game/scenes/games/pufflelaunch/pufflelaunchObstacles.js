import { gotoAndPlay, gotoAndStop, hitTest, nextFrame, removeMovieClip } from "./pufflelaunchMovie.js";
import { WorldItem } from "./pufflelaunchItems.js";
import { contactPoint, inBox, named, restart, show } from "./pufflelaunchClips.js";
import { findAngle, findDistance, int, isNumber, motionX, motionY, random, rotatePoint, spring } from "./pufflelaunchPhysics.js";

const LEFT = 37;
const RIGHT = 39;
const DOWN = 40;

// axis, offset, starting hold
const PIANO_MOVES = {
    4: ["_y", 240, 2],
    5: ["_x", 240, 2],
    6: ["_y", -240, 1]
};

const ANVIL_MOVES = {
    20: ["_y", 240, 2],
    21: ["_x", 240, 2],
    22: ["_y", -240, 1]
};

// axis, low, high, starting hold
const FAN_MOVES = {
    13: ["_y", 0, 300, 1],
    14: ["_y", -300, 0, 1],
    15: ["_x", -300, 0, 2],
    16: ["_x", 0, 300, 1]
};

// half width, half height
const BABUSHKA_SIZES = [null, [59, 48], [50, 41], [41, 34], [33, 28], [24, 22]];

// reach, half width, half height
const DRAGON_SIZES = [null, [186, 186, 41], [146, 146, 69], [242, 242, 113], [188, 188, 139], [123, 123, 69], [136, 136, 103]];
const DRAGON_PARTS = {
    1: ["tail2", "wave"],
    2: ["tail1", "bump"],
    3: ["torso", "bump"],
    5: ["neck", "bump"],
    6: ["head", "sleep", "awake"]
};

const SHAPE_BOUNCE = {
    square: { strength: 20, x: -0.7, y: -1.3, next: "circle" },
    circle: { strength: 50, x: -0.5, y: -0.5, next: "triangle" },
    triangle: { strength: 50, x: -0.8, y: -0.8, next: "square" }
};

export class GameplayObstacle extends WorldItem {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, "obstacle", idn, posX, posY, settingN);
        this.obstacleHolder = holder;
        this.movie._rotation = posR;
    }

    anchor(elastic) {
        this.groundX = this.movie._x;
        this.groundY = this.movie._y;
        this.motionX = 0;
        this.motionY = 0;
        if(elastic !== undefined) {
            this.elasticMultiplier = elastic;
            this.elasticMultiplierDefault = elastic;
        }
    }

    get art() {
        return named(this.movie, "art");
    }

    loose() {
        return this.player.inCannon === false;
    }

    springBack(speedMod, friction) {
        this.pullToGround(this.elasticMultiplier, speedMod);
        this.drift(friction, speedMod);
    }

    playerContact(hits, depth = 2) {
        return contactPoint(this.player.contactPoints().slice(0, depth), hits);
    }

    // piano and anvil slide 5px a frame between two holds
    setupSlide(move) {
        if(move == null) {
            return;
        }

        const [axis, offset, current] = move;
        const ground = this.movie[axis];
        this.slideAxis = axis;
        this.holds = [ground + offset, ground];
        this.holdsTotal = 2;
        this.currentHold = current;
        this.waitDefault = 10;
        this.wait = 0;
    }

    stepSlide() {
        if(this.slideAxis == null) {
            return;
        }

        if(this.wait > 0) {
            this.wait--;
            return;
        }

        const target = this.holds[this.currentHold - 1];
        const pos = this.movie[this.slideAxis];
        if(int(pos) === int(target)) {
            this.wait = this.waitDefault;
            this.currentHold = this.currentHold < this.holdsTotal ? this.currentHold + 1 : 1;

            return;
        }

        if(pos < target) {
            this.movie[this.slideAxis] += 5;
        }

        if(pos > target) {
            this.movie[this.slideAxis] -= 5;
        }
    }

    // piano, cactus, anvil, asteroid: shove the player straight away
    slamPlayer() {
        const player = this.player;
        const angle = findAngle(this.movie._x, this.movie._y, player.getPosX(), player.getPosY());
        const pushX = motionX(angle, 50);
        const pushY = motionY(angle, 50);
        player.motionX = pushX * 0.8;
        player.motionY = pushY * 0.8;

        return { x: pushX, y: pushY };
    }

    ready() {
        if(this.waitN > 0) {
            this.waitN--;
            return false;
        }

        return true;
    }

    // angle from the given point to this
    angleFrom(point) {
        return findAngle(point.x, point.y, this.movie._x, this.movie._y);
    }
}

export class Piano extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.measure();
        this.setupSlide(PIANO_MOVES[settingN]);
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 90) {
            gotoAndStop(this.art, "slam");
            this.slamPlayer();
        }

        this.stepSlide();
    }
}

export class Cactus extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.measure();
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            gotoAndStop(this.art, "bump");
            this.slamPlayer();
        }
    }
}

export class Anvil extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.measure();
        this.setupSlide(ANVIL_MOVES[settingN]);
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose()) {
            this.checkSlam();
        }

        this.stepSlide();
    }

    checkSlam() {
        const distance = this.distanceToPlayer();
        if(distance >= 100) {
            return;
        }

        const art = this.art;
        const body = this.player.movie;
        if(hitTest(named(art, "hitBox1"), body) || hitTest(named(art, "hitBox2"), body) || distance < 40) {
            gotoAndStop(art, "slam");
            this.slamPlayer();
        }
    }
}

export class FattyBird extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor();
        this.measure();
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            this.bump();
        }

        this.pullToGround(0.01, speedMod);
        this.drift(0.1, speedMod);
    }

    bump() {
        const player = this.player;
        const angle = findAngle(player.getPosX(), player.getPosY(), this.movie._x, this.movie._y);
        const pushX = motionX(angle, 50);
        const pushY = motionY(angle, 50);
        this.motionX += pushX;
        this.motionY += pushY;
        if(player.motionY >= 0) {
            player.motionY = (Math.abs(pushY) + Math.abs(pushX)) * -0.5;
            player.motionX *= 0.5;
            player.motionR = Math.abs(pushX) + Math.abs(pushY);
        }

        gotoAndPlay(this.art, "bump");
    }
}

export class FattyBirdRed extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor(0.15);
        this.measure();
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            const player = this.player;
            const push = this.bouncePlayer(this.angleFrom({ x: player.getPosX(), y: player.getPosY() }), 20, -0.5, -1.5);
            this.motionX += push.x;
            this.motionY += push.y;
            restart(this.movie, "art", "still", "shake");
        }

        this.recoverElastic();
        this.springBack(speedMod, 0.2);
    }

    recoverElastic() {
        if(this.elasticMultiplier > this.elasticMultiplierDefault) {
            this.elasticMultiplier = this.elasticMultiplierDefault;
            return;
        }

        const missing = 100 - this.elasticMultiplier / this.elasticMultiplierDefault * 100;
        if(missing > 10) {
            this.elasticMultiplier *= 1.05;
        }
    }

    setElasticPull(value) {
        this.elasticMultiplier = value;
    }
}

export class PoofyCloud extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.groundX = this.movie._x;
        this.groundY = this.movie._y;
        this.dissipated = false;
        this.measure();
    }

    onShow() {
        gotoAndStop(this.art, "gameplay");
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen(), this.dissipated ? null : this.settingN);
        if(this.loose() && this.distanceToPlayer() < 90) {
            const art = named(this.movie, "art.art");
            if(art != null) {
                art.vars.master = this;
            }

            gotoAndStop(art, "poof");
            this.dissipated = true;
        }
    }
}

export class SlingShot extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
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
        return named(this.movie, "art.cannon");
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
        this.motionX += spring(cannon._x, 0, 0.5, 4);
        this.motionY += spring(cannon._y, 0, 0.5, 4);
        this.motionX += this.applyPull("X");
        this.motionY += this.applyPull("Y");
        this.motionX *= 0.8;
        this.motionY *= 0.8;
        cannon._x = Math.max(-98, Math.min(98, cannon._x + this.motionX));
        cannon._y = Math.min(166, cannon._y + this.motionY);
        this.stretchRope("ropeL", cannon);
        this.stretchRope("ropeR", cannon);
        if(this.inCannon === true) {
            this.holdPlayer(cannon);
        }
    }

    catchPlayer(cannon) {
        const player = this.player;
        const cannonX = this.movie._x + cannon._x;
        const cannonY = this.movie._y + cannon._y;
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
        player.movie._x = cannonX;
        player.movie._y = cannonY;
        gotoAndStop(this.art, "still");
        show(cannon, "window.puffle", this.game.playerColor);
        player.isIn = this;
    }

    readPull(cannon) {
        this.pullingX = false;
        this.pullingY = false;
        if(this.inCannon !== true) {
            return;
        }

        if(this.game.isDown(DOWN)) {
            this.pullY = this.pullOrStop(cannon._y < 166, this.pullY, 3, "motionY");
            this.pullingY = true;
        }

        if(this.game.isDown(LEFT)) {
            this.pullX = this.pullOrStop(cannon._x > -98, this.pullX, -2, "motionX");
            this.pullingX = true;
        }

        if(this.game.isDown(RIGHT)) {
            this.pullX = this.pullOrStop(cannon._x < 98, this.pullX, 2, "motionX");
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
        const rope = named(this.art, name);
        if(rope == null) {
            return;
        }

        rope._rotation = findAngle(rope._x, rope._y, cannon._x, cannon._y - 15);
        rope._xscale = findDistance(rope._x, rope._y, cannon._x, cannon._y - 15);
    }

    holdPlayer(cannon) {
        const player = this.player;
        player.movie._x = this.movie._x + cannon._x;
        player.movie._y = this.movie._y + cannon._y;
        if(this.motionY >= -20 || cannon._y >= -4) {
            return;
        }

        this.inCannon = false;
        player.inCannon = false;
        show(cannon, "window.puffle", "none");
        player.motionX = this.motionX / 5;
        player.motionY = this.motionY;
        player.movie._x += this.motionX;
        player.movie._y += this.motionY;
        player.motionR = Math.abs(this.motionX) + Math.abs(this.motionY);
        player.skipNextBlur = true;
        player.blurCharged = true;
    }
}

export class AirFans extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.motionSpeed = 1;
        this.measure();
        this.setupMove(FAN_MOVES[settingN]);
    }

    setupMove(move) {
        if(move == null) {
            return;
        }

        const [axis, low, high, current] = move;
        const ground = this.movie[axis];
        this.moveAxis = axis;
        this.holds = [ground + low, ground + high];
        this.holdsTotal = 2;
        this.currentHold = current;
        this.waitDefault = 10;
        this.wait = 0;
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 220) {
            this.blowPlayer();
        }

        if(this.moveAxis != null) {
            this.stepMove();
        }

        this.motionX *= 0.9;
        this.motionY *= 0.9;
        this.movie._x += this.motionX;
        this.movie._y += this.motionY;
    }

    blowPlayer() {
        const player = this.player;
        const art = this.art;
        if(art == null || player.movie._y >= this.movie._y) {
            return;
        }

        if(player.movie._x <= this.movie._x - 60 || player.movie._x >= this.movie._x + 60) {
            return;
        }

        const angle = art._rotation - 90;
        const blowX = motionX(angle, 1.8);
        const blowY = motionY(angle, 1.8);
        const brake = player.motionY > 0 ? player.motionY / 3 : 0;
        player.motionX += blowX;
        player.motionY += blowY - brake;
        player.motionR += blowY;
    }

    stepMove() {
        if(this.wait > 0) {
            this.wait--;
            return;
        }

        const motionName = this.moveAxis === "_x" ? "motionX" : "motionY";
        const pos = this.movie[this.moveAxis];
        const target = this.holds[this.currentHold - 1];
        const met = this.currentHold === 1 ? pos <= target : pos >= target;
        if(met) {
            this.wait = this.waitDefault;
            this.currentHold = this.currentHold < this.holdsTotal ? this.currentHold + 1 : 1;

            return;
        }

        if(pos < target) {
            this[motionName] += this.motionSpeed;
        }

        if(pos > target) {
            this[motionName] -= this.motionSpeed;
        }
    }
}

export class Asteroid extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.motionR = 0;
        this.groundX = posX;
        this.groundY = posY;
        this.measure();
        this.variantN = random(3) + 1;
        this.shrinking = false;
        this.collidable = true;
    }

    onShow() {
        show(this.movie, "art.art", this.variantN);
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.collidable === true && this.distanceToPlayer() < 50) {
            gotoAndStop(this.art, "bump");
            show(this.movie, "art.art.art", this.variantN);
            this.game.forceSlowMode = false;
            const push = this.slamPlayer();
            this.motionX -= push.x / 4;
            this.motionY -= push.y / 4;
        }

        this.pullToGround(0.001, speedMod);
        if(this.shrinking === true) {
            this.shrink();
        }

        this.motionR *= 1 - 0.1 * speedMod;
        this.drift(0.1, speedMod);
        this.movie._rotation += this.motionR;
    }

    shrink() {
        this.motionR += 4;
        this.movie._xscale *= 0.9;
        this.movie._yscale *= 0.9;
        if(this.movie._xscale < 1) {
            removeMovieClip(this.movie);
        }
    }
}

export class PortalBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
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
        show(this.movie, "art.art.idart", this.linkArtN);
    }

    // every second portal in the array pairs with the one before it
    linkPortal() {
        const portals = this.game.portalArray;
        const idx = portals.indexOf(this);
        const other = portals[idx - 1];
        if(idx < 1 || other.portalLinked !== false) {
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
        let angle = findAngle(player.movie._x - player.motionX, player.movie._y - player.motionY, this.movie._x, this.movie._y);
        if(angle >= 180) {
            angle -= 360;
        }

        let facing = this.movie._rotation;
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
        gotoAndStop(other.movie, this.settingN);
        restart(other.movie, "art", "still", "bumpout");
        other.waitN += 6;

        const distance = findDistance(this.movie._x, this.movie._y, player.movie._x, player.movie._y);
        const angle = findAngle(this.movie._x, this.movie._y, player.movie._x, player.movie._y) - this.movie._rotation + other.movie._rotation;
        player.movie._x = other.movie._x + motionX(angle, distance);
        player.movie._y = other.movie._y + motionY(angle, distance);
        player.blurCharged = true;
        player.skipNextBlur = true;

        const turned = rotatePoint(player.motionX, player.motionY, other.movie._rotation - this.movie._rotation - 180);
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

export class PopperBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor(0.01);
        this.measure(0, 700);
        this.solid = true;
        this.movie.vars.master = this;
    }

    onShow() {
        this.solid = true;
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.solid === true && this.distanceToPlayer() < 56) {
            this.pop();
        }

        this.springBack(speedMod, 0.2);
    }

    pop() {
        const player = this.player;
        this.solid = false;
        const angle = findAngle(player.getPosX(), player.getPosY(), this.movie._x, this.movie._y);
        const pushX = motionX(angle, 20);
        const pushY = motionY(angle, 40);
        player.movie._x += pushX * -0.9;
        player.movie._y += pushY * -1.2;
        player.motionX = pushX * -0.9;
        player.motionY = pushY * -1.2;
        player.motionR = Math.abs(pushX) + Math.abs(pushY);
        restart(this.movie, "art", "still", "pop");
        if(this.game.gravityInverted === true && this.art != null) {
            this.art._yscale = -100;
        }
    }

    resetBox() {
        gotoAndStop(this.art, "reset");
        this.solid = true;
    }
}

export class GravityBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor(0.35);
        this.measure();
        this.movie.vars.master = this;
        this.spinning = false;
    }

    onShow() {
        show(this.movie, "art.art", this.game.gravityInverted ? "up" : "down");
    }

    onHide() {
        if(this.spinning === true) {
            this.invertGravity();
        }
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 43) {
            const player = this.player;
            const push = this.bouncePlayer(this.angleFrom({ x: player.getPosX(), y: player.getPosY() }), 20, -0.9, -1.2);
            this.motionX += push.x;
            this.motionY += push.y;
            restart(this.movie, "art", "still", "bump");
            show(this.movie, "art.art.art", this.game.gravityInverted ? "down" : "up");
            this.spinning = true;
        }

        this.springBack(speedMod, 0.2);
        if(this.spinning === true) {
            nextFrame(named(this.movie, "art.art.art.art"));
        }
    }

    invertGravity() {
        this.game.gravityInverted = !this.game.gravityInverted;
        this.spinning = false;
    }
}

export class ShapeBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor(0.35);
        this.measure(0, 700);
        this.shape = "square";
        this.movie.vars.master = this;
        this.waitN = 0;
    }

    onShow() {
        gotoAndStop(this.art, this.shape + "still");
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.ready() && this.loose()) {
            this.checkHit();
        }

        this.springBack(speedMod, 0.2);
    }

    checkHit() {
        const distance = this.distanceToPlayer();
        const point = this.playerContact((x, y) => this.shapeHit(distance, x, y));
        if(point == null) {
            return;
        }

        const bounce = SHAPE_BOUNCE[this.shape];
        const push = this.bouncePlayer(this.angleFrom(point), bounce.strength, bounce.x, bounce.y);
        this.motionX += push.x;
        this.motionY += push.y;
        this.shape = bounce.next;
        restart(this.movie, "art", this.shape + "still", this.shape + "morph");
        this.waitN += 3;
    }

    shapeHit(distance, x, y) {
        const boxX = this.movie._x;
        const boxY = this.movie._y;
        if(this.shape === "triangle") {
            return distance < 60 && triangleCollision(x, y, boxX, boxY - 47, boxX + 52, boxY + 47, boxX - 52, boxY + 47);
        }

        if(this.shape === "square") {
            return distance < 60 && inBox(x, y, boxX, boxY, 46, 36);
        }

        return distance < 54;
    }
}

function triangleCollision(targetX, targetY, ax, ay, bx, by, cx, cy) {
    const first = lineSide(ax, ay, bx, by, targetX, targetY);
    const second = lineSide(bx, by, cx, cy, targetX, targetY);
    const third = lineSide(cx, cy, ax, ay, targetX, targetY);

    return first === second && second === third;
}

function lineSide(ax, ay, bx, by, targetX, targetY) {
    return Math.sign((bx - ax) * (targetY - ay) - (targetX - ax) * (by - ay));
}

// shatter and babushka boxes push harder sideways
function squashPush(push) {
    if(Math.abs(push.x) > Math.abs(push.y)) {
        return { x: push.x * 1.5, y: push.y * 0.5 };
    }

    // the original computes push.y * 2 and throws it away
    return { x: push.x * 0.5, y: push.y };
}

export class ShatterBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.anchor(0.95);
        this.measure(0, 700);
        this.movie.vars.master = this;
        this.breakN = random(3);
        this.defaultBreakN = this.breakN;
        this.waitN = 0;
    }

    onShow() {
        gotoAndStop(this.art, "break" + this.breakN + "still");
    }

    updateGameplay(speedMod) {
        if(this.breakN === 4 && this.player.alive === false) {
            this.breakN = this.defaultBreakN;
            gotoAndStop(this.art, "reappear");
        }

        this.updateVisibility(this.isOnScreen());
        if(this.ready() && this.breakN < 4 && this.loose()) {
            this.checkHit();
        }

        this.springBack(speedMod, 0.3);
    }

    checkHit() {
        const distance = this.distanceToPlayer();
        const boxX = this.movie._x;
        const boxY = this.movie._y;
        const point = this.playerContact((x, y) => distance < 70 && inBox(x, y, boxX, boxY, 51, 41));
        if(point == null) {
            return;
        }

        const angle = this.angleFrom(point);
        const push = { x: motionX(angle, 20), y: motionY(angle, 20) };
        this.motionX += push.x / 2;
        this.motionY += push.y / 2;

        const squashed = squashPush(push);
        const player = this.player;
        player.motionX = squashed.x * -0.7;
        player.motionY = squashed.y * -1.3;
        player.motionR = Math.abs(squashed.x) + Math.abs(squashed.y);
        this.shatter();
    }

    shatter() {
        this.breakN = 4;
        restart(this.movie, "art", "break0still", "break" + this.breakN);
        this.waitN += 1;
    }

    reappear() {
        gotoAndStop(this.art, "break" + this.breakN);
    }
}

export class BabushkaBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.ground = [null, [0, 0], [150, 0], [300, 0], [450, 0], [600, 0]];
        this.motion = [null, [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
        this.hittable = [null, true, false, false, false, false];
        this.elasticMultiplier = 0.95;
        this.elasticMultiplierDefault = 0.95;
        this.measure(700, 700);
        this.movie.vars.master = this;
        this.waitN = 0;
    }

    box(n) {
        return named(this.movie, "art.art.b" + n);
    }

    onShow() {
        gotoAndStop(this.art, "gameplay");
        gotoAndStop(this.box(1), "still");
        for(let n = 2; n <= 5; n++) {
            if(this.hittable[n] === true) {
                gotoAndStop(this.box(n), "still");
            }
        }
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.ready() && this.loose()) {
            for(let n = 1; n <= 5; n++) {
                this.detectBox(n);
            }
        }

        for(let n = 1; n <= 5; n++) {
            this.updatePos(n, speedMod);
        }
    }

    detectBox(n) {
        const box = this.box(n);
        if(this.hittable[n] !== true || box == null) {
            return;
        }

        const boxX = this.movie._x + box._x;
        const boxY = this.movie._y + box._y;
        const [halfWidth, halfHeight] = BABUSHKA_SIZES[n];
        const player = this.player;
        const distance = findDistance(boxX, boxY, player.movie._x, player.movie._y);
        const point = this.playerContact((x, y) => distance < 100 && inBox(x, y, boxX, boxY, halfWidth, halfHeight));
        if(point == null) {
            return;
        }

        const angle = findAngle(point.x, point.y, boxX, boxY);
        const push = { x: motionX(angle, 20), y: motionY(angle, 20) };
        this.motion[n][0] += push.x / 2;
        this.motion[n][1] += push.y / 2;

        const squashed = squashPush(push);
        player.motionX = squashed.x * -0.7;
        player.motionY = squashed.y * -1;
        player.motionR = Math.abs(squashed.x) + Math.abs(squashed.y);
        gotoAndStop(box, "bump");
        this.toggleNext(n);
        this.waitN += 1;
    }

    // b6 doesn't exist so the last box falls through to dissipate
    toggleNext(n) {
        const next = this.hittable[n + 1];
        if(next === false) {
            this.hittable[n + 1] = true;
            gotoAndStop(this.box(n + 1), "appear");

            return;
        }

        if(next === true) {
            this.hittable[n + 1] = false;
            gotoAndStop(this.box(n + 1), "remove");

            return;
        }

        if(n === 5) {
            this.hittable[n] = false;
            gotoAndStop(this.box(n), "dissipate");
        }
    }

    chainReaction(n) {
        if(this.hittable[n] === true) {
            this.hittable[n] = false;
            gotoAndStop(this.box(n), "dissipate");
        }
    }

    updatePos(n, speedMod) {
        const box = this.box(n);
        const motion = this.motion[n];
        const [groundX, groundY] = this.ground[n];
        if(box != null) {
            motion[0] += spring(box._x, groundX, this.elasticMultiplier * speedMod, 1);
            motion[1] += spring(box._y, groundY, this.elasticMultiplier * speedMod, 1);
        }

        motion[0] *= 1 - 0.3 * speedMod;
        motion[1] *= 1 - 0.3 * speedMod;
        if(box != null) {
            box._x += motion[0] * speedMod;
            box._y += motion[1] * speedMod;
        }
    }
}

export class BoxDragon extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.elasticMultiplier = 0.95;
        this.elasticMultiplierDefault = 0.95;
        this.measure(700, 700);
        this.pullY = 0;
        this.pullX = 0;
        this.flippedX = false;
        this.movie.vars.master = this;
    }

    onShow() {
        gotoAndStop(this.art, "gameplay");
        show(this.movie, "art.art.b1", "still");
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        this.motionY += this.pullY;
        this.motionX += this.pullX;
        this.motionX *= 1 - 0.2 * speedMod;
        this.motionY *= 1 - 0.2 * speedMod;
        this.movie._x += this.motionX * speedMod;
        this.movie._y += this.motionY * speedMod;
        if(!this.loose()) {
            return;
        }

        for(let n = 1; n <= 6; n++) {
            this.detectPlayer(n);
        }
    }

    // flipped reach check adds art.art._x to y, kept from the original
    partCenter(n, art, part) {
        const sideX = this.flippedX ? -1 : 1;
        const centerX = this.movie._x + sideX * (art._x + part._x);
        const centerY = this.movie._y + art._y + part._y;
        const reachY = this.flippedX ? this.movie._y + art._x + part._y : centerY;

        return { x: centerX, y: centerY, reachY: reachY };
    }

    detectPlayer(n) {
        const art = named(this.movie, "art.art");
        const part = named(art, "c" + n);
        if(part == null) {
            return;
        }

        const center = this.partCenter(n, art, part);
        const player = this.player;
        const [reach, halfWidth, halfHeight] = DRAGON_SIZES[n];
        const distance = findDistance(center.x, center.reachY, player.movie._x, player.movie._y);
        const point = this.playerContact((x, y) => distance < reach && inBox(x, y, center.x, center.y, halfWidth, halfHeight), 3);
        if(point == null) {
            return;
        }

        const angle = findAngle(point.x, point.y, center.x, center.y);
        let pushY = motionY(angle, 20);
        pushY = Math.sign(pushY) * 20;
        pushY -= this.motionY * 1.2;
        player.motionY = pushY * -1;
        player.motionR = Math.abs(pushY);
        this.wiggle(art, n);
    }

    wiggle(art, n) {
        const move = DRAGON_PARTS[n];
        if(move == null) {
            return;
        }

        const [name, ...frames] = move;
        for(const frame of frames) {
            gotoAndStop(named(art, name), frame);
        }
    }
}

export class FireBox extends GameplayObstacle {
    constructor(game, holder, idn, posX, posY, posR, settingN, startX, startY, timehp, floatX) {
        super(game, holder, idn, posX, posY, posR, settingN);
        this.groundX = this.movie._x;
        this.groundY = this.movie._y;
        this.motionX = startX;
        this.motionY = startY;
        if(!isNumber(startX)) {
            this.motionX = 0;
            this.motionY = 0;
        }

        gotoAndStop(this.movie, settingN);
        gotoAndStop(this.art, "appear");
        this.movie.vars.master = this;
        this.timehpDefault = timehp;
        this.timehp = timehp;
        this.state = "still1";
        this.alive = true;
        this.floatX = floatX;
    }

    updateGameplay(speedMod) {
        if(this.loose() && this.alive === true) {
            this.checkHit();
        }

        this.tickState();
        this.motionY -= 0.2;
        this.motionX -= this.floatX;
        this.motionX *= 1 - 0.02 * speedMod;
        this.motionY *= 1 - 0.02 * speedMod;
        this.movie._x += this.motionX * speedMod;
        this.movie._y += this.motionY * speedMod;
        if(this.state === "expire" && this.distanceToPlayer() < 160) {
            this.player.motionY = -30;
            this.player.motionR = 60;
        }
    }

    checkHit() {
        const distance = this.distanceToPlayer();
        const boxX = this.movie._x;
        const boxY = this.movie._y;
        const point = this.playerContact((x, y) => distance < 60 && inBox(x, y, boxX, boxY, 46, 36));
        if(point == null) {
            return;
        }

        const angle = this.angleFrom(point);
        const scale = this.bounceScale();
        const push = this.bouncePlayer(angle, 20, scale[0], scale[1]);
        this.motionX += push.x * 3;
        this.motionY += push.y * 3;

        const player = this.player;
        player.motionR += 30;
        if(player.motionX < 0) {
            player.motionX *= 0.5;
        }

        this.movie._rotation = angle - 90;
        restart(this.movie, "art", "still", "explode");
        this.state = "explode";
        this.alive = false;
    }

    // older boxes bounce weaker, only the 48 frame ones age
    bounceScale() {
        if(this.timehpDefault !== 48 || this.state === "still1") {
            return [-1.1, -2];
        }

        if(this.state === "still2") {
            return [-0.9, -1.7];
        }

        if(this.state === "still3") {
            return [-0.7, -1.3];
        }

        return null;
    }

    tickState() {
        if(this.timehp > 0) {
            this.timehp--;
            return;
        }

        const next = { still1: "still2", still2: "still3", still3: "expire" }[this.state];
        if(next != null) {
            this.state = next;
        }

        if(next === "still2") {
            this.game.fireboxNewest = this;
        }

        if(next === "expire") {
            this.alive = false;
        }

        gotoAndStop(this.art, this.state);
        this.timehp = this.timehpDefault;
    }
}
