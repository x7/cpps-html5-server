import { addCareImage } from "./careImageHelper";

const AREA_SCALE = 1.2;

const PET_TIME = 800;
const PET_DISTANCE = 72;
const POKE_TIME = 400;
const POKE_DISTANCE = 2;
const TICKLE_TIME = 800;
const TICKLE_DISTANCE = 12;
const TICKLE_TURNS = 2;

export function createGestureAreas(scene, onGesture) {
    return [createArea(scene, "body", onGesture), createArea(scene, "hair", onGesture)];
}

function createArea(scene, name, onGesture) {
    const area = addCareImage(scene, 0, 0, `area/${name}`);
    area.setScale(AREA_SCALE);
    area.setAlpha(0.001);
    area.setInteractive({ pixelPerfect: true });
    area.on("pointerdown", (pointer) => startGesture(scene, name, pointer, onGesture));

    return area;
}

function startGesture(scene, area, { x, y }, onGesture) {
    const startTime = scene.time.now;
    scene.gesture = { area, startX: x, startY: y, startTime, tickle: createTickle(x, y, startTime), onGesture };
}

function finishGesture(scene, name) {
    const { onGesture } = scene.gesture;
    scene.gesture = null;
    onGesture(name);
}

export function trackGesture(scene, pointer) {
    const { gesture } = scene;
    if(gesture == null || !pointer.isDown) {
        return;
    }

    if(gesture.area === "hair" && isPetting(scene, gesture, pointer)) {
        finishGesture(scene, "pet");
        return;
    }

    if(gesture.area === "body" && isTickling(scene, gesture, pointer)) {
        finishGesture(scene, "tickle");
    }
}

export function endGesture(scene, pointer) {
    const { gesture } = scene;
    if(gesture == null) {
        return;
    }

    const quick = scene.time.now - gesture.startTime <= POKE_TIME;
    const still = Math.abs(pointer.x - gesture.startX) <= POKE_DISTANCE;
    if(gesture.area === "body" && quick && still) {
        finishGesture(scene, "poke");
        return;
    }

    scene.gesture = null;
}

function isPetting(scene, gesture, pointer) {
    const distance = Math.max(Math.abs(pointer.x - gesture.startX), Math.abs(pointer.y - gesture.startY));

    return scene.time.now - gesture.startTime <= PET_TIME && distance >= PET_DISTANCE;
}

function createTickle(x, y, startTime) {
    return {
        startTime,
        turns: 0,
        across: { turnedAt: x, position: x, direction: 0 },
        down: { turnedAt: y, position: y, direction: 0 }
    };
}

function isTickling(scene, gesture, { x, y }) {
    const { tickle } = gesture;
    if(scene.time.now - tickle.startTime > TICKLE_TIME) {
        tickle.startTime = scene.time.now;
        tickle.across.turnedAt = tickle.across.position;
        tickle.down.turnedAt = tickle.down.position;
    }

    if(hasTurned(tickle.across, x)) {
        tickle.turns++;
    }

    if(hasTurned(tickle.down, y)) {
        tickle.turns++;
    }

    return tickle.turns >= TICKLE_TURNS;
}

function hasTurned(movement, position) {
    const previousDirection = movement.direction;
    const direction = Math.sign(position - movement.position);
    movement.position = position;
    if(direction === 0 || direction === previousDirection) {
        return false;
    }

    movement.direction = direction;
    if(previousDirection === 0 || Math.abs(position - movement.turnedAt) < TICKLE_DISTANCE) {
        return false;
    }

    movement.turnedAt = position;

    return true;
}
