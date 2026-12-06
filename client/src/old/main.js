import Phaser from 'phaser';

const config = {
    type: Phaser.WEBGL,
    parent: 'game',
    width: 1520,
    height: 960,
    dom: {
        createContainer: true
    },
    backgroundColor: '#07c5ffff',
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

export function getGame() {
    return game;
}
