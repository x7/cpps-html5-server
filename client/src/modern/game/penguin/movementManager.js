import { getAnimation } from "../../../shared/animations/animations";
import * as animationKeys from "../../animations/animationKeys";
import { sendGatewayPacket } from "../../network/packets/packetUtil";
import { getGameClock, getWalkDelta, reportWalk } from "../../../shared/game/penguin/walkReport.js";
import { sendMovementPacket, sendWalkDonePacket } from "../../network/packets/penguin/movementPacket";
import { PACKET_STOP_ANIMATION } from "../../network/packetTypes";
import { onPlayerMoveDone } from "../puffles/treasureHunt.js";

const WADDLE_ANIMATIONS = {
    "left": animationKeys.PENGUIN_WADDLE_LEFT,
    "right": animationKeys.PENGUIN_WADDLE_RIGHT,
    "up": animationKeys.PENGUIN_WADDLE_UP,
    "down": animationKeys.PENGUIN_WADDLE_DOWN,
    "top_left": animationKeys.PENGUIN_WADDLE_UP_TOP_LEFT,
    "top_right": animationKeys.PENGUIN_WADDLE_UP_TOP_RIGHT,
    "bottom_left": animationKeys.PENGUIN_WADDLE_DOWN_BOTTOM_LEFT,
    "bottom_right": animationKeys.PENGUIN_WADDLE_DOWN_BOTTOM_RIGHT
};

export default class MovementManager {
    constructor() {
        this.walks = new Map();
        this.clientWalks = 0;
        this.speed = 3;
        this.frameTime = 1000 / 60;
        this.frameDeltas = [];
        this.maxFrameDeltas = 30;
        this.skating = null;
    }

    moveTo(penguin, pose, x, y, onArrive = null) {
        const velocity = this.walks.get(penguin)?.velocity;
        this.endWalk(penguin);
        penguin.stopAnimation();
        this.walks.set(penguin, {
            pose: pose.toLowerCase(),
            startX: penguin.getX(),
            startY: penguin.getY(),
            x: x,
            y: y,
            time: 0,
            startClock: getGameClock(penguin),
            velocity: velocity,
            animationPlaying: false,
            onArrive: onArrive
        });

        if(penguin.isLocalPlayer()) {
            this.clientWalks += 1;
            sendMovementPacket(x, y, pose);
        }
    }

    endWalk(penguin, stopped = false) {
        const walk = this.walks.get(penguin);
        this.walks.delete(penguin);
        reportWalk(penguin, walk, stopped, sendWalkDonePacket);
    }

    getClientWalks() {
        return this.clientWalks;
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
        penguin.stopAnimation();
        this.finishPose(penguin, walk);

        if(penguin.isLocalPlayer()) {
            sendGatewayPacket(PACKET_STOP_ANIMATION);
        }
    }

    playAfterWalk(penguin, animation) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return false;
        }

        walk.endAnimation = animation;

        return true;
    }

    finishPose(penguin, walk) {
        const animation = walk.endAnimation;
        if(animation == null) {
            penguin.setPose(walk.pose);
            return;
        }

        penguin.playAnimation(animation.animationKey, animation.body, animation.overlay);
    }

    stopForEmote(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        this.endWalk(penguin);

        if(penguin.isLocalPlayer()) {
            sendMovementPacket(Math.round(penguin.getX()), Math.round(penguin.getY()), walk.pose);
            return;
        }

        penguin.setX(walk.x);
        penguin.setY(walk.y);
    }

    update(delta) {
        this.frameDeltas.push(delta);
        if(this.frameDeltas.length > this.maxFrameDeltas) {
            this.frameDeltas.shift();
        }

        const screenDelta = this.getScreenDelta();
        for(const [penguin, walk] of this.walks) {
            this.walk(penguin, walk, getWalkDelta(penguin, walk, screenDelta));
        }
    }

    getScreenDelta() {
        const sortedDeltas = [...this.frameDeltas].sort((a, b) => a - b);

        return sortedDeltas[Math.floor(sortedDeltas.length / 2)];
    }

    walk(penguin, walk, delta) {
        if(penguin.getPenguinContainer() == null) {
            this.walks.delete(penguin);
            return;
        }

        if(!walk.animationPlaying) {
            const animationKey = WADDLE_ANIMATIONS[walk.pose];
            const animation = getAnimation(animationKey);
            penguin.playAnimation(animationKey, animation[0], animation[1]);
            walk.animationPlaying = true;
        }

        if(this.skating != null) {
            this.skate(penguin, walk, delta);
            return;
        }

        const distanceX = walk.x - penguin.getX();
        const distanceY = walk.y - penguin.getY();
        const distance = Math.hypot(distanceX, distanceY);
        const step = this.speed * delta / this.frameTime;
        walk.time += Math.min(delta, distance * this.frameTime / this.speed);

        if(distance <= step) {
            this.arrive(penguin, walk);
            return;
        }

        penguin.setX(penguin.getX() + distanceX / distance * step);
        penguin.setY(penguin.getY() + distanceY / distance * step);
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
        onPlayerMoveDone(penguin);
        walk.onArrive?.();
    }
}
