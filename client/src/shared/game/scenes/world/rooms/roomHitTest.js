export function hitTest(scene, trigger, x, y) {
    const point = trigger.getWorldTransformMatrix().applyInverse(x, y);
    const localX = Math.floor(point.x + trigger.displayOriginX);
    const localY = Math.floor(point.y + trigger.displayOriginY);
    if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
        return false;
    }

    return scene.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
}
