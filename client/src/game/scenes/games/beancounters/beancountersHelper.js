import levelData from "../../../gamedata/games/beancounters/levels.json";
import layoutData from "../../../gamedata/games/beancounters/layout.json";
import uiData from "../../../gamedata/games/beancounters/ui.json";
import { SCENE_GAME_BEAN_COUNTERS } from "../../sceneNames";
import { clearCandyStack, loadLevel } from "./beancountersGame";
import { clearItems } from "./beancountersItems";

const gameText = uiData.text;
const frameOffsets = layoutData.frames;

export function getFramePos(frame, x, y) {
    const offset = frameOffsets[frame];
    if(offset == null) {
        return { x: x, y: y };
    }

    return { x: x + offset[0], y: y + offset[1] };
}

export function addImage(scene, parent, frame, x, y) {
    const image = scene.add.image(x, y, "beancounters", `beancounters/${frame}`);
    image.setOrigin(0, 0);
    if(parent != null) {
        parent.add(image);
    }

    return image;
}

export function addFrameImage(scene, parent, frame, x, y) {
    const position = getFramePos(frame, x, y);

    return addImage(scene, parent, frame, position.x, position.y);
}

export function addText(scene, parent, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0.5);
    parent.add(label);

    return label;
}

export function addButtonLabel(scene, parent, button, text) {
    const box = frameOffsets[button];

    return addText(scene, parent, box[0] + box[2] / 2, box[1] + box[3] / 2, text, uiData.styles.button);
}

export function addBanner(scene, parent, x, y, text) {
    const banner = addText(scene, parent, x, y, text, uiData.styles.banner);
    banner.visible = false;

    return banner;
}

export function addInstructionTexts(scene, parent, sections) {
    for(const section of sections) {
        const title = scene.add.text(section.x, section.y, section.title, uiData.styles.instructionTitle);
        const content = scene.add.text(section.x, section.textY, section.text, uiData.styles.instructionBody);
        title.setOrigin(1, 0);
        content.setOrigin(1, 0);
        parent.add([title, content]);
    }
}

export function addHudText(scene, parent, text, x) {
    const hud = scene.add.container(0, 0);
    const label = scene.add.text(x, 22, text, uiData.styles.hud);
    const value = scene.add.text(x + 15, 22, "", uiData.styles.hud);
    label.setOrigin(1, 0);
    hud.add([label, value]);
    parent.add(hud);

    return value;
}

export function setFrameAt(sprite, frame, x, y) {
    const position = getFramePos(frame, x, y);
    sprite.setFrame(`beancounters/${frame}`);
    sprite.setPosition(position.x, position.y);
}

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}

export function setupGame(scene) {
    scene.playing = false;
    scene.difficulty = 0;
    scene.advPage = 0;
    scene.gameState = structuredClone(levelData.startState);
    scene.pausedRoomMusic = Array.from(scene.audioManager.musicPlaying.keys());

    for(const key of scene.pausedRoomMusic) {
        scene.audioManager.pause(key);
    }

    scene.music = scene.sound.add("music_101", { loop: true, volume: 0.7 });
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

    scene.sceneManager.stop(SCENE_GAME_BEAN_COUNTERS);
}

function showGroups(scene, groups) {
    const allGroups = [scene.titleGroup, scene.normGroup, scene.normInstGroup, scene.advGroup, scene.advInstGroup, scene.gameGroup];

    for(const group of allGroups) {
        group.visible = groups.includes(group);
    }
}

export function showMenu(scene, menu) {
    const menus = {
        title: scene.normGroup,
        instructions: scene.normInstGroup,
        advanced: scene.advGroup,
        advancedInstructions: scene.advInstGroup
    };

    showGroups(scene, [scene.titleGroup, menus[menu]]);
}

export function showAdvPage(scene, difficulty, page) {
    scene.difficulty = difficulty;
    scene.advPage = page;
    showMenu(scene, "advancedInstructions");

    for(let i = 0; i < scene.advPages.length; i++) {
        scene.advPages[i].visible = i === page;
    }

    scene.advNextLabel.setText(page === 0 ? gameText.next : gameText.start);
}

export function nextAdvPage(scene) {
    if(scene.advPage === 0) {
        showAdvPage(scene, scene.difficulty, scene.difficulty);
        return;
    }

    startGame(scene, 2, scene.difficulty);
}

export function backAdvPage(scene) {
    if(scene.advPage === 0) {
        showMenu(scene, "advanced");
        return;
    }

    showAdvPage(scene, scene.difficulty, 0);
}

export function startGame(scene, mode, difficulty) {
    clearItems(scene);
    clearCandyStack(scene);

    const isCandy = mode === 2;
    const game = structuredClone(levelData.startState);
    game.mode = mode;
    game.difficulty = difficulty;
    game.prefix = isCandy ? "candy_" : "";

    scene.gameState = game;
    scene.playing = true;
    scene.player = isCandy ? scene.candyPengSprite : scene.pengSprite;
    scene.truck = isCandy ? scene.candyTruckSprite : scene.truckSprite;
    showGroups(scene, [scene.gameGroup]);

    const hidden = [scene.pengSprite, scene.candyPengSprite, scene.truckSprite, scene.candyTruckSprite, scene.stackSprite, scene.returnBagSprite, scene.levelUpText, scene.tryAgainText, scene.matchColorsText, scene.gameOverText, scene.youWinGroup, ...Object.values(scene.effectSprites)];
    for(const sprite of hidden) {
        sprite.visible = false;
    }

    scene.player.visible = true;
    scene.truck.visible = true;
    scene.colorSignGroup.visible = isCandy;
    scene.bagDropsValue.parentContainer.visible = isCandy && difficulty === 3;
    loadLevel(scene);
}
