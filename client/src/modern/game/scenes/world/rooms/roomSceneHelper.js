export function checkHitTriggers(scene) {
    const x = scene.client.getX();
    const y = scene.client.getY();
    for(const [trigger, callback] of scene.hitTriggers) {
        if(hitTest(scene, trigger, x, y)) {
            runTrigger(scene, callback);
        }
    }
}

export function runTrigger(scene, callback) {
    if(scene.leftForGame || scene.movementManager.isMoving(scene.client)) {
        return;
    }

    callback();
}

export function hitTest(scene, trigger, x, y) {
    const localX = Math.floor(x - trigger.x + trigger.width * trigger.originX);
    const localY = Math.floor(y - trigger.y + trigger.height * trigger.originY);
    if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
        return false;
    }

    return scene.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
}

export function createCollisionMap(scene, x, y, atlasKey, frameKey) {
    const texture = scene.textures.get(atlasKey);
    const frame = texture.get(frameKey);
    const width = frame.width;
    const height = frame.height;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(texture.source[0].image, frame.x, frame.y, width, height, 0, 0, width, height);

    const pixels = ctx.getImageData(0, 0, width, height).data;
    const blocked = new Uint8Array(width * height);
    for(let i = 0; i < blocked.length; i++) {
        blocked[i] = pixels[i * 4 + 3] > 10 ? 1 : 0;
    }

    const left = x - width / 2;
    const top = y - height / 2;

    return {
        isWalkable(worldX, worldY) {
            const mapX = Math.floor(worldX - left);
            const mapY = Math.floor(worldY - top);
            if(mapX < 0 || mapY < 0 || mapX >= width || mapY >= height) {
                return true;
            }

            return blocked[mapY * width + mapX] === 0;
        }
    };
}
