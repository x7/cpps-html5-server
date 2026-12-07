import { onWalkingTrigger } from "../scenes/world/triggers/walkingTrigger.js";

export class RoomMouseMovement {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        this.scene.input.on("pointerdown", (pointer, clickedObjects) => {
            if(clickedObjects.some((obj) => obj.listenerCount("pointerup") > 0 || obj.listenerCount("pointerdown") > 0)) {
                return;
            }

            this.movePlayer(pointer.worldX, pointer.worldY);
        });

        this.scene.input.on("pointermove", (pointer) => {
            if(scene.movementManager.isMoving(penguin)) {
                return;
            }

            const pose = penguin.getPose(pointer.worldX, pointer.worldY + 80);
            if(pose == penguin.pose) {
                return;
            }

            penguin.setPose(pose);
        });
    }

    movePlayer(x, y) {
        const minDistance = 20;
        const target = onWalkingTrigger(this.scene, this.penguin, x, y);
        const distance = Math.hypot(target.x - this.penguin.getX(), target.y - this.penguin.getY());
        if(distance <= minDistance) {
            return;
        }

        this.scene.movementManager.moveTo(this.penguin, target.x, target.y);
    }
}
