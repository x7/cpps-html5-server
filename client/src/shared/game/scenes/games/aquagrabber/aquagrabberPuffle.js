import { hazardHit, tileMap } from "./aquagrabberMap.js";
import { attachMovie, gotoAndStop, hitTestPoint, random } from "./aquagrabberMovie.js";
import { clawPoint, distance, int, kid, rnd, spawnTinyBubble, tileLink } from "./aquagrabberWorld.js";

const CRUMBS = 10;

export function setupPuffle(g, mc) {
    const sub = kid(mc, "sub");
    const puffle = attachMovie(mc, "puffle", "puffle", 110);
    puffle._x = sub._x;
    puffle._y = sub._y - 10;
    Object.assign(g, {
        pufflepathfinding: false,
        puffleTargetSub: false,
        puffleChoiceMade: false,
        puffleDestinationMet: true,
        puffleAir: 20,
        puffleState: "normal",
        puffleDestinationX: puffle._x,
        puffleDestinationY: puffle._y,
        puffleX: 0,
        puffleY: 0,
        gravitypuffle: 0
    });
}

export function startCrumbs(g) {
    g.bcN = 1;
    g.obcN = 1;
    g.crumbX = [];
    g.crumbY = [];
    g.crumbX[1] = g.playerx;
    g.crumbY[1] = g.playery + 30;
    g.airN = 1;
}

// root functions the movie clips call back into

export function addPuffleCalls(g, mc) {
    g.pufflesmallbubble = () => puffleSmallBubble(g, mc());
    g.pufflebigbubble = () => puffleBigBubble(g, mc());
    g.pufflehelp = () => {
        if(g.puffleAir >= 20) {
            g.puffleAir -= 20;
            puffleBigBubble(g, mc());
            return;
        }

        if(g.puffleAir > 0) {
            g.puffleAir--;
        }

        puffleSmallBubble(g, mc());
    };
}

function puffleSmallBubble(g, mc) {
    if(g.puffleAir > 0) {
        g.puffleAir--;
    }

    const puffle = kid(mc, "puffle");
    const bubble = spawnTinyBubble(g, mc, "tinyBubblep");
    const v = bubble.vars;
    v.air = 5;
    v.speedX = (random(3) + 1) * (puffle._xscale * 0.05);
    if(g.puffleState == "bubbling") {
        v.speedX = puffle._xscale * 0.1;
    }

    v.speedY = 0;
    bubble._x = puffle._x + puffle._xscale * 0.5;
    bubble._y = puffle._y;
    if(g.puffleState == "bubbling") {
        bubble._x = puffle._x + puffle._xscale * 0.25;
        v.speedX = 0;
    }

    if(g.puffleState == "pinched") {
        bubble._x = puffle._x;
        v.speedX = 0;
        v.speedY = 10;
    }
}

function puffleBigBubble(g, mc) {
    const puffle = kid(mc, "puffle");
    g.bubbleN++;
    const bubble = attachMovie(mc, "bubble", "bubble" + g.bubbleN, 200 + g.bubbleN);
    Object.assign(bubble.vars, { fromPuffle: true, thread: g.thread, speedX: 0, speedY: 0 });
    bubble._x = puffle._x + puffle._xscale * 0.25;
    bubble._y = puffle._y;
}

// the puffle follows a trail of crumbs the sub leaves behind

function wrap(value) {
    if(value < 1) {
        return CRUMBS;
    }

    if(value > CRUMBS) {
        return 1;
    }

    return value;
}

function crumbDistance(g, sub, idx) {
    return distance(sub._x, sub._y + 30, g.crumbX[idx], g.crumbY[idx]);
}

function resetChoice(g) {
    g.puffleDestinationMet = true;
    g.pufflepathfinding = false;
    g.puffleChoiceMade = false;
    g.puffleTargetSub = false;
}

function dropCrumbs(g, sub, dest) {
    const dist = crumbDistance(g, sub, g.bcN);
    if(!(dist > 100)) {
        return;
    }

    const back = g.bcN == 1 ? 9 : -1;
    if(crumbDistance(g, sub, g.bcN + back) < dist) {
        g.bcN = wrap(g.bcN - 1);
        if(g.bcT == g.obcN) {
            resetChoice(g);
        }

        return;
    }

    g.bcN = wrap(g.bcN + 1);
    if(g.obcN == g.bcN) {
        followCrumb(g, dest);
        g.obcN++;
    }

    g.obcN = wrap(g.obcN);
    g.crumbX[g.bcN] = sub._x;
    g.crumbY[g.bcN] = sub._y + 30;
}

function followCrumb(g, dest) {
    if(g.pufflepathfinding != true || g.obcN != g.bcT) {
        return;
    }

    g.bcT = wrap(g.bcT + 1);
    dest.x = g.crumbX[g.bcT];
    dest.y = g.crumbY[g.bcT];
}

export function pinkPuffleTick(g, mc, sub) {
    const puffle = kid(mc, "puffle");
    const px = puffle._x;
    const py = puffle._y;
    const dest = { x: g.spuffleDestinationX, y: g.spuffleDestinationY };
    if(g.thread == 4) {
        dropCrumbs(g, sub, dest);
    }

    const subDist = distance(sub._x, sub._y, px, py);
    const destDist = distance(dest.x, dest.y, px, py);
    g.lastclawframe = g.currentclawframe;
    g.currentclawframe = kid(sub, "arm.arm.claw")?.frame;

    const pinched = g.currentclawframe == 1 && g.lastclawframe == 2;
    if(pinched) {
        pinchPuffle(g, mc, sub, puffle);
    }

    if(!pinched && g.puffleChoiceMade == true) {
        moveToChoice(g, sub, puffle, dest, destDist);
    }

    if(!pinched && g.puffleChoiceMade == false && g.thread == 4) {
        makeChoice(g, mc, sub, puffle, dest, subDist);
    }

    settlePuffle(g, mc, puffle, dest);
}

function pinchPuffle(g, mc, sub, puffle) {
    const claw = clawPoint(sub);
    if(!hitTestPoint(puffle, mc._x + claw.x, mc._y + claw.y + 50)) {
        return;
    }

    g.puffleY += 10;
    g.puffleState = "pinched";
    g.puffleChoiceMade = true;
    puffleSmallBubble(g, mc);
}

function moveToChoice(g, sub, puffle, dest, destDist) {
    if(g.puffleDestinationMet != false) {
        faceSubAfterBubbles(g, sub, puffle);
        return;
    }

    g.playerdistanceX = rnd(dest.x - sub._x);
    g.playerdistanceY = rnd(dest.y - sub._y);
    g.destinationplayerdistance = rnd(Math.sqrt(g.playerdistanceX * g.playerdistanceX + g.playerdistanceY * g.playerdistanceY));
    if(destDist > 40) {
        swimTowards(g, puffle, dest);
        return;
    }

    if(g.pufflepathfinding == true) {
        nextCrumb(g, dest);
        return;
    }

    if(g.puffleState == "normal" || g.puffleState == "concerned") {
        g.puffleDestinationMet = true;
        g.puffleChoiceMade = false;
        g.puffleTargetSub = false;
    }
}

function swimTowards(g, puffle, dest) {
    g.puffleX += puffle._x >= dest.x ? -0.5 : 0;
    g.puffleX += puffle._x < dest.x ? 0.5 : 0;
    g.puffleY += puffle._y >= dest.y ? -0.5 : 0;
    g.puffleY += puffle._y < dest.y ? 0.5 : 0;
    const steering = g.pufflepathfinding == true || g.puffleState == "concerned";
    if(!steering || Math.abs(g.puffleX) <= Math.abs(g.puffleY)) {
        return;
    }

    puffle._xscale = g.puffleX >= 0 ? 100 : -100;
}

function nextCrumb(g, dest) {
    if(g.bcT == g.bcN) {
        resetChoice(g);
        return;
    }

    g.bcT = wrap(g.bcT + 1);
    dest.x = g.crumbX[g.bcT];
    dest.y = g.crumbY[g.bcT];
}

function faceSubAfterBubbles(g, sub, puffle) {
    if(g.generateBubbles != true) {
        return;
    }

    puffle._xscale = puffle._x >= sub._x ? -100 : 100;
    g.generateBubbles = false;
    g.puffleChoiceMade = false;
}

function makeChoice(g, mc, sub, puffle, dest, subDist) {
    if(subDist > 600) {
        g.bcT = g.obcN;
        dest.x = g.crumbX[g.bcT];
        dest.y = g.crumbY[g.bcT];
        g.puffleDestinationMet = false;
        g.puffleChoiceMade = true;
        g.puffleTargetSub = true;
        g.pufflepathfinding = true;
        return;
    }

    if(g.flood >= 50) {
        worryAboutSub(g, sub, puffle, dest, subDist);
        return;
    }

    wander(g, mc, sub, puffle, dest);
}

function worryAboutSub(g, sub, puffle, dest, subDist) {
    if(g.puffleState == "bubbling") {
        return;
    }

    g.puffleState = "concerned";
    if(subDist > 200 || puffle._y < sub._y + 100) {
        dest.x = sub._x;
        dest.y = sub._y + 200;
        g.puffleChoiceMade = true;
        g.puffleDestinationMet = false;
        g.puffleTargetSub = false;
        return;
    }

    g.generateBubbles = true;
    g.puffleChoiceMade = true;
    g.puffleState = "bubbling";
}

function pickMove(g) {
    let n = random(10) + 1;
    if(g.flood >= 20) {
        n = random(n) + 1;
    }

    while(n == g.lastn) {
        n = random(10) + 1;
    }

    g.lastn = n;

    return n;
}

function wander(g, mc, sub, puffle, dest) {
    g.puffleTargetSub = false;
    const n = pickMove(g);
    if(n >= 5) {
        dest.x = random(760) - mc._x;
        dest.y = random(480) - mc._y;
        if(dest.x != puffle._x) {
            puffle._xscale = dest.x > puffle._x ? 100 : -100;
        }

        clearPath(mc, sub, puffle, dest);
        g.puffleDestinationMet = false;
    }

    g.puffleState = "move" + n;
    g.puffleChoiceMade = true;
}

// walks the line in sixteenths and stops one step before the first rock
function clearPath(mc, sub, puffle, dest) {
    const fromX = puffle._x;
    const fromY = puffle._y;
    const toX = dest.x;
    const toY = dest.y;
    for(let step = 1; step <= 16; step++) {
        const x = fromX + (toX - fromX) * step / 16;
        const y = fromY + (toY - fromY) * step / 16;
        if(!hazardHit(mc, mc._x + x, mc._y + y)) {
            continue;
        }

        dest.x = step == 1 ? sub._x : fromX + (toX - fromX) * (step - 1) / 16;
        dest.y = step == 1 ? sub._y : fromY + (toY - fromY) * (step - 1) / 16;
        return;
    }
}

function settlePuffle(g, mc, puffle, dest) {
    const col = int(puffle._x / g.tileSize);
    const row = int((puffle._y + 60) / g.tileSize);
    const link = tileLink(tileMap(mc), row, col);
    g.gravitypuffle = 0;
    if(link > 1 && link < 600) {
        g.gravitypuffle = 0.4;
        g.puffleChoiceMade = false;
        g.puffleAir = 100;
    }

    g.puffleX *= 0.9;
    g.puffleY *= 0.9;
    g.puffleY += g.gravitypuffle;
    puffle._x += g.puffleX;
    puffle._y += g.puffleY;
    gotoAndStop(puffle, g.puffleState);
    g.spuffleDestinationX = dest.x;
    g.spuffleDestinationY = dest.y;
    if(g.pufflepathfinding == true || g.puffleState == "concerned") {
        const moving = (Math.abs(g.puffleX) + Math.abs(g.puffleY)) * 0.5 > 2;
        gotoAndStop(kid(puffle, "puffle"), moving ? "moving" : "still");
    }

    if(g.thread == 4 && g.puffleState != "bubbling") {
        refillAir(g);
    }
}

function refillAir(g) {
    g.airN++;
    if(g.airN <= 5) {
        return;
    }

    g.airN = 1;
    if(g.puffleAir < 20) {
        g.puffleAir += 5;
        return;
    }

    if(g.puffleAir < 100) {
        g.puffleAir++;
    }
}
