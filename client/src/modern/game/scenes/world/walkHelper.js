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

export function walkToTrigger(scene, trigger, x, y, onTrigger) {
    const penguin = ClientPenguin.getClient();
    if(isOnTrigger(scene, trigger, penguin.getX(), penguin.getY())) {
        onTrigger();
        return;
    }

    walkToPoint(scene, x, y);
}

function isOnTrigger(scene, trigger, x, y) {
    const localX = Math.floor(x - trigger.x + trigger.displayOriginX);
    const localY = Math.floor(y - trigger.y + trigger.displayOriginY);
    if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
        return false;
    }

    return scene.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
}
