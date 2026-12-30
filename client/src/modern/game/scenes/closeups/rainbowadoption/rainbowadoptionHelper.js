import { finishAdoption } from "../../catalogs/adopt/adoptForm.js";
import { addCenteredText } from "../../catalogs/adopt/adoptText.js";
import { setupQuestAdoption } from "../../catalogs/adopt/questAdoption.js";
import { sendRainbowPuffleQuestPacket } from "../../../../network/packets/quests/rainbowPuffleQuestPacket";
import { isQuestMember, isRainbowAdoptable } from "../../../quests/rainbowPuffleQuest";
import { SCENE_CLOSEUP_RAINBOW_ADOPTION } from "../../sceneNames";
import { walkToPoint } from "../../world/walkHelper";

const RAINBOW_TYPE = 10;

const NAME_BOX = {
    x: 1113,
    y: 471,
    width: 560,
    height: 56,
    fontSize: 40,
    align: "center"
};

export function trackChosenPuffle() {
    sendRainbowPuffleQuestPacket("get", {});
}

export function showChosenPuffle(scene, puffles) {
    walkToPoint(scene, 856, 406);
    if(!isRainbowAdoptable() || !isQuestMember() || scene.chosenPuffleShown) {
        return;
    }

    scene.chosenPuffleShown = true;
    for(const [sprite, prefix] of puffles) {
        sprite.play(`${prefix}_cave_btn_down_in_play`);
    }

    const [first, firstPrefix] = puffles[0];
    first.once(`animationcomplete-${firstPrefix}_cave_btn_down_in_play`, () => {
        scene.chosenPuffleShown = false;
        scene.sceneManager.launch(SCENE_CLOSEUP_RAINBOW_ADOPTION);
        for(const [sprite, prefix] of puffles) {
            sprite.play(`${prefix}_idle_play`);
        }
    });
}

export function createRainbowAdoption(scene, adoptButton) {
    addCenteredText(scene, 1134, 352, "This rainbow puffle has chosen you!", { fontFamily: "cpBurbankSmallBold", fontSize: "46px", color: "#2d2d58", wordWrap: { width: 748 } });
    addCenteredText(scene, 1135, 549, "Choose a name", { fontFamily: "cpBurbankSmall", fontSize: "40px", color: "#000000" });
    const adoptLabel = addCenteredText(scene, 1111, 671, "Adopt", { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
    scene.adoptParts = [adoptButton, adoptLabel];

    setupQuestAdoption(scene, {
        type: RAINBOW_TYPE,
        popup: "puffle_rainbow",
        nameBox: NAME_BOX,
        onAdopted: (packet) => onRainbowAdopted(scene, packet)
    });
}

function onRainbowAdopted(scene, packet) {
    finishAdoption(packet, [], {
        closeWith: [SCENE_CLOSEUP_RAINBOW_ADOPTION],
        walkIcon: { key: "rainbowadoption", frame: "rainbowadoption/puffleIcon" }
    });

    scene.nameInput.setVisible(false);
    for(const part of scene.adoptParts) {
        part.visible = false;
    }
}
