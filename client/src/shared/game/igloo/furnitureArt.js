export const WALL_ROTATIONS = { left: 1, center: 2, right: 3 };

export function countFrames(item) {
    const { texture } = item.art;

    return countInARow((frame) => texture.has(`art/${item.data.rotation}/${frame}`));
}

export function countRotations(item) {
    const { texture } = item.art;

    return countInARow((rotation) => texture.has(`under/${rotation}`) || texture.has(`art/${rotation}/1`));
}

function countInARow(exists) {
    let count = 0;
    while(exists(count + 1)) {
        count++;
    }

    return count;
}

export function setFurnitureRotation(item, rotation) {
    item.data.rotation = Math.min(rotation, Math.max(countRotations(item), 1));
    showFurnitureFrame(item);
}

export function rotateFurniture(item, step) {
    const rotations = countRotations(item);
    if(rotations <= 1) {
        return;
    }

    item.data.rotation = wrapFrame(item.data.rotation + step, rotations);
    if(!item.art.texture.has(`art/${item.data.rotation}/${item.data.frame}`)) {
        item.data.frame = 1;
    }

    showFurnitureFrame(item);
}

export function changeFurnitureArt(item, step) {
    item.data.frame = wrapFrame(item.data.frame + step, countFrames(item));
    showFurnitureFrame(item);
}

function wrapFrame(frame, total) {
    if(frame > total) {
        return 1;
    }

    if(frame < 1) {
        return total;
    }

    return frame;
}

function showFurnitureFrame(item) {
    const { rotation, frame } = item.data;
    showLayer(item.under, `under/${rotation}`);
    showLayer(item.art, `art/${rotation}/${frame}`);
    showLayer(item.over, `over/${rotation}`);
}

function showLayer(image, frameName) {
    image.visible = image.texture.has(frameName);
    if(image.visible) {
        image.setFrame(frameName);
    }
}
