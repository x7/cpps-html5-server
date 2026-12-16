import { clamAteSub, clamBigTick, setupSmallClam, smallClamPearl, wakeSmallClam } from "./aquagrabberClams.js";
import { fishSwimming, fishWaiting, FLUFFY, MULLET, partStart } from "./aquagrabberFish.js";
import { krakenNear, krakenSign, pearlCamera, pearlFound } from "./aquagrabberPearlCave.js";
import { emitterFrame, getGame, subGap } from "./aquagrabberWorld.js";

function showWhenNear(frame, limit) {
    return (clip) => {
        const game = getGame(clip);
        if(game.thread != 5 || game.mc().child("sub") == null) {
            return;
        }

        if(subGap(game, clip.x, clip.y).dist < limit) {
            clip.gotoAndStop(frame);
        }
    };
}

export function hitNet(clip, main) {
    const vars = clip.vars;
    const game = getGame(clip);
    game.coins += vars.appraise;
    vars.collected = true;
    vars.pauseMode = true;
    game.partsFound++;
    vars.popped = false;
    vars.motionY = 0;
    vars.motionX = 0;
    clip.child("art")?.gotoAndStop("hide");
    game.addSFX("sndCowbell", 1, 80);
    game.treasure++;
    if(main) {
        game.mainTreasureFound = true;
    }
}

export function stopped(clip) {
    clip.stop();
}

export const CLAM_WATERS_FRAMES = {
    "bigClamBubbles:13": emitterFrame,
    "clamBig:1": (clip) => {
        clip.stop();
        clip.vars.nearby = false;
    },
    "clamBig:3": (clip) => {
        clip.stop();
        clip.vars.blowCurrent = 0;
        clip.onEnterFrame = () => clamBigTick(clip);
    },
    "bigClam:35": clamAteSub,
    "bigClam:4": (clip) => getGame(clip).stopAllSounds(),
    "clamSmall:1": setupSmallClam,
    "clamSmall:2": wakeSmallClam,
    "clamSmall:3": (clip) => {
        clip.stop();
        clip.onEnterFrame = showWhenNear("show", 600);
    },
    "smallClam:1": smallClamPearl,
    "smallClamSnore:1": () => {},
    "smallClamSnore:3": () => {},
    "fluffy:1": stopped,
    "fluffy:2": (clip) => {
        clip.stop();
        fishSwimming(FLUFFY)(clip);
    },
    "fluffy:3": (clip) => {
        clip.stop();
        fishWaiting("fluffy")(clip);
    },
    "mullet:1": stopped,
    "mullet:2": (clip) => {
        clip.stop();
        fishSwimming(MULLET)(clip);
    },
    "mullet:3": (clip) => {
        clip.stop();
        fishWaiting("mullet")(clip);
    },
    "kraken:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => krakenNear(clip);
    },
    "kraken:2": (clip) => {
        clip.stop();
        clip.onEnterFrame = null;
    },
    "shippartL1:1": (clip) => {
        clip.stop();
        partStart(clip, "pickup_pearlshapedrock", 1, 0.02, false);
    },
    "shippartL1:2": (clip) => {
        clip.stop();
        partStart(clip, "pickup_grandpearl", 300, 0.01, true);
    },
    "clamShipPart:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => pearlCamera(clip);
    },
    "pearlShipPart:2": pearlFound,
    "levelOneMap:1": (clip) => {
        clip.onEnterFrame = () => krakenSign(clip);
    }
};
