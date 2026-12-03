import { sendMovementPacket } from "../../../../../network/packets/penguin/movementPacket";
import { ClientPenguin } from "../../../../penguin/clientPenguin";

const ESCALATORS = [
    { from: [530, 682], to: [604, 350] },
    { from: [924, 354], to: [986, 709] }
];

export function rideEscalator(scene, index) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    const duration = 12500;
    const { from, to } = ESCALATORS[index];
    const ride = { progress: 0 };

    penguin.movementLocked = true;
    scene.movementManager.cancelMovement(penguin);
    penguin.setX(from[0]);
    penguin.setY(from[1]);
    sendMovementPacket(to[0], to[1], penguin.pose);

    scene.events.once("shutdown", () => {
        penguin.movementLocked = false;
    });

    scene.tweens.add({
        targets: ride,
        progress: 1,
        duration: duration,
        onUpdate: () => {
            penguin.setX(from[0] + (to[0] - from[0]) * ride.progress);
            penguin.setY(from[1] + (to[1] - from[1]) * ride.progress);
        },
        onComplete: () => {
            penguin.movementLocked = false;
        }
    });
}

export function walkToPoint(scene, x, y) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    const pose = penguin.getPose(x, y);
    penguin.setPose(pose, false, true);
    scene.movementManager.moveTo(penguin, pose, x, y);
}
