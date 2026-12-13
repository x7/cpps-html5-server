import { HILLS, HILL_TILES } from "./sledracingData.js";

export const FRAME_MS = 1000 / 24;

const MAX_SPEED = 20;
const BOOST_SPEED = 60;
const TURN_SPEED = 20;
const GRAVITY = 2;
const DECAY = 0.95;
const CRASH_DECAY = 0.9;
const FINISH_DECAY = 0.75;
const HILL_MAX = 18000;
const START_X = [160, 120, 80, 40];
const SLEDS = { 5021: 2, 5046: 3, 5047: 4 };
const FINISH_TILE = 99;

const CODE_FINISH = 0;
const CODE_CRASH = 1;
const CODE_JUMP = 2;
const CODE_MOVE = 100;
const CODE_SPEED = 400;

const SPEED_TABLE = buildSpeedTable();

const HAZARDS = {
    100: hitFinish,
    110: hitCrash,
    120: hitIce,
    130: hitSlow
};

function buildSpeedTable() {
    const ret = [];
    let speed = BOOST_SPEED;
    for(let i = 0; i < BOOST_SPEED; i++) {
        speed *= DECAY;
        ret.push(speed);
    }

    return ret;
}

export function createRace(waddle, seat, list, sendMove) {
    const hill = HILLS[waddle] ?? HILLS[103];
    const players = list.map((info, idx) => ({
        name: info.displayName,
        colour: info.color,
        sled: SLEDS[info.hand] ?? 1,
        isFinished: false,
        isStopped: false,
        isCrashed: false,
        isJumping: false,
        s: 0,
        h: 0,
        m: 0,
        x: START_X[idx],
        x2: 0,
        y: 0
    }));

    return {
        hill: hill,
        map: hill.flatMap((id) => HILL_TILES[id]),
        players: players,
        me: players[seat],
        seat: seat,
        sendMove: sendMove,
        finishlist: [],
        currentx: 0,
        currentTile: 0,
        lastTiley: 0,
        currentTime: 0,
        lastTime: 0,
        startTime: 0,
        gameTime: 0,
        started: false,
        over: false
    };
}

export function getTileId(race, n) {
    return race.hill[n];
}

export function isFinishTile(id) {
    return id === FINISH_TILE;
}

export function startRace(race) {
    race.started = true;
    race.startTime = race.currentTime;
    race.lastTime = race.currentTime;
}

export function turn(race, keys) {
    const me = race.me;
    if(!race.started || race.over || me.isCrashed || me.isJumping) {
        return;
    }

    me.x = Math.min(180, Math.max(0, me.x + getTurn(keys) * TURN_SPEED));
    if(race.currentx === me.x) {
        return;
    }

    race.currentx = me.x;
    send(race, me.x + CODE_MOVE);
}

function getTurn(keys) {
    if(keys.has(39) || keys.has(38)) {
        return 1;
    }

    if(keys.has(37) || keys.has(40)) {
        return -1;
    }

    return 0;
}

export function tick(scene) {
    const race = scene.race;
    race.currentTime += FRAME_MS;
    race.gameTime = race.currentTime - race.startTime;
    race.players.forEach((player, n) => {
        if(!race.over) {
            movePlayer(scene, player, n);
        }
    });

    race.lastTime = race.currentTime;
}

export function updateTiles(scene) {
    const race = scene.race;
    const tiley = Math.round(race.me.y / 200);
    if(race.lastTiley >= tiley) {
        return;
    }

    race.lastTiley = tiley;
    scene.addTile(race.currentTile);
    scene.removeTile(race.currentTile - 6);
    race.currentTile++;
}

function movePlayer(scene, player, n) {
    const speed = getSpeed(scene, player, n);
    if(player.isStopped || scene.race.over) {
        return;
    }

    const race = scene.race;
    player.s = speed;
    player.y = Math.round(player.y + (race.currentTime - race.lastTime) / 40 * speed);

    const col = Math.round(player.x / 20);
    const row = Math.round(player.y / 20);
    const ground = getGround(race, player, row, col);
    const shadow = ground > 90 ? applyHazard(scene, player, n, ground) : applyHeight(race, player, ground);

    if(!player.isCrashed) {
        scene.setArtFrame(n, getArtFrame(player));
    }

    player.x2 = player.x;
    scene.drawPlayer(n, row, shadow);
}

function getSpeed(scene, player, n) {
    const speed = player.s;
    if(player.isFinished) {
        return finishSpeed(scene, player, speed * FINISH_DECAY);
    }

    if(player.isCrashed) {
        return crashSpeed(scene, player, n, speed * CRASH_DECAY);
    }

    if(speed < MAX_SPEED) {
        return Math.min(speed + GRAVITY, MAX_SPEED);
    }

    if(speed > MAX_SPEED) {
        return Math.max(speed * DECAY, MAX_SPEED);
    }

    return MAX_SPEED;
}

function finishSpeed(scene, player, speed) {
    if(speed >= 1) {
        return speed;
    }

    if(player === scene.race.me && !player.isStopped) {
        scene.race.over = true;
        scene.gameOver();
    }

    player.isStopped = true;

    return 0;
}

function crashSpeed(scene, player, n, speed) {
    if(speed >= 1) {
        return speed;
    }

    player.isCrashed = false;
    scene.setArtFrame(n, 1);

    return 0;
}

function getGround(race, player, row, col) {
    if(player.y > HILL_MAX) {
        return 100;
    }

    return (race.map[row]?.[col] ?? 0) * 10;
}

function applyHazard(scene, player, n, ground) {
    const hazard = HAZARDS[ground];
    if(hazard != null) {
        player.h = hazard(scene, player, n);
    }

    return player.h;
}

function applyHeight(race, player, ground) {
    if(player.h <= ground) {
        player.isJumping = false;
        player.m = 0;
        player.h = ground;

        return ground;
    }

    if(player === race.me && !player.isJumping) {
        send(race, CODE_JUMP);
    }

    player.isJumping = true;
    player.m += GRAVITY;
    player.h -= player.m;

    return ground;
}

function hitFinish(scene, player) {
    const race = scene.race;
    if(player.isFinished) {
        return player.h;
    }

    if(player === race.me) {
        send(race, CODE_FINISH);
    }

    race.finishlist.push(player.name);
    player.isFinished = true;

    return player.h;
}

function hitCrash(scene, player, n) {
    const race = scene.race;
    if(player !== race.me || player.isCrashed) {
        return player.h;
    }

    player.s = MAX_SPEED;
    player.isCrashed = true;
    scene.setArtFrame(n, 5);
    send(race, CODE_CRASH);

    return player.h;
}

function hitIce(scene, player) {
    const race = scene.race;
    if(player !== race.me) {
        return player.h;
    }

    player.s = BOOST_SPEED;
    send(race, player.s + CODE_SPEED);

    return player.h;
}

function hitSlow(scene, player) {
    const race = scene.race;
    if(player !== race.me) {
        return player.h;
    }

    player.s = 10;
    send(race, player.s + CODE_SPEED);

    return 10;
}

function getArtFrame(player) {
    if(player.x < player.x2) {
        return 3;
    }

    if(player.x > player.x2) {
        return 2;
    }

    return player.isJumping ? 4 : 1;
}

function send(race, code) {
    race.sendMove(code, race.me.y, race.gameTime);
}

export function receiveMove(scene, packet) {
    const race = scene.race;
    const player = race.players[packet.seat];
    if(player == null || player === race.me) {
        return;
    }

    const diff = (race.gameTime - packet.time) * 0.024;
    const y = packet.y + diff * MAX_SPEED;
    const code = packet.code;
    if(code === CODE_FINISH) {
        remoteFinish(race, player, y);
        return;
    }

    if(code === CODE_CRASH) {
        player.s = MAX_SPEED;
        player.isCrashed = true;
        scene.setArtFrame(packet.seat, 5);
    }

    if(code > CODE_JUMP && code < CODE_SPEED) {
        player.x = code - CODE_MOVE;
    }

    if(code >= CODE_SPEED) {
        player.s = SPEED_TABLE[diff] ?? MAX_SPEED;
    }

    player.y = y;
}

function remoteFinish(race, player, y) {
    if(player.isFinished) {
        return;
    }

    race.finishlist.push(player.name);
    player.isFinished = true;
    player.y = y;
}

export function getProgressX(race, player) {
    return player.y / 180 * (race.map.length / 300);
}
