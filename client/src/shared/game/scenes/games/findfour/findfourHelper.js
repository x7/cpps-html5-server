import { closeLater, FRAME_DURATION, isMyTurn, setTurn } from '../tables/tableGameHelper.js';

export const ATLAS = "findfour";
export const COLUMNS = 7;
export const COLUMN_SPACE = 48.6;

const ROWS = 6;
const ROW_SPACE = 48.5;
const ABOVE_BOARD_Y = -40;

export const FIND_FOUR_EVENTS = {
    onTurn: updateHover,
    onMove: dropCoin,
    onOver: finishGame
};

export function setupBoard(scene) {
    for(let x = 0; x < COLUMNS; x++) {
        for(let y = 0; y < ROWS; y++) {
            addCoin(scene, scene.board[x * ROWS + y], x, y);
        }
    }
}

function addCoin(scene, player, x, y) {
    if(!player) {
        return null;
    }

    const coin = scene.add.image(x * COLUMN_SPACE, y * ROW_SPACE, ATLAS, `coin${player}`);
    scene.board[x * ROWS + y] = player;
    scene.coins.add(coin);

    return coin;
}

function dropCoin(scene, { seat, x, y }) {
    const coin = addCoin(scene, seat + 1, x, y);
    let row = 0;
    coin.y = ABOVE_BOARD_Y;
    scene.time.addEvent({
        delay: FRAME_DURATION,
        repeat: y,
        callback: () => {
            coin.y = row * ROW_SPACE;
            if(row === y) {
                scene.sound.play("findfour_drop", { volume: 0.5 });
                setTurn(scene, 1 - seat);
            }

            row++;
        }
    });
}

export function showHover(scene, x) {
    scene.hover.x = x * COLUMN_SPACE;
    scene.hover.visible = isMyTurn(scene);
}

function updateHover(scene) {
    const { hover, seat } = scene;
    hover.visible = hover.visible && isMyTurn(scene);
    if(seat >= 0) {
        hover.setFrame(`coin${seat + 1}`);
    }
}

export function clickColumn(scene, x) {
    if(!isMyTurn(scene)) {
        return;
    }

    const isColumnFull = scene.board[x * ROWS] > 0;
    if(isColumnFull) {
        scene.sound.play("findfour_gromb", { volume: 0.5 });
        return;
    }

    scene.sendMove(x);
}

function finishGame(scene, packet) {
    scene.hover.visible = false;
    if(!packet.draw) {
        scene.sound.play("findfour_win", { volume: 0.5 });
    }

    closeLater(scene);
}
