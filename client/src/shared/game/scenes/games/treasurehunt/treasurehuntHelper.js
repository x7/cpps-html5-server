import { bindButton, closeLater, createClip, FRAME_DURATION, isMyTurn, randomInt, ROW_EMPTY, ROW_WAIT, setTurn } from '../tables/tableGameHelper.js';

export const ATLAS = "treasurehunt";
export const NAME_FONT = "cpCCComicrazy";
export const TEXT_FONT = "cpBurbankSmall";
const CELL_SIZE = 42;

const GRID_SIZE = 10;
const MAX_TURNS = 12;
const ROW_SPACE = 58;
const COIN = 1;
const GEM = 2;
const RARE_GEM = 4;
const DIRECTIONS = ["right", "down"];

export const TREASURE_HUNT_EVENTS = {
    onStart: startGame,
    onTurn: updateButtons,
    onRow: updateRowTexts,
    onMove: playMove,
    onOver: finishGame
};

function createGrid(createCell) {
    const grid = [];
    for(let row = 0; row < GRID_SIZE; row++) {
        grid.push(Array.from({ length: GRID_SIZE }, (_, column) => createCell(row, column)));
    }

    return grid;
}

export function resetBoard(scene) {
    scene.treasures = createGrid(() => 0);
    scene.digCounts = createGrid(() => 0);
    scene.gemSpots = [];
    scene.digs = [];
    scene.replay = [];
    scene.coinsFound = 0;
    scene.gemsFound = 0;
    scene.rareFound = false;
    scene.sent = false;
}

export function createAnimations(scene) {
    const clipLengths = { coin: 100, gem: 100, gemrare: 90, shine: 80, burst: 11, emerald: 64 };
    for(const [name, frames] of Object.entries(clipLengths)) {
        createClip(scene, ATLAS, `treasurehunt_${name}`, `${name}:`, 0, frames - 1, name === "gemrare" ? -1 : 0);
    }
}

export function createRow(scene, widget, seat, spin) {
    const offset = seat * ROW_SPACE;
    const spinner = scene.add.sprite(36.1, 31.5 + offset, ATLAS, "spinner:0");
    const waiting = scene.add.text(95.8, 22.1 + offset, "Waiting for Player", { fontFamily: TEXT_FONT, fontSize: "24px", color: "#ffffff" });
    const name = scene.add.text(11, 7.5 + offset, "", { fontFamily: NAME_FONT, fontSize: "32px", color: "#ffffff" });
    spinner.play(spin);
    widget.add([spinner, waiting, name]);

    return { spinner: spinner, waiting: waiting, name: name };
}

export function createCells(scene, parent, frame) {
    return createGrid((row, column) => {
        const cell = scene.add.sprite(column * CELL_SIZE, row * CELL_SIZE, ATLAS, frame);
        cell.visible = false;
        parent.add(cell);

        return cell;
    });
}

function getSandShape(row, column) {
    const vertical = { 0: "top", [GRID_SIZE - 1]: "bottom" }[row];
    const horizontal = { 0: "Left", [GRID_SIZE - 1]: "Right" }[column];
    if(vertical != null && horizontal != null) {
        return vertical + horizontal;
    }

    return vertical ?? horizontal?.toLowerCase() ?? "middle";
}

export function createTiles(scene, parent, { spacing, scale, tint = 0xffffff }) {
    return createGrid((row, column) => {
        const tile = scene.add.sprite(column * spacing, row * spacing, ATLAS, "sand/middle:0");
        tile.setScale(scale);
        tile.setTint(tint);
        tile.sandShape = getSandShape(row, column);
        setTileArt(tile, 1);
        parent.add(tile);

        return tile;
    });
}

export function createButtons(scene, parent, direction) {
    const buttons = [];
    for(let line = 0; line < GRID_SIZE; line++) {
        const lineStart = line * CELL_SIZE + 3;
        const x = direction === "right" ? -86 : lineStart;
        const y = direction === "right" ? lineStart : -86;
        const button = scene.add.image(x, y, ATLAS, `${direction}/up`);
        button.visible = false;
        bindButton(button, direction, () => clickDig(scene, direction, line));
        parent.add(button);
        buttons.push(button);
    }

    return buttons;
}

export function createSpades(scene, parent) {
    const spades = [];
    for(let turn = 0; turn < MAX_TURNS; turn++) {
        const seat = turn % 2;
        const spadesUsed = Math.floor(turn / 2);
        const spade = scene.add.image((5 - spadesUsed) * 34, seat * ROW_SPACE, ATLAS, "spade");
        spade.setScale(0.91);
        parent.add(spade);
        spades.push(spade);
    }

    return spades;
}

function setTileArt(tile, frame) {
    tile.setFrame(`sand/${tile.sandShape}:${frame - 1}`);
}

function playLoop(sprite, name, startFrame = 0) {
    const key = `treasurehunt_${name}`;
    sprite.visible = true;
    sprite.off("animationcomplete");
    sprite.play({ key: key, startFrame: startFrame });
    sprite.on("animationcomplete", () => {
        sprite.play({ key: key, startFrame: randomInt(50) + 1 });
    });
}

function stopLoop(sprite) {
    sprite.off("animationcomplete");
    sprite.stop();
    sprite.visible = false;
}

export function loadBoard(scene, board) {
    showTreasures(scene, board);
    scene.replay = board.slice(GRID_SIZE * GRID_SIZE);
    for(const move of scene.replay) {
        applyDig(scene, move);
    }

    playReplay(scene);
}

// the server only sends the treasures that can be seen
function showTreasures(scene, visibleTreasures) {
    scene.treasures.flat().forEach((oldTreasure, cell) => {
        const treasure = visibleTreasures[cell];
        if(treasure !== oldTreasure) {
            placeTreasure(scene, Math.floor(cell / GRID_SIZE), cell % GRID_SIZE, treasure);
        }
    });
}

function placeTreasure(scene, row, column, treasure) {
    scene.treasures[row][column] = treasure;
    if(treasure === GEM || treasure === RARE_GEM) {
        scene.gemSpots.push({ row: row, column: column });
    }

    if(treasure === COIN) {
        playLoop(scene.squares[row][column], "coin", randomInt(50) + 1);
    }
}

function playReplay(scene) {
    const move = scene.replay.shift();
    if(move != null) {
        playDig(scene, move, () => playReplay(scene));
    }
}

function getMove(direction, line) {
    return DIRECTIONS.indexOf(direction) * GRID_SIZE + line;
}

function getDigLine(move) {
    return { direction: DIRECTIONS[Math.floor(move / GRID_SIZE)], line: move % GRID_SIZE };
}

function getLineCells(direction, line) {
    return Array.from({ length: GRID_SIZE }, (_, step) => ({
        row: direction === "right" ? line : step,
        column: direction === "right" ? step : line
    }));
}

function applyDig(scene, move) {
    const { direction, line } = getDigLine(move);
    const turn = scene.digs.length;
    for(const { row, column } of getLineCells(direction, line)) {
        digCell(scene, row, column);
    }

    scene.spades[turn].setFrame("spadeUsed");
    scene.digs.push(move);
    updateGems(scene);
    updateTotals(scene);
}

function digCell(scene, row, column) {
    const treasure = scene.treasures[row][column];
    const shine = scene.shines[row][column];
    scene.digCounts[row][column]++;

    const digCount = scene.digCounts[row][column];
    if(digCount === 1 && treasure !== 0) {
        playLoop(shine, "shine");
    }

    if(digCount !== 1) {
        stopLoop(shine);
    }

    if(treasure === COIN && digCount === 2) {
        scene.coinsFound++;
    }
}

function updateGems(scene) {
    scene.gemsFound = 0;
    for(const { row, column } of scene.gemSpots) {
        const { digCounts } = scene;
        const corners = [digCounts[row][column], digCounts[row][column + 1], digCounts[row + 1][column], digCounts[row + 1][column + 1]];
        const dugCorners = corners.filter((digCount) => digCount === 2).length;
        if(dugCorners > 0) {
            revealGem(scene, row, column);
        }

        if(dugCorners === corners.length) {
            scene.gemsFound++;
            checkRareGem(scene, row, column);
        }
    }
}

function revealGem(scene, row, column) {
    const square = scene.squares[row][column];
    if(square.visible) {
        return;
    }

    if(scene.treasures[row][column] === RARE_GEM) {
        square.visible = true;
        square.play("treasurehunt_gemrare");
        return;
    }

    playLoop(square, "gem");
}

function checkRareGem(scene, row, column) {
    const { emerald, rareFound, treasures } = scene;
    if(rareFound || treasures[row][column] !== RARE_GEM) {
        return;
    }

    scene.rareFound = true;
    emerald.visible = true;
    emerald.play({ key: "treasurehunt_emerald", startFrame: 1 });
    emerald.once("animationcomplete", () => {
        emerald.visible = false;
    });
}

export function updateTotals({ foundTexts, gemsFound, coinsFound, rareFound }) {
    const total = gemsFound * 25 + coinsFound + (rareFound ? 75 : 0);
    foundTexts.gems.setText(`Gems: ${gemsFound}`);
    foundTexts.coins.setText(`Coins: ${coinsFound}`);
    foundTexts.total.setText(`Total: ${total}`);
}

function updateButtons(scene) {
    const { buttons, digs, seat } = scene;
    const canDig = isMyTurn(scene) && digs.length < MAX_TURNS;
    for(const direction of DIRECTIONS) {
        const isOwnDirection = canDig && DIRECTIONS[seat] === direction;
        buttons[direction].forEach((button, line) => {
            button.visible = isOwnDirection && !digs.includes(getMove(direction, line));
        });
    }
}

function updateRowTexts(scene, seat, shownFrame) {
    const { waiting, name } = scene.rows[seat];
    waiting.visible = shownFrame === ROW_EMPTY;
    name.setStroke(shownFrame === ROW_WAIT ? "#003366" : "#000000", 6);
}

function clickDig(scene, direction, line) {
    if(!isMyTurn(scene) || scene.sent || DIRECTIONS[scene.seat] !== direction) {
        return;
    }

    scene.sent = true;
    scene.sendMove(getMove(direction, line));
}

function startGame(scene, packet) {
    if(!scene.started) {
        loadBoard(scene, packet.board);
    }
}

function playMove(scene, { seat, move, treasures }) {
    if(seat === scene.seat) {
        scene.sent = false;
    }

    showTreasures(scene, treasures);
    applyDig(scene, move);
    setTurn(scene, 1 - seat);
    playDig(scene, move);
}

function playDig(scene, move, onComplete) {
    const { direction, line } = getDigLine(move);
    const cells = getLineCells(direction, line);
    playBursts(scene, cells);
    playSweep(scene, cells, onComplete);
}

function playBursts(scene, cells) {
    for(const { row, column } of cells) {
        const burst = scene.add.sprite(column * CELL_SIZE, row * CELL_SIZE, ATLAS, "burst:0");
        scene.burstLayer.add(burst);
        burst.play("treasurehunt_burst");
        burst.once("animationcomplete", () => burst.destroy());
    }
}

function playSweep(scene, cells, onComplete) {
    let step = 0;
    scene.time.addEvent({
        delay: FRAME_DURATION,
        repeat: cells.length - 1,
        callback: () => {
            sweepCell(scene.tiles, cells[step]);
            step++;
            if(step === cells.length) {
                onComplete?.();
            }
        }
    });
}

function sweepCell({ top, bottom }, { row, column }) {
    const layer = top[row][column].visible ? top : bottom;
    layer[row][column].visible = false;
    getNeighbours(layer, row, column).forEach((tile, position) => {
        if(tile != null) {
            setTileArt(tile, position + 2);
        }
    });
}

function getNeighbours(layer, row, column) {
    const rows = [row + 1, row, row - 1];
    const columns = [column + 1, column, column - 1];
    const tiles = rows.flatMap((nearRow) => columns.map((nearColumn) => layer[nearRow]?.[nearColumn]));

    return tiles.filter((tile) => tile !== layer[row][column]);
}

function finishGame(scene) {
    updateButtons(scene);
    closeLater(scene);
}
