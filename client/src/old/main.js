import Phaser from 'phaser';
import '../shared/game/assets/decodeImages.js';
import { SceneManager } from '../shared/game/scenes/sceneManager.js';
import { AssetManager } from '../shared/game/assets/assetManager.js';
import { GameManager } from '../shared/game/gameManager.js';
import { classScenes } from './game/scenes/sceneClasses.js';
import * as SceneNames from './game/scenes/sceneNames.js';

const config = {
    type: Phaser.WEBGL,
    parent: 'game',
    width: 1520,
    height: 960,
    dom: {
        createContainer: true
    },
    backgroundColor: '#ffffff',
    scene: [],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    render: {
        antialias: true,
        antialiasGL: true
    },
    roundPixels: true,
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    }
};

const game = new Phaser.Game(config);

const gameManager = new GameManager(game);
const sceneManager = new SceneManager(game, classScenes, SceneNames.SCENE_LOADING);
const assetManager = new AssetManager(game);

game.registry.set("gameManager", gameManager);
game.registry.set("sceneManager", sceneManager);
game.registry.set("assetManager", assetManager);

for(const sceneKey of Object.values(SceneNames)) {
    sceneManager.add({
        "sceneKey": sceneKey,
        "scene": null,
        "autoStart": sceneKey === SceneNames.SCENE_PRELOAD
    });
}

export function getGameManager() {
    return gameManager;
}

export function getSceneManager() {
    return sceneManager;
}

export function getAssetManager() {
    return assetManager;
}
