import { obstacles } from "../../../gamedata/games/pufflelaunch/levelItems.json";
import { inBox, restart } from "./pufflelaunchClips.js";
import { GameplayObstacle } from "./pufflelaunchObstacles.js";
import { findAngle, motionX, motionY, random } from "./pufflelaunchPhysics.js";

const FAN_MOVES = {
    [obstacles.fanDown]: { axis: "y", from: 0, to: 300, startsAt: 1 },
    [obstacles.fanUp]: { axis: "y", from: -300, to: 0, startsAt: 1 },
    [obstacles.fanLeft]: { axis: "x", from: -300, to: 0, startsAt: 2 },
    [obstacles.fanRight]: { axis: "x", from: 0, to: 300, startsAt: 1 }
};

const SHAPE_BOUNCE = {
    square: { strength: 20, x: -0.7, y: -1.3, next: "circle" },
    circle: { strength: 50, x: -0.5, y: -0.5, next: "triangle" },
    triangle: { strength: 50, x: -0.8, y: -0.8, next: "square" }
};

export class AirFans extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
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

        const { axis, from, to, startsAt } = move;
        const ground = this.movie[axis];
        this.moveAxis = axis;
        this.holds = [ground + from, ground + to];
        this.holdsTotal = 2;
        this.currentHold = startsAt;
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
        this.movie.x += this.motionX;
        this.movie.y += this.motionY;
    }

    blowPlayer() {
        const player = this.player;
        const art = this.art;
        if(art == null || player.movie.y >= this.movie.y) {
            return;
        }

        if(player.movie.x <= this.movie.x - 60 || player.movie.x >= this.movie.x + 60) {
            return;
        }

        const angle = art.angle - 90;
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

        const motionName = this.moveAxis === "x" ? "motionX" : "motionY";
        const position = this.movie[this.moveAxis];
        const target = this.holds[this.currentHold - 1];
        const met = this.currentHold === 1 ? position <= target : position >= target;
        if(met) {
            this.wait = this.waitDefault;
            this.currentHold = this.currentHold < this.holdsTotal ? this.currentHold + 1 : 1;

            return;
        }

        if(position < target) {
            this[motionName] += this.motionSpeed;
        }

        if(position > target) {
            this[motionName] -= this.motionSpeed;
        }
    }
}

export class PopperBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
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
        const angle = findAngle(player.getPosX(), player.getPosY(), this.movie.x, this.movie.y);
        const pushX = motionX(angle, 20);
        const pushY = motionY(angle, 40);
        player.movie.x += pushX * -0.9;
        player.movie.y += pushY * -1.2;
        player.motionX = pushX * -0.9;
        player.motionY = pushY * -1.2;
        player.motionR = Math.abs(pushX) + Math.abs(pushY);
        restart(this.movie, "art", "still", "pop");
        if(this.game.gravityInverted === true && this.art != null) {
            this.art.scaleY = -1;
        }
    }

    resetBox() {
        this.art.gotoAndStop("reset");
        this.solid = true;
    }
}

export class GravityBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor(0.35);
        this.measure();
        this.movie.vars.master = this;
        this.spinning = false;
    }

    onShow() {
        this.movie.child("art.art")?.gotoAndStop(this.game.gravityInverted ? "up" : "down");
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
            this.movie.child("art.art.art")?.gotoAndStop(this.game.gravityInverted ? "down" : "up");
            this.spinning = true;
        }

        this.springBack(speedMod, 0.2);
        if(this.spinning === true) {
            this.movie?.child("art.art.art.art")?.nextFrame();
        }
    }

    invertGravity() {
        this.game.gravityInverted = !this.game.gravityInverted;
        this.spinning = false;
    }
}

export class ShapeBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor(0.35);
        this.measure(0, 700);
        this.shape = "square";
        this.movie.vars.master = this;
        this.waitN = 0;
    }

    onShow() {
        this.art.gotoAndStop(this.shape + "still");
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
        const boxX = this.movie.x;
        const boxY = this.movie.y;
        if(this.shape === "triangle") {
            return distance < 60 && isInTriangle({ x, y }, getTriangleCorners(boxX, boxY));
        }

        if(this.shape === "square") {
            return distance < 60 && inBox(x, y, boxX, boxY, 46, 36);
        }

        return distance < 54;
    }
}

function getTriangleCorners(x, y) {
    return {
        top: { x: x, y: y - 47 },
        right: { x: x + 52, y: y + 47 },
        left: { x: x - 52, y: y + 47 }
    };
}

function isInTriangle(point, { top, right, left }) {
    const rightSide = getLineSide(top, right, point);
    const bottomSide = getLineSide(right, left, point);
    const leftSide = getLineSide(left, top, point);

    return rightSide === bottomSide && bottomSide === leftSide;
}

function getLineSide(start, end, point) {
    return Math.sign((end.x - start.x) * (point.y - start.y) - (point.x - start.x) * (end.y - start.y));
}

// shatter and babushka boxes push harder sideways
export function squashPush(push) {
    if(Math.abs(push.x) > Math.abs(push.y)) {
        return { x: push.x * 1.5, y: push.y * 0.5 };
    }

    // the original computes push.y * 2 and throws it away
    return { x: push.x * 0.5, y: push.y };
}

export class ShatterBox extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor(0.95);
        this.measure(0, 700);
        this.movie.vars.master = this;
        this.breakN = random(3);
        this.defaultBreakN = this.breakN;
        this.waitN = 0;
    }

    onShow() {
        this.art.gotoAndStop("break" + this.breakN + "still");
    }

    updateGameplay(speedMod) {
        if(this.breakN === 4 && this.player.alive === false) {
            this.breakN = this.defaultBreakN;
            this.art.gotoAndStop("reappear");
        }

        this.updateVisibility(this.isOnScreen());
        if(this.ready() && this.breakN < 4 && this.loose()) {
            this.checkHit();
        }

        this.springBack(speedMod, 0.3);
    }

    checkHit() {
        const distance = this.distanceToPlayer();
        const boxX = this.movie.x;
        const boxY = this.movie.y;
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
        this.art.gotoAndStop("break" + this.breakN);
    }
}
