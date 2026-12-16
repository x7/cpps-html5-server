export const TABLE_FONT = "cpCCFaceFront";
export const FRAME_DURATION = 1000 / 24;
export const ROW_EMPTY = 0;
export const ROW_WAIT = 4;
export const ROW_TURN = 14;

const SPIN_FRAMES = 20;

export function createClip(scene, atlas, key, prefix, start, end, repeat) {
    if(scene.anims.exists(key)) {
        return;
    }

    scene.anims.create({
        key: key,
        frames: scene.anims.generateFrameNames(atlas, { prefix: prefix, start: start, end: end }),
        frameRate: 24,
        repeat: repeat
    });
}

export function createSpinAnimation(scene, atlas) {
    const key = `${atlas}_spin`;
    createClip(scene, atlas, key, "spinner:", 0, SPIN_FRAMES - 1, -1);

    return key;
}

export function bindButton(button, prefix, onClick) {
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    button.on("pointerover", () => {
        button.setFrame(`${prefix}/over`);
    });

    button.on("pointerout", () => {
        button.setFrame(`${prefix}/up`);
    });

    button.on("pointerdown", () => {
        button.setFrame(`${prefix}/down`);
    });

    button.on("pointerup", () => {
        button.setFrame(`${prefix}/up`);
        onClick();
    });
}

export function bindCloseButton(scene, button) {
    bindButton(button, "close", () => {
        if(!scene.started || scene.over || scene.seat < 0) {
            closeTable(scene, !scene.over);
            return;
        }

        scene.askQuit(() => closeTable(scene, true));
    });
}

function closeTable(scene, sendLeave) {
    if(scene.closed) {
        return;
    }

    scene.closed = true;
    scene.leaveTable(sendLeave);
    scene.sceneManager.stop(scene.scene.key);
}

export function closeLater(scene) {
    scene.time.delayedCall(scene.overDelay, () => closeTable(scene, false));
}

export function isMyTurn({ started, over, seat, turn }) {
    return started && !over && seat === turn;
}

export function randomInt(max) {
    return Math.floor(Math.random() * max);
}

export function setTurn(scene, turn) {
    scene.turn = turn;
    setRow(scene, 0, turn === 0 ? ROW_TURN : ROW_WAIT);
    setRow(scene, 1, turn === 1 ? ROW_TURN : ROW_WAIT);
    scene.tableEvents.onTurn?.(scene);
}

function setRow(scene, seat, frame) {
    const row = scene.rows[seat];
    const username = scene.names[seat];
    const shownFrame = username === "" ? ROW_EMPTY : frame;
    row.art?.setFrame(`${row.prefix}:${shownFrame}`);
    row.name.visible = shownFrame !== ROW_EMPTY;
    row.spinner.visible = shownFrame === ROW_EMPTY;
    row.name.setText(username.toUpperCase());
    row.name.setColor(scene.nameColors[shownFrame] ?? "#ffffff");
    scene.tableEvents.onRow?.(scene, seat, shownFrame);
}

export function updateRows(scene) {
    setRow(scene, 0, ROW_WAIT);
    setRow(scene, 1, ROW_WAIT);
}

function joinSeat(scene, packet) {
    scene.names[packet.seat] = packet.name;
    updateRows(scene);
}

function startTable(scene, packet) {
    scene.tableEvents.onStart?.(scene, packet);
    scene.started = true;
    setTurn(scene, 0);
}

function finishTable(scene, packet) {
    scene.over = true;
    scene.tableEvents.onOver(scene, packet);
}

function leaveSeat(scene, packet) {
    scene.over = true;
    scene.showQuitMessage(`${packet.name} ${scene.quitMessage}`);
    closeTable(scene, false);
}

export const TABLE_RECEIVERS = {
    table_update: joinSeat,
    table_start: startTable,
    table_move: (scene, packet) => scene.tableEvents.onMove(scene, packet),
    table_over: finishTable,
    table_close: leaveSeat
};
