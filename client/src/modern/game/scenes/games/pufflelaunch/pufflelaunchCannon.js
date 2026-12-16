import { cannons } from "../../../gamedata/games/pufflelaunch/levelItems.json";
import { restart } from "./pufflelaunchClips.js";
import { WorldItem } from "./pufflelaunchItems.js";
import { LEFT, RIGHT } from "../../../../../shared/game/scenes/games/keys.js";

export const TAP_FRAMES = 6;

const UP = -90;
const FACING_RIGHT = 0;
const DOWN = 90;
const FACING_LEFT = 180;
const FULL_TURN = 360;

const ROTATING = {
    [cannons.swingUpRight]: { holds: [UP, FACING_RIGHT], startsAt: 2 },
    [cannons.swingUpLeft]: { holds: [UP, -FACING_LEFT], startsAt: 2 },
    [cannons.swingDownRight]: { holds: [DOWN, FACING_RIGHT], startsAt: 2 },
    [cannons.swingDownLeft]: { holds: [DOWN, FACING_LEFT], startsAt: 2 },
    [cannons.fullTurn]: { holds: [UP, FACING_RIGHT, DOWN, FACING_LEFT], startsAt: 3 },
    [cannons.swingLeftUpRight]: { holds: [-FACING_LEFT, UP, FACING_RIGHT], startsAt: 3 },
    [cannons.swingRightDownLeft]: { holds: [FACING_RIGHT, DOWN, FACING_LEFT], startsAt: 1 },
    [cannons.swingDownLeftUp]: { holds: [DOWN, FACING_LEFT, UP + FULL_TURN], startsAt: 1 },
    [cannons.swingUpRightDown]: { holds: [UP, FACING_RIGHT, DOWN], startsAt: 1 }
};

const SLIDING = {
    [cannons.slideRight]: { axis: "x", offset: 240, loop: false },
    [cannons.slideDown]: { axis: "y", offset: 240, loop: false },
    [cannons.slideLeft]: { axis: "x", offset: -240, loop: false },
    [cannons.slideUp]: { axis: "y", offset: -240, loop: false },
    [cannons.loopLeft]: { axis: "x", offset: -240, loop: true },
    [cannons.loopUp]: { axis: "y", offset: -240, loop: true },
    [cannons.loopRight]: { axis: "x", offset: 240, loop: true },
    [cannons.loopDown]: { axis: "y", offset: 240, loop: true }
};

export function frameOffset(position, low, high) {
    if(position > high) {
        return high - position;
    }

    if(position < low) {
        return low - position;
    }

    return 0;
}

export class CannonItem extends WorldItem {
    constructor(game, gameplayWorld, gameplayHolder, cannonHolder, id, posX, posY, posR, settingN) {
        super(game, cannonHolder, "cannon", id, posX, posY, settingN);
        this.cannonHolder = cannonHolder;
        this.inCannon = false;
        this.movie.angle = posR;
        this.rotClockwise = true;
        this.cannonballMotionX = 0;
        this.cannonballMotionY = 0;
        this.measure();
        this.cannonballHolder = cannonHolder.createEmpty("cannonballHolder", 1000);
        this.puffleON = 0;
        this.setupRotating(ROTATING[settingN]);
        this.setupSliding(SLIDING[settingN], posX, posY);
        if(settingN === cannons.spinning || settingN === cannons.steered) {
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
        this.currentHold = setup.startsAt;
        this.rot = this.hold(this.currentHold);
        this.movie.angle = this.rot;
    }

    setupSliding(setup, posX, posY) {
        if(setup == null) {
            return;
        }

        const ground = setup.axis === "x" ? posX : posY;
        this.slide = setup;
        this.wait = 0;
        this.waitDefault = 0;
        this.holds = [ground, ground + setup.offset];
        this.holdsTotal = 2;
        this.currentHold = 1;
    }

    hold(number) {
        return this.holds[number - 1];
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

        if(!loaded && this.settingN !== cannons.steered) {
            return;
        }

        this.updateLoaded(speedMod, loaded);
    }

    updateLoaded(speedMod, loaded) {
        const settingN = this.settingN;
        if(settingN === cannons.instant) {
            this.player.fire(speedMod);
            return;
        }

        if(this.holds != null) {
            this.updateSwing(speedMod);
            return;
        }

        if(settingN === cannons.spinning) {
            this.movie.angle += 8;
            return;
        }

        if(settingN === cannons.steered) {
            this.updateSteering(loaded);
            return;
        }

        if(settingN === cannons.checkpoint) {
            this.player.startX = this.movie.x;
            this.player.startY = this.movie.y - 60;
            this.movie.child("art.flaggy")?.gotoAndStop("show");
            this.player.fire(speedMod);

            return;
        }

        if(settingN === cannons.slowMotion) {
            this.movie.child("art.art.charge")?.gotoAndStop("charge");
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

        this.movie.angle = this.rot;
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
        this.movie.angle += this.motionR;
    }

    shoot() {
        this.inCannon = false;
        restart(this.movie, "art", "still", "fire");
        if(this.settingN === cannons.slowMotion) {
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
        player.movie.x = this.movie.x;
        player.movie.y = this.movie.y;
        this.movie.child("art")?.gotoAndStop("still");
        this.movie.child("art.art.window.puffle")?.gotoAndStop(this.game.playerColor);
        player.isIn = this;
    }
}
