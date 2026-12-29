import Phaser from 'phaser';
import '../shared/game/credits.js';
import '../shared/game/assets/decodeImages.js';
import '../shared/game/assets/assetVersion.js';
import { showHelpWithoutWebgl } from '../shared/game/webgl/webglHelp.js';
import { SceneManager } from './game/scenes/sceneManager.js';
import { AssetManager } from '../shared/game/assets/assetManager.js';
import { showLoadError } from './game/scenes/error/errorHelper.js';
import { GameManager } from '../shared/game/gameManager.js';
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

showHelpWithoutWebgl();
const game = new Phaser.Game(config);

const gameManager = new GameManager(game);
const sceneManager = new SceneManager(game);
const assetManager = new AssetManager(game, showLoadError);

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
