import { sendMovementPacket } from "../../network/packets/penguin/movementPacket.js";
import { checkTriggers } from "../scenes/world/rooms/roomSceneHelper.js";

export default class MovementManager {
    constructor(scene) {
        this.scene = scene;
        this.walks = new Map();
        this.speed = 8;
        this.frameTime = 1000 / 24;
        this.waddleFrames = { down: 9, bottom_left: 10, left: 11, top_left: 12, up: 13, top_right: 14, right: 15, bottom_right: 16 };
    }

    moveTo(penguin, x, y, onArrive = null) {
        const pose = penguin.getPose(x, y);
        const startX = penguin.getX();
        const startY = penguin.getY();

        this.walks.set(penguin, {
            pose: pose,
            startX: startX,
            startY: startY,
            x: x,
            y: y,
            duration: Math.hypot(x - startX, y - startY) / this.speed,
            time: 0,
            onArrive: onArrive
        });
        penguin.playFrame(this.waddleFrames[pose]);
    }

    isMoving(penguin) {
        return this.walks.has(penguin);
    }

    cancelMovement(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        this.walks.delete(penguin);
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
            this.walk(penguin, walk, delta);
        }
    }

    walk(penguin, walk, delta) {
        if(penguin.getPenguinContainer() == null) {
            this.walks.delete(penguin);
            return;
        }

        walk.time += delta / this.frameTime;
        if(walk.time >= walk.duration) {
            penguin.setX(walk.x);
            penguin.setY(walk.y);
            this.cancelMovement(penguin);
            this.arrive(penguin, walk);

            return;
        }

        const progress = walk.time / walk.duration;
        penguin.setX(Math.round(walk.startX + (walk.x - walk.startX) * progress));
        penguin.setY(Math.round(walk.startY + (walk.y - walk.startY) * progress));
    }

    arrive(penguin, walk) {
        if(walk.onArrive != null) {
            walk.onArrive();
            return;
        }

        if(penguin.isLocalPlayer()) {
            checkTriggers(this.scene);
        }
    }
}
