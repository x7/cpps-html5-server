export const ATLAS = "sledracing";

const FINISH_TILE = "finish";
const TILE_WIDTH = 400;
const TILE_HEIGHT = 240;
const VISIBLE_TILES = 6;

export function createAnimations(scene) {
    for(const [piece, frameCount] of Object.entries(scene.sledData.frames)) {
        if(frameCount < 2 || scene.anims.exists(piece)) {
            continue;
        }

        scene.anims.create({
            key: piece,
            frames: Array.from({ length: frameCount }, (_, index) => ({ key: ATLAS, frame: `${piece}:${index}` })),
            frameRate: 24,
            repeat: 0
        });
    }
}

function isAnimated(scene, piece) {
    return scene.sledData.frames[piece] > 1;
}

function createPiece(scene, parent, piece, x, y) {
    const sprite = scene.add.sprite(x, y, ATLAS, isAnimated(scene, piece) ? `${piece}:0` : piece);
    parent.add(sprite);

    return sprite;
}

function createLoopedPiece(scene, parent, piece, x, y) {
    const sprite = createPiece(scene, parent, piece, x, y);
    if(isAnimated(scene, piece)) {
        sprite.play({ key: piece, repeat: -1 });
    }

    return sprite;
}

export function createMessages(scene, parent) {
    const messages = {};
    const pieces = new Set(scene.sledData.messages.flat().map((message) => message.piece));
    for(const piece of pieces) {
        messages[piece] = createLoopedPiece(scene, parent, piece, 0, 0);
        messages[piece].visible = false;
    }

    return messages;
}

export function showMessageFrame({ messages, messageFrame, sledData }) {
    for(const sprite of Object.values(messages)) {
        sprite.visible = false;
    }

    for(const { piece, x, y, sx: scaleX, sy: scaleY } of sledData.messages[messageFrame - 1]) {
        const sprite = messages[piece];
        sprite.visible = true;
        sprite.setPosition(x * 2, y * 2);
        sprite.setScale(scaleX, scaleY);
    }
}

export function createPlayer(scene, player, progress) {
    const isMe = player === scene.race.myPlayer;
    const container = scene.add.container(0, 0);
    const shadow = scene.add.image(0, 0, ATLAS, "shadow");
    const art = scene.add.container(0, 0);
    const layers = scene.add.container(0, 0);
    const name = scene.add.text(0, -87.4, player.name, { fontFamily: "Arial", fontSize: "24px", fontStyle: "bold", color: "#000000" });
    const icon = scene.add.image(0, 0, ATLAS, isMe ? "progress/icon:1" : "progress/icon:0");
    name.setOrigin(0.5, 0);
    art.add([layers, name]);
    container.add([shadow, art]);
    scene.playersLayer.add(container);
    progress.add(icon);

    return { container: container, shadow: shadow, art: art, layers: layers, icon: icon, frame: 0 };
}

export function setArtFrame(scene, player, frame) {
    const sprites = scene.playerSprites[player.seat];
    if(sprites.frame === frame) {
        return;
    }

    sprites.frame = frame;
    sprites.layers.removeAll(true);
    for(const { piece, body, frames } of scene.sledData.art[player.sled][frame - 1]) {
        const layer = createPiece(scene, sprites.layers, piece, 0, 0);
        if(body) {
            layer.setTint(scene.getBodyColor(player.color));
        }

        if(frames > 1) {
            layer.play(piece);
        }
    }
}

export function drawPlayer(scene, player, row, shadowHeight) {
    const { x, y, height, seat } = player;
    const { container, art, shadow, icon } = scene.playerSprites[seat];
    container.setPosition((y + x) * 2, (y * 0.6 - x * 0.6) * 2);
    container.depthKey = row * 10 + seat + 1000;
    art.y = -height * 2;
    shadow.y = -shadowHeight * 2;
    icon.x = y / 180 * (scene.race.ground.length / 300) * 2;
}

export function updateCamera({ hill, background, race }) {
    const { y } = race.myPlayer;
    hill.setPosition((100 - y) * 2, (200 - y * 0.6) * 2);
    background.x = -y / 25 * 2;
}

export function addNextTile(scene) {
    const { race, sledData, tiles, finishLayer, tileSprites } = scene;
    const number = race.nextTile;
    const tile = race.hill[number];
    race.nextTile++;
    if(tile == null) {
        return;
    }

    const x = number * TILE_WIDTH;
    const y = number * TILE_HEIGHT;
    const pieces = sledData.tileLayers[tile] ?? [`tiles/${tile}`];
    tileSprites[number] = pieces.map((piece) => createLoopedPiece(scene, tiles, piece, x, y));
    if(tile === FINISH_TILE) {
        finishLayer.add(scene.add.image(x, y, ATLAS, "tiles/finishBanner"));
    }
}

export function updateTiles(scene) {
    const { race, tileSprites } = scene;
    const tileRow = Math.round(race.myPlayer.y / 200);
    if(race.lastTileRow >= tileRow) {
        return;
    }

    race.lastTileRow = tileRow;
    addNextTile(scene);
    for(const sprite of tileSprites[race.nextTile - VISIBLE_TILES - 1] ?? []) {
        sprite.destroy();
    }
}
