import { hazardHit, tileMap } from "./aquagrabberMap.js";
import { hitTestPoint, random } from "../movie/moviePlayer.js";
import { clawPoint, getDistance, spawnTinyBubble, tileLink } from "./aquagrabberWorld.js";

const CRUMBS = 10;

export function setupPuffle(game, world) {
    const sub = world.child("sub");
    const puffle = world.attach("puffle", "puffle", 110);
    puffle.x = sub.x;
    puffle.y = sub.y - 10;
    Object.assign(game, {
        pufflepathfinding: false,
        puffleTargetSub: false,
        puffleChoiceMade: false,
        puffleDestinationMet: true,
        puffleAir: 20,
        puffleState: "normal",
        puffleDestinationX: puffle.x,
        puffleDestinationY: puffle.y,
        puffleX: 0,
        puffleY: 0,
        gravitypuffle: 0
    });
}

export function startCrumbs(game) {
    game.bcN = 1;
    game.obcN = 1;
    game.crumbX = [];
    game.crumbY = [];
    game.crumbX[1] = game.playerx;
    game.crumbY[1] = game.playery + 30;
    game.airN = 1;
}

export function addPuffleCalls(game, world) {
    game.pufflesmallbubble = () => puffleSmallBubble(game, world());
    game.pufflebigbubble = () => puffleBigBubble(game, world());
    game.pufflehelp = () => {
        if(game.puffleAir >= 20) {
            game.puffleAir -= 20;
            puffleBigBubble(game, world());
            return;
        }

        if(game.puffleAir > 0) {
            game.puffleAir--;
        }

        puffleSmallBubble(game, world());
    };
}

function puffleSmallBubble(game, world) {
    if(game.puffleAir > 0) {
        game.puffleAir--;
    }

    const puffle = world.child("puffle");
    const bubble = spawnTinyBubble(game, world, "tinyBubblep");
    const vars = bubble.vars;
    vars.air = 5;
    vars.speedX = (random(3) + 1) * (puffle.scaleX * 5);
    if(game.puffleState == "bubbling") {
        vars.speedX = puffle.scaleX * 10;
    }

    vars.speedY = 0;
    bubble.x = puffle.x + puffle.scaleX * 50;
    bubble.y = puffle.y;
    if(game.puffleState == "bubbling") {
        bubble.x = puffle.x + puffle.scaleX * 25;
        vars.speedX = 0;
    }

    if(game.puffleState == "pinched") {
        bubble.x = puffle.x;
        vars.speedX = 0;
        vars.speedY = 10;
    }
}

function puffleBigBubble(game, world) {
    const puffle = world.child("puffle");
    game.bubbleN++;
    const bubble = world?.attach("bubble", "bubble" + game.bubbleN, 200 + game.bubbleN);
    Object.assign(bubble.vars, { fromPuffle: true, thread: game.thread, speedX: 0, speedY: 0 });
    bubble.x = puffle.x + puffle.scaleX * 25;
    bubble.y = puffle.y;
}

function wrap(value) {
    if(value < 1) {
        return CRUMBS;
    }

    if(value > CRUMBS) {
        return 1;
    }

    return value;
}

function crumbDistance(game, sub, index) {
    return getDistance(sub.x, sub.y + 30, game.crumbX[index], game.crumbY[index]);
}

function resetChoice(game) {
    game.puffleDestinationMet = true;
    game.pufflepathfinding = false;
    game.puffleChoiceMade = false;
    game.puffleTargetSub = false;
}

function dropCrumbs(game, sub, target) {
    const distance = crumbDistance(game, sub, game.bcN);
    if(!(distance > 100)) {
        return;
    }

    const back = game.bcN == 1 ? 9 : -1;
    if(crumbDistance(game, sub, game.bcN + back) < distance) {
        game.bcN = wrap(game.bcN - 1);
        if(game.bcT == game.obcN) {
            resetChoice(game);
        }

        return;
    }

    game.bcN = wrap(game.bcN + 1);
    if(game.obcN == game.bcN) {
        followCrumb(game, target);
        game.obcN++;
    }

    game.obcN = wrap(game.obcN);
    game.crumbX[game.bcN] = sub.x;
    game.crumbY[game.bcN] = sub.y + 30;
}

function followCrumb(game, target) {
    if(game.pufflepathfinding != true || game.obcN != game.bcT) {
        return;
    }

    game.bcT = wrap(game.bcT + 1);
    target.x = game.crumbX[game.bcT];
    target.y = game.crumbY[game.bcT];
}

export function pinkPuffleTick(game, world, sub) {
    const puffle = world.child("puffle");
    const pointX = puffle.x;
    const pointY = puffle.y;
    const target = { x: game.spuffleDestinationX, y: game.spuffleDestinationY };
    if(game.thread == 4) {
        dropCrumbs(game, sub, target);
    }

    const subDistance = getDistance(sub.x, sub.y, pointX, pointY);
    const destDistance = getDistance(target.x, target.y, pointX, pointY);
    game.lastclawframe = game.currentclawframe;
    game.currentclawframe = sub.child("arm.arm.claw")?.frame;

    const pinched = game.currentclawframe == 1 && game.lastclawframe == 2;
    if(pinched) {
        pinchPuffle(game, world, sub, puffle);
    }

    if(!pinched && game.puffleChoiceMade == true) {
        moveToChoice(game, sub, puffle, target, destDistance);
    }

    if(!pinched && game.puffleChoiceMade == false && game.thread == 4) {
        makeChoice(game, world, sub, puffle, target, subDistance);
    }

    settlePuffle(game, world, puffle, target);
}

function pinchPuffle(game, world, sub, puffle) {
    const claw = clawPoint(sub);
    if(!hitTestPoint(puffle, world.x + claw.x, world.y + claw.y + 50)) {
        return;
    }

    game.puffleY += 10;
    game.puffleState = "pinched";
    game.puffleChoiceMade = true;
    puffleSmallBubble(game, world);
}

function moveToChoice(game, sub, puffle, target, destDistance) {
    if(game.puffleDestinationMet != false) {
        faceSubAfterBubbles(game, sub, puffle);
        return;
    }

    game.playerdistanceX = Math.round(target.x - sub.x);
    game.playerdistanceY = Math.round(target.y - sub.y);
    game.destinationplayerdistance = Math.round(Math.sqrt(game.playerdistanceX * game.playerdistanceX + game.playerdistanceY * game.playerdistanceY));
    if(destDistance > 40) {
        swimTowards(game, puffle, target);
        return;
    }

    if(game.pufflepathfinding == true) {
        nextCrumb(game, target);
        return;
    }

    if(game.puffleState == "normal" || game.puffleState == "concerned") {
        game.puffleDestinationMet = true;
        game.puffleChoiceMade = false;
        game.puffleTargetSub = false;
    }
}

function swimTowards(game, puffle, target) {
    game.puffleX += puffle.x >= target.x ? -0.5 : 0;
    game.puffleX += puffle.x < target.x ? 0.5 : 0;
    game.puffleY += puffle.y >= target.y ? -0.5 : 0;
    game.puffleY += puffle.y < target.y ? 0.5 : 0;
    const steering = game.pufflepathfinding == true || game.puffleState == "concerned";
    if(!steering || Math.abs(game.puffleX) <= Math.abs(game.puffleY)) {
        return;
    }

    puffle.scaleX = game.puffleX >= 0 ? 1 : -1;
}

function nextCrumb(game, target) {
    if(game.bcT == game.bcN) {
        resetChoice(game);
        return;
    }

    game.bcT = wrap(game.bcT + 1);
    target.x = game.crumbX[game.bcT];
    target.y = game.crumbY[game.bcT];
}

function faceSubAfterBubbles(game, sub, puffle) {
    if(game.generateBubbles != true) {
        return;
    }

    puffle.scaleX = puffle.x >= sub.x ? -1 : 1;
    game.generateBubbles = false;
    game.puffleChoiceMade = false;
}

function makeChoice(game, world, sub, puffle, target, subDistance) {
    if(subDistance > 600) {
        game.bcT = game.obcN;
        target.x = game.crumbX[game.bcT];
        target.y = game.crumbY[game.bcT];
        game.puffleDestinationMet = false;
        game.puffleChoiceMade = true;
        game.puffleTargetSub = true;
        game.pufflepathfinding = true;
        return;
    }

    if(game.flood >= 50) {
        worryAboutSub(game, sub, puffle, target, subDistance);
        return;
    }

    wander(game, world, sub, puffle, target);
}

function worryAboutSub(game, sub, puffle, target, subDistance) {
    if(game.puffleState == "bubbling") {
        return;
    }

    game.puffleState = "concerned";
    if(subDistance > 200 || puffle.y < sub.y + 100) {
        target.x = sub.x;
        target.y = sub.y + 200;
        game.puffleChoiceMade = true;
        game.puffleDestinationMet = false;
        game.puffleTargetSub = false;
        return;
    }

    game.generateBubbles = true;
    game.puffleChoiceMade = true;
    game.puffleState = "bubbling";
}

function pickMove(game) {
    let number = random(10) + 1;
    if(game.flood >= 20) {
        number = random(number) + 1;
    }

    while(number == game.lastn) {
        number = random(10) + 1;
    }

    game.lastn = number;

    return number;
}

function wander(game, world, sub, puffle, target) {
    game.puffleTargetSub = false;
    const number = pickMove(game);
    if(number >= 5) {
        target.x = random(760) - world.x;
        target.y = random(480) - world.y;
        if(target.x != puffle.x) {
            puffle.scaleX = target.x > puffle.x ? 1 : -1;
        }

        clearPath(world, sub, puffle, target);
        game.puffleDestinationMet = false;
    }

    game.puffleState = "move" + number;
    game.puffleChoiceMade = true;
}

function clearPath(world, sub, puffle, target) {
    const fromX = puffle.x;
    const fromY = puffle.y;
    const toX = target.x;
    const toY = target.y;
    for(let step = 1; step <= 16; step++) {
        const x = fromX + (toX - fromX) * step / 16;
        const y = fromY + (toY - fromY) * step / 16;
        if(!hazardHit(world, world.x + x, world.y + y)) {
            continue;
        }

        target.x = step == 1 ? sub.x : fromX + (toX - fromX) * (step - 1) / 16;
        target.y = step == 1 ? sub.y : fromY + (toY - fromY) * (step - 1) / 16;
        return;
    }
}

function settlePuffle(game, world, puffle, target) {
    const column = Math.trunc(puffle.x / game.tileSize);
    const row = Math.trunc((puffle.y + 60) / game.tileSize);
    const link = tileLink(tileMap(world), row, column);
    game.gravitypuffle = 0;
    if(link > 1 && link < 600) {
        game.gravitypuffle = 0.4;
        game.puffleChoiceMade = false;
        game.puffleAir = 100;
    }

    game.puffleX *= 0.9;
    game.puffleY *= 0.9;
    game.puffleY += game.gravitypuffle;
    puffle.x += game.puffleX;
    puffle.y += game.puffleY;
    puffle.gotoAndStop(game.puffleState);
    game.spuffleDestinationX = target.x;
    game.spuffleDestinationY = target.y;
    if(game.pufflepathfinding == true || game.puffleState == "concerned") {
        const moving = (Math.abs(game.puffleX) + Math.abs(game.puffleY)) * 0.5 > 2;
        puffle.child("puffle")?.gotoAndStop(moving ? "moving" : "still");
    }

    if(game.thread == 4 && game.puffleState != "bubbling") {
        refillAir(game);
    }
}

function refillAir(game) {
    game.airN++;
    if(game.airN <= 5) {
        return;
    }

    game.airN = 1;
    if(game.puffleAir < 20) {
        game.puffleAir += 5;
        return;
    }

    if(game.puffleAir < 100) {
        game.puffleAir++;
    }
}
