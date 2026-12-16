import { isKeyDown } from "../movie/movieGameHelper.js";
import { random } from "../movie/moviePlayer.js";
import { setEmitters } from "./aquagrabberEngine.js";
import { SUB_TILT, letGo, spawnTinyBubble } from "./aquagrabberWorld.js";
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";

const PILOT_STATES = [
    [90, "evacuate"],
    [60, "freakin"],
    [40, "concerned"],
    [0, "calm"]
];

const AIR_PUSH = {
    left: (push, odd) => [push + random(10), push + random(10), ["emitR_up"]],
    right: (push, odd) => [-push - random(10), push + random(10), ["emitL_up"]],
    up: (push, odd) => [odd ? -push - random(10) : push + random(10), push + random(10), ["emitR_up", "emitL_up"]],
    down: (push, odd) => [odd ? -random(10) : random(10), -push - random(10), ["emitR_down", "emitL_down"]]
};

export function updateFloodGraphics(game, sub) {
    const frame = Math.round(game.flood);
    sub.child("cabin.water").gotoAndStop(frame);
    sub.child("cabin.water2").gotoAndStop(frame);
}

function updateFloodRotation(sub) {
    const water = sub.child("cabin.water");
    if(water == null) {
        return;
    }

    water.angle = sub.angle * -1;
    sub.child("cabin.water2").angle = water.angle;
}

export function keepInMap(game, sub, thread) {
    if(thread == 1 && sub.x < 50) {
        sub.x = 50;
        game.speedX = Math.abs(game.speedX);
    }

    if(thread == 2 && sub.x > game.mapx2 - 50) {
        sub.x = game.mapx2 - 50;
        game.speedX = Math.abs(game.speedX) * -1;
    }

    if(thread == 3 && sub.y > game.mapy2 - 50) {
        sub.y = game.mapy2 - 50;
        game.speedY = Math.abs(game.speedY) * -1;
    }

    if(sub.y < 0) {
        sub.y = 0;
        game.speedY = Math.min(Math.abs(game.speedY) * 10, 30);
    }
}

export function updatePilot(game, world, sub) {
    if(game.flood >= 100) {
        startEvacuate(game, world, sub);
        return;
    }

    const [, state] = PILOT_STATES.find(([limit]) => game.flood >= limit) ?? PILOT_STATES[PILOT_STATES.length - 1];
    if(game.playerState != state) {
        sub.child("cabin.pilot").gotoAndStop(state);
        game.playerState = state;
    }
}

function startEvacuate(game, world, sub) {
    if(game.evacuate != false) {
        return;
    }

    game.evacuate = true;
    game.subAlive = false;
    setEmitters(sub, []);
    letGo(game, world);
    game.armY = 0;
    sub?.child("arm.arm")?.setY(-60.1);
    game.disableExit = true;
}

export function steer(scene, game, sub) {
    if(isKeyDown(scene, UP)) {
        thrust(game, sub, "UP", "up", 100, 40);
        return;
    }

    if(isKeyDown(scene, DOWN)) {
        thrust(game, sub, "DOWN", "down", 70, 16);
        return;
    }

    const right = isKeyDown(scene, RIGHT);
    const left = isKeyDown(scene, LEFT);
    if(right) {
        turnRight(game, sub, left);
    }

    if(!right) {
        idleFlipper(game, sub, "flipperL");
        sub.child("cabin.pilot.penguin").gotoAndStop("still");
    }

    if(left) {
        turnLeft(game, sub, right);
        return;
    }

    idleFlipper(game, sub, "flipperR");
    if(!right && game.steerDirection != "none") {
        game.steerDirection = "none";
        setEmitters(sub, []);
    }
}

function thrust(game, sub, paddle, direction, reach, angle) {
    if(game.flood >= 100) {
        return;
    }

    sub.child("flipperL").gotoAndStop("paddle" + paddle);
    sub.child("flipperR").gotoAndStop("paddle" + paddle);
    sub.child("cabin.pilot.penguin").gotoAndStop(direction);
    game.steerDirection = direction;
    if(direction === "up" && game.atsurface == false) {
        game.speed += game.streng - game.gravity;
        game.speedY -= 0.05 - game.gravity;
    }

    if(direction === "down") {
        game.speed -= game.streng * 0.5;
        game.speedY += 0.05;
    }

    setBubbleOffset(game, sub, game.tinyBubbleN % 2 == 0 ? -reach : reach, game.tinyBubbleN % 2 == 0 ? -angle : angle);
    loseAir(game, sub.parent, sub);
}

function setBubbleOffset(game, sub, reach, angle) {
    const turn = (sub.angle + angle) * SUB_TILT;
    game.tinyBubbleOffsetX = reach * Math.cos(turn);
    game.tinyBubbleOffsetY = reach * Math.sin(turn);
}

function turnRight(game, sub, left) {
    if(game.flood >= 100) {
        return;
    }

    rotateSub(game, sub, game.speed * 0.5);
    game.speedX += 0.2;
    sub.child("flipperL").gotoAndStop("paddleUP");
    const penguin = sub.child("cabin.pilot.penguin");
    penguin.gotoAndStop("left");
    penguin.scaleX = -1;
    game.steerDirection = left ? "up" : "right";
    if(!left) {
        setBubbleOffset(game, sub, -100, -40);
    }

    loseAir(game, sub.parent, sub);
}

function turnLeft(game, sub, right) {
    if(game.flood >= 100) {
        return;
    }

    rotateSub(game, sub, game.speed * -0.5);
    game.speedX -= 0.2;
    sub.child("flipperR").gotoAndStop("paddleUP");
    const penguin = sub.child("cabin.pilot.penguin");
    penguin.gotoAndStop(right ? "up" : "left");
    game.steerDirection = right ? "up" : "left";
    if(!right) {
        penguin.scaleX = 1;
    }

    setBubbleOffset(game, sub, 100, 40);
    loseAir(game, sub.parent, sub);
}

function rotateSub(game, sub, amount) {
    sub.angle += amount;
    updateFloodRotation(sub);
    if(game.atsurface == false) {
        game.speed += game.streng * 0.5;
        game.speedY -= 0.025;
    }
}

function idleFlipper(game, sub, name) {
    const flipper = sub.child(name);
    flipper.gotoAndStop("still");
    if(game.steerDirection == "down") {
        flipper.child("flipper").gotoAndStop("fromDown");
    }
}

function loseAir(game, world, sub) {
    if(game.tinyBubbleCount > 0) {
        game.tinyBubbleCount--;
        return;
    }

    const bubble = spawnTinyBubble(game, world, "tinyBubble");
    bubble.vars.air = 1;
    const push = game.compressed ? 20 : 5;
    const odd = game.tinyBubbleN % 2 != 0;
    if(game.steerDirection === "up") {
        setBubbleOffset(game, sub, odd ? -100 : 100, odd ? -40 : 40);
    }

    const pick = AIR_PUSH[game.steerDirection];
    if(pick != null) {
        const [speedX, speedY, emitters] = pick(push, odd);
        bubble.vars.speedX = speedX;
        bubble.vars.speedY = speedY;
        setEmitters(sub, emitters);
    }

    game.tinyBubbleCount = 4;
    bubble.x = sub.x + game.tinyBubbleOffsetX;
    bubble.y = sub.y + game.tinyBubbleOffsetY;
    game.flood += game.easyMode ? 0.5 : 1;
    updateFloodGraphics(game, sub);
}

export function moveSub(game, sub) {
    game.speed = Math.min(game.speed, 6);
    clampOneSpeed(game);
    game.speed *= 0.95;
    game.speedX *= 0.99;
    game.speedY *= 0.99;
    game.subgravity = game.flood * 0.0005;
    game.speedY += game.subgravity;
    game.subMotionX = Math.sin(sub.angle * SUB_TILT) * game.speed + game.speedX;
    game.subMotionY = Math.cos(sub.angle * SUB_TILT) * game.speed * -1.2 + game.speedY;
    pushOffGround(game, sub);
    boostSpeed(game);

    sub.x += game.subMotionX;
    sub.y += game.subMotionY;
    if(Math.abs(game.wallspin) > 0.1) {
        game.wallspin *= 0.6;
        sub.angle += game.wallspin;
        updateFloodRotation(sub);
    }

    const tilt = Math.abs(sub.angle);
    if(tilt > 2) {
        sub.angle *= tilt > 30 ? 0.978 : 0.98;
        updateFloodRotation(sub);
    }
}

function clampOneSpeed(game) {
    const limits = [["speedX", 6], ["speedX", -6], ["speedY", 6], ["speedY", -6]];
    const hit = limits.find(([name, limit]) => limit > 0 ? game[name] > limit : game[name] < limit);
    if(hit != null) {
        game[hit[0]] = hit[1];
    }
}

function armBottom(sub) {
    return sub.y + sub.child("arm").y + sub.child("arm.arm").y;
}

function pushOffGround(game, sub) {
    const armArm = sub.child("arm.arm");
    if(game.subMotionY > 0) {
        while(armBottom(sub) > game.seaGround + 0.1) {
            armArm.y -= 0.1;
            sub.y -= 0.1;
            game.speedY -= 0.02;
            game.subMotionY -= 0.02;
            turnJawGears(sub);
        }

        return;
    }

    if(armBottom(sub) > game.seaGround) {
        armArm.y += game.armY * 0.1;
        sub.y -= game.armY * 0.1;
        game.subMotionY = game.armY * -1;
        game.speedY = game.armY * -1;
        game.armY *= 0.9;
        turnJawGears(sub);
    }
}

function turnJawGears(sub) {
    sub.child("jaw.gear1").angle -= 2;
    sub.child("jaw.gear2").angle += 2;
}

function boostSpeed(game) {
    if(game.compressed) {
        game.speedBoost = 4;
    }

    if(!game.compressed && game.speedBoost > 1.5) {
        game.speedBoost = Math.max(game.speedBoost * 0.9, 1.5);
    }

    game.subMotionX *= game.speedBoost;
    game.subMotionY *= game.speedBoost;
}
