import { getLocaleText, getTextWidth, gotoAndStop, hitTestPoint, removeMovieClip, setText, stop } from "./aquagrabberMovie.js";
import { updateFloodGraphics } from "./aquagrabberEngine.js";
import { tileMap } from "./aquagrabberMap.js";
import { emitterFrame, game, int, kid, rnd, tileLink } from "./aquagrabberWorld.js";

function subDist(sub, x, y) {
    const dx = rnd(sub._x - x);
    const dy = rnd(sub._y + 40 - y);

    return rnd(Math.sqrt(dx * dx + dy * dy));
}

function linkUnder(g, mc, x, y, round) {
    return tileLink(tileMap(mc), round((y + 30) / g.tileSize), round(x / g.tileSize));
}

function isSand(link) {
    return link > 1 && link < 600;
}

// tiny air bubbles from the sub and the puffle

function tinyBubbleHit(clip, v, g, mc) {
    const sub = kid(mc, "sub");
    const link = linkUnder(g, mc, clip._x, clip._y, Math.floor);
    if(isSand(link) || sub == null) {
        v.hitAble = false;
        gotoAndStop(clip, "pop");
        return;
    }

    const dist = subDist(sub, clip._x, clip._y);
    if(dist > 500) {
        v.hitAble = false;
        gotoAndStop(clip, "pop");
        return;
    }

    if(dist < 50) {
        refillAir(g, sub, v.air);
        v.hitAble = false;
        g.addSFX("sndReplenishAir", 1, 100);
        gotoAndStop(clip, "pop");
        return;
    }

    if(link != 1700 && hitTestPoint(kid(mc, "hazards_mc"), clip._x + mc._x, clip._y + mc._y)) {
        bounceBubble(clip, v);
    }
}

function refillAir(g, sub, air) {
    if(!(g.flood > 0)) {
        return;
    }

    g.flood = Math.max(g.flood - air, 1);
    updateFloodGraphics(g, sub);
}

function bounceBubble(clip, v) {
    v.speedY *= -1;
    v.speedX *= -1.2;
    if(v.hp > 0) {
        v.hp--;
        return;
    }

    gotoAndStop(clip, "pop");
    v.hitAble = false;
}

function tinyBubbleTick(clip) {
    const v = clip.vars;
    v.speedY--;
    v.speedX *= 0.9;
    clip._x += v.speedX;
    v.speedY *= 0.9;
    clip._y += v.speedY;
    if(v.hitAble == true) {
        tinyBubbleHit(clip, v, game(clip), clip.parent);
    }
}

// the big air bubbles from craters and the puffle

function bubbleTiming(clip, v, g) {
    if(v.timing != true) {
        return;
    }

    v.currentTime++;
    if(v.currentTime == v.timeout1) {
        if(g.treasure < 5) {
            v.speedY = -10;
            v.speedX = v.direction1;
            v.timeout2 += 20;
        }

        return;
    }

    if(v.currentTime == v.timeout2) {
        v.speedY = -10;
        v.speedX = v.direction2;
        return;
    }

    if(v.currentTime == v.popTime) {
        gotoAndStop(clip, "pop");
        v.hitAble = false;
    }
}

function floatBubble(clip, v, g) {
    v.speedY++;
    v.speedY *= 0.9;
    clip._y -= v.speedY;
    v.speedX *= v.friction;
    clip._x += v.speedX;
    bubbleTiming(clip, v, g);
}

function popBubble(clip, v) {
    v.fromPuffle = false;
    gotoAndStop(clip, "pop");
    v.hitAble = false;
}

function catchBubble(clip, v, g, sub) {
    if(v.fromPuffle == true) {
        g.sendStamp(80);
        v.fromPuffle = false;
    }

    if(g.flood > 0) {
        g.flood = 1;
        updateFloodGraphics(g, sub);
    }

    gotoAndStop(clip, "pop");
    v.hitAble = false;
    g.addSFX("sndReplenishAir", 1, 100);
}

function bubbleHit(clip, v, g, mc) {
    const sub = kid(mc, "sub");
    if(sub == null) {
        return;
    }

    if(subDist(sub, clip._x, clip._y) < 50) {
        catchBubble(clip, v, g, sub);
    }

    if(sub._y - clip._y > 500) {
        popBubble(clip, v);
    }

    if(sub._y - clip._y < -500) {
        v.fromPuffle = false;
        v.currentTime--;
        gotoAndStop(clip, "hide");
    }

    if(isSand(linkUnder(g, mc, clip._x, clip._y, int))) {
        popBubble(clip, v);
    }
}

function bubbleTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    floatBubble(clip, v, g);
    if(v.hitAble == true) {
        bubbleHit(clip, v, g, clip.parent);
    }
}

function hiddenBubbleTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    floatBubble(clip, v, g);
    const sub = kid(clip.parent, "sub");
    if(v.thread != g.thread || sub == null) {
        return;
    }

    const dx = sub._x - clip._x;
    if(sub._y - clip._y > -500 && dx > -900 && dx < 900) {
        v.currentTime--;
        gotoAndStop(clip, "show");
    }
}

function bubbleStart(clip) {
    const v = clip.vars;
    const g = game(clip);
    clip.onEnterFrame = () => bubbleTick(clip);
    stop(clip);
    if(v.speedY === undefined) {
        v.speedY = 0;
    }

    v.hitAble = true;
    if(g.helperOver == false) {
        g.bubbleFound(clip);
    }
}

// escape pod floats back up

function podTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    const link = tileLink(tileMap(clip.parent), Math.floor((clip._y + 100) / g.tileSize), Math.floor(clip._x / g.tileSize));
    v.speedY += isSand(link) ? 0.4 : -0.8;
    v.speedX *= 0.9;
    clip._x += v.speedX;
    v.speedY *= 0.9;
    clip._y += v.speedY;
}

function smallItemTick(clip) {
    const g = game(clip);
    const sub = kid(g.mc(), "sub");
    if(g.pickupSmall != true || sub == null) {
        return;
    }

    const arm = kid(sub, "arm");
    const inner = kid(arm, "arm");
    clip._x = sub._x + arm._x + inner._x - sub._rotation * 1.5;
    clip._y = sub._y + arm._y + inner._y + 50;
}

// hud

function hudCounters(clip) {
    clip.onEnterFrame = () => {
        const g = game(clip);
        setText(kid(clip, "livesRemaining"), g.lives);
        setText(kid(clip, "currentCoins"), g.coincount);
    };
}

function hudTimer(clip) {
    stop(clip);
    clip.vars.wait = 120;
    clip.onEnterFrame = () => {
        if(clip.vars.wait > 0) {
            clip.vars.wait--;
            return;
        }

        gotoAndStop(clip.parent, "hide");
    };
}

function popupResize(clip) {
    const base = kid(clip, "base");
    const width = getTextWidth(kid(clip, "displaytxt"));
    if(base == null || !(base._width < width)) {
        return;
    }

    const n = width - base._width;
    base._width += n;
    kid(clip, "baseEnd")._x += n;
}

// all parts found: work out which challenges got cleared

const CHALLENGE_STAMPS = {
    main: [75, 74],
    noSub: [77, 76],
    timeTrial: [88, 89],
    compressed: [84, 85],
    compressedNoSub: [86, 87]
};

function levelStamp(g, key) {
    g.detectAchievement(CHALLENGE_STAMPS[key][g.levelNum - 1]);
}

function scoreChallenges(g) {
    const level = "l" + g.levelNum;
    const mode = g[level + "challengeMode"];
    if(g.mainTreasureFound == true) {
        g[level + "s1"] = true;
        levelStamp(g, "main");
    }

    if(g.completeC2 == true) {
        g[level + "s2"] = true;
    }

    if(g.mainTreasureFound != true) {
        return;
    }

    if(g.completeC3 == true) {
        g[level + "s3"] = true;
        levelStamp(g, "noSub");
    }

    if(mode == 4 && g.completeC4 > 0) {
        g[level + "s4"] = true;
        levelStamp(g, "timeTrial");
    }

    if(mode == 5) {
        g[level + "s5"] = true;
        levelStamp(g, "compressed");
        if(g.completeC3 == true) {
            levelStamp(g, "compressedNoSub");
        }
    }
}

// beating challenge n unlocks every one up to n + 1
function unlockChallenges(g) {
    const level = "l" + g.levelNum;
    const beaten = [4, 3, 2, 1].find((n) => g[level + "s" + n] == true);
    if(beaten == null) {
        return;
    }

    for(let n = 2; n <= Math.min(beaten + 1, 5); n++) {
        g[level + "c" + n] = true;
    }
}

function allPartsFound(clip) {
    const g = game(clip);
    stop(clip);
    g.disableExit = false;
    g.deleteGameplay();
    g.lives++;
    scoreChallenges(g);
    unlockChallenges(g);
    gotoAndStop(clip.parent, "levelSelect");
    removeMovieClip(clip);
}

function endPenguin(clip) {
    const coins = game(clip).coins;
    const frame = coins > 100 ? 3 : coins > 0 ? 2 : 1;
    gotoAndStop(kid(clip, "penguin"), frame);
}

function endScore(clip) {
    stop(clip);
    const g = game(clip);
    const text = kid(clip, "scoreboard.scoreboard.scoretxt");
    if(text != null) {
        text.vars.coinsfound = g.coins;
        text.vars.totalcoins = g.coins;
    }
}

const EMITTERS = Object.fromEntries([22, 23, 24, 25, 26, 27, 28, 29].map((id) => [`${id}:13`, emitterFrame]));

export const SPRITE_FRAMES = {
    ...EMITTERS,
    "19:1": (clip) => {
        stop(clip);
        clip.vars.hitAble = true;
        clip.vars.hp = 2;
        clip.onEnterFrame = () => tinyBubbleTick(clip);
    },
    "60:1": (clip) => {
        stop(clip);
        clip.onEnterFrame = () => podTick(clip);
    },
    "512:1": (clip) => {
        clip.onEnterFrame = () => smallItemTick(clip);
        stop(clip);
        game(clip).pickupSmall = true;
    },
    "920:1": bubbleStart,
    "920:3": (clip) => {
        clip.onEnterFrame = () => hiddenBubbleTick(clip);
        stop(clip);
    },
    "929:1": popupResize,
    "930:1": (clip) => setText(kid(clip, "popup.displaytxt"), clip.vars.displaytxt ?? ""),
    "946:1": (clip) => gotoAndStop(clip, game(clip).qualityMode),
    "964:1": hudCounters,
    "970:1": hudCounters,
    "965:3": hudTimer,
    "972:2": (clip) => {
        stop(clip);
        if(clip.vars.revealed == true) {
            clip.vars.revealed = false;
            gotoAndStop(kid(clip, "art"), 3);
        }
    },
    "977:1": (clip) => {
        clip.vars.displaytxt = getLocaleText("bubble_arrow");
    },
    "983:89": allPartsFound,
    "1301:1": endPenguin,
    "1301:130": endScore
};
