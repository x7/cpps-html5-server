import { getAnimation } from "../../../shared/animations/animations";
import * as animationKeys from "../../animations/animationKeys";
import { getManager } from "../../network/network";
import { sendMovementPacket } from "../../network/packets/penguin/movementPacket";
import { SERVER_VERIFY_PACKET } from "../../network/topics";
import { PACKET_STOP_ANIMATION } from "../../network/packetTypes";
import { ClientPenguin } from "./clientPenguin";
import { onPlayerMoveDone } from "../puffles/puffleTrickHelper";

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
    }

    moveTo(penguin, pose, x, y, onArrive = null) {
        penguin.stopAnimation();
        this.walks.set(penguin, { pose: pose.toLowerCase(), x: x, y: y, animationPlaying: false, onArrive: onArrive });

        if(penguin instanceof ClientPenguin) {
            this.clientWalks += 1;
            sendMovementPacket(x, y, pose);
        }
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

        this.walks.delete(penguin);
        penguin.stopAnimation();
        this.finishPose(penguin, walk);

        if(penguin instanceof ClientPenguin) {
            getManager().send(SERVER_VERIFY_PACKET, { "packet_type": PACKET_STOP_ANIMATION });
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
        const end = walk.endAnimation;
        if(end == null) {
            penguin.setPose(walk.pose);
            return;
        }

        penguin.playAnimation(end.animationKey, end.body, end.overlay);
    }

    stopForEmote(penguin) {
        const walk = this.walks.get(penguin);
        if(walk == null) {
            return;
        }

        this.walks.delete(penguin);

        if(penguin instanceof ClientPenguin) {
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
            this.walk(penguin, walk, screenDelta);
        }
    }

    getScreenDelta() {
        const sorted = [...this.frameDeltas].sort((a, b) => a - b);

        return sorted[Math.floor(sorted.length / 2)];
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

        const dx = walk.x - penguin.getX();
        const dy = walk.y - penguin.getY();
        const distance = Math.sqrt(dx * dx + dy * dy);
        const step = this.speed * delta / this.frameTime;

        if(distance <= step) {
            penguin.setX(walk.x);
            penguin.setY(walk.y);
            this.cancelMovement(penguin);
            onPlayerMoveDone(penguin);
            walk.onArrive?.();
            return;
        }

        penguin.setX(penguin.getX() + dx / distance * step);
        penguin.setY(penguin.getY() + dy / distance * step);
        penguin.state = "animation";
    }
}
