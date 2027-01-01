import Phaser from "phaser";

const SPOT_GAP = 10;
const STEP_LENGTH = 20;
const MAX_TRIES = 30;
const SPAWN_RANGE = 60;
const FLOOR_COLOUR = 128;
const DEFAULT_SPOT = { x: 760, y: 640 };

export function getFloorSpots(scene, areasKey) {
    const image = scene.textures.get(areasKey).getSourceImage();
    const { width, height } = image;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);

    const pixels = context.getImageData(0, 0, width, height).data;

    return getSpots({ x: 0, y: 0, width, height }, (x, y) => pixels[(y * width + x) * 4] >= FLOOR_COLOUR);
}

export function getSpots(bounds, isInside) {
    const spots = [];
    for(let y = Math.ceil(bounds.y); y < bounds.y + bounds.height; y += SPOT_GAP) {
        for(let x = Math.ceil(bounds.x); x < bounds.x + bounds.width; x += SPOT_GAP) {
            spots.push({ x, y });
        }
    }

    return spots.filter((spot) => isInside(spot.x, spot.y));
}

export function pickFloorSpot(scene) {
    return pickSpot(scene.floorSpots, (spot) => isWalkable(scene, spot)) ?? DEFAULT_SPOT;
}

export function pickSpotInReach(scene, from) {
    return pickSpot(scene.floorSpots, (spot) => isPathClear(scene, from, spot)) ?? pickFloorSpot(scene);
}

export function pickSpawnSpot(scene) {
    if(scene.floorSpots.length === 0) {
        return DEFAULT_SPOT;
    }

    const middle = Phaser.Math.GetCentroid(scene.floorSpots);
    const nearby = scene.floorSpots.filter((spot) => Phaser.Math.Distance.BetweenPoints(spot, middle) <= SPAWN_RANGE);

    return pickSpot(nearby, (spot) => isWalkable(scene, spot)) ?? pickFloorSpot(scene);
}

export function respawnPlayer(scene, penguin, sendMovement) {
    const spot = pickSpawnSpot(scene);
    scene.movementManager.cancelMovement(penguin);
    penguin.setX(spot.x);
    penguin.setY(spot.y);
    sendMovement(spot.x, spot.y, penguin.pose ?? "down");
}

function pickSpot(spots, isAllowed) {
    for(let tries = 0; tries < MAX_TRIES && spots.length > 0; tries++) {
        const spot = Phaser.Utils.Array.GetRandom(spots);
        if(isAllowed(spot)) {
            return spot;
        }
    }

    return null;
}

function isWalkable(scene, spot) {
    return scene.collisionMap.isWalkable(spot.x, spot.y);
}

function isPathClear(scene, from, spot) {
    const steps = Math.ceil(Phaser.Math.Distance.BetweenPoints(from, spot) / STEP_LENGTH);
    for(let step = 1; step <= steps; step++) {
        const x = Phaser.Math.Linear(from.x, spot.x, step / steps);
        const y = Phaser.Math.Linear(from.y, spot.y, step / steps);
        if(!scene.collisionMap.isWalkable(x, y)) {
            return false;
        }
    }

    return true;
}
