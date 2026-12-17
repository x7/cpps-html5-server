import { onWalkingTrigger } from "../scenes/world/triggers/walkingTrigger.js";
import { sendMovementPacket } from "../../network/packets/penguin/movementPacket.js";

export class RoomMouseMovement {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;
        this.locked = false;

        this.scene.input.on("pointerdown", (pointer, clickedObjects) => {
            if(this.scene.editing || this.scene.isOverButton() || clickedObjects.some((object) => object.listenerCount("pointerup") > 0 || object.listenerCount("pointerdown") > 0)) {
                return;
            }

            this.movePlayer(pointer.worldX, pointer.worldY);
        });

        this.scene.input.on("pointermove", (pointer) => {
            if(this.locked || scene.movementManager.isMoving(penguin) || penguin.isPlayingAction()) {
                return;
            }

            const pose = penguin.getPoseToPointer(pointer);
            if(pose == penguin.pose) {
                return;
            }

            penguin.setPose(pose);
        });
    }

    movePlayer(x, y) {
        if(this.locked) {
            return;
        }

        this.walkTo(x, y);
    }

    walkTo(x, y, onArrive = null) {
        const minDistance = 20;
        const target = onWalkingTrigger(this.scene, this.penguin, x, y);
        const distance = Math.hypot(target.x - this.penguin.getX(), target.y - this.penguin.getY());
        if(distance <= minDistance) {
            onArrive?.();
            return;
        }

        this.scene.movementManager.moveTo(this.penguin, target.x, target.y, onArrive);
        sendMovementPacket(Math.round(target.x), Math.round(target.y), this.penguin.getPose(target.x, target.y));
    }
}
