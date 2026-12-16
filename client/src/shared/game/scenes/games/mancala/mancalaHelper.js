import { closeLater, createClip, FRAME_DURATION, isMyTurn, randomInt, ROW_EMPTY, ROW_TURN, setTurn } from '../tables/tableGameHelper.js';

export const ATLAS = "mancala";
export const CUPS = 14;
const PITS_PER_PLAYER = 6;
const MANCALAS = [6, 13];
const STONE_ARTS = 5;

export const MANCALA_EVENTS = {
    onStart: setupStones,
    onRow: updateScoreText,
    onMove: addMove,
    onOver: finishGame
};

export function isMancala(cup) {
    return MANCALAS.includes(cup);
}

export function getCupSpot(cup) {
    const [rightMancala, leftMancala] = MANCALAS;
    if(isMancala(cup)) {
        return { x: cup === rightMancala ? 498 : 103, y: 222 };
    }

    const isBottomRow = cup < rightMancala;
    const column = isBottomRow ? cup : leftMancala - 1 - cup;

    return { x: 160 + column * 56, y: isBottomRow ? 247 : 189 };
}

function isOwnCup(seat, cup) {
    const mancala = MANCALAS[seat];

    return cup < mancala && cup >= mancala - PITS_PER_PLAYER;
}

export function createAnimations(scene) {
    const addClip = (name, prefix, start, end) => createClip(scene, ATLAS, `mancala_${name}`, prefix, start, end, 0);
    for(let art = 1; art <= STONE_ARTS; art++) {
        addClip(`stone${art}_hand`, `stone${art}:`, 9, 13);
        addClip(`stone${art}_drop`, `stone${art}:`, 19, 23);
        addClip(`stone${art}_capture`, `stone${art}:`, 29, 33);
    }

    addClip("hint_player", "hint:", 7, 10);
    addClip("hint_other", "hint:", 22, 25);
    addClip("message_free", "message:", 4, 64);
    addClip("message_capture", "message:", 69, 129);
}

export function setupStones(scene) {
    let art = 1;
    for(let cup = 0; cup < CUPS; cup++) {
        scene.cups[cup] = [];
        for(let i = 0; i < scene.board[cup]; i++) {
            const stone = scene.add.sprite(0, 0, ATLAS, `stone${art}:0`);
            stone.art = art;
            scene.stones.add(stone);
            placeStone(scene, stone, cup);
            art = art % STONE_ARTS + 1;
        }
    }

    updateScores(scene);
}

function placeStone(scene, stone, cup) {
    const { x, y } = getCupSpot(cup);
    const { width, height } = isMancala(cup) ? { width: 20, height: 50 } : { width: 15, height: 15 };
    const angle = Math.random() * Math.PI * 2;
    stone.x = x + Math.sin(angle) * randomInt(width / 2) * 2;
    stone.y = y + Math.cos(angle) * randomInt(height / 2) * 2;
    scene.cups[cup].push(stone);
}

function playStone(stone, state) {
    stone.play(`mancala_stone${stone.art}_${state}`);
}

function dropStone(scene, stone, cup, state) {
    placeStone(scene, stone, cup);
    playStone(stone, state);
    scene.sound.play("mancala_drop", { volume: isMancala(cup) ? 0.5 : 0.2 });
}

function getOppositeCup(cup) {
    return PITS_PER_PLAYER * 2 - cup;
}

function getNextCup(cup, seat) {
    const nextCup = (cup + 1) % CUPS;

    return nextCup === MANCALAS[1 - seat] ? (nextCup + 1) % CUPS : nextCup;
}

function updateScores(scene) {
    for(let seat = 0; seat < 2; seat++) {
        const mancala = MANCALAS[seat];
        const ownCups = scene.cups.slice(mancala - PITS_PER_PLAYER, mancala + 1);
        scene.scores[seat] = ownCups.reduce((total, cup) => total + cup.length, 0);
        scene.rows[seat].score.setText(`Score: ${scene.scores[seat]}`);
    }
}

function updateScoreText(scene, seat, shownFrame) {
    const { score } = scene.rows[seat];
    const isTurn = shownFrame === ROW_TURN;
    score.visible = shownFrame !== ROW_EMPTY;
    score.setText(`Score: ${scene.scores[seat]}`);
    score.setColor(isTurn ? "#000000" : "#ffffff");
    score.alpha = isTurn ? 1 : 0.5;
}

export function showHint(scene, cup) {
    const { hint, hintText, cups } = scene;
    if(!scene.started || scene.moving || !cups[cup]?.length) {
        return;
    }

    const name = isMyTurn(scene) && isOwnCup(scene.turn, cup) ? "player" : "other";
    const { x, y } = getCupSpot(cup);
    hint.setPosition(x, y);
    hint.visible = true;
    hint.play(`mancala_hint_${name}`);
    hintText.setPosition(x, y - 57.7);
    hintText.setText(String(cups[cup].length));
    hintText.setColor(name === "player" ? "#000000" : "#ffffff");
    hintText.visible = false;
    hint.once("animationcomplete", () => {
        hintText.visible = hint.visible;
    });
}

export function hideHint({ hint, hintText }) {
    hint.off("animationcomplete");
    hint.stop();
    hint.visible = false;
    hintText.visible = false;
}

function playMessage({ message }, name, onComplete) {
    message.visible = true;
    message.off("animationcomplete");
    message.play(`mancala_message_${name}`);
    message.once("animationcomplete", () => {
        message.visible = false;
        onComplete?.();
    });
}

export function clickCup(scene, cup) {
    const isBusy = !isMyTurn(scene) || scene.moving || scene.sent;
    if(isBusy || !isOwnCup(scene.seat, cup) || scene.cups[cup].length === 0) {
        return;
    }

    scene.sent = true;
    scene.sendMove(cup);
}

function addMove(scene, packet) {
    if(packet.seat === scene.seat) {
        scene.sent = false;
    }

    scene.moves.push(packet);
    if(!scene.moving) {
        playNextMove(scene);
    }
}

function playNextMove(scene) {
    const move = scene.moves.shift();
    scene.moving = move != null;
    if(move != null) {
        hideHint(scene);
        sowStones(scene, move);
        return;
    }

    if(scene.over) {
        closeLater(scene);
    }
}

function sowStones(scene, move) {
    const hand = scene.cups[move.cup].splice(0);
    let { cup } = move;
    for(const stone of hand) {
        playStone(stone, "hand");
        scene.stones.bringToTop(stone);
    }

    scene.time.addEvent({
        delay: FRAME_DURATION * 4,
        repeat: hand.length - 1,
        callback: () => {
            cup = getNextCup(cup, move.seat);
            dropStone(scene, hand.shift(), cup, "drop");
            if(hand.length === 0) {
                finishSowing(scene, move, cup);
            }
        }
    });
}

function finishSowing(scene, { command, seat }, lastCup) {
    if(command === "c") {
        captureStones(scene, seat, lastCup);
        return;
    }

    updateScores(scene);
    if(command === "f") {
        playMessage(scene, "free");
        playNextMove(scene);
        return;
    }

    setTurn(scene, 1 - seat);
    playNextMove(scene);
}

function captureStones(scene, seat, lastCup) {
    const captured = [scene.cups[lastCup].pop(), ...scene.cups[getOppositeCup(lastCup)].splice(0)];
    scene.time.addEvent({
        delay: FRAME_DURATION * 3,
        repeat: captured.length - 1,
        callback: () => {
            dropStone(scene, captured.pop(), MANCALAS[seat], "capture");
            if(captured.length === 0) {
                playMessage(scene, "capture", () => finishCapture(scene, seat));
            }
        }
    });
}

function finishCapture(scene, seat) {
    updateScores(scene);
    setTurn(scene, 1 - seat);
    playNextMove(scene);
}

function finishGame(scene) {
    hideHint(scene);
    if(!scene.moving) {
        closeLater(scene);
    }
}
