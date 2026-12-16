import Phaser from "phaser";
import { tileIndex } from "./pufflerescueLevel.js";

export function resetGameState(scene) {
    scene.gameState = {
        keyListeners: [],
        stamps: [],
        windowShown: false,
        gameAlreadyEnded: false
    };
}

export function rootClip(scene) {
    return scene.movie.root;
}

export function holder(scene) {
    return rootClip(scene).child("gameplayHolder");
}

export function playerClip(scene) {
    return holder(scene)?.child("player");
}

export function tileAt(scene, column, row) {
    return holder(scene).child(`environment.tiles.t_${column}_${row}`);
}

export function sendStamp(scene, id) {
    // TODO: stamps are only collected here, nothing saves them yet
    scene.gameState.stamps.push(id);
}

export function findAngle(game, fromX, fromY, toX, toY) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    game.Angle = Math.round(angle / Math.PI * 180);
}

export function findDistance(game, fromX, fromY, toX, toY) {
    const x = Math.round(toX - fromX);
    const y = Math.round(toY - fromY);
    game.Distance = Math.round(Math.sqrt(x * x + y * y));
}

export function findMotionFromAngle(game, angle, strength) {
    game.pushX = Math.cos(Phaser.Math.DegToRad(angle)) * strength;
    game.pushY = Math.sin(Phaser.Math.DegToRad(angle)) * strength;
}

export function snapToTile(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    player.x = tileIndex(game, player.x, 0) * game.tileSize;
    player.y = tileIndex(game, player.y, 0) * game.tileSize;
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsety = 0;
}

export function currentTile(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);

    return tileAt(scene, tileIndex(game, player.x, 0), tileIndex(game, player.y, 0));
}
