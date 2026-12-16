import hillData from "../../../gamedata/games/sledracing/hills.json";
import { addNextTile, drawPlayer, setPose, showMessageFrame, updateCamera, updateTiles } from "./sledracingArt.js";
import { FRAME_DURATION, moveRace, startRace } from "./sledracingGame.js";

export const WAIT_FRAME = 10;

export const FINISH_GROUND = "F";

const LEVEL_GROUND = ".";
const LOWER_GROUND = "abcdefgh";
const ROWS_PER_TILE = 10;
const LEVEL_ROWS = Array(ROWS_PER_TILE).fill(LEVEL_GROUND.repeat(ROWS_PER_TILE));

export function drawStart(scene) {
    for(let i = 0; i < 4; i++) {
        addNextTile(scene);
    }

    for(const player of scene.race.players) {
        setPose(scene, player, "straight");
        drawPlayer(scene, player, 0, 0);
    }

    showMessageFrame(scene);
    updateCamera(scene);
}

export function showCountdown(scene) {
    if(scene.messageFrame !== WAIT_FRAME) {
        return;
    }

    scene.messageFrame = 20;
    scene.messagePlaying = true;
    showMessageFrame(scene);
}

function playMessages(scene) {
    if(!scene.messagePlaying) {
        return;
    }

    scene.messageFrame++;
    if(scene.messageFrame > scene.sledData.messages.length) {
        scene.messageFrame = 1;
        scene.messagePlaying = false;
    }

    showMessageFrame(scene);
    if(scene.messageFrame === 68) {
        startRace(scene.race);
    }
}

function playFrame(scene) {
    const { race } = scene;
    playMessages(scene);
    if(!race.started || race.over) {
        return;
    }

    moveRace(scene);
    if(race.over) {
        return;
    }

    updateCamera(scene);
    updateTiles(scene);
    scene.playersLayer.sort("depthKey");
}

export function updateGame(scene, delta) {
    scene.unplayedTime = Math.min(scene.unplayedTime + delta, FRAME_DURATION * 5);
    while(scene.unplayedTime >= FRAME_DURATION) {
        scene.unplayedTime -= FRAME_DURATION;
        playFrame(scene);
    }
}

export function getHill(waddle) {
    return hillData.hills[waddle] ?? hillData.hills[103];
}

export function getTileRows(tile) {
    return hillData.tiles[tile] ?? LEVEL_ROWS;
}

export function getGroundAt(ground, { x, y }, row) {
    if(y > 18000) {
        return FINISH_GROUND;
    }

    return ground[row]?.[Math.round(x / 20)] ?? LEVEL_GROUND;
}

export function getGroundHeight(ground) {
    if(ground === LEVEL_GROUND) {
        return 0;
    }

    const steps = LOWER_GROUND.includes(ground) ? -(LOWER_GROUND.indexOf(ground) + 1) : Number(ground);

    return steps * 10;
}
