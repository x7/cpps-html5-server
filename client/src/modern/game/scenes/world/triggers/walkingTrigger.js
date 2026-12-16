import { ClientPenguin } from "../../../penguin/clientPenguin";

export function onWalkingTrigger(scene) {
    const client = ClientPenguin.getClient();
    const walk = scene.movementManager.getWalk(client);
    if(!walk) {
        return;
    }

    const distanceX = walk.x - client.getX();
    const distanceY = walk.y - client.getY();
    const distance = Math.hypot(distanceX, distanceY);
    if(distance === 0) {
        return;
    }

    const lookAhead = Math.min(5, distance);
    const nextX = client.getX() + distanceX / distance * lookAhead;
    const nextY = client.getY() + distanceY / distance * lookAhead;
    if(!scene.collisionMap?.isWalkable(nextX, nextY)) {
        scene.movementManager.cancelMovement(client);
    }
}

export function getWalkEnd(scene, penguin, x, y) {
    const startX = penguin.getX();
    const startY = penguin.getY();
    const length = Math.hypot(x - startX, y - startY);
    if(scene.collisionMap == null || length === 0) {
        return { x: x, y: y };
    }

    const dirX = (x - startX) / length;
    const dirY = (y - startY) / length;
    for(let position = 0; position < length; position++) {
        const ahead = Math.min(position + 5, length);
        if(!scene.collisionMap.isWalkable(startX + dirX * ahead, startY + dirY * ahead)) {
            return { x: Math.round(startX + dirX * position), y: Math.round(startY + dirY * position) };
        }
    }

    return { x: x, y: y };
}
