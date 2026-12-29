const FRICTION = 0.2;
const BOUNCE_SPEED = 0.8;
const IDLE_TICKS = 1000;
const PUCK_RADIUS = 16;

export class PuckPhysics {
    constructor(rink, onTouch) {
        this.rink = rink;
        this.onTouch = onTouch;
        this.puck = rink.puck;
        this.idleTicks = 0;
        this.lastNet = null;
        this.reset();
    }

    reset() {
        this.hit(this.puck.centerX, this.puck.centerY, 0, 0);
    }

    hit(x, y, speedX, speedY) {
        this.x = x;
        this.y = y;
        this.speedX = speedX;
        this.speedY = speedY;
    }

    tick() {
        const net = this.getTouchedNet();
        this.slowDown();
        this.move();

        if(net != null) {
            this.hitNet(net);
        }

        this.lastNet = net;
        this.hitWalls();
    }

    isStopped() {
        return this.speedX === 0 && this.speedY === 0;
    }

    move() {
        this.x += this.speedX;
        this.y += this.speedY;
    }

    scaleSpeed(scale) {
        this.speedX *= scale;
        this.speedY *= scale;
    }

    slowDown() {
        const speed = Math.hypot(this.speedX, this.speedY);
        if(speed > FRICTION) {
            this.idleTicks = 0;
            this.scaleSpeed((speed - FRICTION) / speed);
            return;
        }

        this.scaleSpeed(0);
        this.idleTicks++;
        if(this.idleTicks > IDLE_TICKS) {
            this.reset();
        }
    }

    getTouchedNet() {
        return [this.rink.leftNet, this.rink.rightNet].find((net) => {
            const touchesX = Math.abs(this.x - net.centerX) < (net.width + this.puck.width) / 2;
            const touchesY = Math.abs(this.y - net.centerY) < (net.height + this.puck.height) / 2;

            return touchesX && touchesY;
        });
    }

    hitNet(net) {
        if(this.isGoal(net)) {
            this.onTouch("score");
            this.reset();
            return;
        }

        if(net !== this.lastNet) {
            this.onTouch("post");
        }

        this.scaleSpeed(-1);
        this.move();
        this.move();
        this.scaleSpeed(BOUNCE_SPEED);
    }

    isGoal(net) {
        const speedToNet = net === this.rink.leftNet ? -this.speedX : this.speedX;
        const inFrontOfGoal = Math.abs(this.y - net.centerY) < net.height / 3;

        return inFrontOfGoal && speedToNet > Math.abs(this.speedY);
    }

    hitWalls() {
        const wall = this.rink.walls.find((possibleWall) => this.reachesWall(possibleWall));
        if(wall != null) {
            this.bounceOff(wall);
            return;
        }

        if(!this.rink.area.contains(this.x, this.y)) {
            this.reset();
        }
    }

    reachesWall({ x, y, width, height, length }) {
        const speedToWall = (width * this.speedY - height * this.speedX) / length;
        const distance = (width * (y - this.y) - height * (x - this.x)) / length;
        const ticks = (distance - PUCK_RADIUS) / speedToWall;
        if(speedToWall === 0 || Math.abs(ticks) > 1) {
            return false;
        }

        const hitX = this.x + this.speedX * ticks - x;
        const hitY = this.y + this.speedY * ticks - y;
        const position = (hitX * width + hitY * height) / length;

        return position > 0 && position < length;
    }

    bounceOff({ width, height, length }) {
        this.onTouch("bounce");
        const speedAlongWall = (this.speedX * width + this.speedY * height) / length;

        this.speedX = 2 * speedAlongWall * width / length - this.speedX;
        this.speedY = 2 * speedAlongWall * height / length - this.speedY;
        this.scaleSpeed(BOUNCE_SPEED);
        this.move();
    }
}
