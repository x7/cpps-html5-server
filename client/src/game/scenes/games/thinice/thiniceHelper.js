import Phaser from "phaser";
import uiData from "../../../gamedata/games/thinice/ui.json";
import levelData from "../../../gamedata/games/thinice/levels.json";
import { SCENE_GAME_THIN_ICE } from "../../sceneNames";

const gameData = uiData.game;
const instructionData = uiData.instructions;

export function toScreen(x, y) {
    const screenX = uiData.board.x + (x - levelData.board.x) * uiData.scale;
    const screenY = uiData.board.y + (y - levelData.board.y) * uiData.scale;

    return { x: screenX, y: screenY };
}

function moveSprite(sprite, x, y, offset) {
    const position = toScreen(x, y);
    sprite.setPosition(position.x - offset, position.y - offset);
}

export function placePlayer(scene, x, y) {
    moveSprite(scene.player, x, y, gameData.playerOffset);
}

export function placeBlock(scene, x, y) {
    moveSprite(scene.block, x, y, 0);
}

export function recordMotion(scene) {
    const game = scene.gameState;
    scene.motion = {
        player: [game.playerX, game.playerY],
        block: [game.blockX, game.blockY]
    };
}

export function smoothMotion(scene, progress) {
    const game = scene.gameState;
    if(scene.motion == null || game.sinking) {
        return;
    }

    smoothSprite(scene.player, scene.motion.player, game.playerX, game.playerY, progress, gameData.playerOffset);

    if(game.blockX >= levelData.hiddenPosition.x) {
        return;
    }

    smoothSprite(scene.block, scene.motion.block, game.blockX, game.blockY, progress, 0);
}

function smoothSprite(sprite, from, x, y, progress, offset) {
    const step = levelData.rules.stepPixels;
    if(Math.abs(x - from[0]) > step || Math.abs(y - from[1]) > step) {
        return;
    }

    const smoothX = Phaser.Math.Linear(from[0], x, progress);
    const smoothY = Phaser.Math.Linear(from[1], y, progress);
    moveSprite(sprite, smoothX, smoothY, offset);
}

export function playIgnite(scene) {
    const player = scene.player;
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

export function drawTile(scene, row, col, value) {
    const tile = scene.tiles[row][col];
    tile.visible = true;

    const animation = gameData.tileAnimations[value];
    if(animation != null) {
        tile.play(animation);
        return;
    }

    tile.stop();
    tile.setFrame(`thinice/tile${value}`);
}

export function meltTile(scene, row, col) {
    drawTile(scene, row, col, 22);
    playSound(scene, "melt", 0.4);
}

export function buildGrid(scene) {
    const grid = scene.add.container(0, 0);
    scene.tiles = [];

    const tileSize = uiData.board.tileSize;
    for(let row = 0; row < levelData.board.rows; row++) {
        const tileRow = [];
        for(let col = 0; col < levelData.board.cols; col++) {
            const tile = scene.add.sprite(uiData.board.x + col * tileSize, uiData.board.y + row * tileSize, "thinice", "thinice/tile2");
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

export function showInstructions(scene, page) {
    const pageFrames = instructionData.pages;
    scene.instructionPage = page;
    scene.instructionImage.setFrame(pageFrames[page]);
    scene.instructionBack.input.enabled = page > 0;
    scene.instructionNext.input.enabled = page < pageFrames.length - 1;

    stopDemo(scene);
    startDemo(scene, page);
    showScreen(scene, "instructions");
}

export function setupGame(scene) {
    scene.pausedRoomMusic = Array.from(scene.audioManager.musicPlaying.keys());
    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.pause(key);
    }

    scene.music = scene.sound.add("music", { loop: true, volume: 0.6 });
    scene.music.play();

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
    scene.music.stop();
    scene.music.destroy();

    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.resume(key);
    }

    for(const hiddenScene of scene.hiddenScenes) {
        hiddenScene.sys.setVisible(true);
    }

    scene.sceneManager.stop(SCENE_GAME_THIN_ICE);
}

function getDemo(page) {
    for(const demo of instructionData.demos) {
        if(demo.page === page) {
            return demo;
        }
    }

    return null;
}

function startDemo(scene, page) {
    const demo = getDemo(page);
    if(demo == null) {
        return;
    }

    scene.demoState = { demo: demo, frame: 0 };
    scene.demoPuffle.visible = true;
    scene.demoTimer = scene.time.addEvent({
        delay: 1000 / levelData.rules.frameRate,
        loop: true,
        callback: () => {
            stepDemo(scene);
        }
    });
    stepDemo(scene);
}

function stopDemo(scene) {
    if(scene.demoTimer != null) {
        scene.demoTimer.remove();
    }

    scene.demoTimer = null;
    scene.demoState = null;
    scene.demoPuffle.visible = false;
    scene.demoKeysPressed.visible = false;
    scene.demoMelts.removeAll(true);
}

function stepDemo(scene) {
    const state = scene.demoState;
    const demo = state.demo;
    state.frame += 1;

    if(state.frame > demo.frames) {
        state.frame = 1;
        scene.demoMelts.removeAll(true);
    }

    for(const point of demo.puffle) {
        if(point[0] === state.frame) {
            scene.demoPuffle.setPosition(point[1], point[2]);
        }
    }

    for(const point of demo.melts) {
        if(point[0] === state.frame) {
            addDemoMelt(scene, point[1], point[2]);
        }
    }

    if(demo.keys == null) {
        return;
    }

    for(const key of demo.keys) {
        if(key[0] === state.frame) {
            scene.demoKeysPressed.visible = key[1];
        }
    }
}

function addDemoMelt(scene, x, y) {
    const melt = scene.add.sprite(x, y, "thinice", "thinice/tile22_0001");
    melt.setOrigin(0.5, 0.5);
    melt.play("thinice_melt_play");
    melt.chain("thinice_water_play");
    scene.demoMelts.add(melt);
}

function getArrowFrame(arrow, pressed) {
    if(pressed) {
        return 2;
    }

    return gameData.arrowNextFrame[arrow.pressFrame];
}

export function updateArrows(scene, pressedDirection) {
    for(const direction of Object.keys(scene.arrows)) {
        const arrow = scene.arrows[direction];
        const frame = getArrowFrame(arrow, direction === pressedDirection);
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
    arrow.pressFrame = 1;
    parent.add(arrow);

    const zone = addZone(scene, parent, arrowData.zone);
    zone.on("pointerdown", () => {
        scene.held[direction] = true;
    });

    zone.on("pointerup", () => {
        scene.held[direction] = false;
    });

    zone.on("pointerout", () => {
        scene.held[direction] = false;
    });

    return arrow;
}

export function addZone(scene, parent, button) {
    const zone = scene.add.rectangle(button.x, button.y, button.w, button.h, 0x000000, 0.001);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    parent.add(zone);

    return zone;
}
