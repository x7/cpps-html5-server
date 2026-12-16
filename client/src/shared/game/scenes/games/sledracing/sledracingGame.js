import { drawPlayer, setArtFrame } from './sledracingArt.js';
import { FINISH_GROUND, getGroundAt, getGroundHeight, getHill, getTileRows } from './sledracingHill.js';
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";

export const FRAME_DURATION = 1000 / 24;

const MAX_SPEED = 20;
const BOOST_SPEED = 60;
const TURN_DISTANCE = 20;
const MAX_X = 180;
const GRAVITY = 2;
const SPEED_DECAY = 0.95;
const CRASH_DECAY = 0.9;
const FINISH_DECAY = 0.75;
const LANE_WIDTH = 40;
const MAX_PLAYERS = 4;
const PLAIN_SLED = 1;
const TOBOGGAN = 5021;
const GREEN_RACING_SLED = 5046;
const PINK_RACING_SLED = 5047;
const SLEDS = { [TOBOGGAN]: 2, [GREEN_RACING_SLED]: 3, [PINK_RACING_SLED]: 4 };

const CODE_FINISH = 0;
const CODE_CRASH = 1;
const CODE_JUMP = 2;
const CODE_MOVE = 100;
const CODE_SPEED = 400;

const ART_STRAIGHT = 1;
const ART_RIGHT = 2;
const ART_LEFT = 3;
const ART_JUMP = 4;
const ART_CRASH = 5;

const BOOST_SPEEDS = Array.from({ length: BOOST_SPEED }, (_, frame) => BOOST_SPEED * SPEED_DECAY ** (frame + 1));

const HAZARDS = {
    [FINISH_GROUND]: hitFinish,
    X: hitObstacle,
    I: hitIce
};

export function createRace(waddle, seat, playerList, sendMove) {
    const hill = getHill(waddle);
    const players = playerList.map((info, index) => ({
        seat: index,
        name: info.displayName,
        color: info.color,
        sled: SLEDS[info.hand] ?? PLAIN_SLED,
        isFinished: false,
        isStopped: false,
        isCrashed: false,
        isJumping: false,
        speed: 0,
        height: 0,
        fallSpeed: 0,
        x: (MAX_PLAYERS - index) * LANE_WIDTH,
        lastX: 0,
        y: 0
    }));

    return {
        hill: hill,
        ground: hill.flatMap(getTileRows),
        players: players,
        myPlayer: players[seat],
        sendMove: sendMove,
        sentX: 0,
        nextTile: 0,
        lastTileRow: 0,
        currentTime: 0,
        lastTime: 0,
        startTime: 0,
        gameTime: 0,
        started: false,
        over: false
    };
}

export function startRace(race) {
    race.started = true;
    race.startTime = race.currentTime;
    race.lastTime = race.currentTime;
}

export function turn(race, keys) {
    const { myPlayer } = race;
    if(!race.started || race.over || myPlayer.isCrashed || myPlayer.isJumping) {
        return;
    }

    myPlayer.x = Math.min(MAX_X, Math.max(0, myPlayer.x + getDirection(keys) * TURN_DISTANCE));
    if(race.sentX !== myPlayer.x) {
        race.sentX = myPlayer.x;
        sendCode(race, myPlayer.x + CODE_MOVE);
    }
}

function getDirection(keys) {
    if(keys.has(RIGHT) || keys.has(UP)) {
        return 1;
    }

    return keys.has(LEFT) || keys.has(DOWN) ? -1 : 0;
}

export function moveRace(scene) {
    const { race } = scene;
    race.currentTime += FRAME_DURATION;
    race.gameTime = race.currentTime - race.startTime;
    for(const player of race.players) {
        if(!race.over) {
            movePlayer(scene, player);
        }
    }

    race.lastTime = race.currentTime;
}

function movePlayer(scene, player) {
    const { race } = scene;
    const speed = getSpeed(scene, player);
    if(player.isStopped || race.over) {
        return;
    }

    player.speed = speed;
    player.y = Math.round(player.y + (race.currentTime - race.lastTime) / 40 * speed);

    const row = Math.round(player.y / 20);
    const ground = getGroundAt(race.ground, player, row);
    const shadowHeight = HAZARDS[ground] == null ? applyGround(race, player, getGroundHeight(ground)) : applyHazard(scene, player, ground);
    if(!player.isCrashed) {
        setArtFrame(scene, player, getArtFrame(player));
    }

    player.lastX = player.x;
    drawPlayer(scene, player, row, shadowHeight);
}

function getSpeed(scene, player) {
    const { speed } = player;
    if(player.isFinished) {
        return getFinishSpeed(scene, player, speed * FINISH_DECAY);
    }

    if(player.isCrashed) {
        return getCrashSpeed(scene, player, speed * CRASH_DECAY);
    }

    return speed < MAX_SPEED ? Math.min(speed + GRAVITY, MAX_SPEED) : Math.max(speed * SPEED_DECAY, MAX_SPEED);
}

function getFinishSpeed(scene, player, speed) {
    if(speed >= 1) {
        return speed;
    }

    if(player === scene.race.myPlayer && !player.isStopped) {
        scene.race.over = true;
        finishGame(scene);
    }

    player.isStopped = true;

    return 0;
}

function finishGame(scene) {
    scene.time.delayedCall(0, () => {
        scene.ended = true;
        scene.sendGameOver(0, scene.room);
    });
}

function getCrashSpeed(scene, player, speed) {
    if(speed >= 1) {
        return speed;
    }

    player.isCrashed = false;
    setArtFrame(scene, player, ART_STRAIGHT);

    return 0;
}

function applyHazard(scene, player, ground) {
    HAZARDS[ground](scene, player);

    return player.height;
}

function applyGround(race, player, ground) {
    if(player.height <= ground) {
        player.isJumping = false;
        player.fallSpeed = 0;
        player.height = ground;

        return ground;
    }

    if(player === race.myPlayer && !player.isJumping) {
        sendCode(race, CODE_JUMP);
    }

    player.isJumping = true;
    player.fallSpeed += GRAVITY;
    player.height -= player.fallSpeed;

    return ground;
}

function hitFinish({ race }, player) {
    if(player === race.myPlayer && !player.isFinished) {
        sendCode(race, CODE_FINISH);
    }

    player.isFinished = true;
}

function hitObstacle(scene, player) {
    const { race } = scene;
    if(player === race.myPlayer && !player.isCrashed) {
        crashPlayer(scene, player);
        sendCode(race, CODE_CRASH);
    }
}

function crashPlayer(scene, player) {
    player.speed = MAX_SPEED;
    player.isCrashed = true;
    setArtFrame(scene, player, ART_CRASH);
}

function hitIce({ race }, player) {
    if(player === race.myPlayer) {
        player.speed = BOOST_SPEED;
        sendCode(race, BOOST_SPEED + CODE_SPEED);
    }
}

function getArtFrame({ x, lastX, isJumping }) {
    if(x !== lastX) {
        return x < lastX ? ART_LEFT : ART_RIGHT;
    }

    return isJumping ? ART_JUMP : ART_STRAIGHT;
}

function sendCode(race, code) {
    race.sendMove(code, race.myPlayer.y, race.gameTime);
}

export function receiveMove(scene, { seat, code, y, time }) {
    const { race } = scene;
    const player = race.players[seat];
    const isAlreadyFinished = code === CODE_FINISH && player?.isFinished;
    if(player == null || player === race.myPlayer || isAlreadyFinished) {
        return;
    }

    const missedFrames = (race.gameTime - time) * 0.024;
    player.y = y + missedFrames * MAX_SPEED;
    if(code === CODE_FINISH) {
        player.isFinished = true;
    }

    if(code === CODE_CRASH) {
        crashPlayer(scene, player);
    }

    if(code > CODE_JUMP && code < CODE_SPEED) {
        player.x = code - CODE_MOVE;
    }

    if(code >= CODE_SPEED) {
        player.speed = BOOST_SPEEDS[missedFrames] ?? MAX_SPEED;
    }
}
