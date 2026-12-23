import Phaser from 'phaser';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { SCENE_GAME_PSA_MISSION_1, SCENE_GAME_PSA_MISSION_2, SCENE_GAME_PSA_MISSION_3, SCENE_GAME_PSA_MISSION_4, SCENE_GAME_PSA_MISSION_5, SCENE_GAME_PSA_MISSION_6, SCENE_GAME_PSA_MISSION_7, SCENE_GAME_PSA_MISSION_8, SCENE_GAME_PSA_MISSION_9, SCENE_GAME_PSA_MISSION_10, SCENE_GAME_PSA_MISSION_11, SCENE_INTERFACE_PSA_MISSIONS } from '../../sceneNames.js';

const MISSION_SCENES = {
    1: SCENE_GAME_PSA_MISSION_1,
    2: SCENE_GAME_PSA_MISSION_2,
    3: SCENE_GAME_PSA_MISSION_3,
    4: SCENE_GAME_PSA_MISSION_4,
    5: SCENE_GAME_PSA_MISSION_5,
    6: SCENE_GAME_PSA_MISSION_6,
    7: SCENE_GAME_PSA_MISSION_7,
    8: SCENE_GAME_PSA_MISSION_8,
    9: SCENE_GAME_PSA_MISSION_9,
    10: SCENE_GAME_PSA_MISSION_10,
    11: SCENE_GAME_PSA_MISSION_11
};

const MISSIONS = [
    { title: "CASE OF THE MISSING PUFFLES", completed: 801 },
    { title: "G'S SECRET MISSION", completed: 803 },
    { title: "CASE OF THE MISSING COINS", completed: 805 },
    { title: "AVALANCHE RESCUE", completed: 808 },
    { title: "SECRET OF THE FUR", completed: 810 },
    { title: "QUESTIONS FOR A CRAB", completed: 813 },
    { title: "CLOCKWORK REPAIRS", completed: 815 },
    { title: "MYSTERIOUS TREMORS", completed: 817 },
    { title: "OPERATION: SPY & SEEK", completed: 819 },
    { title: "WADDLE SQUAD", completed: 822 },
    { title: "THE VEGGIE VILLAIN", completed: 8007 }
];

export function setupMissionLists(scene) {
    prepareList(scene, scene.psamissions_currentList);
    prepareList(scene, scene.psamissions_trainingList);
    sendGetInventoryPacket();
}

export function showMissions(scene) {
    const client = ClientPenguin.getClient();
    const currentList = scene.psamissions_currentList;
    const trainingList = scene.psamissions_trainingList;
    for(const list of [currentList, trainingList]) {
        list.removeAll(true);
        list.caseCount = 0;
    }

    MISSIONS.forEach((mission, index) => {
        const list = client.ownsItem(mission.completed) ? trainingList : currentList;
        addCase(scene, list, mission.title, index + 1);
    });
}

function prepareList(scene, list) {
    list.startY = list.y;
    list.targetY = list.y;

    const mask = scene.make.graphics({}, false);
    mask.fillStyle(0xffffff);
    mask.fillRect(list.x, list.y, 560, 300);
    list.enableFilters();
    list.filters.external.addMask(mask);
}

function addCase(scene, list, title, missionNumber) {
    const caseY = list.caseCount * 100;
    list.caseCount++;

    const highlight = scene.add.image(0, caseY, "psamissions", "psamissions/highlight");
    highlight.setOrigin(0, 0);
    highlight.setScale(1, 1.666687);

    const line = scene.add.image(0, caseY - 2, "psamissions", "psamissions/line");
    line.setOrigin(0, 0);

    const titleText = scene.add.text(21.4, caseY + 14.8, title, {
        fontFamily: "psamissionsLcd",
        fontSize: "38px",
        color: "#e0ffcc",
        lineSpacing: -2,
        wordWrap: { width: 330 }
    });
    list.add([highlight, line, titleText]);

    highlight.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, 562, 60),
        hitAreaCallback: (hitArea, x, y) => hitArea.contains(x, y) && isInsideList(list, caseY + y * highlight.scaleY),
        useHandCursor: true
    });

    addButtonStates(highlight, "psamissions/highlight");
    highlight.on("pointerup", () => {
        selectMission(scene, missionNumber);
    });
}

function isInsideList(list, y) {
    const listY = list.y + y - list.startY;

    return listY >= 0 && listY < 300;
}

function selectMission(scene, missionNumber) {
    scene.psamissions_selected = missionNumber;
    playSwitch(scene);
    scene.psamissions_flash.visible = true;
    scene.psamissions_flash.play({ key: "psamissions_flash_play", hideOnComplete: true });

    scene.time.delayedCall(120, () => {
        scene.psamissions_info.setFrame(`psamissions/mission${missionNumber}`);
        scene.psamissions_launch.visible = true;
    });
}

export function scrollList(scene, list, direction) {
    const targetY = getScrollTarget(list, direction);
    if(targetY === list.targetY) {
        return;
    }

    list.targetY = targetY;
    scene.tweens.killTweensOf(list);
    scene.tweens.add({
        targets: list,
        y: targetY,
        duration: 1000,
        ease: "Quint.easeOut"
    });
}

function getScrollTarget(list, direction) {
    if(direction === "up") {
        const lowestY = list.startY + 400 - list.getBounds().height;

        return list.targetY > lowestY ? list.targetY - 100 : list.targetY;
    }

    return Math.min(list.targetY + 100, list.startY);
}

export function closeMissions(scene) {
    playSwitch(scene);
    scene.sceneManager.stop(SCENE_INTERFACE_PSA_MISSIONS);
}

function playSwitch(scene) {
    scene.sound.play("psamissions_switch", { volume: 0.8 });
}

export function launchMission(scene) {
    const missionScene = MISSION_SCENES[scene.psamissions_selected];
    if(missionScene == null) {
        showFeatureNotAdded();
        return;
    }

    scene.sceneManager.stop(SCENE_INTERFACE_PSA_MISSIONS);
    scene.sceneManager.launch(missionScene);
}
