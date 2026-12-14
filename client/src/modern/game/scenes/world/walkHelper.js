import { ClientPenguin } from "../../penguin/clientPenguin";
import { getWalkEnd } from "./triggers/walkingTrigger";

export function walkToPoint(scene, x, y, onArrive = null) {
    const penguin = ClientPenguin.getClient();
    if(penguin.movementLocked) {
        return;
    }

    const end = getWalkEnd(scene, penguin, x, y);
    let pose = penguin.getPose(x, y);
    if(pose === "unknown_pose" && onArrive == null) {
        return;
    }

    if(pose === "unknown_pose") {
        pose = penguin.pose ?? "down";
    }

    penguin.setPose(pose, false, true);
    scene.movementManager.moveTo(penguin, pose, end.x, end.y, onArrive);
}
