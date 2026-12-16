import { drawPlayer, setPose } from './sledracingArt.js';
import { FINISH_GROUND, getGroundAt, getGroundHeight, getHill, getTileRows } from './sledracingHelper.js';
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";

export const FRAME_DURATION = 1000 / 24;

const MAX_SPEED = 20;
const BOOST_SPEED = 60;
const GRAVITY = 2;
const SPEED_DECAY = 0.95;
const TOBOGGAN = 5021;
const GREEN_RACING_SLED = 5046;
const PINK_RACING_SLED = 5047;
const SLEDS = { [TOBOGGAN]: 2, [GREEN_RACING_SLED]: 3, [PINK_RACING_SLED]: 4 };

export function createRace(waddle, seat, playerList, sendMove) {
    const hill = getHill(waddle);
    const players = playerList.map((info, index) => ({
        seat: index,
        name: info.displayName,
        color: info.color,
        sled: SLEDS[info.hand] ?? 1,
        isFinished: false,
        isStopped: false,
        isCrashed: false,
        isJumping: false,
        speed: 0,
        height: 0,
        fallSpeed: 0,
        x: (4 - index) * 40,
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

    myPlayer.x = Math.min(180, Math.max(0, myPlayer.x + getDirection(keys) * 20));
    if(race.sentX !== myPlayer.x) {
        race.sentX = myPlayer.x;
        sendAction(race, myPlayer.x);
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
    const shadowHeight = touchGround(scene, player, ground);
    if(!player.isCrashed) {
        setPose(scene, player, getPose(player));
    }

    player.lastX = player.x;
    drawPlayer(scene, player, row, shadowHeight);
}

function getSpeed(scene, player) {
    const { speed } = player;
    if(player.isFinished) {
        return getFinishSpeed(scene, player, speed * 0.75);
    }

    if(player.isCrashed) {
        return getCrashSpeed(scene, player, speed * 0.9);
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
    setPose(scene, player, "straight");

    return 0;
}

function touchGround(scene, player, ground) {
    if(ground === FINISH_GROUND) {
        hitFinish(scene, player);
        return player.height;
    }

    if(ground === "X") {
        hitObstacle(scene, player);
        return player.height;
    }

    if(ground === "I") {
        hitIce(scene, player);
        return player.height;
    }

    return followGround(scene.race, player, getGroundHeight(ground));
}

function followGround(race, player, ground) {
    if(player.height <= ground) {
        player.isJumping = false;
        player.fallSpeed = 0;
        player.height = ground;

        return ground;
    }

    if(player === race.myPlayer && !player.isJumping) {
        sendAction(race, "jump");
    }

    player.isJumping = true;
    player.fallSpeed += GRAVITY;
    player.height -= player.fallSpeed;

    return ground;
}

function hitFinish({ race }, player) {
    if(player === race.myPlayer && !player.isFinished) {
        sendAction(race, "finish");
    }

    player.isFinished = true;
}

function hitObstacle(scene, player) {
    const { race } = scene;
    if(player === race.myPlayer && !player.isCrashed) {
        crashPlayer(scene, player);
        sendAction(race, "crash");
    }
}

function crashPlayer(scene, player) {
    player.speed = MAX_SPEED;
    player.isCrashed = true;
    setPose(scene, player, "crash");
}

function hitIce({ race }, player) {
    if(player === race.myPlayer) {
        player.speed = BOOST_SPEED;
        sendAction(race, "boost");
    }
}

function getPose({ x, lastX, isJumping }) {
    if(x !== lastX) {
        return x < lastX ? "left" : "right";
    }

    return isJumping ? "jump" : "straight";
}

function sendAction(race, action) {
    race.sendMove(action, race.myPlayer.y, race.gameTime);
}

export function receiveMove(scene, { seat, code: action, y, time }) {
    const { race } = scene;
    const player = race.players[seat];
    const isAlreadyFinished = action === "finish" && player?.isFinished;
    if(player == null || player === race.myPlayer || isAlreadyFinished) {
        return;
    }

    const missedFrames = (race.gameTime - time) * 0.024;
    player.y = y + missedFrames * MAX_SPEED;
    if(action === "finish") {
        player.isFinished = true;
    }

    if(action === "crash") {
        crashPlayer(scene, player);
    }

    if(action === "boost") {
        player.speed = getBoostSpeed(missedFrames);
    }

    if(typeof action === "number") {
        player.x = action;
    }
}

function getBoostSpeed(missedFrames) {
    if(!Number.isInteger(missedFrames) || missedFrames < 0 || missedFrames >= 60) {
        return MAX_SPEED;
    }

    return BOOST_SPEED * SPEED_DECAY ** (missedFrames + 1);
}
