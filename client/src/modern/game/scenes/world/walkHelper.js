import { ClientPenguin } from "../../penguin/clientPenguin";

export function walkToPoint(scene, x, y) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    const pose = penguin.getPose(x, y);
    if(pose === "unknown_pose") {
        return;
    }

    penguin.setPose(pose, false, true);
    scene.movementManager.moveTo(penguin, pose, x, y);
}
