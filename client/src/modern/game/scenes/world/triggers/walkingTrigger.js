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

export function getWalkEnd(scene, penguin, x, y) {
    const startX = penguin.getX();
    const startY = penguin.getY();
    const len = Math.hypot(x - startX, y - startY);
    if(scene.collisionMap == null || len === 0) {
        return { x: x, y: y };
    }

    const dirX = (x - startX) / len;
    const dirY = (y - startY) / len;
    for(let pos = 0; pos < len; pos++) {
        const ahead = Math.min(pos + 5, len);
        if(!scene.collisionMap.isWalkable(startX + dirX * ahead, startY + dirY * ahead)) {
            return { x: Math.round(startX + dirX * pos), y: Math.round(startY + dirY * pos) };
        }
    }

    return { x: x, y: y };
}
