import { ClientPenguin } from "../../penguin/clientPenguin";

export function walkToPoint(scene, x, y, onArrive = null) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    let pose = penguin.getPose(x, y);
    if(pose === "unknown_pose" && onArrive == null) {
        return;
    }

    if(pose === "unknown_pose") {
        pose = penguin.pose ?? "down";
    }

    penguin.setPose(pose, false, true);
    scene.movementManager.moveTo(penguin, pose, x, y, onArrive);
}
