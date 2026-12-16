import { raiseGameFrame } from "./pufflescapeButtons.js";
import { localize } from "./pufflescapeData.js";
import { makeButton, newPart } from "./pufflescapeParts.js";

const TEXTS = ["tomove", "move", "tointeract", "interact", "togoodstuff", "goodstuff", "tohints", "hints"];

export function createInstructions(game) {
    const clip = newPart(game, "ui.InstructionsScreen");
    clip.stop();
    makeButton(clip.getPart("playButton"), () => {
        game.ui.gameFrame.getPart("closeButton").visible = true;
        clip.detach();
    });

    for(const name of TEXTS.map((text) => `instructions_${text}_text`)) {
        clip.getPart(name).text = localize(name);
    }

    return clip;
}

export function showInstructions(game) {
    game.ui.gameFrame.getPart("closeButton").visible = false;
    game.main.attachClip(game.ui.instructions);
    raiseGameFrame(game);
}
