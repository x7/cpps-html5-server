import Phaser from "phaser";
import { HIDDEN_POSITION, TILE_ANIMATIONS } from "./thiniceLevel.js";

const IDLE_ARROW_FRAME = 1;
const PRESSED_ARROW_FRAME = 2;

export const DIRECTIONS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

export function toScreen(x, y) {
    const screenX = 232 + (x - 156) * 2;
    const screenY = 36 + (y - 60) * 2;

    return { x: screenX, y: screenY };
}

function moveSprite(scene, sprite, x, y) {
    const position = toScreen(x, y);
    const offset = sprite === scene.player ? 60 : 0;
    sprite.setPosition(position.x - offset, position.y - offset);
}

export function drawPlayer(scene) {
    moveSprite(scene, scene.player, scene.gameState.playerX, scene.gameState.playerY);
}

export function drawBlock(scene) {
    moveSprite(scene, scene.block, scene.gameState.blockX, scene.gameState.blockY);
}

export function recordMotion(scene) {
    const game = scene.gameState;
    scene.lastPositions = { playerX: game.playerX, playerY: game.playerY, blockX: game.blockX, blockY: game.blockY };
}

export function smoothMotion(scene, progress) {
    const game = scene.gameState;
    const last = scene.lastPositions;
    if(last == null || game.sinking) {
        return;
    }

    smoothSprite(scene, scene.player, last.playerX, last.playerY, game.playerX, game.playerY, progress);
    if(game.blockX < HIDDEN_POSITION.x) {
        smoothSprite(scene, scene.block, last.blockX, last.blockY, game.blockX, game.blockY, progress);
    }
}

function smoothSprite(scene, sprite, lastX, lastY, x, y, progress) {
    if(Math.abs(x - lastX) <= 8 && Math.abs(y - lastY) <= 8) {
        moveSprite(scene, sprite, Phaser.Math.Linear(lastX, x, progress), Phaser.Math.Linear(lastY, y, progress));
    }
}

export function playIgnite(scene) {
    const player = scene.player;
    player.chain();
    player.play("thinice_ignite_play");
    player.chain("thinice_puffle_play");

    player.off("animationupdate");
    player.on("animationupdate", (animation, frame) => {
        if(animation.key === "thinice_ignite_play" && frame.index === 9) {
            playSound(scene, "ignite", 1);
        }
    });
}

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}

export function drawTile(scene, row, column, value) {
    const tile = scene.tiles[row][column];
    tile.visible = true;

    const animation = TILE_ANIMATIONS[value];
    if(animation != null) {
        tile.play(animation);
        return;
    }

    tile.stop();
    tile.setFrame(`thinice/tile${value}`);
}

export function buildGrid(scene) {
    const grid = scene.add.container(0, 0);
    scene.tiles = [];

    for(let row = 0; row < 15; row++) {
        const tileRow = [];
        for(let column = 0; column < 19; column++) {
            const tile = scene.add.sprite(232 + column * 48, 36 + row * 48, "thinice", "thinice/tile2");
            tile.setOrigin(0, 0);
            tile.visible = false;
            grid.add(tile);
            tileRow.push(tile);
        }

        scene.tiles.push(tileRow);
    }

    return grid;
}

export function updateHud(scene) {
    const game = scene.gameState;
    scene.levelValue.setText(String(game.level));
    scene.meltedValue.setText(String(game.melted));
    scene.goalValue.setText(String(game.goal));
    scene.solvedValue.setText(String(game.solved));
    scene.pointsValue.setText(String(Math.floor(game.shownScore)));
}

export function showScreen(scene, screen) {
    scene.titleGroup.visible = screen === "title";
    scene.instructionsGroup.visible = screen === "instructions";
    scene.gameGroup.visible = screen === "game";
    scene.endGroup.visible = screen === "end";
}

function getReleasedFrame(arrow) {
    return arrow.pressFrame === PRESSED_ARROW_FRAME ? 3 : IDLE_ARROW_FRAME;
}

export function updateArrows(scene, pressedDirection) {
    for(const [direction, arrow] of Object.entries(scene.arrows)) {
        const frame = direction === pressedDirection ? PRESSED_ARROW_FRAME : getReleasedFrame(arrow);
        if(frame === arrow.pressFrame) {
            continue;
        }

        arrow.pressFrame = frame;
        arrow.setFrame(`${arrow.baseFrame}${frame}`);
    }
}

export function addArrow(scene, parent, direction, baseFrame, x, y, button) {
    const arrow = scene.add.image(x, y, "thinice", `${baseFrame}1`);
    arrow.setOrigin(0.5, 0.5);
    arrow.baseFrame = baseFrame;
    arrow.pressFrame = IDLE_ARROW_FRAME;
    parent.add(arrow);

    const zone = addZone(scene, parent, button);
    zone.on("pointerdown", () => {
        scene.held[direction] = true;
    });

    for(const releaseEvent of ["pointerup", "pointerout"]) {
        zone.on(releaseEvent, () => {
            scene.held[direction] = false;
        });
    }

    return arrow;
}

export function addZone(scene, parent, button) {
    const zone = scene.add.rectangle(button.x, button.y, button.w, button.h, 0x000000, 0.001);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    parent.add(zone);

    return zone;
}
