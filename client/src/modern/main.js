import Phaser from 'phaser';
import '../shared/game/credits.js';
import '../shared/game/assets/decodeImages.js';
import '../shared/game/assets/assetVersion.js';
import { showHelpWithoutWebgl } from '../shared/game/webgl/webglHelp.js';
import { SceneManager } from './game/scenes/sceneManager.js';
import { AssetManager } from '../shared/game/assets/assetManager.js';
import { showLoadError } from './game/scenes/error/errorHelper.js';
import { GameManager } from '../shared/game/gameManager.js';
import { AudioManager } from './game/audio/audioManager.js';
import { PreloadAssetsScene } from './game/scenes/preload/PreloadAssetsScene.js';

const config = {
    type: Phaser.WEBGL,
    parent: 'game',
    width: 1520,
    height: 960,
    dom: { 
        createContainer: true 
    },
    backgroundColor: '#07c5ffff',
    scene: [PreloadAssetsScene],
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
const audioManager = new AudioManager(game, sceneManager, assetManager);

game.registry.set("gameManager", gameManager);
game.registry.set("sceneManager", sceneManager);
game.registry.set("assetManager", assetManager);
game.registry.set("audioManager", audioManager);

export function getGameManager() {
    return gameManager;
}

export function getSceneManager() {
    return sceneManager;
}

export function getAssetManager() {
    return assetManager;
}
