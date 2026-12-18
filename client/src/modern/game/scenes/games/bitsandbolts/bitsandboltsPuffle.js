import { random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { simonSay } from "./bitsandboltsBoard.js";
import { attachClip, child, watchClip } from "./bitsandboltsHelper.js";
import { BOMB, MAP_WIDTH, popSpecific } from "./bitsandboltsTiles.js";

const FLOOR_Y = 480;
const PUFFLE_COLORS = ["", "black", "green", "purple", "red", "pink", "yellow", "grey", "white"];
const BLACK_FRAMES = [4, 6, 9, 12, 15, 18, 21, 24];

export function dropPuffles(game, tile) {
    const { board } = game;
    if(tile.diceN !== BOMB) {
        for(let n = 2; n < tile.diceN; n++) {
            addPuffle(game, tile, PUFFLE_COLORS[n - 1]);
        }

        return;
    }

    if(board.specialOn && board.simonHears !== board.simonSays) {
        tile.special = true;
    }

    const color = PUFFLE_COLORS[tile.powerN];
    if(!tile.special) {
        addPuffle(game, tile, color);
        return;
    }

    board.specialPuffles++;
    addSpecialPuffle(game, tile, color);
    tile.special = false;
}

function getSpot(diceN, color) {
    if(color === "grey" || color === "white") {
        return [0, 0];
    }

    if(color === "green" && diceN === 4) {
        return [44, 44];
    }

    if(color === "green" && diceN === 5) {
        return [45, 43];
    }

    if(color === "green" && diceN === 6) {
        return [42, 48];
    }

    if(color === "purple" && diceN === 5) {
        return [10, 16];
    }

    if(color === "purple" && diceN === 6) {
        return [12, 29];
    }

    if(color === "red" && diceN === 6) {
        return [42, 10];
    }

    return [26, 45];
}

function createPuffle(game, tile, color) {
    const [offsetX, offsetY] = getSpot(tile.diceN, color);
    const puffle = {
        clip: attachClip(game.board.tileHolder, "puffleDrop"),
        x: tile.x + offsetX / 2,
        y: tile.y + offsetY / 2,
        motionX: 0,
        motionY: 0,
        gravity: false,
        special: false,
        action: false,
        color: color,
        dead: false
    };
    syncPuffle(puffle);
    child(puffle.clip, "art").gotoAndStop(color);
    game.board.puffles.push(puffle);

    return puffle;
}

function addPuffle(game, tile, color) {
    const puffle = createPuffle(game, tile, color);
    puffle.gravity = true;
    puffle.motionX = random(20) - 9;
    puffle.motionY = random(20) * -1;
}

function addSpecialPuffle(game, tile, color) {
    const { board } = game;
    const puffle = createPuffle(game, tile, color);
    puffle.parentX = tile.x;
    puffle.parentY = tile.groundY;
    puffle.action = !board.specialPuffleInUse;
    if(board.specialPuffleInUse) {
        board.specialPuffleList.push(puffle);
    }

    const art = child(puffle.clip, "art");
    watchClip(game, art, () => {
        const inner = child(art, "art");
        inner.gotoAndStop("special");
        watchClip(game, inner, () => startSpecial(game, puffle));
    });
}

function startSpecial(game, puffle) {
    const { board } = game;
    puffle.motionX = 0;
    puffle.motionY = 0;
    puffle.gravity = false;
    puffle.special = true;
    if(board.specialPuffleInUse) {
        puffle.action = false;
        board.specialPuffleList.push(puffle);
    }

    board.specialPuffleInUse = true;

    const blast = child(puffle.clip, "art.art.art");
    if(puffle.action) {
        blast?.gotoAndPlay(2);
        return;
    }

    blast?.gotoAndStop(1);
}

function syncPuffle(puffle) {
    puffle.clip.x = puffle.x;
    puffle.clip.y = puffle.y;
}

export function updatePuffles(game) {
    const { board } = game;
    for(const puffle of board.puffles.slice()) {
        if(!puffle.dead) {
            updatePuffle(game, puffle);
        }
    }

    board.puffles = board.puffles.filter((puffle) => !puffle.dead);
}

function updatePuffle(game, puffle) {
    const { board } = game;
    if(puffle.gravity) {
        puffle.motionY += 2;
        puffle.motionX *= 0.9;
        puffle.motionY *= 0.98;
        puffle.x += puffle.motionX;
        puffle.y += puffle.motionY;
        syncPuffle(puffle);
    }

    if(puffle.y > FLOOR_Y && !board.specialPuffleInUse) {
        landPuffle(game, puffle);
    }

    if(puffle.special) {
        runSpecial(game, puffle);
    }
}

function landPuffle(game, puffle) {
    const { board } = game;
    if(puffle.special && !board.selectAllowed) {
        board.specialPuffles--;
        if(board.specialPuffles === 0) {
            board.selectAllowed = true;
            board.specialOn = false;
            simonSay(game);
        }
    }

    puffle.dead = true;
    puffle.clip.remove();
}

function runSpecial(game, puffle) {
    const frame = child(puffle.clip, "art.art.art")?.frame;
    if(frame == null) {
        return;
    }

    if(popColor(game, puffle, frame)) {
        finishSpecial(game, puffle);
    }
}

function popColor(game, puffle, frame) {
    switch(puffle.color) {
        case "black":
            popArm(game, puffle, BLACK_FRAMES.indexOf(frame));
            return frame === 25;
        case "green":
            popLine(game, puffle, getStep(frame, 4, 4, 3), 1, 0);
            return frame === 18;
        case "purple":
            popLine(game, puffle, getStep(frame, 4, 4, 3), 0, 1);
            return frame === 18;
        case "red":
            popRing(game, puffle, 1, getStep(frame, 4, 2, 4));
            popRing(game, puffle, 2, getStep(frame, 12, 2, 8));
            return frame === 28;
        case "pink":
            popLine(game, puffle, getStep(frame, 4, 2, 4), 1, 0);
            popLine(game, puffle, getStep(frame, 12, 2, 4), 0, 1);
            return frame === 20;
        case "yellow":
            popLine(game, puffle, getStep(frame, 4, 2, 8), 1, 0);
            return frame === 20;
        case "grey":
            popLine(game, puffle, getStep(frame, 4, 2, 9), 0, 1);
            return frame === 22;
        case "white":
            popRow(game, getStep(frame, 4, 2, 10) - 1);
            return frame === 24;
    }

    return false;
}

function getStep(frame, start, gap, count) {
    const step = (frame - start) / gap + 1;
    if(!Number.isInteger(step) || step < 1 || step > count) {
        return 0;
    }

    return step;
}

function popArm(game, puffle, idx) {
    if(idx < 0) {
        return;
    }

    const dist = idx % 2 + 1;
    const [dirX, dirY] = [[1, 0], [0, 1], [-1, 0], [0, -1]][Math.floor(idx / 2)];
    popSpecific(game, puffle.parentX, puffle.parentY, dirX * dist, dirY * dist);
}

function popRing(game, puffle, radius, step) {
    if(step === 0) {
        return;
    }

    for(let n = step * 2 - 2; n < step * 2; n++) {
        const [x, y] = getRingTile(radius, n);
        popSpecific(game, puffle.parentX, puffle.parentY, x, y);
    }
}

function getRingTile(radius, n) {
    const side = radius * 2;
    const pos = n % side;
    const corner = Math.floor(n / side);
    if(corner === 0) {
        return [radius, pos - radius];
    }

    if(corner === 1) {
        return [radius - pos, radius];
    }

    if(corner === 2) {
        return [-radius, radius - pos];
    }

    return [pos - radius, -radius];
}

function popLine(game, puffle, step, dirX, dirY) {
    if(step === 0) {
        return;
    }

    popSpecific(game, puffle.parentX, puffle.parentY, step * dirX, step * dirY);
    popSpecific(game, puffle.parentX, puffle.parentY, -step * dirX, -step * dirY);
}

function popRow(game, row) {
    if(row < 0) {
        return;
    }

    for(let column = 0; column < MAP_WIDTH; column++) {
        popSpecific(game, column, row, 0, 0);
    }
}

function finishSpecial(game, puffle) {
    const { board } = game;
    puffle.motionY = 0;
    puffle.gravity = true;
    board.specialPuffleInUse = board.specialPuffleList.length >= 1;

    const [next, ...rest] = board.specialPuffleList;
    child(next?.clip, "art.art.art")?.gotoAndPlay(2);
    board.specialPuffleList = rest;
}
