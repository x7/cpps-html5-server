import { walkToPoint } from "../scenes/world/walkHelper";

const FIRST_STEP = 5;

export class RoomMouseMovement {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;

        scene.input.on("pointerdown", (pointer, clickedObjects) => {
            const clickedButton = clickedObjects.some((object) => object.listenerCount("pointerup") > 0 || object.listenerCount("pointerdown") > 0);
            if(!clickedButton && !penguin.movementLocked) {
                this.clickFloor(pointer.worldX, pointer.worldY);
            }
        });

        scene.input.on("pointermove", (pointer) => {
            const pose = penguin.getPose(pointer.worldX, pointer.worldY);
            if(pose !== "unknown_pose" && pose !== penguin.pose) {
                penguin.setPose(pose);
            }
        });
    }

    clickFloor(x, y) {
        const pose = this.penguin.getPose(x, y);
        if(pose === "unknown_pose") {
            return;
        }

        let stepX = this.penguin.getX();
        let stepY = this.penguin.getY();
        if(pose.endsWith("left")) {
            stepX -= FIRST_STEP;
        }

        if(pose.endsWith("right")) {
            stepX += FIRST_STEP;
        }

        if(pose === "up" || pose.startsWith("top")) {
            stepY -= FIRST_STEP;
        }

        if(pose === "down" || pose.startsWith("bottom")) {
            stepY += FIRST_STEP;
        }

        if(this.scene.collisionMap.isWalkable(stepX, stepY)) {
            this.movePlayer(x, y);
        }
    }

    movePlayer(x, y) {
        walkToPoint(this.scene, x, y);
    }
}
