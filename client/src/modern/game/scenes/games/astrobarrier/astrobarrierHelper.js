import Phaser from "phaser";
import uiData from "../../../gamedata/games/astrobarrier/ui.json";
import levelData from "../../../gamedata/games/astrobarrier/levels.json";
import { SCENE_GAME_ASTRO_BARRIER } from "../../sceneNames";

const board = levelData.board;
const strings = uiData.strings;

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}

export function showScreen(scene, screen) {
    scene.titleGroup.visible = screen === "title";
    scene.instructionsGroup.visible = screen === "instructions";
    scene.gameGroup.visible = screen === "game";
    scene.endGroup.visible = screen === "end";
}

export function addZone(scene, parent, button) {
    const zone = scene.add.rectangle(button.x, button.y, button.w, button.h, 0x000000, 0.001);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    parent.add(zone);

    return zone;
}

export function addBodyText(scene, layout, text) {
    const style = { ...uiData.styles.body, wordWrap: { width: layout.width } };
    const label = scene.add.text(layout.x, layout.y, text, style);
    label.setOrigin(0.5, 0);

    return label;
}

export function moveSprite(sprite, x, y) {
    sprite.setPosition(board.x + x * board.scale, board.y + y * board.scale);
}

export function placeSprite(sprite, position, matrix, offset) {
    let transform = [1, 0, 0, 1];
    if(matrix) {
        transform = matrix;
    }

    const x = position[0] + transform[0] * offset[0] + transform[2] * offset[1];
    const y = position[1] + transform[1] * offset[0] + transform[3] * offset[1];
    const length = Math.hypot(transform[0], transform[1]);
    const determinant = transform[0] * transform[3] - transform[1] * transform[2];

    sprite.setRotation(Math.atan2(transform[1], transform[0]));
    sprite.setScale(board.spriteScale * length, board.spriteScale * determinant / length);
    moveSprite(sprite, x, y);
}

export function getPathLength(path) {
    return path[path.length - 1][0];
}

function getPathPoint(path, frame) {
    let previous = path[0];
    for(const point of path) {
        if(frame <= point[0]) {
            return interpolatePoint(previous, point, frame);
        }

        previous = point;
    }

    return [previous[1], previous[2]];
}

function interpolatePoint(from, to, frame) {
    const span = to[0] - from[0];
    if(span === 0) {
        return [from[1], from[2]];
    }

    const progress = (frame - from[0]) / span;

    return [Phaser.Math.Linear(from[1], to[1], progress), Phaser.Math.Linear(from[2], to[2], progress)];
}

export function createTarget(data, sprite) {
    return {
        data: data,
        sprite: sprite,
        position: [data.pos[0], data.pos[1]],
        frame: 1,
        pathFrame: 1,
        direction: "right",
        hit: false,
        stopped: false,
        opening: false,
        destroyed: false,
        visible: true
    };
}

export function positionTarget(target) {
    let offset = [0, 0];
    if(target.data.path) {
        offset = getPathPoint(target.data.path, target.pathFrame);
    }

    target.sprite.visible = target.visible;
    target.sprite.setFrame(`astrobarrier/${target.data.art}${target.frame}`);
    placeSprite(target.sprite, target.position, target.data.matrix, offset);
}

export function addDecor(scene, piece) {
    const decor = scene.add.image(0, 0, "astrobarrier", `astrobarrier/${piece.frame}`);
    placeSprite(decor, piece.pos, piece.matrix, [0, 0]);

    return decor;
}

export function getLevel(id) {
    for(const level of levelData.levels) {
        if(level.id === id) {
            return level;
        }
    }

    return null;
}

export function buildLevel(scene, level) {
    scene.decorContainer.removeAll(true);
    scene.targetContainer.removeAll(true);
    scene.motion.clear();
    scene.targets = [];

    for(const piece of level.decor) {
        scene.decorContainer.add(addDecor(scene, piece));
    }

    for(const data of level.targets) {
        const sprite = scene.add.sprite(0, 0, "astrobarrier", `astrobarrier/${data.art}1`);
        scene.targetContainer.add(sprite);

        const target = createTarget(data, sprite);
        scene.targets.push(target);
        positionTarget(target);
    }
}

export function updateHud(scene) {
    const gameState = scene.gameState;
    let title = strings.title;
    if(gameState.secretSet > 0) {
        title = strings.secret;
    }

    scene.hudTitle.setText(title);
    scene.hudLevel.setText(String(gameState.displayLevel));
    scene.hudLives.setText(strings.lives + gameState.lives);
    scene.hudScore.setText(String(gameState.score));
    scene.hudNoShots.visible = gameState.levelCleared;

    for(let i = 0; i < scene.hudShots.length; i++) {
        scene.hudShots[i].visible = !gameState.levelCleared && i < gameState.ammo;
    }
}

export function createMessage(scene) {
    const layout = uiData.message;
    const button = layout.button;
    const left = layout.x - layout.width / 2;
    const top = layout.y - layout.height / 2;

    // messageContainer
    const messageContainer = scene.add.container(0, 0);
    messageContainer.visible = false;

    // messageBox
    const messageBox = scene.add.graphics();
    messageBox.fillStyle(0x000000, 1);
    messageBox.fillRoundedRect(left, top, layout.width, layout.height, 16);
    messageBox.lineStyle(6, 0xffffff, 1);
    messageBox.strokeRoundedRect(left, top, layout.width, layout.height, 16);

    // messageText
    const messageText = scene.add.text(layout.x, layout.y - 14, "", uiData.styles.message);
    messageText.setOrigin(0.5, 0.5);

    // messageButton
    const messageButton = scene.add.graphics();
    messageButton.fillStyle(0xcc0000, 1);
    messageButton.fillRoundedRect(button.x, button.y, button.w, button.h, 10);
    messageButton.lineStyle(4, 0xffffff, 1);
    messageButton.strokeRoundedRect(button.x, button.y, button.w, button.h, 10);

    // messageButtonText
    const messageButtonText = scene.add.text(button.x + button.w / 2, button.y + button.h / 2, strings.continue, uiData.styles.button);
    messageButtonText.setOrigin(0.5, 0.5);

    messageContainer.add([messageBox, messageText, messageButton, messageButtonText]);
    const messageZone = addZone(scene, messageContainer, button);

    scene.messageContainer = messageContainer;
    scene.messageText = messageText;
    scene.messageButton = messageButton;
    scene.messageButtonText = messageButtonText;
    scene.messageZone = messageZone;

    return messageContainer;
}

export function showMessage(scene, text, withButton) {
    scene.messageContainer.visible = true;
    scene.messageText.setText(text);
    scene.messageButton.visible = withButton;
    scene.messageButtonText.visible = withButton;
    scene.messageZone.input.enabled = withButton;
}

export function hideMessage(scene) {
    scene.messageContainer.visible = false;
    scene.messageZone.input.enabled = false;
}

export function showEndScreen(scene, title) {
    const gameState = scene.gameState;
    gameState.screen = "end";

    scene.endTitle.setText(title);
    scene.endValues.level.setText(String(gameState.displayLevel));
    scene.endValues.score.setText(String(gameState.score));
    scene.endValues.lives.setText(String(gameState.lives));
    scene.endValues.coins.setText(String(Math.floor(gameState.score / levelData.rules.pointsPerCoin)));
    showScreen(scene, "end");
}

function getMovingSprites(scene) {
    const sprites = [scene.ship, scene.bullet, scene.turretBullet];
    for(const target of scene.targets) {
        sprites.push(target.sprite);
    }

    return sprites;
}

export function restoreMotion(scene) {
    for(const sprite of getMovingSprites(scene)) {
        const motion = scene.motion.get(sprite);
        if(motion) {
            sprite.setPosition(motion.toX, motion.toY);
        }
    }
}

export function recordMotion(scene) {
    for(const sprite of getMovingSprites(scene)) {
        scene.motion.set(sprite, { fromX: sprite.x, fromY: sprite.y, toX: sprite.x, toY: sprite.y });
    }
}

export function smoothMotion(scene, progress) {
    const snapDistance = 60;

    for(const sprite of getMovingSprites(scene)) {
        const motion = scene.motion.get(sprite);
        if(!motion) {
            continue;
        }

        motion.toX = sprite.x;
        motion.toY = sprite.y;
        if(Phaser.Math.Distance.Between(motion.fromX, motion.fromY, motion.toX, motion.toY) > snapDistance) {
            continue;
        }

        sprite.setPosition(Phaser.Math.Linear(motion.fromX, motion.toX, progress), Phaser.Math.Linear(motion.fromY, motion.toY, progress));
    }
}

export function setupGame(scene) {
    scene.pausedRoomMusic = Array.from(scene.audioManager.musicPlaying.keys());
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.pause(key);
    }

    scene.hiddenScenes = [];
    for(const otherScene of scene.scene.manager.getScenes(true)) {
        if(otherScene === scene || !otherScene.sys.settings.visible) {
            continue;
        }

        otherScene.sys.setVisible(false);
        scene.hiddenScenes.push(otherScene);
    }
}

export function closeGame(scene) {
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.resume(key);
    }

    for(const hiddenScene of scene.hiddenScenes) {
        hiddenScene.sys.setVisible(true);
    }

    scene.sceneManager.stop(SCENE_GAME_ASTRO_BARRIER);
}

export function pressClose(scene) {
    if(!scene.gameGroup.visible || scene.gameState.screen === "end") {
        closeGame(scene);
        return;
    }

    showEndScreen(scene, strings.gameOver);
}
