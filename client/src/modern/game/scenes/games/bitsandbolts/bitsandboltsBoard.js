import { findNamedChild, hitTestPoint, random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { addTimer, attachClip, child, endMusic, isMusicMuted, playEffect, startMusic } from "./bitsandboltsHelper.js";
import { addPart, cheer, earlSensed, pullLever, showPanic } from "./bitsandboltsMachine.js";
import { addScore, boardGameOver, showSign, stageClear, updateProgress } from "./bitsandboltsPlay.js";
import { dropPuffles } from "./bitsandboltsPuffle.js";
import { addPop, addRow, addTile, BOMB, combineDice, getHighestTile, getLowestTile, MAP_HEIGHT, MAP_WIDTH, removeTile, setHighlite, syncTile, TILE_SIZE } from "./bitsandboltsTiles.js";

const START_X = 188;
const START_Y = 42;
const ALARM_TIME = 60;
const FLY_RIGHT = 280;
const DIFFICULTY = 1;
const CHAIN_MAX_WAIT = 3;
const MATH_LEVEL = 20;
const STAGE_ROWS = [0, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8];
const STAGE_BLOCKS = [0, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6];

export function createBoard(game, holder) {
    const clip = holder.createEmpty("board", holder.nextLayer);
    const tileHolder = clip.createEmpty("tileHolder", 1);
    tileHolder.x = START_X;
    tileHolder.y = START_Y;

    game.board = {
        clip: clip,
        x: 0,
        y: 0,
        tileHolder: tileHolder,
        fgHolder: tileHolder.createEmpty("fgHolder", 2),
        hint: null,
        cells: Array.from({ length: MAP_HEIGHT }, () => Array.from({ length: MAP_WIDTH }, () => ({ occupied: false }))),
        tiles: [],
        puffles: [],
        dice: [0, 0, 0, 0, 0, 0],
        diceValue: 0,
        mouseIsPress: false,
        cameraXMotion: 0,
        cameraYMotion: 0,
        simonCheckAllowed: false,
        timerOn: false,
        currentTime: 0,
        timeLimit: 0,
        failTime: 0,
        fail: "no",
        failTile: null,
        alarmN: 0,
        stageN: 1,
        blockN: 2,
        stageClear: false,
        specialOn: false,
        specialPuffles: 0,
        specialPuffleInUse: false,
        specialPuffleList: [],
        selectAllowed: true,
        chain: 2,
        chainWait: CHAIN_MAX_WAIT,
        mathLevel: 2,
        pts: 0,
        combo: 0,
        playerScore: 0,
        tileThump: 0,
        wrongCount: 0,
        selectedTiles: [],
        tileCount: 0,
        musicState: "",
        simonSays: 0,
        simonHears: 0,
        microCounter: 0
    };
    combineDice(game.board);
}

function getTimeLimit(stageN) {
    if(stageN < 6) {
        return 15000;
    }

    if(stageN < 11) {
        return 13000;
    }

    if(stageN < 16) {
        return 11000;
    }

    return stageN < 21 ? 9000 : 7000;
}

export function doneStage(game, stageN) {
    const board = game.board;
    board.stageN = stageN;
    board.wrongCount = 0;
    board.timerOn = true;
    board.chain = 2;
    board.chainWait = CHAIN_MAX_WAIT;
    board.stageClear = false;
    board.mathLevel = MATH_LEVEL;
    board.currentTime = game.time;
    board.timeLimit = getTimeLimit(stageN);
    board.blockN = STAGE_BLOCKS[stageN] ?? 6;

    const rows = STAGE_ROWS[stageN] ?? 9;

    for(let i = 0; i < rows; i++) {
        addRow(game);
    }

    simonSay(game);
}

function growChain(board) {
    if(board.chain >= board.mathLevel) {
        return;
    }

    if(board.chainWait > 0) {
        board.chainWait--;
        return;
    }

    board.chainWait = CHAIN_MAX_WAIT;
    if(board.chain < 3 + DIFFICULTY) {
        board.chain++;
    }
}

function pickDie(values, counts) {
    const idx = random(values.length);
    if(counts[idx] > 0) {
        counts[idx]--;

        return values[idx];
    }

    let left = 0;
    for(let i = 0; i < 6; i++) {
        left += counts[i];
    }

    return left > 0 ? null : 0;
}

export function simonSay(game) {
    const { board } = game;
    if(!board.selectAllowed) {
        return;
    }

    const values = [];
    const counts = [];
    for(let i = 0; i < board.dice.length; i++) {
        const count = board.dice[i] > 0 ? board.dice[i] : 0;
        values.push(count > 0 ? i : 0);
        counts.push(count);
    }

    growChain(board);

    let picked = 0;
    let target = 0;
    while(picked < board.chain) {
        const value = pickDie(values, counts);
        if(value != null) {
            target += value;
            picked++;
        }
    }

    board.simonSays = target;
    board.simonHears = 0;
    board.hint ??= attachClip(board.clip, "popuphint");
    child(board.hint, "art.label")?.setText(board.simonSays);
}

function removeHint(board) {
    board.hint?.remove();
    board.hint = null;
}

function deselect(board, label) {
    for(const tile of board.tiles) {
        if(tile.select) {
            tile.select = false;
            setHighlite(tile, label);
            board.simonHears -= tile.diceN;
        }
    }
}

function useBomb(board, tile) {
    deselect(board, "hide");
    removeHint(board);
    board.chain = 2;
    board.chainWait = CHAIN_MAX_WAIT;
    tile.select = true;
    tile.special = true;
    board.selectAllowed = false;
    board.simonSays = 1;
    board.simonHears = 1;
    board.specialOn = true;
}

function massiveFail(game) {
    const { board } = game;
    board.fail = "yes";
    deselect(board, "hide");
    for(const tile of board.tiles) {
        const side = (tile.x - 140) / 100;
        tile.motionX = side * random(50) - 20;
        tile.motionY += tile.y / 10 * -1;
        tile.motionR = side * random(50) - 20;
    }

    removeHint(board);
    playEffect(game, "sound23");
}

export function updateBoard(game) {
    const { board } = game;
    if(board.fail === "yes") {
        flyTiles(game);
        boardGameOver(game);

        return;
    }

    if(board.mouseIsPress && board.selectAllowed) {
        clickTiles(game);
    }

    if(board.specialPuffles < 1) {
        dropTiles(game);
    }

    if(board.fail === "imminent") {
        soundAlarm(game);
    }

    board.selectedTiles = [];
    checkAnswer(game);
    if(!board.stageClear && board.fail !== "yes" && board.timerOn && board.currentTime + board.timeLimit < game.time) {
        timesUp(game);
    }

    board.tiles.forEach(syncTile);
}

function clickTiles(game) {
    const { board } = game;
    const { mouse } = game.scene.movie;
    for(const tile of board.tiles) {
        if(hitTestPoint(tile.clip, mouse.x - board.x, mouse.y - board.y)) {
            clickTile(board, tile);
            playEffect(game, "sound9");
        }
    }
}

function clickTile(board, tile) {
    if(tile.select) {
        tile.select = false;
        setHighlite(tile, "hide");
        board.simonHears -= tile.diceN;

        return;
    }

    if(tile.diceN === BOMB) {
        useBomb(board, tile);
        return;
    }

    tile.select = true;
    setHighlite(tile, "highlite");
    board.simonHears += tile.diceN;
}

function dropTiles(game) {
    for(const tile of game.board.tiles) {
        claimCell(game.board, tile);
        fallTile(game, tile);
        shakeTile(game.board, tile);
    }
}

function claimCell(board, tile) {
    const row = Math.floor(tile.y / TILE_SIZE);
    const column = Math.floor((tile.x + TILE_SIZE / 2) / TILE_SIZE);
    const cell = board.cells[row + 1]?.[column];
    if(cell == null || cell.occupied) {
        return;
    }

    tile.occupying = cell;
    cell.occupied = true;
    tile.groundY += TILE_SIZE;
    if(row >= 0) {
        board.cells[row][column].occupied = false;
    }
}

function fallTile(game, tile) {
    if(tile.y < tile.groundY) {
        tile.motionY += 4 + tile.diceN / 10;
    }

    if(Math.abs(tile.motionY) < 1) {
        tile.motionY = 0;
    }

    if(tile.y > tile.groundY) {
        landTile(game, tile);
    }

    tile.motionY *= 0.8;
    tile.y += tile.motionY;
}

function landTile(game, tile) {
    const { board } = game;
    tile.y = tile.groundY;
    if(!tile.thumpUsed) {
        board.tileThump++;
        tile.thumpUsed = true;
        playEffect(game, "sound1");
    }

    if(board.fail === "no" && tile.groundY / TILE_SIZE === 0) {
        board.fail = "imminent";
        board.failTile = tile;
        board.alarmN = 0;
    }
}

function shakeTile(board, tile) {
    if(board.fail !== "imminent") {
        return;
    }

    if(random(2) === 1) {
        shakeMiddle(tile);
    }

    if(board.failTile.groundY / TILE_SIZE !== 0) {
        board.fail = "no";
    }
}

function shakeMiddle(tile) {
    const offset = tile.shakeOffsetX === 0 ? random(2) - 1 : -tile.shakeOffsetX;
    const middle = findNamedChild(tile.clip, "middle");
    if(middle) {
        middle.x += offset;
    }

    tile.shakeOffsetX = tile.shakeOffsetX === 0 ? offset : 0;
}

function soundAlarm(game) {
    const { board } = game;
    if(board.failTime < ALARM_TIME) {
        board.failTime++;
        return;
    }

    board.failTime = 0;
    if(board.alarmN < MAP_WIDTH) {
        board.alarmN++;
    }

    if(board.alarmN === MAP_WIDTH && getLowestTile(board) > 8) {
        massiveFail(game);
    }
}

function checkAnswer(game) {
    const { board } = game;
    if(board.simonSays === board.simonHears && board.simonCheckAllowed) {
        popSelected(game);
        return;
    }

    if(board.simonSays < board.simonHears) {
        wrongAnswer(game);
    }
}

function popSelected(game) {
    const board = game.board;
    const selected = board.tiles.filter((tile) => tile.select);
    for(const tile of selected) {
        popTile(game, tile);
    }

    combineDice(board);
    if(!board.stageClear) {
        nextTarget(game);
    }

    if(board.pts * board.combo > 0) {
        incrementCounter(game);
    }

    addScore(game);
    board.pts = 0;
    board.combo = 0;
}

function popTile(game, tile) {
    const { board } = game;
    board.selectedTiles.push(tile.diceN);
    board.dice[tile.diceN]--;
    if(tile.occupying != null) {
        tile.occupying.occupied = false;
    }

    addPop(game, tile, () => checkForPanic(game));
    board.tileCount++;
    board.pts += tile.diceN;
    board.combo++;
    dropPuffles(game, tile);
    removeTile(board, tile);
    playEffect(game, "sound19");
}

function nextTarget(game) {
    const { board } = game;
    board.simonHears = 0;
    if(board.diceValue > 0) {
        simonSay(game);
        return;
    }

    board.stageClear = true;
    cheer(game);
    stageClear(game);
}

function wrongAnswer(game) {
    const { board } = game;
    deselect(board, "error");
    playEffect(game, "sound12");
    board.specialOn = false;
    board.cameraXMotion += 10;
    board.wrongCount++;
    punish(game);
    board.chain = 2;
    board.simonHears = board.simonSays;
}

function punish(game) {
    if(getLowestTile(game.board) > 8) {
        massiveFail(game);
        return;
    }

    addTimer(game, 500, () => resumeTimesUp(game));
    pullLever(game);
    checkForPanic(game);
}

function timesUp(game) {
    pullLever(game);
    checkForPanic(game);
    game.board.currentTime = game.time;
    addTimer(game, 500, () => resumeTimesUp(game));
}

function getPenaltyTiles(stageN) {
    if(stageN < 6) {
        return 5;
    }

    if(stageN < 11) {
        return 7;
    }

    if(stageN < 16) {
        return 10;
    }

    return stageN < 21 ? 12 : 12 + 2 * (stageN - 20);
}

function resumeTimesUp(game) {
    if(!game.board.specialPuffleInUse) {
        const count = getPenaltyTiles(game.board.stageN);
        for(let i = 0; i < count; i++) {
            addTile(game);
        }
    }

    playEffect(game, "sound11");
}

function flyTiles(game) {
    for(const tile of game.board.tiles) {
        tile.motionY++;
        tile.y += tile.motionY;
        tile.x += tile.motionX;
        spinTile(tile);
        bounceTile(tile);
        syncTile(tile);
    }
}

function spinTile(tile) {
    for(const name of ["front", "middle", "back"]) {
        const part = findNamedChild(tile.clip, name);
        if(part != null) {
            part.angle += tile.motionR;
        }
    }
}

function bounceTile(tile) {
    if(tile.x > FLY_RIGHT) {
        tile.x = FLY_RIGHT;
        tile.motionX = -Math.abs(tile.motionX);
    }

    if(tile.x < 0) {
        tile.x = 0;
        tile.motionX = Math.abs(tile.motionX);
    }
}

export function updateResiduals(game) {
    const board = game.board;
    board.cameraYMotion += Math.min(board.tileThump, 2);
    board.tileThump = 0;
    if(Math.abs(board.x) <= 0.1) {
        board.x = 0;
    }

    if(Math.abs(board.y) <= 0.1) {
        board.y = 0;
    }

    board.cameraXMotion = (board.cameraXMotion - board.x) * 0.9;
    board.cameraYMotion = (board.cameraYMotion - board.y) * 0.9;
    board.x += board.cameraXMotion;
    board.y += board.cameraYMotion;
    board.clip.x = board.x;
    board.clip.y = board.y;
    if(board.hint != null) {
        followMouse(game);
    }

    board.mouseIsPress = false;
}

function followMouse(game) {
    const { board } = game;
    const { mouse } = game.scene.movie;
    const x = mouse.x - board.x + 30 - board.x;
    const y = mouse.y - board.y + 10 - board.y;
    board.hint.x = Math.min(Math.max(x, START_X + 10), START_X + 330);
    board.hint.y = Math.min(Math.max(y, START_Y + 80), START_Y + 400);
}

function botTakes(whichBot, value) {
    switch(whichBot) {
        case 0:
            return value === 2;
        case 1:
            return value === 3;
        case 2:
            return value === 4;
        case 3:
            return value % 2 === 0;
        case 4:
            return value % 2 !== 0;
        case 5:
            return value % 5 === 0;
        case 6:
            return value % 6 === 0;
        case 7:
            return value === 2 || value === 3 || value === 5;
    }

    return false;
}

function incrementCounter(game) {
    const { board, outfeed } = game;
    if(!board.selectedTiles.every((value) => botTakes(outfeed.whichBot, value))) {
        showSign(game);
        return;
    }

    board.microCounter++;
    const limit = outfeed.whichBot > 2 ? 2 : 1;
    if(board.microCounter > limit) {
        board.microCounter = 0;
        if(!board.specialOn) {
            addPart(game);
            playEffect(game, "sound2");
        }
    }

    if(!board.specialOn) {
        earlSensed(game);
        updateProgress(game);
        playEffect(game, "sound21");
    }
}

function getPanicLevel(board) {
    const highest = getHighestTile(board);
    if(highest > 8) {
        return 2;
    }

    return highest > 6 ? 1 : 0;
}

export function checkForPanic(game) {
    const { board } = game;
    const level = getPanicLevel(board);
    showPanic(game, level);
    if(level < 2) {
        board.fail = "no";
        board.alarmN = 0;
    }

    const musicState = level > 0 ? "panic" : "";
    if(board.musicState === musicState) {
        return;
    }

    board.musicState = musicState;
    endMusic(game);
    if(!isMusicMuted(game)) {
        startMusic(game, level > 0 ? "panicMusic" : "music");
    }
}
