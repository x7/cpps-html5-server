import { getGameClock, getWalkDelta, reportWalk } from "../../../shared/game/penguin/walkReport.js";
import { sendMovementPacket, sendWalkDonePacket } from "../../network/packets/penguin/movementPacket.js";
import { checkFieldOpSpot, setOnFieldOpSpot } from "../scenes/interfaces/epfphone/epfphoneFieldOps.js";
import { checkTriggers } from "../scenes/world/rooms/roomSceneHelper.js";

export default class MovementManager {
    constructor(scene) {
        this.scene = scene;
        this.walks = new Map();
        this.speed = 8;
        this.frameTime = 1000 / 24;
        this.skating = null;
        this.waddleFrames = { down: 9, bottom_left: 10, left: 11, top_left: 12, up: 13, top_right: 14, right: 15, bottom_right: 16 };
    }

    moveTo(penguin, x, y, onArrive = null) {
        const pose = penguin.getPose(x, y);
        const startX = penguin.getX();
        const startY = penguin.getY();
        const velocity = this.walks.get(penguin)?.velocity;

        this.endWalk(penguin);
        this.walks.set(penguin, {
            pose: pose,
            startX: startX,
            startY: startY,
            x: x,
            y: y,
            duration: Math.hypot(x - startX, y - startY) * this.frameTime / this.speed,
            time: 0,
            startClock: getGameClock(penguin),
            velocity: velocity,
            onArrive: onArrive
        });
        penguin.playFrame(this.waddleFrames[pose]);
        if(penguin.isLocalPlayer()) {
            setOnFieldOpSpot(false);
        }
    }

    endWalk(penguin, stopped = false) {
        const walk = this.walks.get(penguin);
        this.walks.delete(penguin);
        reportWalk(penguin, walk, stopped, sendWalkDonePacket);
    }

    isMoving(penguin) {
        return this.walks.has(penguin);
    }

    getWalk(penguin) {
        return this.walks.get(penguin);
    }

    cancelMovement(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        this.endWalk(penguin, true);
        penguin.setPose(walk.pose);
    }

    stopForAction(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        this.cancelMovement(penguin);
        if(penguin.isLocalPlayer()) {
            sendMovementPacket(Math.round(penguin.getX()), Math.round(penguin.getY()), walk.pose);
        }
    }

    finishMovement(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        penguin.setX(walk.x);
        penguin.setY(walk.y);
        this.cancelMovement(penguin);
    }

    update(delta) {
        for(const [penguin, walk] of this.walks) {
            this.walk(penguin, walk, getWalkDelta(penguin, walk, delta));
        }
    }

    walk(penguin, walk, delta) {
        if(penguin.getPenguinContainer() == null) {
            this.walks.delete(penguin);
            return;
        }

        if(this.skating != null) {
            this.skate(penguin, walk, delta);
            return;
        }

        walk.time = Math.min(walk.time + delta, walk.duration);
        if(walk.time >= walk.duration) {
            this.arrive(penguin, walk);
            return;
        }

        const progress = walk.time / walk.duration;
        penguin.setX(Math.round(walk.startX + (walk.x - walk.startX) * progress));
        penguin.setY(Math.round(walk.startY + (walk.y - walk.startY) * progress));
    }

    skate(penguin, walk, delta) {
        walk.time += delta;
        const walkSpeed = this.speed * 1000 / this.frameTime;
        if(this.skating.move(penguin, walk, delta, walkSpeed)) {
            this.arrive(penguin, walk);
        }
    }

    arrive(penguin, walk) {
        penguin.setX(walk.x);
        penguin.setY(walk.y);
        this.cancelMovement(penguin);
        this.scene.events.emit("player-arrived");

        if(walk.onArrive != null) {
            walk.onArrive();
            return;
        }

        if(penguin.isLocalPlayer()) {
            checkFieldOpSpot(penguin);
            checkTriggers(this.scene);
        }
    }
}
