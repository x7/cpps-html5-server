import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getOpenQuests, goToQuest, isQuestComplete } from "../../../quests/introQuests.js";
import { addHint, closeHint } from "../../hintHelper";
import { SCENE_MAP } from "../../sceneNames";
import { addArrow } from "../introguide/introGuideHelper.js";

const MAP_OPEN_X = -200;

const PLACES = {
    1: { x: 570, y: 573, hint: "w.map.town", hintY: 500, arrow: { x: 571, y: 456 } },
    2: { x: 988, y: 578, hint: "w.map.plaza", hintY: 495, arrow: { x: 1006, y: 462 } },
    3: { x: 733.5, y: 660, hint: "w.map.your_igloo", hintY: 605, arrow: { x: 719, y: 550 } }
};

export function createQuestMap(scene) {
    // questMap
    const questMap = scene.add.container(0, 0);
    questMap.visible = false;

    // questMapBackground
    const questMapBackground = scene.add.image(860, 480, "questlog", "questlog/map/background");
    questMapBackground.setInteractive();

    // questMapTint
    const questMapTint = scene.add.rectangle(860, 480, 1720, 960, 0xffffff, 0.4);
    questMapTint.visible = false;

    // questMapBorder
    const questMapBorder = scene.add.image(760, 480, "questlog", "questlog/map/border");
    questMapBorder.visible = false;
    questMap.add([questMapBackground, ...createRink(scene), questMapTint]);

    scene.questPlaces = {};
    for(const quest of Object.keys(PLACES)) {
        scene.questPlaces[quest] = createPlace(scene, Number(quest));
        questMap.add(scene.questPlaces[quest]);
    }

    scene.questMap = questMap;
    scene.questMapTint = questMapTint;
    scene.questMapBorder = questMapBorder;
}

// the quest map only has the stadium drawn on it
function createRink(scene) {
    const map = scene.sceneManager.get(SCENE_MAP);
    if(map.stadium || !scene.textures.exists("map")) {
        return [];
    }

    return [scene.add.image(656, 429.5, "map", "room8_rink")];
}

function createPlace(scene, quest) {
    const { x, y, hint, hintY, arrow } = PLACES[quest];
    const frame = `questlog/map/place_${quest}`;

    // questPlace
    const questPlace = scene.add.image(x, y, "questlog", frame);
    questPlace.setInteractive({ useHandCursor: true });
    addButtonStates(questPlace, frame);
    addHint(scene, questPlace, hint, x + MAP_OPEN_X, hintY);
    questPlace.on("pointerup", () => goToQuest(quest));

    const place = scene.add.container(0, 0, [questPlace, addArrow(scene, arrow, "questlog", "questlog/map/arrow")]);
    place.visible = false;

    return place;
}

export function showQuestPlace(scene, quest) {
    hideQuestPlace(scene);
    scene.questMapTint.visible = !isQuestComplete(quest);
    scene.questPlaces[quest].visible = !isQuestComplete(quest);
}

export function hideQuestPlace(scene) {
    closeHint(scene);
    scene.questMapTint.visible = false;
    for(const place of Object.values(scene.questPlaces)) {
        place.visible = false;
    }
}

export function moveQuestMap(scene, isOpen) {
    showQuestMap(scene, true);
    scene.tweens.add({
        targets: scene.questMap,
        x: isOpen ? MAP_OPEN_X : 0,
        delay: 800,
        duration: 1000,
        ease: "Quad.easeOut",
        onComplete: () => {
            showQuestMap(scene, isOpen || getOpenQuests().length === 0);
        }
    });
}

function showQuestMap(scene, visible) {
    scene.questMap.visible = visible;
    scene.questMapBorder.visible = visible;
}
