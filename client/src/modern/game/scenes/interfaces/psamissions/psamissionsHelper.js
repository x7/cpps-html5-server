import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendGetInventoryPacket } from "../../../../network/packets/penguin/inventoryPacket";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { SCENE_GAME_PSA_MISSION_1, SCENE_GAME_PSA_MISSION_2, SCENE_GAME_PSA_MISSION_3, SCENE_GAME_PSA_MISSION_4, SCENE_GAME_PSA_MISSION_5, SCENE_GAME_PSA_MISSION_6, SCENE_GAME_PSA_MISSION_7, SCENE_GAME_PSA_MISSION_8, SCENE_GAME_PSA_MISSION_9, SCENE_GAME_PSA_MISSION_10, SCENE_GAME_PSA_MISSION_11, SCENE_INTERFACE_PSA_MISSIONS } from "../../sceneNames";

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

const missionCompleteItems = [801, 803, 805, 808, 810, 813, 815, 817, 819, 822, 8007];

export function setupMissions(scene) {
    const panel = scene.psamissions_panel;
    const mask = scene.make.graphics({}, false);
    mask.fillStyle(0xffffff);
    mask.fillRect(23.9, 200, 1416, 682);
    panel.enableFilters();
    panel.filters.external.addMask(mask);

    scene.psamissions_missions = missionCompleteItems.map((item, index) => {
        const mission = scene.add.image(0, 0, "psamissions", `psamissions/mission${index + 1}`);
        mission.setOrigin(0, 0);
        mission.alpha = 0;
        mission.frameName = `psamissions/mission${index + 1}`;
        panel.add(mission);

        return mission;
    });

    scene.tweens.add({
        targets: scene.psamissions_missions,
        alpha: 1,
        delay: 1500,
        duration: 1000,
        ease: "Quad.easeOut",
        onComplete: () => enableMissions(scene)
    });

    sendGetInventoryPacket();
}

export function setCompletedMissions(scene, items) {
    const owned = items.map((item) => Number(item.id));
    scene.psamissions_ownedItems = owned;
    scene.psamissions_missions.forEach((mission, index) => {
        if(!owned.includes(missionCompleteItems[index])) {
            return;
        }

        mission.frameName = `psamissions/mission${index + 1}Complete`;
        mission.setFrame(mission.frameName);
    });
}

function enableMissions(scene) {
    const slider = scene.psamissions_slider;
    slider.visible = true;
    slider.setInteractive({ pixelPerfect: true, useHandCursor: true });
    scene.tweens.add({ targets: slider, alpha: 1, duration: 1000, ease: "Quad.easeOut" });

    scene.psamissions_top.setInteractive({ pixelPerfect: true, useHandCursor: true });
    scene.psamissions_bottom.setInteractive({ pixelPerfect: true, useHandCursor: true });

    const pixelHit = scene.input.makePixelPerfect();
    scene.psamissions_missions.forEach((mission, index) => {
        mission.setInteractive({
            hitArea: new Phaser.Geom.Rectangle(0, 0, mission.width, mission.height),
            hitAreaCallback: (hitArea, x, y, target) => isInsideMask(scene, y) && pixelHit(hitArea, x, y, target),
            useHandCursor: true
        });

        addButtonStates(mission, mission.frameName);
        mission.on("pointerup", () => {
            selectMission(scene, index + 1);
        });
    });
}

function isInsideMask(scene, y) {
    const stageY = scene.psamissions_panel.y + y;

    return stageY >= 200 && stageY < 882;
}

function selectMission(scene, missionNumber) {
    scene.psamissions_selected = missionNumber;
    scene.sound.play("psamissions_select");
    for(const part of scene.psamissions_prompt) {
        part.visible = true;
    }
}

export function startSliderDrag(scene, pointer) {
    scene.sliderDrag = pointer.y - scene.psamissions_slider.y;
}

export function dragSlider(scene, pointer) {
    if(scene.sliderDrag == null) {
        return;
    }

    scene.psamissions_slider.y = Phaser.Math.Clamp(pointer.y - scene.sliderDrag, 262.4, 736.4);
    scene.psamissions_panel.y = -(scene.psamissions_slider.y - 262.4) / 474 * 368;
}

export function stopSliderDrag(scene) {
    scene.sliderDrag = null;
}

export function scrollToTop(scene) {
    tweenScroll(scene, 262.4, 0, -scene.psamissions_panel.y / 368);
}

export function scrollToBottom(scene) {
    tweenScroll(scene, 736.4, -368, (scene.psamissions_panel.y + 368) / 368);
}

function tweenScroll(scene, sliderY, panelY, distance) {
    const duration = 500 * distance;
    scene.tweens.add({ targets: scene.psamissions_slider, y: sliderY, duration: duration, ease: "Quad.easeOut" });
    scene.tweens.add({ targets: scene.psamissions_panel, y: panelY, duration: duration, ease: "Quad.easeOut" });
}

export function closeMissions(scene) {
    scene.sceneManager.stop(SCENE_INTERFACE_PSA_MISSIONS);
}

export function launchMission(scene) {
    const missionScene = MISSION_SCENES[scene.psamissions_selected];
    if(missionScene == null) {
        showFeatureNotAdded();
        return;
    }

    closeMissions(scene);
    scene.sceneManager.launch(missionScene, { ownedItems: scene.psamissions_ownedItems });
}
