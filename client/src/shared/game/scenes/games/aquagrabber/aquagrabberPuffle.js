import { hitTestPoint, random } from "../movie/moviePlayer.js";
import { clawPoint, getDistance, spawnTinyBubble } from "./aquagrabberHelper.js";
import { hazardHit, isSand, linkAt } from "./aquagrabberMap.js";

export function setupPuffle(game, world) {
    const sub = world.child("sub");
    const puffle = world.attach("puffle", "puffle", 110);
    puffle.x = sub.x;
    puffle.y = sub.y - 10;
    Object.assign(game, {
        puffleFollowsCrumbs: false,
        puffleChoiceMade: false,
        puffleArrived: true,
        puffleAir: 20,
        puffleState: "normal",
        puffleMotionX: 0,
        puffleMotionY: 0,
        puffleGravity: 0
    });
}

export function startCrumbs(game) {
    game.crumbHead = 1;
    game.crumbTail = 1;
    game.crumbX = [];
    game.crumbY = [];
    game.crumbX[1] = game.playerx;
    game.crumbY[1] = game.playery + 30;
    game.airTimer = 1;
}

export function addPuffleCalls(game) {
    game.pufflesmallbubble = () => puffleSmallBubble(game, game.mc());
    game.pufflehelp = () => {
        if(game.puffleAir >= 20) {
            game.puffleAir -= 20;
            puffleBigBubble(game, game.mc());

            return;
        }

        if(game.puffleAir > 0) {
            game.puffleAir--;
        }

        puffleSmallBubble(game, game.mc());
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
    const bubble = world.attach("bubble", "bubble" + game.bubbleN, 200 + game.bubbleN);
    Object.assign(bubble.vars, { fromPuffle: true, thread: game.thread, speedX: 0, speedY: 0 });
    bubble.x = puffle.x + puffle.scaleX * 25;
    bubble.y = puffle.y;
}

function wrapCrumb(index) {
    if(index < 1) {
        return 10;
    }

    if(index > 10) {
        return 1;
    }

    return index;
}

function crumbDistance(game, sub, index) {
    return getDistance(sub.x, sub.y + 30, game.crumbX[index], game.crumbY[index]);
}

function stopFollowing(game) {
    game.puffleArrived = true;
    game.puffleFollowsCrumbs = false;
    game.puffleChoiceMade = false;
}

function aimAtCrumb(game, index) {
    game.crumbTarget = index;
    game.puffleTargetX = game.crumbX[index];
    game.puffleTargetY = game.crumbY[index];
}

function dropCrumbs(game, sub) {
    const distance = crumbDistance(game, sub, game.crumbHead);
    if(!(distance > 100)) {
        return;
    }

    const previous = game.crumbHead == 1 ? 10 : game.crumbHead - 1;
    if(crumbDistance(game, sub, previous) < distance) {
        game.crumbHead = wrapCrumb(game.crumbHead - 1);
        if(game.crumbTarget == game.crumbTail) {
            stopFollowing(game);
        }

        return;
    }

    game.crumbHead = wrapCrumb(game.crumbHead + 1);
    if(game.crumbTail == game.crumbHead) {
        if(game.puffleFollowsCrumbs == true && game.crumbTail == game.crumbTarget) {
            aimAtCrumb(game, wrapCrumb(game.crumbTarget + 1));
        }

        game.crumbTail++;
    }

    game.crumbTail = wrapCrumb(game.crumbTail);
    game.crumbX[game.crumbHead] = sub.x;
    game.crumbY[game.crumbHead] = sub.y + 30;
}

export function pinkPuffleTick(game, world, sub) {
    const puffle = world.child("puffle");
    if(game.thread == 4) {
        dropCrumbs(game, sub);
    }

    const subDistance = getDistance(sub.x, sub.y, puffle.x, puffle.y);
    const targetDistance = getDistance(game.puffleTargetX, game.puffleTargetY, puffle.x, puffle.y);
    game.lastClawFrame = game.clawFrame;
    game.clawFrame = sub.child("arm.arm.claw")?.frame;

    const pinched = game.clawFrame == 1 && game.lastClawFrame == 2;
    if(pinched) {
        pinchPuffle(game, world, sub, puffle);
    }

    if(!pinched && game.puffleChoiceMade == true) {
        moveToChoice(game, sub, puffle, targetDistance);
    }

    if(!pinched && game.puffleChoiceMade == false && game.thread == 4) {
        makeChoice(game, world, sub, puffle, subDistance);
    }

    movePuffle(game, world, puffle);
}

function pinchPuffle(game, world, sub, puffle) {
    const claw = clawPoint(sub);
    if(!hitTestPoint(puffle, world.x + claw.x, world.y + claw.y + 50)) {
        return;
    }

    game.puffleMotionY += 10;
    game.puffleState = "pinched";
    game.puffleChoiceMade = true;
    puffleSmallBubble(game, world);
}

function moveToChoice(game, sub, puffle, targetDistance) {
    if(game.puffleArrived != false) {
        faceSubAfterBubbles(game, sub, puffle);
        return;
    }

    if(targetDistance > 40) {
        swimTowards(game, puffle);
        return;
    }

    if(game.puffleFollowsCrumbs == true) {
        nextCrumb(game);
        return;
    }

    if(game.puffleState == "normal" || game.puffleState == "concerned") {
        game.puffleArrived = true;
        game.puffleChoiceMade = false;
    }
}

function swimTowards(game, puffle) {
    game.puffleMotionX += puffle.x >= game.puffleTargetX ? -0.5 : 0;
    game.puffleMotionX += puffle.x < game.puffleTargetX ? 0.5 : 0;
    game.puffleMotionY += puffle.y >= game.puffleTargetY ? -0.5 : 0;
    game.puffleMotionY += puffle.y < game.puffleTargetY ? 0.5 : 0;
    const steering = game.puffleFollowsCrumbs == true || game.puffleState == "concerned";
    if(!steering || Math.abs(game.puffleMotionX) <= Math.abs(game.puffleMotionY)) {
        return;
    }

    puffle.scaleX = game.puffleMotionX >= 0 ? 1 : -1;
}

function nextCrumb(game) {
    if(game.crumbTarget == game.crumbHead) {
        stopFollowing(game);
        return;
    }

    aimAtCrumb(game, wrapCrumb(game.crumbTarget + 1));
}

function faceSubAfterBubbles(game, sub, puffle) {
    if(game.generateBubbles != true) {
        return;
    }

    puffle.scaleX = puffle.x >= sub.x ? -1 : 1;
    game.generateBubbles = false;
    game.puffleChoiceMade = false;
}

function makeChoice(game, world, sub, puffle, subDistance) {
    if(subDistance > 600) {
        aimAtCrumb(game, game.crumbTail);
        game.puffleArrived = false;
        game.puffleChoiceMade = true;
        game.puffleFollowsCrumbs = true;

        return;
    }

    if(game.flood >= 50) {
        worryAboutSub(game, sub, puffle, subDistance);
        return;
    }

    wander(game, world, sub, puffle);
}

function worryAboutSub(game, sub, puffle, subDistance) {
    if(game.puffleState == "bubbling") {
        return;
    }

    game.puffleState = "concerned";
    if(subDistance > 200 || puffle.y < sub.y + 100) {
        game.puffleTargetX = sub.x;
        game.puffleTargetY = sub.y + 200;
        game.puffleChoiceMade = true;
        game.puffleArrived = false;

        return;
    }

    game.generateBubbles = true;
    game.puffleChoiceMade = true;
    game.puffleState = "bubbling";
}

function pickMove(game) {
    let move = random(10) + 1;
    if(game.flood >= 20) {
        move = random(move) + 1;
    }

    while(move == game.lastMove) {
        move = random(10) + 1;
    }

    game.lastMove = move;

    return move;
}

function wander(game, world, sub, puffle) {
    const move = pickMove(game);
    if(move >= 5) {
        game.puffleTargetX = random(760) - world.x;
        game.puffleTargetY = random(480) - world.y;
        if(game.puffleTargetX != puffle.x) {
            puffle.scaleX = game.puffleTargetX > puffle.x ? 1 : -1;
        }

        stopAtWall(game, world, sub, puffle);
        game.puffleArrived = false;
    }

    game.puffleState = "move" + move;
    game.puffleChoiceMade = true;
}

function stopAtWall(game, world, sub, puffle) {
    const fromX = puffle.x;
    const fromY = puffle.y;
    const toX = game.puffleTargetX;
    const toY = game.puffleTargetY;
    for(let step = 1; step <= 16; step++) {
        const x = fromX + (toX - fromX) * step / 16;
        const y = fromY + (toY - fromY) * step / 16;
        if(!hazardHit(world, world.x + x, world.y + y)) {
            continue;
        }

        game.puffleTargetX = step == 1 ? sub.x : fromX + (toX - fromX) * (step - 1) / 16;
        game.puffleTargetY = step == 1 ? sub.y : fromY + (toY - fromY) * (step - 1) / 16;

        return;
    }
}

function movePuffle(game, world, puffle) {
    game.puffleGravity = 0;
    if(isSand(linkAt(world, puffle.x, puffle.y + 60))) {
        game.puffleGravity = 0.4;
        game.puffleChoiceMade = false;
        game.puffleAir = 100;
    }

    game.puffleMotionX *= 0.9;
    game.puffleMotionY *= 0.9;
    game.puffleMotionY += game.puffleGravity;
    puffle.x += game.puffleMotionX;
    puffle.y += game.puffleMotionY;
    puffle.gotoAndStop(game.puffleState);
    if(game.puffleFollowsCrumbs == true || game.puffleState == "concerned") {
        const moving = (Math.abs(game.puffleMotionX) + Math.abs(game.puffleMotionY)) * 0.5 > 2;
        puffle.child("puffle")?.gotoAndStop(moving ? "moving" : "still");
    }

    if(game.thread == 4 && game.puffleState != "bubbling") {
        refillAir(game);
    }
}

function refillAir(game) {
    game.airTimer++;
    if(game.airTimer <= 5) {
        return;
    }

    game.airTimer = 1;
    if(game.puffleAir < 20) {
        game.puffleAir += 5;
        return;
    }

    if(game.puffleAir < 100) {
        game.puffleAir++;
    }
}
