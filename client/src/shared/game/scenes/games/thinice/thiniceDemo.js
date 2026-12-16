import levelData from "../../../gamedata/games/thinice/levels.json";
import uiData from "../../../gamedata/games/thinice/ui.json";
import { showScreen } from "./thiniceHelper.js";

const { pages, demos, demoStart } = uiData.instructions;
const { rules, directions } = levelData;
const { tileSize } = uiData.board;

const WAIT_FRAMES = 15;
const FRAMES_PER_STEP = 5;
const MOVING_FRAMES = 4;
const KEY_FRAMES = 2;

export function showInstructions(scene, page) {
    scene.instructionPage = page;
    scene.instructionImage.setFrame(pages[page]);
    scene.instructionBack.input.enabled = page > 0;
    scene.instructionNext.input.enabled = page < pages.length - 1;
    stopDemo(scene);
    startDemo(scene, page);
    showScreen(scene, "instructions");
}

function startDemo(scene, page) {
    const demo = demos.find((entry) => entry.page === page);
    if(demo == null) {
        return;
    }

    const steps = demo.moves.flatMap(({ direction, steps: count }) => Array(count).fill(direction));
    restartDemo(scene);
    scene.demoPuffle.visible = true;
    scene.demoTimer = scene.time.addEvent({
        delay: 1000 / rules.frameRate,
        loop: true,
        callback: () => playDemoFrame(scene, steps, demo.showKeys)
    });
    playDemoFrame(scene, steps, demo.showKeys);
}

function stopDemo(scene) {
    scene.demoTimer?.remove();
    scene.demoTimer = null;
    scene.demoPuffle.visible = false;
    scene.demoKeysPressed.visible = false;
    scene.demoMelts.removeAll(true);
}

function restartDemo(scene) {
    scene.demoFrame = 0;
    scene.demoMelts.removeAll(true);
    scene.demoPuffle.setPosition(demoStart.x, demoStart.y);
}

function playDemoFrame(scene, steps, showKeys) {
    const { demoPuffle, demoKeysPressed } = scene;
    const movedFrames = scene.demoFrame - WAIT_FRAMES;
    const frameInStep = movedFrames % FRAMES_PER_STEP;
    const direction = steps[Math.floor(movedFrames / FRAMES_PER_STEP)];
    scene.demoFrame++;
    demoKeysPressed.visible = showKeys && direction != null && frameInStep < KEY_FRAMES;
    if(direction == null) {
        restartWhenFinished(scene, steps);
        return;
    }

    if(frameInStep === 0) {
        addDemoMelt(scene, demoPuffle.x, demoPuffle.y);
    }

    if(frameInStep < MOVING_FRAMES) {
        demoPuffle.x += directions[direction].x * tileSize / MOVING_FRAMES;
        demoPuffle.y += directions[direction].y * tileSize / MOVING_FRAMES;
    }
}

function restartWhenFinished(scene, steps) {
    if(scene.demoFrame > WAIT_FRAMES * 3 + steps.length * FRAMES_PER_STEP) {
        restartDemo(scene);
    }
}

function addDemoMelt(scene, x, y) {
    const melt = scene.add.sprite(x, y, "thinice", "thinice/tile22_0001");
    melt.setOrigin(0.5, 0.5);
    melt.play("thinice_melt_play");
    melt.chain("thinice_water_play");
    scene.demoMelts.add(melt);
}
