import { getLocaleText, getTextWidth, hitTestPoint } from "../movie/moviePlayer.js";
import { STAMPS, clawPoint, emitterFrame, getDistance, getGame, hasSub, subGap, updateFloodGraphics } from "./aquagrabberHelper.js";
import { LEVELS } from "./aquagrabberLevels.js";
import { isSand, linkAt } from "./aquagrabberMap.js";

function clamWatersBubble(clip, bubble, resetSpeed) {
    const bubbleVars = bubble.vars;
    if(clip.vars.popTime !== undefined) {
        Object.assign(bubbleVars, { currentTime: 0, timing: true, popTime: clip.vars.popTime });
    }

    if(resetSpeed) {
        bubbleVars.speedX = 0;
    }

    bubble.x = clip.x;
    bubble.y = clip.y - 100;
    bubbleVars.L = clip.x - bubble.width;
    bubbleVars.R = clip.x + bubble.width;
}

function sodaSeasBubble(clip, bubble, timeout2) {
    bubble.x = clip.x + 100;
    bubble.y = clip.y;
    Object.assign(bubble.vars, {
        speedX: 24,
        friction: 0.96,
        timing: true,
        currentTime: 0,
        timeout1: 155,
        direction1: 0,
        timeout2: timeout2,
        direction2: 10
    });
}

function blowBubble(clip, isSoda, fromHidden) {
    const game = getGame(clip);
    game.bubbleN = game.bubbleN < 20 ? game.bubbleN + 1 : 1;
    const bubble = clip.parent.attach("bubble", "bubble" + game.bubbleN, 200 + game.bubbleN);
    if(isSoda) {
        sodaSeasBubble(clip, bubble, fromHidden ? 230 : 240);
    }

    if(!isSoda) {
        clamWatersBubble(clip, bubble, fromHidden);
    }

    clip.vars.bubbleCount = 0;
    bubble.vars.thread = game.thread;
}

function nearSub(clip) {
    const game = getGame(clip);
    if(game.thread != 5 || !hasSub(game)) {
        return NaN;
    }

    return subGap(game, clip.x, clip.y).dist;
}

function bubbleTimerDone(clip) {
    const vars = clip.vars;
    if(vars.bubbleCount < 240) {
        vars.bubbleCount++;
        return false;
    }

    const worldVars = clip.parent.vars;
    worldVars.bubbleN = worldVars.bubbleN < 20 ? worldVars.bubbleN + 1 : 1;

    return true;
}

function craterWaiting(clip, isSoda) {
    clip.stop();
    clip.vars.generateBubble = () => blowBubble(clip, isSoda, false);
    clip.onEnterFrame = () => {
        if(nearSub(clip) > 600) {
            clip.gotoAndStop("hide");
        }

        if(bubbleTimerDone(clip)) {
            clip.gotoAndStop("bubble");
        }
    };
}

function craterHidden(clip, isSoda) {
    clip.stop();
    clip.vars.generateBubble = () => blowBubble(clip, isSoda, true);
    clip.onEnterFrame = () => {
        if(nearSub(clip) < 600) {
            clip.gotoAndStop("still");
        }

        if(bubbleTimerDone(clip)) {
            blowBubble(clip, isSoda, true);
        }
    };
    clip.vars.bubbleCount = 0;
}

function startCount(clip) {
    clip.vars.bubbleCount = 0;
}

function geyserBubble(clip) {
    const bubble = clip.parent.attach("bubble", "bubble121", 121);
    bubble.x = clip.x;
    bubble.y = clip.y + 100;
    clip.vars.bubbleCount = 0;
    bubble.vars.speedY = -18;
    bubble.vars.thread = getGame(clip).thread;
}

function geyserWaiting(clip) {
    clip.stop();
    clip.vars.generateBubble = () => geyserBubble(clip);
    clip.onEnterFrame = () => {
        if(nearSub(clip) > 900) {
            clip.gotoAndStop("hide");
        }

        if(clip.vars.bubbleCount < 240) {
            clip.vars.bubbleCount++;
            return;
        }

        clip.gotoAndStop("bubble");
        clip.child("art")?.gotoAndPlay("newBubble");
    };
}

function geyserHidden(clip) {
    clip.stop();
    clip.onEnterFrame = () => {
        if(nearSub(clip) < 900) {
            clip.gotoAndStop("still");
        }
    };
    clip.vars.bubbleCount = 0;
}

function geyserDone(clip) {
    if(clip.parent.parent.child("bubble121") == null) {
        clip.parent.gotoAndStop("still");
    }
}

export const CRATER_FRAMES = {
    "crater:1": startCount,
    "crater:2": (clip) => craterWaiting(clip, false),
    "crater:4": (clip) => craterHidden(clip, false),
    "crater2:1": startCount,
    "crater2:2": (clip) => craterWaiting(clip, true),
    "crater2:4": (clip) => craterHidden(clip, true),
    "crater2b:1": startCount,
    "crater2b:2": geyserWaiting,
    "crater2b:3": (clip) => {
        clip.stop();
        clip.onEnterFrame = null;
    },
    "crater2b:4": geyserHidden,
    "craterBubbles:7": geyserDone,
    "craterBubbles:19": geyserDone
};

function tinyBubbleHit(clip, vars, game, world) {
    const sub = world.child("sub");
    const link = linkAt(world, clip.x, clip.y + 30, Math.floor);
    if(isSand(link) || sub == null) {
        vars.hitAble = false;
        clip.gotoAndStop("pop");

        return;
    }

    const distance = getDistance(sub.x, sub.y + 40, clip.x, clip.y);
    if(distance > 500) {
        vars.hitAble = false;
        clip.gotoAndStop("pop");

        return;
    }

    if(distance < 50) {
        refillAir(game, sub, vars.air);
        vars.hitAble = false;
        game.addSFX("sndReplenishAir", 1, 100);
        clip.gotoAndStop("pop");

        return;
    }

    if(link != 1700 && hitTestPoint(world.child("hazards_mc"), clip.x + world.x, clip.y + world.y)) {
        bounceBubble(clip, vars);
    }
}

function refillAir(game, sub, air) {
    if(!(game.flood > 0)) {
        return;
    }

    game.flood = Math.max(game.flood - air, 1);
    updateFloodGraphics(game, sub);
}

function bounceBubble(clip, vars) {
    vars.speedY *= -1;
    vars.speedX *= -1.2;
    if(vars.hp > 0) {
        vars.hp--;
        return;
    }

    clip.gotoAndStop("pop");
    vars.hitAble = false;
}

function tinyBubbleTick(clip) {
    const vars = clip.vars;
    vars.speedY--;
    vars.speedX *= 0.9;
    clip.x += vars.speedX;
    vars.speedY *= 0.9;
    clip.y += vars.speedY;
    if(vars.hitAble == true) {
        tinyBubbleHit(clip, vars, getGame(clip), clip.parent);
    }
}

function bubbleTiming(clip, vars, game) {
    if(vars.timing != true) {
        return;
    }

    vars.currentTime++;
    if(vars.currentTime == vars.timeout1) {
        if(game.treasure < 5) {
            vars.speedY = -10;
            vars.speedX = vars.direction1;
            vars.timeout2 += 20;
        }

        return;
    }

    if(vars.currentTime == vars.timeout2) {
        vars.speedY = -10;
        vars.speedX = vars.direction2;

        return;
    }

    if(vars.currentTime == vars.popTime) {
        clip.gotoAndStop("pop");
        vars.hitAble = false;
    }
}

function floatBubble(clip, vars, game) {
    vars.speedY++;
    vars.speedY *= 0.9;
    clip.y -= vars.speedY;
    vars.speedX *= vars.friction;
    clip.x += vars.speedX;
    bubbleTiming(clip, vars, game);
}

function popBubble(clip, vars) {
    vars.fromPuffle = false;
    clip.gotoAndStop("pop");
    vars.hitAble = false;
}

function catchBubble(clip, vars, game, sub) {
    if(vars.fromPuffle == true) {
        game.sendStamp(STAMPS.bubbleCatch);
    }

    if(game.flood > 0) {
        game.flood = 1;
        updateFloodGraphics(game, sub);
    }

    popBubble(clip, vars);
    game.addSFX("sndReplenishAir", 1, 100);
}

function bubbleHit(clip, vars, game, world) {
    const sub = world.child("sub");
    if(sub == null) {
        return;
    }

    if(getDistance(sub.x, sub.y + 40, clip.x, clip.y) < 50) {
        catchBubble(clip, vars, game, sub);
    }

    if(sub.y - clip.y > 500) {
        popBubble(clip, vars);
    }

    if(sub.y - clip.y < -500) {
        vars.fromPuffle = false;
        vars.currentTime--;
        clip.gotoAndStop("hide");
    }

    if(isSand(linkAt(world, clip.x, clip.y + 30))) {
        popBubble(clip, vars);
    }
}

function bubbleTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    floatBubble(clip, vars, game);
    if(vars.hitAble == true) {
        bubbleHit(clip, vars, game, clip.parent);
    }
}

function hiddenBubbleTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    floatBubble(clip, vars, game);
    const sub = clip.parent.child("sub");
    if(vars.thread != game.thread || sub == null) {
        return;
    }

    const distanceX = sub.x - clip.x;
    if(sub.y - clip.y > -500 && distanceX > -900 && distanceX < 900) {
        vars.currentTime--;
        clip.gotoAndStop("show");
    }
}

function bubbleStart(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    clip.onEnterFrame = () => bubbleTick(clip);
    clip.stop();
    if(vars.speedY === undefined) {
        vars.speedY = 0;
    }

    vars.hitAble = true;
    if(game.helperOver == false) {
        game.foundBubble3 = game.foundBubble2;
        game.foundBubble2 = game.foundBubble1;
        game.foundBubble1 = clip;
    }
}

function podTick(clip) {
    const vars = clip.vars;
    const link = linkAt(clip.parent, clip.x, clip.y + 100, Math.floor);
    vars.speedY += isSand(link) ? 0.4 : -0.8;
    vars.speedX *= 0.9;
    clip.x += vars.speedX;
    vars.speedY *= 0.9;
    clip.y += vars.speedY;
}

function smallItemTick(clip) {
    const game = getGame(clip);
    const sub = game.mc().child("sub");
    if(game.pickupSmall != true || sub?.child("arm") == null) {
        return;
    }

    const claw = clawPoint(sub);
    clip.x = claw.x;
    clip.y = claw.y + 50;
}

function hudCounters(clip) {
    clip.onEnterFrame = () => {
        const game = getGame(clip);
        clip.child("livesRemaining").setText(game.lives);
        clip.child("currentCoins").setText(game.coincount);
    };
}

function hudTimer(clip) {
    clip.stop();
    clip.vars.wait = 120;
    clip.onEnterFrame = () => {
        if(clip.vars.wait > 0) {
            clip.vars.wait--;
            return;
        }

        clip.parent.gotoAndStop("hide");
    };
}

function popupResize(clip) {
    const base = clip.child("base");
    const width = getTextWidth(clip.child("displaytxt"));
    if(base == null || !(base.width < width)) {
        return;
    }

    const number = width - base.width;
    base.width += number;
    clip.child("baseEnd").x += number;
}

function scoreChallenges(game) {
    const level = "l" + game.levelNum;
    const mode = game[level + "challengeMode"];
    const stamps = LEVELS[game.levelNum].stamps;
    if(game.mainTreasureFound == true) {
        game[level + "s1"] = true;
        game.detectAchievement(stamps.complete);
    }

    if(game.completeC2 == true) {
        game[level + "s2"] = true;
    }

    if(game.mainTreasureFound != true) {
        return;
    }

    if(game.completeC3 == true) {
        game[level + "s3"] = true;
        game.detectAchievement(stamps.noSubsLost);
    }

    if(mode == 4 && game.completeC4 > 0) {
        game[level + "s4"] = true;
        game.detectAchievement(stamps.timeTrial);
    }

    if(mode == 5) {
        game[level + "s5"] = true;
        game.detectAchievement(stamps.compressed);
        if(game.completeC3 == true) {
            game.detectAchievement(stamps.compressedNoSubsLost);
        }
    }
}

function unlockChallenges(game) {
    const level = "l" + game.levelNum;
    const beaten = [4, 3, 2, 1].find((number) => game[level + "s" + number] == true);
    if(beaten == null) {
        return;
    }

    for(let number = 2; number <= Math.min(beaten + 1, 5); number++) {
        game[level + "c" + number] = true;
    }
}

function allPartsFound(clip) {
    const game = getGame(clip);
    clip.stop();
    game.disableExit = false;
    game.deleteGameplay();
    game.lives++;
    scoreChallenges(game);
    unlockChallenges(game);
    clip.parent.gotoAndStop("levelSelect");
    clip.remove();
}

function endPenguin(clip) {
    const coins = getGame(clip).coins;
    let frame = 1;
    if(coins > 100) {
        frame = 3;
    }

    if(coins > 0 && coins <= 100) {
        frame = 2;
    }

    clip.child("penguin")?.gotoAndStop(frame);
}

function endScore(clip) {
    clip.stop();
    const game = getGame(clip);
    const text = clip.child("scoreboard.scoreboard.scoretxt");
    if(text != null) {
        text.vars.coinsfound = game.coins;
        text.vars.totalcoins = game.coins;
    }
}

export const SPRITE_FRAMES = {
    "bubbleStream:13": emitterFrame,
    "tinyBubble:1": (clip) => {
        clip.stop();
        clip.vars.hitAble = true;
        clip.vars.hp = 2;
        clip.onEnterFrame = () => tinyBubbleTick(clip);
    },
    "escapePod:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => podTick(clip);
    },
    "smallItem:1": (clip) => {
        clip.onEnterFrame = () => smallItemTick(clip);
        clip.stop();
        getGame(clip).pickupSmall = true;
    },
    "airBubble:1": bubbleStart,
    "airBubble:3": (clip) => {
        clip.onEnterFrame = () => hiddenBubbleTick(clip);
        clip.stop();
    },
    "popup:1": popupResize,
    "popupHolder:1": (clip) => clip.child("popup.displaytxt")?.setText(clip.vars.displaytxt ?? ""),
    "qualityButtons:1": (clip) => clip.gotoAndStop(getGame(clip).qualityMode),
    "hudCounters:1": hudCounters,
    "hudTimer:3": hudTimer,
    "hudBar:2": (clip) => {
        clip.stop();
        if(clip.vars.revealed == true) {
            clip.vars.revealed = false;
            clip.child("art")?.gotoAndStop(3);
        }
    },
    "hintText:1": (clip) => {
        clip.vars.displaytxt = getLocaleText("bubble_arrow");
    },
    "allPartsFound:89": allPartsFound,
    "ending:1": endPenguin,
    "ending:130": endScore
};
