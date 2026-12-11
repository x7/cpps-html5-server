import { getOpenScene, showScene } from '../../sceneHelper.js';
import { buyPuffleCare } from '../../prompt/buyPuffleHelper.js';
import { SCENE_INTERFACE_PUFFLE } from '../../sceneNames.js';

export function showPuffleWidget(puffle) {
    const open = getOpenScene(SCENE_INTERFACE_PUFFLE);
    if(open != null) {
        open.puffle.interactionEnabled = true;
    }

    puffle.interactionEnabled = false;
    showScene(SCENE_INTERFACE_PUFFLE, { puffle });
}

export function closePuffleWidget(scene) {
    scene.puffle.interactionEnabled = true;
    scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE);
}

export function drawPuffleWidget(scene) {
    const puffle = scene.puffle;
    const paper = `pufflewidget/paper${Math.min(puffle.data.type, scene.lastPaperType)}_${getMoodFrame(puffle.getHappy())}`;

    scene.nameText.setText(puffle.data.name);
    for(const [stat, bar] of Object.entries(scene.bars)) {
        bar.setFrame(getBarFrame(puffle.data[stat]));
    }

    scene.paper.setFrame(paper);

    puffle.scene.events.once("shutdown", () => {
        if(getOpenScene(SCENE_INTERFACE_PUFFLE)?.puffle === puffle) {
            closePuffleWidget(scene);
        }
    });
}

export function showPuffleTray(scene, open) {
    for(const object of scene.trayObjects) {
        object.visible = open;
        if(object.input) {
            object.input.enabled = open;
        }
    }

    scene.tabButton.visible = !open;
    scene.tabButton.input.enabled = !open;
}

export function sendPuffleAction(scene, action) {
    const puffle = scene.puffle;
    closePuffleWidget(scene);

    if(action === "play") {
        puffle.requestPlay();
        return;
    }

    if(action === "walk") {
        puffle.requestWalk();
        return;
    }

    puffle.requestCare(action);
}

export function buyPuffleTreat(scene, action) {
    buyPuffleCare(action, () => {
        sendPuffleAction(scene, action);
    });
}

function getBarFrame(value) {
    return `pufflewidget/bar${Math.max(1, Math.round(value / 10))}`;
}

function getMoodFrame(happy) {
    const moods = [75, 50, 25];
    for(let i = 0; i < moods.length; i++) {
        if(happy > moods[i]) {
            return i + 1;
        }
    }

    return moods.length + 1;
}
