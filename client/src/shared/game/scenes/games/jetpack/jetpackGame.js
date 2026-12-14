import { uiData } from "./jetpackData.js";
import { createSound, groupKey, loadGroups, startMusic, stopAllSounds, stopMusic } from "./jetpackHelper.js";
import {
    attachMovie,
    createEmptyMovieClip,
    createMovie,
    createMovieView,
    duplicateMovieClip,
    getAlpha,
    getChild,
    getLocaleText,
    getRotation,
    getX,
    getXScale,
    getY,
    getYScale,
    gotoAndPlay,
    gotoAndStop,
    hitTest,
    hitTestPoint,
    listGroups,
    loadMovie,
    nextFrame,
    play,
    random,
    releaseGroup,
    removeMovieClip,
    renderMovie,
    resolvePath,
    setAlpha,
    setRotation,
    setText,
    setX,
    setXScale,
    setY,
    setYScale,
    stop,
    swapDepths,
    tickMovie
} from "./jetpackMovie.js";

const CRASH_ROOMS = [
    [1, 5, "BeachScene"],
    [1, 15, "DocksScene"],
    [1, Infinity, "TownScene"],
    [2, 5, "TownScene"],
    [2, 17, "SnowFortsScene"],
    [2, Infinity, "PlazaScene"],
    [3, 3, "PlazaScene"],
    [3, 4, "ForestScene"],
    [3, 9, "CoveScene"],
    [3, 18, "IceBergScene"],
    [3, Infinity, "SkiHillScene"]
];
const FINISH_ROOMS = { 1: "TownScene", 2: "PlazaScene", 3: "SkiHillScene" };

const KEY_LEFT = 37;
const KEY_UP = 38;
const KEY_RIGHT = 39;
const KEY_DOWN = 40;

export function resetGameState(scene) {
    scene.gameState = {
        startTime: performance.now(),
        intervals: [],
        stamps: []
    };
}

export function startMovie(scene, parent) {
    const scripts = {
        frames: createFrameScripts(scene),
        clipEvents: createClipEvents(scene),
        buttons: createButtonActions(scene),
        ops: createOps(scene),
        playSound: (name) => {
            createSound(scene, name).start();
        }
    };

    const movie = createMovie(scene, scripts);
    movie.view = createMovieView(scene, parent);
    scene.movie = movie;

    return movie;
}

export function tick(scene) {
    runIntervals(scene);
    tickMovie(scene.movie);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

// atlas groups

function releaseGroups(scene, keep) {
    for(const group of listGroups()) {
        if(keep.includes(group) || !scene.textures.exists(groupKey(group))) {
            continue;
        }

        releaseGroup(scene.movie, group);
    }
}

export function releaseAllGroups(scene) {
    releaseGroups(scene, []);
}

function prefetchLevel(scene) {
    const state = scene.gameState;
    const groups = [`level${state.levelNum}`];
    if(state.levelNum === 5) {
        groups.push("finale");
    }

    releaseGroups(scene, uiData.commonGroups.concat(groups));
    state.levelReady = false;
    loadGroups(scene, groups, () => {
        state.levelReady = true;
    });
}

export function loadMissing(scene) {
    const view = scene.movie.view;
    if(view.missing.size === 0 || scene.waiting) {
        return;
    }

    const groups = [...view.missing];
    releaseGroups(scene, uiData.commonGroups.concat([...view.used], groups));
    scene.waiting = true;
    loadGroups(scene, groups, () => {
        scene.waiting = false;
        render(scene);
    });
}

function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

function root(scene) {
    return scene.movie.root;
}

function named(clip, path) {
    if(clip == null) {
        return null;
    }

    return getChild(clip, path);
}

function isDown(scene, code) {
    return scene.keys[code].isDown;
}

function sendStamp(scene, id) {
    // TODO: stamps are not saved anywhere yet
    scene.gameState.stamps.push(id);
}

function setInterval(scene, callback, delay) {
    scene.gameState.intervals.push({ callback: callback, delay: delay, next: getTimer(scene) + delay });
}

function runIntervals(scene) {
    const now = getTimer(scene);
    for(const interval of scene.gameState.intervals) {
        if(now < interval.next) {
            continue;
        }

        interval.next = now + interval.delay;
        interval.callback();
    }
}

function moveBy(clip, x, y) {
    setX(clip, getX(clip) + x);
    setY(clip, getY(clip) + y);
}

// shell

function showWindow(scene) {
    scene.sendGameOver(scene.gameState?.totalCoins ?? 0);
}

function endGame(scene, midGame, room) {
    const state = scene.gameState;
    const total = state.totalCoins ?? 0;
    const coins = state.coins ?? 0;
    let mode = midGame;
    if(state.levelNum > 1 && mode < 1) {
        mode = 1;
    }

    const scores = [total + coins, coins];
    scene.sendGameOver(scores[mode] ?? total, room);
}

function getCrashRoom(state) {
    const crash = CRASH_ROOMS.find((item) => item[0] === state.levelNum && state.hazardTileX < item[1]);

    return crash == null ? "MineScene" : crash[2];
}

function crashOut(scene) {
    endGame(scene, 0, getCrashRoom(scene.gameState));
}

function finishFlight(scene) {
    endGame(scene, 2, FINISH_ROOMS[scene.gameState.levelNum] ?? "MineScene");
}

// main timeline

function titleFrame(scene, clip) {
    const state = scene.gameState;
    stop(clip);
    state.coins = 0;
    state.lives = 2;
    state.fuelCollectedTotal = 0;
    state.roomNum = 1;
    state.levelNum = 1;
    state.earnedCoinStamp = false;
    createEmptyMovieClip(clip, "borderSwap", 10);
    createEmptyMovieClip(clip, "interFaceSwap", 5);
    swapDepths(named(clip, "border_mc"), named(clip, "borderSwap"));
    swapDepths(named(clip, "interFace_mc"), named(clip, "interFaceSwap"));
    state.coinsCollected = 0;
    state.livesCollected = 0;
    state.puffleCoins = 0;

    // onLoadComplete
    startMusic(scene);
    const title = named(clip, "titleScreen");
    loadMovie(named(title, "localeTitle"), "title");
    loadMovie(named(title, "java1"), "java");
    loadMovie(named(title, "java2"), "java");
    gotoAndStop(clip, 2);
}

function menuFrame(scene, clip) {
    setText(named(clip, "buttonStart"), getLocaleText("menu_start", true));
    setText(named(clip, "buttonInstructions"), getLocaleText("menu_instructions", true));
    named(clip, "key_btn").onRelease = () => {
        gotoAndStop(clip, "preload");
    };
    named(clip, "instruct_btn").onRelease = () => {
        nextFrame(named(clip, "instructions_mc"));
    };
    stop(clip);
}

function preloadFrame(scene, clip) {
    const state = scene.gameState;
    stopAllSounds(scene);
    const gameClip = createEmptyMovieClip(clip, "game_mc", 1);
    state.myGame = { mc: gameClip };
    loadMovie(gameClip, `level${state.levelNum}`);
    prefetchLevel(scene);
    setText(named(clip, "loadingMC.levelText"), String(state.levelNum));
    gotoAndStop(clip, "checkload1");
    play(clip);
}

function checkLoadFrame(scene, clip) {
    if(scene.gameState.levelReady) {
        gotoAndStop(clip, "levelLoaded");
        play(clip);
    }

    setText(named(clip, "loadingMC.levelText"), String(scene.gameState.levelNum));
}

function loadedFrame(scene, clip) {
    setText(named(clip, "loadingMC.levelText"), String(scene.gameState.levelNum));
}

function levelCompleteFrame(scene, clip) {
    stop(clip);
    clearLevel(scene, clip);
}

function gameOverFrame(scene, clip) {
    clearLevel(scene, clip);
    stop(clip);
}

function clearLevel(scene, clip) {
    const state = scene.gameState;
    const gameClip = state.myGame.mc;
    stopAllSounds(scene);
    removeMovieClip(named(gameClip, "hazards_mc"));
    removeMovieClip(named(gameClip, "tiles_mc"));
    removeMovieClip(named(gameClip, "player_mc"));
    removeMovieClip(named(gameClip, "puffle_mc"));
    removeMovieClip(named(clip, "messages"));
    named(clip, "interFace_mc").visible = false;
    state.fuelBonus = Math.floor(state.fuelTank / 2);
    state.totalCoins = state.fuelBonus + state.coins;
}

function gameCompleteFrame(scene, clip) {
    const state = scene.gameState;
    stop(clip);
    clearLevel(scene, clip);
    if(state.totalCoins === 0) {
        gotoAndStop(clip, "superBonus");
        sendStamp(scene, 50);
        sendStamp(scene, 46);

        return;
    }

    if(state.totalCoins > 0) {
        gotoAndStop(clip, "gameEnd");
    }
}

function superBonusFrame(scene, clip) {
    stop(clip);
    scene.gameState.totalCoins = 1000;
}

// level start (frame 56)

function levelFrame(scene, clip) {
    const state = scene.gameState;
    const game = state.myGame;
    stop(clip);
    stopMusic(scene);
    startMusic(scene);
    Object.assign(game, uiData.levelStarts[state.levelNum - 1]);
    state.levelFuel = game.levelFuel;
    gotoAndStop(named(clip, "background_mc"), state.levelNum);

    const interFace = attachMovie(clip, "interFace", "interFace_mc", 5);
    Object.assign(game, uiData.grid);
    const messages = attachMovie(clip, "messages", "messages", 8);
    setX(messages, 380);
    setY(messages, 240);

    const player = attachMovie(game.mc, "player", "player_mc", 4);
    setX(player, game.playerx);
    setY(player, game.playery);
    game.halfScreenx = Math.trunc(game.screenx / 2);
    game.halfScreeny = Math.trunc(game.screeny / 2);
    buildMap(scene);
    buildMap2(scene);
    setupPuffle(scene);
    Object.assign(state, uiData.flight);
    state.prevPos = undefined;
    state.leftPad = false;
    state.haveStamp67 = false;
    player.onEnterFrame = () => playerEnterFrame(scene, player);
    named(interFace, "fuelGuage").onEnterFrame = (gauge) => fuelGaugeEnterFrame(scene, gauge);
    named(interFace, "lives_mc").onEnterFrame = (lives) => gotoAndStop(lives, state.lives);
    createSounds(scene);
}

function createSounds(scene) {
    const state = scene.gameState;
    state.coin_sfx = createSound(scene, "dingSound", 60);
    state.explosion_sfx = createSound(scene, "explosionSound", 70);
    state.toonHit_sfx = createSound(scene, "toonHitSound", 100);
    state.warning_sfx = createSound(scene, "warningSound", 50);
    state.ting_sfx = createSound(scene, "tingSound", 100);
    state.rocket_sfx = createSound(scene, "rocketSound", 100);
    state.rocket_sfx.start(true);
    state.fuel_sfx = createSound(scene, "fuelSound", 100);
    state.lifeUp_sfx = createSound(scene, "1upSound", 100);
}

function setupPuffle(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    Object.assign(state, structuredClone(uiData.puffle));
    state.hasPuffle = false;
    if(!scene.hasPuffle()) {
        return;
    }

    state.hasPuffle = true;
    const puffle = attachMovie(game.mc, "puffle", "puffle_mc", 5);
    setX(puffle, game.playerx);
    setY(puffle, game.playery);
    puffle.onEnterFrame = () => puffleUpdate(scene);
    sendStamp(scene, 202);
}

// map

function buildMap(scene) {
    const game = scene.gameState.myGame;
    game.map = numberCells(game.mc.vars.myMap, "id", "mc");
    game.mapWidth = game.map[0].length;
    game.mapHeight = game.map.length;
    game.mapx = game.mapWidth * game.tileSize;
    game.mapy = game.mapHeight * game.tileSize;
    game.xBountry = game.mapx - game.screenx;
    game.yBountry = game.mapy - game.screeny;
    game.tilelist = [];
    createEmptyMovieClip(game.mc, "tiles_mc", 1);
    updateMap(scene, game.playerx - game.halfScreenx, game.playery - game.halfScreeny);
}

function buildMap2(scene) {
    const game = scene.gameState.myGame;
    game.map2 = numberCells(game.mc.vars.myMap2, "idH", "mcH");
    game.mapWidth2 = game.map2[0].length;
    game.mapHeight2 = game.map2.length;
    game.mapx2 = game.mapWidth2 * game.tileSize2;
    game.mapy2 = game.mapHeight2 * game.tileSize2;
    game.xBountry2 = game.mapx2 - game.screenx;
    game.yBountry2 = game.mapy2 - game.screeny;
    game.tilelist2 = [];
    createEmptyMovieClip(game.mc, "hazards_mc", 2);
    updateMap2(scene, game.playerx - game.halfScreenx, game.playery - game.halfScreeny);
}

function numberCells(rows, idField, clipField) {
    const cells = [];
    let id = 0;
    for(let row = rows.length - 1; row >= 0; row--) {
        cells[row] = [];
        for(let col = rows[row].length - 1; col >= 0; col--) {
            cells[row][col] = { [idField]: id++, link: rows[row][col], isActive: false, [clipField]: undefined };
        }
    }

    return cells;
}

function clampView(x, y, maxX, maxY) {
    const view = { x: x, y: y, moveX: true, moveY: true };
    if(x > maxX) {
        view.x = maxX;
        view.moveX = false;
    }

    if(x <= maxX && x < 0) {
        view.x = 0;
        view.moveX = false;
    }

    if(y > maxY) {
        view.y = maxY;
        view.moveY = false;
    }

    if(y <= maxY && y < 0) {
        view.y = 0;
        view.moveY = false;
    }

    return view;
}

function updateMap(scene, x, y) {
    const state = scene.gameState;
    const game = state.myGame;
    const view = clampView(x, y, game.xBountry, game.yBountry);
    state.cloudMoveX = view.moveX;
    state.cloudMoveY = view.moveY;
    setX(game.mc, -view.x);
    setY(game.mc, -view.y);

    const startCol = Math.trunc(view.x / game.tileSize);
    const startRow = Math.trunc(view.y / game.tileSize);
    for(const cell of game.tilelist) {
        cell.isActive = false;
    }

    for(let row = startRow; row < startRow + game.visty + 1; row++) {
        for(let col = startCol; col < startCol + game.vistx; col++) {
            showTile(scene, row, col);
        }
    }

    game.tilelist = keepActive(game.tilelist, "mc");
}

function showTile(scene, row, col) {
    const game = scene.gameState.myGame;
    const cell = game.map[row]?.[col];
    if(cell == null) {
        return;
    }

    cell.isActive = true;
    if(cell.mc != null) {
        return;
    }

    const tile = attachMovie(named(game.mc, "tiles_mc"), "tile", `t_${row}_${col}`, cell.id + 1);
    cell.mc = tile;
    gotoAndStop(tile, cell.link);
    setX(tile, col * game.tileSize);
    setY(tile, row * game.tileSize);
    game.tilelist.push(cell);
}

function keepActive(list, clipField) {
    const kept = [];
    for(const cell of list) {
        if(cell.isActive) {
            kept.push(cell);
            continue;
        }

        removeMovieClip(cell[clipField]);
        cell[clipField] = undefined;
    }

    return kept;
}

function updateMap2(scene, x, y) {
    const state = scene.gameState;
    const game = state.myGame;
    const view = clampView(x, y, game.xBountry2, game.yBountry2);
    setX(game.mc, -view.x);
    setY(game.mc, -view.y);

    const startCol = Math.trunc(view.x / game.tileSize2);
    const startRow = Math.trunc(view.y / game.tileSize2);
    if(startCol === state.currentX2 && startRow === state.currentY2) {
        return;
    }

    for(const cell of game.tilelist2) {
        cell.isActive = false;
    }

    for(let row = startRow; row < startRow + game.visty2; row++) {
        for(let col = startCol; col < startCol + game.vistx2; col++) {
            state.currentY2 = startRow;
            state.currentX2 = startCol;
            showHazard(scene, row, col);
        }
    }

    game.tilelist2 = keepActive(game.tilelist2, "mcH");
}

function showHazard(scene, row, col) {
    const game = scene.gameState.myGame;
    const cell = game.map2[row]?.[col];
    if(cell == null) {
        return;
    }

    cell.isActive = true;
    if(cell.mcH != null) {
        return;
    }

    const hazard = attachMovie(named(game.mc, "hazards_mc"), "hazard", `t_${row}_${col}`, cell.idH + 1);
    cell.mcH = hazard;
    gotoAndStop(hazard, cell.link);
    setX(hazard, col * game.tileSize2);
    setY(hazard, row * game.tileSize2);
    game.tilelist2.push(cell);
}

function movePlayer(scene) {
    const game = scene.gameState.myGame;
    const player = named(game.mc, "player_mc");
    const x = getX(player) - game.halfScreenx;
    const y = getY(player) - game.halfScreeny;
    updateMap(scene, x, y);
    updateMap2(scene, x, y);
}

// player

function playerEnterFrame(scene, player) {
    const state = scene.gameState;
    movePlayer(scene);
    if(state.block === false && state.hitTop === false) {
        state.yMove = state.gravity - state.upSpeed;
        moveBy(player, 0, state.yMove);
    }

    if(state.playerAlive === true) {
        steerPlayer(scene, player);
    }

    clampPlayer(scene, player);
    pickPlayerFrame(scene, player);
    checkTile(scene, player);
    checkFall(scene, player);
    checkHazards(scene, player);
    checkLanding(scene, player);
    updateFlame(scene, player);
    if(state.lives <= 0) {
        crash(scene);
    }

    burnFuel(scene, player);

    const game = state.myGame;
    state.locationX = getX(player) + getX(game.mc);
    state.locationY = getY(player) + getY(game.mc);
    const interFace = named(root(scene), "interFace_mc");
    setText(named(interFace, "scoreText"), String(state.coins));
    setText(named(interFace, "levelText"), String(state.levelNum));
}

function steerPlayer(scene, player) {
    const state = scene.gameState;
    const rotation = getRotation(player);
    state.xSpeed = state.fuelEmpty === true ? rotation / 10 : rotation / 4;
    state.totalSpeed = state.xSpeed + state.wind;
    moveBy(player, state.totalSpeed, 0);
    state.cloudSpeed = state.totalSpeed * 0.65;
    throttle(scene);
    turnRight(scene, player);
    turnLeft(scene, player);
    if(getRotation(player) > 0) {
        setXScale(player, 100);
    }

    if(getRotation(player) < 0) {
        setXScale(player, -100);
    }

    if(isDown(scene, KEY_DOWN) && state.landed === false && state.hitTop === false && state.hitBottom === false) {
        state.downKey = true;
        state.trottleOff = true;
        state.rocket_sfx.setVolume(0);

        return;
    }

    state.trottleOff = false;
    state.downKey = false;
}

function throttle(scene) {
    const state = scene.gameState;
    if(isDown(scene, KEY_UP) && state.fuelEmpty === false && state.downKey === false && state.hitTop === false) {
        state.upSpeed += state.throttleUp;
        state.fuelUse = 0.14;
        state.throttleOn = true;
        state.rocket_sfx.setVolume(45);

        return;
    }

    state.upSpeed -= state.throttleDown;
    state.fuelUse = 0.06;
    state.throttleOn = false;
    state.rocket_sfx.setVolume(20);
}

function turnRight(scene, player) {
    const state = scene.gameState;
    if(isDown(scene, KEY_RIGHT) && state.landed === false && state.hitRight === false) {
        setRotation(player, getRotation(player) + state.rotationSpeed);
        state.rocket_sfx.setVolume(45);
        state.throttleOn = true;
        if(getRotation(player) >= 50) {
            setRotation(player, 50);
        }

        return;
    }

    if(state.landed === false) {
        setRotation(player, getRotation(player) * 0.9);
        state.playerMove = false;
    }
}

function turnLeft(scene, player) {
    const state = scene.gameState;
    if(!isDown(scene, KEY_LEFT) || state.landed !== false || state.hitLeft !== false) {
        return;
    }

    setRotation(player, getRotation(player) - state.rotationSpeed);
    state.playerMove = true;
    state.rocket_sfx.setVolume(45);
    state.throttleOn = true;
    if(getRotation(player) <= -50) {
        setRotation(player, -50);
    }
}

function clampPlayer(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    state.startGravity = state.invisible === true ? 3 : 4;
    if(state.invisible !== true) {
        state.block = false;
    }

    state.gravity = Math.max(Math.min(state.gravity, state.maxGravity), state.startGravity);
    state.upSpeed = Math.max(Math.min(state.upSpeed, state.maxUp), 0);
    if(getX(player) > game.mapx - 25) {
        setX(player, game.mapx - 25);
    }

    if(getX(player) < 25) {
        setX(player, 25);
    }

    if(getY(player) < 90) {
        setY(player, 90);
    }
}

function pickPlayerFrame(scene, player) {
    const state = scene.gameState;
    const rotation = getRotation(player);
    if(state.landed !== false) {
        return;
    }

    if(rotation >= 7 || rotation <= -7) {
        gotoAndStop(player, "side");
        return;
    }

    if(isDown(scene, KEY_LEFT) || isDown(scene, KEY_RIGHT)) {
        gotoAndStop(player, "straightOn");
    }
}

// tiles

function cellAt(scene, row, col) {
    return scene.gameState.myGame.map[row]?.[col];
}

function checkTile(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    const col = Math.floor(getX(player) / game.tileSize);
    const row = Math.floor(getY(player) / game.tileSize);
    const type = cellAt(scene, row, col)?.link;
    const hitTile = named(named(game.mc, "tiles_mc"), `t_${row}_${col}`);
    state.wind = uiData.winds[type] ?? 0;
    if(type === 1 && hitTile != null) {
        state.safeX = getX(hitTile) + 40;
        state.safeY = getY(hitTile) + 40;
    }

    if(!(type >= 2) || hitTile == null || !hitTest(named(player, "hit"), named(hitTile, "art"))) {
        return;
    }

    collectTile(scene, player, type, row, col, hitTile);
    if(type === 14) {
        moveBy(player, 0, -3);
        state.gravity = 0;
    }

    if(type !== 14) {
        state.block = false;
    }

    if(type >= 15) {
        hurtPlayer(scene);
        state.smallHit = true;
    }
}

function clearTile(scene, row, col, hitTile, frame, link) {
    gotoAndStop(hitTile, frame);
    cellAt(scene, row, col).link = link;
}

function collectTile(scene, player, type, row, col, hitTile) {
    const state = scene.gameState;
    const pickups = {
        2: () => collectFuel(scene, 48),
        3: () => collectCoins(scene, 1, state.coins + 1 >= uiData.totals.gameCoins && !state.earnedCoinStamp),
        4: () => collectCoins(scene, 10, state.coins + 10 === uiData.totals.gameCoins),
        5: () => collectLife(scene),
        10: () => collectCoins(scene, 1, state.coinsCollected + 1 === uiData.totals.gameCoins),
        11: () => collectCoins(scene, 1, state.coins + 1 === uiData.totals.gameCoins)
    };
    const pickup = pickups[type];
    if(pickup == null) {
        return;
    }

    const cleared = uiData.clearedTiles[type];
    clearTile(scene, row, col, hitTile, cleared.frame, cleared.link);
    pickup();
}

function collectFuel(scene, emptyStamp) {
    const state = scene.gameState;
    state.fuelTank += state.fuelUp;
    state.fuel_sfx.start();
    state.fuelCollected++;
    state.fuelCollectedTotal++;
    if(state.fuelCollected === state.levelFuel) {
        sendFuelStamps(scene);
    }

    if(state.fuelEmpty && state.gravity >= 5) {
        sendStamp(scene, emptyStamp);
    }
}

function sendFuelStamps(scene) {
    const state = scene.gameState;
    sendStamp(scene, uiData.stamps.levelFuel[state.levelNum - 1]);
    if(state.levelNum === 5 && state.fuelCollectedTotal === uiData.totals.fuel) {
        sendStamp(scene, 47);
    }
}

function collectCoins(scene, amount, stamped) {
    const state = scene.gameState;
    state.coins += amount;
    state.coin_sfx.start();
    state.coinsCollected += amount;
    if(stamped) {
        sendStamp(scene, 46);
    }
}

function collectLife(scene) {
    const state = scene.gameState;
    state.lives += 1;
    gotoAndPlay(named(root(scene), "messages"), "1up");
    state.lifeUp_sfx.start();
    state.livesCollected++;
    if(state.livesCollected === 2) {
        sendStamp(scene, 45);
        return;
    }

    if(state.livesCollected === uiData.totals.lives) {
        sendStamp(scene, 49);
    }
}

// hazards

function checkFall(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    if(getY(player) > game.mapy + 15 && state.fuelEmpty === false) {
        setY(player, game.mapy - 60);
        hurtPlayer(scene);

        return;
    }

    if(getY(player) > game.mapy + 250) {
        state.lives -= 1;
        gotoAndPlay(named(player, "peng"), "start");
        setY(player, game.mapy - 240);
        state.fuelTank = 100;
    }
}

function checkHazards(scene, player) {
    const state = scene.gameState;
    if(state.landing === false && state.landed === false) {
        const hazards = named(state.myGame.mc, "hazards_mc");
        state.hit1 = probe(scene, hazards, 0, -18, "hitTop");
        state.hit2 = probe(scene, hazards, -18, 5, "hitLeft");
        state.hit3 = probe(scene, hazards, 15, 5, "hitRight");
        state.hit4 = probe(scene, hazards, 0, 25, "hitBottom");
    }

    state.totalHits = state.hit1 + state.hit2 + state.hit3 + state.hit4;
    if(state.totalHits >= 3 && state.landing === false) {
        setX(player, state.safeX);
        setY(player, state.safeY);
    }
}

function probe(scene, hazards, offsetX, offsetY, flag) {
    const state = scene.gameState;
    if(hitTestPoint(hazards, state.locationX + offsetX, state.locationY + offsetY)) {
        hurtPlayer(scene);
        state[flag] = true;

        return 1;
    }

    state[flag] = false;

    return 0;
}

function hurtPlayer(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    knockBack(scene, player);
    if(state.invisible === false) {
        state.toonHit_sfx.start();
        state.invisible = true;
        gotoAndPlay(named(player, "peng"), "crash");
        state.rocket_sfx.setVolume(0);
        state.fuelTank -= 25;
        setInterval(scene, () => {
            state.invisible = false;
        }, 2000);
    }

    if(state.fuelEmpty !== true) {
        return;
    }

    state.lives -= 1;
    if(state.lives > 0) {
        explode(scene, player);
    }
}

function knockBack(scene, player) {
    const state = scene.gameState;
    const facing = getXScale(player) / 100;
    if(state.hitTop === true) {
        moveBy(player, 0, 20);
        return;
    }

    if(state.hitBottom === true) {
        moveBy(player, 0, -20);
        return;
    }

    if(state.hitRight === true) {
        moveBy(player, state.totalSpeed * -3 - 10 * facing, 0);
        setRotation(player, getRotation(player) * -0.3);
        return;
    }

    if(state.hitLeft === true) {
        moveBy(player, state.totalSpeed * -3 + 10 * facing, 0);
        setRotation(player, getRotation(player) * -0.3);
        return;
    }

    if(state.smallHit === true) {
        moveBy(player, state.totalSpeed * -3 - 5 * facing, state.yMove * -4);
        setRotation(player, getRotation(player) * -0.3);
        state.smallHit = false;
        return;
    }

    if(state.landingHit === true) {
        moveBy(player, 0, state.yMove * -4 - 20);
        state.landingHit = false;
    }
}

function explode(scene, player) {
    const state = scene.gameState;
    const blast = attachMovie(state.myGame.mc, "explode", "explode_mc", 100);
    setX(blast, getX(player));
    setY(blast, getY(player));
    state.fuelTank = 100;
    state.fuelEmpty = false;
    gotoAndPlay(named(player, "peng"), "fuelCrash");
}

function spawning(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    moveBy(player, 0, -12);
    state.gravity = 0;
    gotoAndStop(named(player, "flame"), 2);
    state.throttleOn = true;
    state.rocket_sfx.setVolume(45);
}

// landing

function checkLanding(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    state.hazardTileX = Math.floor(getX(player) / game.tileSize2);
    state.hazardTileY = Math.floor(getY(player) / game.tileSize2);
    const hazard = named(named(game.mc, "hazards_mc"), `t_${state.hazardTileY}_${state.hazardTileX}`);
    const hit = named(player, "hit");
    state.landing = hitTest(named(hazard, "landingArea"), hit);
    if(!state.landing) {
        state.leftPad = true;
    }

    state.prevPos = getY(player);
    state.landed = state.landing && hitTest(named(hazard, "landingPad"), hit);
    if(state.landed && state.hazardTileX <= 1 && state.leftPad && !state.haveStamp67) {
        sendStamp(scene, 37);
        state.haveStamp67 = true;
    }

    state.throttleOff = state.landed;
    if(state.landed) {
        touchDown(scene, player);
    }

    if(state.landed && state.hazardTileX > game.mapWidth2 / 2 && state.messagePlaying === false) {
        finishLevel(scene, player);
    }
}

function touchDown(scene, player) {
    const state = scene.gameState;
    state.xSpeed = 0;
    state.totalSpeed = 0;
    state.cloudSpeed = 0;
    state.gravity = 0;
    setRotation(player, 0);
    gotoAndStop(player, "landed");
    gotoAndStop(named(player, "flame"), 3);
    state.rocket_sfx.setVolume(0);
}

function finishLevel(scene, player) {
    const state = scene.gameState;
    const rootClip = root(scene);
    state.throttleOff = true;
    state.playerAlive = false;
    touchDown(scene, player);
    state.messagePlaying = true;
    gotoAndPlay(named(rootClip, "messages"), "levelComplete");
    if(state.levelNum === 5) {
        gotoAndStop(rootClip, "gameComplete");
        play(rootClip);
        sendStamp(scene, 39);
        state.levelNum = 1;

        return;
    }

    gotoAndStop(rootClip, "levelComplete");
    play(rootClip);
}

function updateFlame(scene, player) {
    const state = scene.gameState;
    const flame = named(player, "flame");
    if(state.throttleOn === true) {
        gotoAndStop(flame, 2);
    }

    if(state.throttleOn === false) {
        gotoAndStop(flame, 1);
    }

    if(state.throttleOff === true) {
        gotoAndStop(flame, 3);
    }
}

function crash(scene) {
    const state = scene.gameState;
    const rootClip = root(scene);
    state.gameOver = pickCrash(scene);
    gotoAndStop(rootClip, "gameOver");
    play(rootClip);
    state.throttleOn = false;
    state.fuelTank = 0;
}

function pickCrash(scene) {
    const state = scene.gameState;
    const crash = uiData.crashes.find((item) => state.levelNum >= item.level[0] && state.levelNum <= item.level[1] && state.hazardTileX >= item.from && state.hazardTileX < item.to);
    if(crash == null) {
        return state.gameOver;
    }

    if(crash.stamp != null) {
        sendStamp(scene, crash.stamp);
    }

    return state.hasPuffle ? crash.puffle : crash.plain;
}

function burnFuel(scene, player) {
    const state = scene.gameState;
    const falling = state.fuelEmpty === true || state.playerAlive === false && state.landed === false || state.trottleOff === true;
    if(falling) {
        state.throttleOn = false;
        state.gravity += state.throttleUp;
        state.fuelUse = 0;
        gotoAndStop(named(player, "flame"), 3);
    }

    if(!falling && state.landed === false) {
        state.gravity -= state.throttleUp;
    }

    if(state.landed === true && state.playerAlive === false) {
        state.gravity = 0;
    }
}

function fuelGaugeEnterFrame(scene, gauge) {
    const state = scene.gameState;
    if(state.landed === false) {
        state.fuelTank -= state.fuelUse;
        setYScale(named(gauge, "mask"), state.fuelTank);
    }

    if(state.fuelTank <= 0) {
        state.fuelEmpty = true;
        state.rocket_sfx.setVolume(0);
        state.fuelTank = 0;
    }

    if(state.fuelTank > 25) {
        state.fuelWarningPlayed = false;
    }

    state.fuelTank = Math.min(state.fuelTank, 100);
    fuelWarnings(scene);
    if(state.fuelTank > 0) {
        state.fuelEmpty = false;
        state.emptyPlayed = false;
    }
}

function fuelWarnings(scene) {
    const state = scene.gameState;
    const messages = named(root(scene), "messages");
    if(state.fuelTank <= 25 && state.fuelTank > 0 && state.fuelWarningPlayed === false) {
        gotoAndPlay(messages, "fuelLow");
        state.fuelWarningPlayed = true;
        state.warning_sfx.start();
    }

    const player = named(state.myGame.mc, "player_mc");
    if(state.fuelTank <= 0 && state.emptyPlayed === false && getY(player) < 550) {
        state.invisible = false;
        gotoAndPlay(messages, "fuelEmpty");
        state.warning_sfx.start();
        state.emptyPlayed = true;
    }
}

// puffle

function puffleClip(scene) {
    return named(scene.gameState.myGame.mc, "puffle_mc");
}

function puffleUpdate(scene) {
    const state = scene.gameState;
    const now = getTimer(scene);
    state.dt_global = now - state.puffle_lastUpdate;
    state.dt_vector += state.dt_global;
    state.dt_art += state.dt_global;
    state.puffle_lastUpdate = now;
    movePuffle(scene);
    puffleCollectSomething(scene);
    checkPuffleCollisions(scene);
    updatePuffleVector(scene);
    updatePuffleArt(scene);
}

function updatePuffleArt(scene) {
    const state = scene.gameState;
    const puffle = puffleClip(scene);
    if(puffle.vars.animating) {
        return;
    }

    if(state.dt_art >= state.updateInterval_art) {
        state.dt_art = 0;
        choosePuffleAnimation(scene, puffle);

        return;
    }

    if(state.fuelTank > 30) {
        state.puffle_tileSearch.x = 3;
        state.puffle_tileSearch.y = 3;
        gotoAndPlay(puffle, "normal");
        gotoAndPlay(named(puffle, "puffle"), state.puffle_vector.dx < 0 ? "left" : "right");
    }
}

function choosePuffleAnimation(scene, puffle) {
    const state = scene.gameState;
    puffle.vars.animating = true;
    if(state.fuelTank <= 30) {
        state.puffle_anim = "concerned";
        state.puffle_tileSearch.x = 6;
        state.puffle_tileSearch.y = 6;
        gotoAndPlay(puffle, "concerned");
        gotoAndPlay(named(puffle, "puffle"), "moving");

        return;
    }

    if(!puffleTooFarAway(scene) && random(3) < 0.01) {
        state.puffle_anim = "bubbling";
        gotoAndPlay(puffle, "bubbling");

        return;
    }

    state.puffle_anim = "move" + Math.ceil(random(9) + 1);
    gotoAndPlay(puffle, state.puffle_anim);
    if(state.puffle_anim === "move5") {
        state.puffle_vector.dx = 0;
        state.puffle_vector.dy = 0;
        state.puffle_vector.scalar = 0;
        state.puffle_acceleration.x = 1.5;
        state.puffle_acceleration.y = 1.5;
        state.current_step = 0;
    }
}

function updatePuffleVector(scene) {
    const state = scene.gameState;
    if(state.dt_vector < state.updateInterval_vector) {
        return;
    }

    state.dt_vector = 0;
    if(state.puffle_anim === "move5") {
        return;
    }

    const player = named(state.myGame.mc, "player_mc");
    pickBreadCrumb(scene, player);

    const puffle = puffleClip(scene);
    const phi = Math.atan2(state.puffle_breadCrumb.y - getY(puffle), state.puffle_breadCrumb.x - getX(puffle));
    const udx = Math.cos(phi) * state.puffle_vector.scalar;
    const udy = Math.sin(phi) * state.puffle_vector.scalar;
    state.puffle_acceleration.x = (udx - state.puffle_vector.dx) / state.puffle_acceleration.steps;
    state.puffle_acceleration.y = (udy - state.puffle_vector.dy) / state.puffle_acceleration.steps;
    state.current_step = 0;
    state.puffle_udx = udx;
}

function pickBreadCrumb(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    const speed = state.puffle_speedBounds;
    if(puffleTooFarAway(scene)) {
        state.puffle_isCollecting = false;
        state.puffle_breadCrumb = { x: getX(player), y: getY(player) };
        state.puffle_vector.scalar = speed.catchup;
        state.puffle_acceleration.steps = 10;
        state.updateInterval_vector = 1000;

        return;
    }

    state.puffle_vector.scalar = random(speed.max - speed.min + 1) + speed.min;
    if(state.puffle_isCollecting) {
        state.puffle_breadCrumb = { x: state.puffle_targetTile.b * game.tileSize + game.tileSize / 2, y: state.puffle_targetTile.a * game.tileSize + game.tileSize / 2 };
        state.puffle_acceleration.steps = 3;
        state.updateInterval_vector = 200;

        return;
    }

    state.puffle_breadCrumb = { x: getX(player) + (random(3) - 1) * state.puffle_leash, y: getY(player) + (random(3) - 1) * state.puffle_leash };
    state.updateInterval_vector = 800;
}

function movePuffle(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    const puffle = puffleClip(scene);
    if(state.current_step < state.puffle_acceleration.steps) {
        state.puffle_vector.dx += state.puffle_acceleration.x;
        state.puffle_vector.dy += state.puffle_acceleration.y;
        state.current_step++;
    }

    moveBy(puffle, state.puffle_vector.dx, state.puffle_vector.dy);
    state.puffle_currentTile.b = Math.floor(getX(puffle) / game.tileSize);
    state.puffle_currentTile.a = Math.floor(getY(puffle) / game.tileSize);
}

function puffleTooFarAway(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    const puffle = puffleClip(scene);
    const distance = (getX(player) - getX(puffle)) ** 2 + (getY(player) - getY(puffle)) ** 2;

    return distance > state.puffle_leash * state.puffle_leash;
}

function checkPuffleCollisions(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    const row = state.puffle_currentTile.a;
    const col = state.puffle_currentTile.b;
    const type = cellAt(scene, row, col)?.link;
    const hitTile = named(named(game.mc, "tiles_mc"), `t_${row}_${col}`);
    const pickups = {
        2: () => collectFuel(scene, 205),
        3: () => puffleCoins(scene, 1, state.levelNum === 5 && state.coinsCollected + 1 === state.totalCoins),
        4: () => puffleCoins(scene, 10, state.levelNum === 5 && state.coinsCollected + 10 === state.totalCoins),
        5: () => collectLife(scene),
        10: () => puffleCoins(scene, 1, state.levelNum === 5 && state.coinsCollected + 1 === state.totalCoins),
        11: () => puffleCoins(scene, 1, state.coins + 1 === uiData.totals.gameCoins)
    };
    const pickup = pickups[type];
    if(pickup != null) {
        const cleared = uiData.clearedTiles[type];
        clearTile(scene, row, col, hitTile, cleared.frame, cleared.link);
        pickup();
    }

    if(state.puffleCoins >= 200) {
        sendStamp(scene, 203);
    }

    if(state.puffleCoins >= 450) {
        sendStamp(scene, 204);
    }
}

function puffleCoins(scene, amount, stamped) {
    collectCoins(scene, amount, stamped);
    scene.gameState.puffleCoins += amount;
}

function puffleCollectSomething(scene) {
    const state = scene.gameState;
    const row = state.puffle_currentTile.a;
    const col = state.puffle_currentTile.b;
    if(!state.puffle_isCollecting) {
        searchRings(scene, row, col);
        return;
    }

    if(col === state.puffle_targetTile.b && row === state.puffle_targetTile.a) {
        state.puffle_isCollecting = false;
    }
}

function searchRings(scene, row, col) {
    const search = scene.gameState.puffle_tileSearch;
    for(let ring = -1; ring > -search.x && ring > -search.y; ring--) {
        if(searchRing(scene, row, col, ring)) {
            return;
        }
    }
}

function searchRing(scene, row, col, ring) {
    for(let offset = ring; offset <= -ring; offset++) {
        if(puffleAttemptTargetTile(scene, row + ring, col + offset) || puffleAttemptTargetTile(scene, row - ring, col + offset)) {
            return true;
        }
    }

    for(let offset = ring + 1; offset < -ring; offset++) {
        if(puffleAttemptTargetTile(scene, row + offset, col + ring) || puffleAttemptTargetTile(scene, row + offset, col - ring)) {
            return true;
        }
    }

    return false;
}

function puffleAttemptTargetTile(scene, row, col) {
    const state = scene.gameState;
    const game = state.myGame;
    const type = cellAt(scene, row, col)?.link;
    if(![2, 3, 4, 5, 10, 11].includes(type)) {
        return state.puffle_isCollecting;
    }

    if(type !== 2 && state.puffle_anim === "concerned") {
        return false;
    }

    const player = named(game.mc, "player_mc");
    const distanceX = (col - Math.floor(getX(player) / game.tileSize)) * game.tileSize;
    const distanceY = (row - Math.floor(getY(player) / game.tileSize)) * game.tileSize;
    if(distanceX * distanceX + distanceY * distanceY < state.puffle_leash * state.puffle_leash) {
        state.puffle_isCollecting = true;
        state.puffle_targetTile.b = col;
        state.puffle_targetTile.a = row;
    }

    return state.puffle_isCollecting;
}

// frame scripts

function createFrameScripts(scene) {
    const state = () => scene.gameState;
    const wrap = (handler) => (clip) => handler(scene, clip);

    return {
        "root:1": wrap(titleFrame),
        "root:2": wrap(menuFrame),
        "root:4": wrap(preloadFrame),
        "root:9": wrap(checkLoadFrame),
        "root:34": wrap(loadedFrame),
        "root:56": wrap(levelFrame),
        "root:83": wrap(levelCompleteFrame),
        "root:87": () => {
            state().playerAlive = false;
        },
        "root:108": wrap(gameCompleteFrame),
        "root:112": wrap(superBonusFrame),
        "root:119": wrap(gameOverFrame),
        "68:1": (clip) => {
            gotoAndStop(named(clip, "localeTitle"), 1);
            stop(clip);
        },
        "164:2": wrap(instructionsFrame),
        "26:74": wrap(messageDone),
        "26:102": wrap(messageDone),
        "26:134": (clip) => {
            stop(clip);
        },
        "215:45": wrap(tallyCoins),
        "215:60": (clip) => {
            tallyFuel(scene, clip);
            coinStamp(scene);
        },
        "215:83": wrap(tallyTotal),
        "215:107": wrap(tallyContinue),
        "264:45": wrap(tallyCoins),
        "264:60": wrap(tallyFuel),
        "264:83": (clip) => {
            coinStamp(scene);
            tallyTotal(scene, clip);
        },
        "274:45": wrap(bonusText),
        "274:60": wrap(bonusText),
        "274:83": (clip) => {
            bonusText(scene, clip);
            setText(named(clip, "labelTotalCoins"), getLocaleText("menu_coins_total", false));
            setText(named(clip, "totalCoinsText"), String(state().totalCoins));
        },
        "274:107": (clip) => {
            bonusText(scene, clip);
            setText(named(clip, "labelTotalCoins"), getLocaleText("menu_coins_total", false));
            setText(named(clip, "labelFinish"), getLocaleText("menu_finish", false));
            stop(clip);
        },
        "595:45": wrap(tallyCoins),
        "595:60": wrap(tallyFuel),
        "595:83": wrap(tallyTotal),
        "583:1": crashSceneFrame
    };
}

function crashSceneFrame(clip) {
    stop(clip);
    const button = named(clip, "button");
    if(button != null) {
        button.onRelease = () => nextFrame(clip);
    }
}

function instructionsFrame(scene, clip) {
    const labels = [
        ["labelBadStuff2", "help_badstuff_title", true],
        ["labelControls2", "help_controls_title", true],
        ["labelGoodStuff2", "help_goodstuff_title", true],
        ["labelLanding2", "help_landing_title", true],
        ["labelBadStuffContent2", "help_badstuff_content", false],
        ["labelControlsContent2", "help_controls_content", false],
        ["labelGoodStuffContent2", "help_goodstuff_content", false],
        ["labelLandingContent2", "help_landing_content", false],
        ["oneUpPack.oneUp2", "game_1UP", false],
        ["buttonStart", "menu_start", true]
    ];
    for(const [path, id, upper] of labels) {
        setText(named(clip, path), getLocaleText(id, upper));
    }

    loadMovie(named(clip, "javaBag"), "coffee");
    named(clip, "key_btn").onRelease = () => {
        gotoAndStop(clip.parent, "preload");
    };
}

function messageDone(scene, clip) {
    stop(clip);
    scene.gameState.messagePlaying = false;
}

function tallyLabels(clip) {
    setText(named(clip, "labelCoins"), getLocaleText("menu_coins_collected", false));
    setText(named(clip, "labelFuel"), getLocaleText("menu_extra_fuel", false));
    setText(named(clip, "labelTotalCoins"), getLocaleText("menu_coins_total", false));
}

function tallyCoins(scene, clip) {
    tallyLabels(clip);
    setText(named(clip, "coinsText"), String(scene.gameState.coins));
}

function tallyFuel(scene, clip) {
    tallyCoins(scene, clip);
    setText(named(clip, "fuelText"), String(scene.gameState.fuelBonus));
}

function tallyTotal(scene, clip) {
    tallyFuel(scene, clip);
    setText(named(clip, "totalCoinsText"), String(scene.gameState.totalCoins));
}

function coinStamp(scene) {
    const state = scene.gameState;
    if(state.totalCoins >= uiData.totals.gameCoins && !state.earnedCoinStamp) {
        sendStamp(scene, 46);
        state.earnedCoinStamp = true;
    }
}

function tallyFinish(scene, clip) {
    tallyLabels(clip);
    setText(named(clip, "labelFinish"), getLocaleText("menu_finish", true));
    stop(clip);
}

function tallyContinue(scene, clip) {
    const state = scene.gameState;
    tallyFinish(scene, clip);
    setText(named(clip, "labelContinue"), getLocaleText("menu_continue", true));
    named(clip, "continue_btn").onRelease = () => {
        state.levelNum += 1;
        state.coins = state.totalCoins;
        gotoAndStop(clip.parent, "preload");
    };
}

function bonusText(scene, clip) {
    const text = getLocaleText("menu_bonus_text1", false) + "\n\n" + getLocaleText("menu_bonus_text2", false).replace("%0", "1000");
    setText(named(clip, "labelBonusText"), text);
}

// clip events

function createClipEvents(scene) {
    return {
        "root:56:3": {
            load: (clip) => gotoAndStop(clip, scene.gameState.myGame.clouds === true ? 1 : 2)
        },
        "root:119:33": {
            load: (clip) => showCrash(scene, clip)
        }
    };
}

function showCrash(scene, clip) {
    const crash = scene.gameState.gameOver;
    if(crash >= 1 && crash <= 9) {
        gotoAndStop(clip, crash);
    }
}

// buttons

function createButtonActions(scene) {
    const finish = {
        release: () => finishFlight(scene)
    };
    const toMine = {
        release: () => endGame(scene, 2, "MineScene")
    };

    return {
        b165: {
            release: () => showWindow(scene)
        },
        b42: {
            release: () => crashOut(scene)
        },
        b81: {
            press: (clip) => gotoAndStop(clip.parent, 1)
        },
        b192: finish,
        b262: toMine,
        b272: toMine,
        b593: finish
    };
}

// named ops from the level swfs

function rootOf(scene, clip, path) {
    const target = resolvePath(clip, path);
    if(target !== root(scene)) {
        return null;
    }

    return scene.gameState;
}

function createOps(scene) {
    const parentState = (clip) => rootOf(scene, clip, "_parent._parent._parent");

    return {
        puffleIdle: (clip, path) => {
            resolvePath(clip, path).vars.animating = false;
        },
        puffleSetup: (clip) => {
            clip.vars.animating = false;
        },
        explosionSound: (clip) => rootOf(scene, clip, "_parent._parent")?.explosion_sfx?.start(),
        smokeEmitter: (clip) => smokeEmitter(clip),
        smokeLoad: (clip) => smokeLoad(clip),
        smokeMove: (clip) => smokeMove(clip),
        pengRespawn: (clip) => {
            const state = parentState(clip);
            stop(clip);
            state.playerAlive = true;
            state.fuelTank = 100;
            state.gravity = state.startGravity;
            gotoAndStop(clip, "spawn");
            play(clip);
        },
        pengUnblock: (clip) => {
            parentState(clip).block = false;
        },
        pengRecovered: (clip) => {
            parentState(clip).invisible = false;
            parentState(clip).block = false;
        },
        pengVisible: (clip) => {
            stop(clip);
            parentState(clip).invisible = false;
        },
        pengSpawning: (clip) => {
            named(clip, "control").onEnterFrame = () => spawning(scene);
        },
        pengAlive: (clip) => {
            parentState(clip).playerAlive = true;
        },
        pengReady: () => gotoAndPlay(named(root(scene), "messages"), "start"),
        followPlayer: (clip) => {
            stop(clip);
            clip.onEnterFrame = () => gotoAndStop(clip, named(scene.gameState.myGame.mc, "player_mc")?.frame);
        },
        snowBall: (clip, x, y, direction, limit) => snowBall(clip, x, y, direction, limit),
        attachHazard: (clip, exportName, name, depth) => attachMovie(named(scene.gameState.myGame.mc, "hazards_mc"), exportName, name, depth),
        cloudDrift: (clip, wrapX) => cloudDrift(scene, clip, wrapX),
        tallyFuel: (clip) => setYScale(named(clip, "mask"), rootOf(scene, clip, "_parent._parent").fuelTank),
        levelFrame: (clip) => gotoAndStop(clip, rootOf(scene, clip, "_parent").levelNum),
        maps: (clip, myMap, myMap2) => {
            clip.vars.myMap = structuredClone(myMap);
            clip.vars.myMap2 = structuredClone(myMap2);
        }
    };
}

function smokeEmitter(clip) {
    stop(clip);
    clip.vars.smokeCounter = 1;
    clip.vars.smokeLimit = 25;
    duplicateMovieClip(named(clip, "smoke"), "smoke" + clip.vars.smokeCounter, 16384 + clip.vars.smokeCounter + 100);
    clip.onEnterFrame = () => {
        if(clip.vars.smokeCounter > clip.vars.smokeLimit) {
            return;
        }

        duplicateMovieClip(named(clip, "smoke"), "smoke" + clip.vars.smokeCounter, 16384 + clip.vars.smokeCounter + 100);
        clip.vars.smokeCounter++;
    };
}

function smokeLoad(clip) {
    const vars = clip.vars;
    vars.smokeAlphaLostPerFrame = 5;
    vars.smokeStartAlpha = 50;
    vars.smokeGrowth = 1.1;
    vars.smokeStartFrame = random(3) + 1;
    gotoAndStop(clip, vars.smokeStartFrame);
    setAlpha(clip, vars.smokeStartAlpha);
    setX(clip, 0);
    setY(clip, 0);
    vars.smokeParticleSpeed = random(7) + 5;
    vars.smokeVerticalAmount = random(3);
    vars.smokeStartSize = random(40) + 80;
    vars.smokeVert = random(2) === 1;
}

function smokeMove(clip) {
    const vars = clip.vars;
    setRotation(clip, getRotation(clip) + 10);
    setAlpha(clip, getAlpha(clip) - vars.smokeAlphaLostPerFrame);
    setY(clip, getY(clip) + vars.smokeParticleSpeed);
    setXScale(clip, getXScale(clip) * vars.smokeGrowth);
    setYScale(clip, getYScale(clip) * vars.smokeGrowth);
    setX(clip, getX(clip) + (vars.smokeVert ? vars.smokeVerticalAmount : -vars.smokeVerticalAmount));
    if(getAlpha(clip) > 0) {
        return;
    }

    setAlpha(clip, vars.smokeStartAlpha);
    setX(clip, 0);
    setY(clip, 0);
    setXScale(clip, vars.smokeStartSize);
    setYScale(clip, vars.smokeStartSize);
    vars.smokeStartSize = random(40) + 80;
    vars.smokeVert = random(2) === 1;
}

function snowBall(clip, x, y, direction, limit) {
    const sign = direction === "-" ? -1 : 1;
    stop(clip);
    clip.vars.yMove = 11;
    clip.vars.xMove = random(11) + 13;
    setX(clip, x);
    setY(clip, y);
    clip.onEnterFrame = () => {
        setX(clip, getX(clip) + sign * clip.vars.xMove);
        setY(clip, getY(clip) + clip.vars.yMove);
        clip.vars.yMove *= 1.1;
        if(getY(clip) > limit) {
            removeMovieClip(clip);
        }
    };
}

function cloudDrift(scene, clip, wrapX) {
    const state = rootOf(scene, clip, "_parent._parent");
    if(state?.cloudMoveX === true) {
        moveBy(clip, -state.cloudSpeed, 0);
    }

    if(state?.cloudMoveY === true) {
        moveBy(clip, 0, -state.yMove * 0.5);
    }

    if(getX(clip) <= -130) {
        setX(clip, wrapX);
    }

    if(getY(clip) < -100) {
        setY(clip, 530);
        return;
    }

    if(getY(clip) > 550) {
        setY(clip, -50);
    }
}
