export function onWalkingTrigger(scene, penguin, x, y) {
    const margin = 40;
    const barHeight = 60;
    const targetX = Math.round(Math.min(Math.max(x, margin), scene.scale.width - margin));
    const targetY = Math.round(Math.min(Math.max(y, margin), scene.scale.height - margin - barHeight));
    const startX = Math.round(penguin.getX());
    const startY = Math.round(penguin.getY());

    const steps = Math.round(Math.hypot(targetX - startX, targetY - startY) / 2);
    let result = { x: startX, y: startY };
    for(let i = 1; i <= steps; i++) {
        const posX = Math.round(startX + (targetX - startX) * i / steps);
        const posY = Math.round(startY + (targetY - startY) * i / steps);
        if(!scene.collisionMap.isWalkable(posX, posY)) {
            break;
        }

        result = { x: posX, y: posY };
    }

    return result;
}
