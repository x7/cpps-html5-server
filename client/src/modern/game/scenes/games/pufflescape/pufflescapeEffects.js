import { newSymbol } from "./pufflescapeClip.js";
import { Timer } from "./pufflescapeRuntime.js";
import { localize } from "./pufflescapeData.js";

const CC = "com.clubpenguin.games.collisioncourse.";

// EffectManager
export function createPoof(game, x, y) {
    const poof = newSymbol(game.scene, "Main", CC + "art.Poof");
    poof.x = x;
    poof.y = y;
    poof.scaleX = 1;
    poof.scaleY = 1;
    poof.alpha = 0.3;
    poof.addFrameScript(18, () => {
        poof.stop();
        poof.parent?.removeChild(poof);
    });

    game.levelManager.currentLevel.clip.addChild(poof);
}

export function createBling(game, x, y, parent = null) {
    const bling = newSymbol(game.scene, "Main", CC + "art.Bling");
    bling.x = x;
    bling.y = y;
    bling.scaleX = 2.5;
    bling.scaleY = 2.5;

    // Bling hooks the last frame, but BlingArt stops on frame 50 first
    const anim = bling.getChildByName("blingAnim");
    anim.addFrameScript(anim.totalFrames - 1, () => {
        anim.stop();
        bling.parent?.removeChild(bling);
    });

    const target = parent ?? game.levelManager.currentLevel.clip;
    target.addChild(bling);
}

// RaceStartSplash: 3, 2, 1, GO! then the callback
export function createRaceStartSplash(game, callback) {
    const clip = newSymbol(game.scene, "Main", CC + "art.RaceStartSplash");
    clip.x = 380;
    clip.y = 240;
    game.levelManager.currentLevel.clip.addChild(clip);

    const splash = { clip: clip, countdown: 4, callback: callback, timer: null };
    splashTick(splash);
    splash.timer = new Timer(game, 1000, 4);
    splash.timer.addEventListener("timer", () => {
        splashTick(splash);
    });

    splash.timer.addEventListener("timerComplete", () => {
        clip.parent?.removeChild(clip);
    });

    splash.timer.start();

    return splash;
}

function splashTick(splash) {
    splash.countdown--;
    const field = splash.clip.getChildByName("textField");
    if(splash.countdown < 4) {
        field.text = String(splash.countdown);
    }

    if(splash.countdown === 0) {
        splash.callback();
        field.text = localize("levelstart_message_text");
    }
}
