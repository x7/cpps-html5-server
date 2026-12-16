import { sendMovementPacket } from "../../../../../network/packets/penguin/movementPacket";
import { ClientPenguin } from "../../../../penguin/clientPenguin";

const RIDE_TIME = 12500;

const ESCALATORS = {
    up: { from: { x: 530, y: 682 }, to: { x: 604, y: 350 } },
    down: { from: { x: 924, y: 354 }, to: { x: 986, y: 709 } }
};

export function rideEscalator(scene, direction) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    const { from, to } = ESCALATORS[direction];
    const ride = { progress: 0 };

    penguin.movementLocked = true;
    scene.movementManager.cancelMovement(penguin);
    penguin.setX(from.x);
    penguin.setY(from.y);
    sendMovementPacket(to.x, to.y, penguin.pose);

    scene.events.once("shutdown", () => {
        penguin.movementLocked = false;
    });

    scene.tweens.add({
        targets: ride,
        progress: 1,
        duration: RIDE_TIME,
        onUpdate: () => {
            penguin.setX(from.x + (to.x - from.x) * ride.progress);
            penguin.setY(from.y + (to.y - from.y) * ride.progress);
        },
        onComplete: () => {
            penguin.movementLocked = false;
        }
    });
}
