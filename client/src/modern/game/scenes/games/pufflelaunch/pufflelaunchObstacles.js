import { contactPoint } from "./pufflelaunchClips.js";
import { WorldItem } from "./pufflelaunchItems.js";
import { findAngle, int, motionX, motionY } from "./pufflelaunchPhysics.js";

export class GameplayObstacle extends WorldItem {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, "obstacle", id, posX, posY, settingN);
        this.obstacleHolder = holder;
        this.movie.angle = posR;
    }

    anchor(elastic) {
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;
        this.motionX = 0;
        this.motionY = 0;
        if(elastic !== undefined) {
            this.elasticMultiplier = elastic;
            this.elasticMultiplierDefault = elastic;
        }
    }

    get art() {
        return this.movie.child("art");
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

        const { axis, distance, startsAt } = move;
        const ground = this.movie[axis];
        this.slideAxis = axis;
        this.holds = [ground + distance, ground];
        this.holdsTotal = 2;
        this.currentHold = startsAt;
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
        const position = this.movie[this.slideAxis];
        if(int(position) === int(target)) {
            this.wait = this.waitDefault;
            this.currentHold = this.currentHold < this.holdsTotal ? this.currentHold + 1 : 1;

            return;
        }

        if(position < target) {
            this.movie[this.slideAxis] += 5;
        }

        if(position > target) {
            this.movie[this.slideAxis] -= 5;
        }
    }

    // piano, cactus, anvil, asteroid: shove the player straight away
    slamPlayer() {
        const player = this.player;
        const angle = findAngle(this.movie.x, this.movie.y, player.getPosX(), player.getPosY());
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
        return findAngle(point.x, point.y, this.movie.x, this.movie.y);
    }
}
