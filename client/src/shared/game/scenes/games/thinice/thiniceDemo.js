import { DIRECTIONS, showScreen } from "./thiniceHelper.js";

const PAGES = ["thinice/title2", "thinice/title3", "thinice/title4", "thinice/title5"];
const WAIT_FRAMES = 15;
const FRAMES_PER_STEP = 5;
const MOVING_FRAMES = 4;

export function showInstructions(scene, page) {
    scene.instructionPage = page;
    scene.instructionImage.setFrame(PAGES[page]);
    scene.instructionBack.input.enabled = page > 0;
    scene.instructionNext.input.enabled = page < PAGES.length - 1;
    stopDemo(scene);
    startDemo(scene, page);
    showScreen(scene, "instructions");
}

function demoSteps(page) {
    if(page === 1) {
        return Array(12).fill("right");
    }

    if(page === 2) {
        return [...Array(7).fill("right"), "up", "right", "right", "down", "left", "down", "right", "right", "up", "right", "right"];
    }

    return null;
}

function startDemo(scene, page) {
    const steps = demoSteps(page);
    if(steps == null) {
        return;
    }

    const showKeys = page === 1;
    restartDemo(scene);
    scene.demoPuffle.visible = true;
    scene.demoTimer = scene.time.addEvent({
        delay: 1000 / 23,
        loop: true,
        callback: () => playDemoFrame(scene, steps, showKeys)
    });
    playDemoFrame(scene, steps, showKeys);
}

export function stopDemo(scene) {
    scene.demoTimer?.remove();
    scene.demoTimer = null;
    scene.demoPuffle.visible = false;
    scene.demoKeysPressed.visible = false;
    scene.demoMelts.removeAll(true);
}

function restartDemo(scene) {
    scene.demoFrame = 0;
    scene.demoMelts.removeAll(true);
    scene.demoPuffle.setPosition(456, 504);
}

function playDemoFrame(scene, steps, showKeys) {
    const demoPuffle = scene.demoPuffle;
    const movedFrames = scene.demoFrame - WAIT_FRAMES;
    const frameInStep = movedFrames % FRAMES_PER_STEP;
    const direction = steps[Math.floor(movedFrames / FRAMES_PER_STEP)];
    scene.demoFrame++;
    scene.demoKeysPressed.visible = showKeys && direction != null && frameInStep < 2;
    if(direction == null) {
        restartWhenFinished(scene, steps);
        return;
    }

    if(frameInStep === 0) {
        addDemoMelt(scene, demoPuffle.x, demoPuffle.y);
    }

    if(frameInStep < MOVING_FRAMES) {
        demoPuffle.x += DIRECTIONS[direction].x * 48 / MOVING_FRAMES;
        demoPuffle.y += DIRECTIONS[direction].y * 48 / MOVING_FRAMES;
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
