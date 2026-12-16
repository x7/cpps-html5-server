import { Timer } from "./pufflescapeClock.js";
import { localize } from "./pufflescapeData.js";
import { newPart, placePart } from "./pufflescapeParts.js";

const COUNTDOWN = 3;

export function createPoof(game, x, y) {
    const poof = newPart(game, "art.Poof");
    placePart(poof, x, y);
    poof.alpha = 0.3;
    poof.addFrameScript(19, () => {
        poof.stop();
        poof.detach();
    });

    game.currentLevel.clip.attachClip(poof);
}

export function createBling(game, x, y) {
    const bling = newPart(game, "art.Bling");
    const animation = bling.getPart("blingAnim");
    placePart(bling, x, y, 2.5);
    animation.addFrameScript(animation.totalFrames, () => {
        animation.stop();
        bling.detach();
    });

    game.currentLevel.clip.attachClip(bling);
}

export function createRaceStart(game, onStart) {
    const clip = newPart(game, "art.RaceStartSplash");
    const label = clip.getPart("textField");
    let countdown = COUNTDOWN;
    clip.x = 380;
    clip.y = 240;
    label.text = countdown;
    game.currentLevel.clip.attachClip(clip);

    const timer = new Timer(game, 1000, COUNTDOWN + 1, () => {
        countdown--;
        label.text = countdown;
        if(countdown === 0) {
            onStart();
            label.text = localize("levelstart_message_text");
        }
    }, () => clip.detach());
    timer.start();
}
