import Phaser from "phaser";
import uiData from "../../../gamedata/games/thinice/ui.json";
import levelData from "../../../gamedata/games/thinice/levels.json";
import { TILE_ANIMATIONS } from "./thiniceTiles.js";

const IDLE_ARROW_FRAME = 1;
const PRESSED_ARROW_FRAME = 2;
const RELEASED_ARROW_FRAME = 3;

const gameData = uiData.game;

export function toScreen(x, y) {
    const screenX = uiData.board.x + (x - levelData.board.x) * uiData.scale;
    const screenY = uiData.board.y + (y - levelData.board.y) * uiData.scale;

    return { x: screenX, y: screenY };
}

function moveSprite(scene, sprite, x, y) {
    const position = toScreen(x, y);
    const offset = sprite === scene.player ? gameData.playerOffset : 0;
    sprite.setPosition(position.x - offset, position.y - offset);
}

export function drawPlayer(scene) {
    const { playerX, playerY } = scene.gameState;
    moveSprite(scene, scene.player, playerX, playerY);
}

export function drawBlock(scene) {
    const { blockX, blockY } = scene.gameState;
    moveSprite(scene, scene.block, blockX, blockY);
}

export function recordMotion(scene) {
    const { playerX, playerY, blockX, blockY } = scene.gameState;
    scene.lastPositions = { playerX: playerX, playerY: playerY, blockX: blockX, blockY: blockY };
}

export function smoothMotion(scene, progress) {
    const { gameState, lastPositions } = scene;
    if(lastPositions == null || gameState.sinking) {
        return;
    }

    const { playerX, playerY, blockX, blockY } = gameState;
    smoothSprite(scene, scene.player, lastPositions.playerX, lastPositions.playerY, playerX, playerY, progress);
    if(blockX < levelData.hiddenPosition.x) {
        smoothSprite(scene, scene.block, lastPositions.blockX, lastPositions.blockY, blockX, blockY, progress);
    }
}

function smoothSprite(scene, sprite, lastX, lastY, x, y, progress) {
    const { stepPixels } = levelData.rules;
    if(Math.abs(x - lastX) <= stepPixels && Math.abs(y - lastY) <= stepPixels) {
        moveSprite(scene, sprite, Phaser.Math.Linear(lastX, x, progress), Phaser.Math.Linear(lastY, y, progress));
    }
}

export function playIgnite(scene) {
    const { player } = scene;
    player.chain();
    player.play("thinice_ignite_play");
    player.chain("thinice_puffle_play");

    player.off("animationupdate");
    player.on("animationupdate", (animation, frame) => {
        if(animation.key === "thinice_ignite_play" && frame.index === gameData.igniteSoundFrame) {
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

    const { x, y, tileSize } = uiData.board;
    for(let row = 0; row < levelData.board.rows; row++) {
        const tileRow = [];
        for(let column = 0; column < levelData.board.cols; column++) {
            const tile = scene.add.sprite(x + column * tileSize, y + row * tileSize, "thinice", "thinice/tile2");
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
    const { level, melted, goal, solved, shownScore } = scene.gameState;
    scene.levelValue.setText(String(level));
    scene.meltedValue.setText(String(melted));
    scene.goalValue.setText(String(goal));
    scene.solvedValue.setText(String(solved));
    scene.pointsValue.setText(String(Math.floor(shownScore)));
}

export function showScreen(scene, screen) {
    scene.titleGroup.visible = screen === "title";
    scene.instructionsGroup.visible = screen === "instructions";
    scene.gameGroup.visible = screen === "game";
    scene.endGroup.visible = screen === "end";
}

function getReleasedFrame({ pressFrame }) {
    return pressFrame === PRESSED_ARROW_FRAME ? RELEASED_ARROW_FRAME : IDLE_ARROW_FRAME;
}

export function updateArrows(scene, pressedDirection) {
    for(const [direction, arrow] of Object.entries(scene.arrows)) {
        const frame = direction === pressedDirection ? PRESSED_ARROW_FRAME : getReleasedFrame(arrow);
        if(frame === arrow.pressFrame) {
            continue;
        }

        arrow.pressFrame = frame;
        arrow.setFrame(`${gameData.arrows[direction].frame}${frame}`);
    }
}

export function addArrow(scene, parent, direction) {
    const arrowData = gameData.arrows[direction];
    const arrow = scene.add.image(arrowData.x, arrowData.y, "thinice", `${arrowData.frame}1`);
    arrow.setOrigin(0.5, 0.5);
    arrow.flipX = arrowData.flip;
    arrow.pressFrame = IDLE_ARROW_FRAME;
    parent.add(arrow);

    const zone = addZone(scene, parent, arrowData.zone);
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
