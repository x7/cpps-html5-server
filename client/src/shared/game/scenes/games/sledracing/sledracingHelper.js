import { addNextTile, drawPlayer, setArtFrame, showMessageFrame, updateCamera, updateTiles } from './sledracingArt.js';
import { FRAME_DURATION, moveRace, startRace } from './sledracingGame.js';

export const WAIT_FRAME = 10;

const READY_FRAME = 20;
const GO_FRAME = 68;
const START_TILES = 4;
const MAX_FRAMES_PER_UPDATE = 5;

export function drawStart(scene) {
    for(let i = 0; i < START_TILES; i++) {
        addNextTile(scene);
    }

    for(const player of scene.race.players) {
        setArtFrame(scene, player, 1);
        drawPlayer(scene, player, 0, 0);
    }

    showMessageFrame(scene);
    updateCamera(scene);
}

export function showCountdown(scene) {
    if(scene.messageFrame !== WAIT_FRAME) {
        return;
    }

    scene.messageFrame = READY_FRAME;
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
    if(scene.messageFrame === GO_FRAME) {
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
    scene.unplayedTime = Math.min(scene.unplayedTime + delta, FRAME_DURATION * MAX_FRAMES_PER_UPDATE);
    while(scene.unplayedTime >= FRAME_DURATION) {
        scene.unplayedTime -= FRAME_DURATION;
        playFrame(scene);
    }
}
