import { getSceneManager } from "../../../../main";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { addRegularCongrats } from "./adoptRegular.js";
import { addCertificate, hasCertificate } from "./adoptCertificate.js";
import { addCenteredText } from "./adoptText.js";
import { SCENE_CATALOG_ADOPT_CONGRATS, SCENE_PUFFLE_WALK_PROMPT } from "../../sceneNames";

const REGULAR_COLOURS = ["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "white"];

export function showAdoptCongrats(puffle, options = {}) {
    const colour = getPuffleColour(puffle);
    if(!REGULAR_COLOURS.includes(colour) && !hasCertificate(colour)) {
        walkAdoptedPuffle(puffle);
        return;
    }

    getSceneManager().launch(SCENE_CATALOG_ADOPT_CONGRATS, { puffle: puffle, closeWith: options.closeWith, walkIcon: options.walkIcon });
}

export function showCertificate(puffle) {
    getSceneManager().launch(SCENE_CATALOG_ADOPT_CONGRATS, { puffle: puffle, certificateOnly: true });
}

export function createAdoptCongrats(scene) {
    const colour = getPuffleColour(scene.puffle);

    const blocker = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    if(scene.certificateOnly || hasCertificate(colour)) {
        addCertificate(scene, colour);
        addCloseButtons(scene, "adoptcongrats/closeWild");
        return;
    }

    addRegularCongrats(scene, colour);
    addCloseButtons(scene, "adoptcongrats/close");
}

function addCloseButtons(scene, closeFrame) {
    const okButton = addCloseButton(scene, "adoptcongrats/ok");
    addButtonStates(okButton, "adoptcongrats/ok");
    addCenteredText(scene, 750, 836, "OK", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#ffffff" });

    addCloseButton(scene, closeFrame);
}

function addCloseButton(scene, frame) {
    const button = scene.add.image(0, 0, "adoptcongrats", frame);
    button.setOrigin(0, 0);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    button.on("pointerup", () => closeAdoptCongrats(scene));

    return button;
}

function closeAdoptCongrats(scene) {
    scene.sceneManager.stop(SCENE_CATALOG_ADOPT_CONGRATS);
    if(scene.certificateOnly) {
        return;
    }

    if(scene.walkIcon != null) {
        const puffle = scene.puffle;
        scene.sceneManager.launch(SCENE_PUFFLE_WALK_PROMPT, { puffle: puffle, icon: scene.walkIcon, closeWith: scene.closeWith, onWalk: () => walkAdoptedPuffle(puffle) });
        return;
    }

    walkAdoptedPuffle(scene.puffle);
    for(const name of scene.closeWith) {
        scene.sceneManager.stop(name);
    }
}

export function walkAdoptedPuffle(puffle) {
    sendPuffleActionPacket(puffle.id, "walk", { walking: true });
}
