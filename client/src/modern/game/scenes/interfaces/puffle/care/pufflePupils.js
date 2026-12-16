const FOLLOW_SPEED = 0.3;
const FOLLOW_DELAY = 10;
const TIRED_HEIGHT = 0.4;
const LOOK_AHEAD_TIME = 200;

export function createPupils(image, tired, artScale) {
    const { x, y, maxRight, maxDown } = image.frame.customData.pupils;
    const pupils = { image, tired, artScale, socketX: x, socketY: y, maxRight, maxDown, locked: false };
    pupils.x = Math.floor(maxRight / 2);
    pupils.y = Math.floor(maxDown / 2);
    placePupils(pupils);

    return pupils;
}

function placePupils({ image, artScale, socketX, socketY, x, y }) {
    image.setPosition((socketX + x) * artScale, (socketY + y) * artScale);
}

export function followPointer(scene, pupils, delta) {
    if(pupils.locked) {
        return;
    }

    const pointer = scene.input.activePointer;
    const across = Math.min(pointer.x / scene.scale.width, 1);
    const down = Math.min(pointer.y / scene.scale.height, 1);
    const targetX = Math.floor(across * pupils.maxRight);
    const targetY = Math.floor((pupils.tired ? Math.max(down, TIRED_HEIGHT) : down) * pupils.maxDown);
    const amount = 1 - Math.pow(1 - FOLLOW_SPEED, delta / FOLLOW_DELAY);
    pupils.x += (targetX - pupils.x) * amount;
    pupils.y += (targetY - pupils.y) * amount;
    placePupils(pupils);
}

export function lookAhead(scene, pupils, onComplete) {
    pupils.locked = true;
    scene.tweens.add({
        targets: pupils,
        x: Math.floor(pupils.maxRight / 2),
        y: Math.floor(pupils.maxDown / 2),
        duration: LOOK_AHEAD_TIME,
        ease: "Quad.easeInOut",
        onUpdate: () => placePupils(pupils),
        onComplete
    });
}
