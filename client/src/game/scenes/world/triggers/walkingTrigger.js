import { ClientPenguin } from "../../../penguin/clientPenguin";

export function onWalkingTrigger(scene) {
    const client = ClientPenguin.getClient();
    const walk = scene.movementManager.getWalk(client);
    if(!walk) {
        return;
    }

    const dx = walk.x - client.getX();
    const dy = walk.y - client.getY();
    const distance = Math.hypot(dx, dy);
    if(distance === 0) {
        return;
    }

    const lookAhead = Math.min(5, distance);
    const nextX = client.getX() + dx / distance * lookAhead;
    const nextY = client.getY() + dy / distance * lookAhead;
    if(!scene.collisionMap?.isWalkable(nextX, nextY)) {
        scene.movementManager.cancelMovement(client);
    }
}
