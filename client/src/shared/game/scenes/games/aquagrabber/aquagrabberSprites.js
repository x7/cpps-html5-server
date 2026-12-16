import { getLocaleText, getTextWidth, hitTestPoint } from "../movie/moviePlayer.js";
import { updateFloodGraphics } from "./aquagrabberSub.js";
import { tileMap } from "./aquagrabberMap.js";
import { emitterFrame, getGame, tileLink } from "./aquagrabberWorld.js";
import { STAMPS } from "./aquagrabberStamps.js";

function subDistance(sub, x, y) {
    const distanceX = Math.round(sub.x - x);
    const distanceY = Math.round(sub.y + 40 - y);

    return Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY));
}

function linkUnder(game, world, x, y, round) {
    return tileLink(tileMap(world), round((y + 30) / game.tileSize), round(x / game.tileSize));
}

function isSand(link) {
    return link > 1 && link < 600;
}

function tinyBubbleHit(clip, vars, game, world) {
    const sub = world.child("sub");
    const link = linkUnder(game, world, clip.x, clip.y, Math.floor);
    if(isSand(link) || sub == null) {
        vars.hitAble = false;
        clip.gotoAndStop("pop");
        return;
    }

    const distance = subDistance(sub, clip.x, clip.y);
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
        game.sendStamp(80);
        vars.fromPuffle = false;
    }

    if(game.flood > 0) {
        game.flood = 1;
        updateFloodGraphics(game, sub);
    }

    clip.gotoAndStop("pop");
    vars.hitAble = false;
    game.addSFX("sndReplenishAir", 1, 100);
}

function bubbleHit(clip, vars, game, world) {
    const sub = world.child("sub");
    if(sub == null) {
        return;
    }

    if(subDistance(sub, clip.x, clip.y) < 50) {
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

    if(isSand(linkUnder(game, world, clip.x, clip.y, Math.trunc))) {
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
        game.bubbleFound(clip);
    }
}

function podTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    const link = tileLink(tileMap(clip.parent), Math.floor((clip.y + 100) / game.tileSize), Math.floor(clip.x / game.tileSize));
    vars.speedY += isSand(link) ? 0.4 : -0.8;
    vars.speedX *= 0.9;
    clip.x += vars.speedX;
    vars.speedY *= 0.9;
    clip.y += vars.speedY;
}

function smallItemTick(clip) {
    const game = getGame(clip);
    const sub = game.mc()?.child("sub");
    if(game.pickupSmall != true || sub == null) {
        return;
    }

    const arm = sub?.child("arm");
    const inner = arm?.child("arm");
    clip.x = sub.x + arm.x + inner.x - sub.angle * 1.5;
    clip.y = sub.y + arm.y + inner.y + 50;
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

const CLAM_WATERS_STAMPS = {
    main: STAMPS.clamSuccess,
    noSub: STAMPS.clamMaster,
    timeTrial: STAMPS.clamTimer,
    compressed: STAMPS.clamCompress,
    compressedNoSub: STAMPS.clamPressure
};

const SODA_SEAS_STAMPS = {
    main: STAMPS.sodaSuccess,
    noSub: STAMPS.sodaMaster,
    timeTrial: STAMPS.sodaTimer,
    compressed: STAMPS.sodaCompress,
    compressedNoSub: STAMPS.sodaPressure
};

function levelStamp(game, key) {
    const stamps = game.levelNum == 1 ? CLAM_WATERS_STAMPS : SODA_SEAS_STAMPS;
    game.detectAchievement(stamps[key]);
}

function scoreChallenges(game) {
    const level = "l" + game.levelNum;
    const mode = game[level + "challengeMode"];
    if(game.mainTreasureFound == true) {
        game[level + "s1"] = true;
        levelStamp(game, "main");
    }

    if(game.completeC2 == true) {
        game[level + "s2"] = true;
    }

    if(game.mainTreasureFound != true) {
        return;
    }

    if(game.completeC3 == true) {
        game[level + "s3"] = true;
        levelStamp(game, "noSub");
    }

    if(mode == 4 && game.completeC4 > 0) {
        game[level + "s4"] = true;
        levelStamp(game, "timeTrial");
    }

    if(mode == 5) {
        game[level + "s5"] = true;
        levelStamp(game, "compressed");
        if(game.completeC3 == true) {
            levelStamp(game, "compressedNoSub");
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
    clip.parent?.gotoAndStop("levelSelect");
    clip.remove();
}

function endPenguin(clip) {
    const coins = getGame(clip).coins;
    const frame = coins > 100 ? 3 : coins > 0 ? 2 : 1;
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
