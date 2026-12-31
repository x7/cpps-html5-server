import Phaser from "phaser";
import { DOWN, LEFT, RIGHT, SPACE, UP } from "../keys.js";
import { isKeyDown } from "../movie/movieGameHelper.js";
import { hitTestPoint, random } from "../movie/moviePlayer.js";
import { STAMPS, SUB_TILT, addSFX, clawPoint, getDistance, letGo, spawnTinyBubble, stopSFX, updateFloodGraphics } from "./aquagrabberHelper.js";
import { LEVELS } from "./aquagrabberLevels.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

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

    const state = getPilotState(game.flood);
    if(game.playerState != state) {
        sub.child("cabin.pilot")?.gotoAndStop(state);
        game.playerState = state;
    }
}

function getPilotState(flood) {
    if(flood >= 90) {
        return "evacuate";
    }

    if(flood >= 60) {
        return "freakin";
    }

    return flood >= 40 ? "concerned" : "calm";
}

function startEvacuate(game, world, sub) {
    if(game.evacuate != false) {
        return;
    }

    game.evacuate = true;
    game.subAlive = false;
    setEmitters(sub, "none");
    letGo(game, world);
    game.armY = 0;
    sub.child("arm.arm")?.setY(-60.1);
    game.disableExit = true;
}

export function steer(scene, game, sub) {
    if(isKeyDown(scene, UP)) {
        thrust(game, sub, "up", 100, 40);
        return;
    }

    if(isKeyDown(scene, DOWN)) {
        thrust(game, sub, "down", 70, 16);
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
        setEmitters(sub, "none");
    }
}

function thrust(game, sub, direction, reach, angle) {
    if(game.flood >= 100) {
        return;
    }

    const paddle = "paddle" + direction.toUpperCase();
    sub.child("flipperL").gotoAndStop(paddle);
    sub.child("flipperR").gotoAndStop(paddle);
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
    const odd = game.tinyBubbleN % 2 != 0;
    if(game.steerDirection === "up") {
        setBubbleOffset(game, sub, odd ? -100 : 100, odd ? -40 : 40);
    }

    pushBubble(game, bubble.vars, odd);
    setEmitters(sub, game.steerDirection);
    game.tinyBubbleCount = 4;
    bubble.x = sub.x + game.tinyBubbleOffsetX;
    bubble.y = sub.y + game.tinyBubbleOffsetY;
    game.flood += game.easyMode ? 0.5 : 1;
    updateFloodGraphics(game, sub);
}

function pushBubble(game, bubble, odd) {
    let side = odd ? -1 : 1;
    if(game.steerDirection === "left") {
        side = 1;
    }

    if(game.steerDirection === "right") {
        side = -1;
    }

    const isDown = game.steerDirection === "down";
    const push = game.compressed ? 20 : 5;
    bubble.speedX = side * (random(10) + (isDown ? 0 : push));
    bubble.speedY = (isDown ? -1 : 1) * (push + random(10));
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
    if(game.speedX > 6) {
        game.speedX = 6;
        return;
    }

    if(game.speedX < -6) {
        game.speedX = -6;
        return;
    }

    if(game.speedY > 6) {
        game.speedY = 6;
        return;
    }

    if(game.speedY < -6) {
        game.speedY = -6;
    }
}

function armBottom(sub) {
    return sub.y + sub.child("arm").y + sub.child("arm.arm").y;
}

function pushOffGround(game, sub) {
    const armArm = sub.child("arm.arm");
    if(armArm == null) {
        return;
    }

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
    if(sub.child("jaw.gear1") == null) {
        return;
    }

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

function emitterShows(direction, name) {
    if(direction == "up") {
        return name == "emitR_up" || name == "emitL_up";
    }

    if(direction == "down") {
        return name == "emitR_down" || name == "emitL_down";
    }

    if(direction == "left") {
        return name == "emitR_up";
    }

    return direction == "right" && name == "emitL_up";
}

function setEmitters(sub, direction) {
    const emitters = sub.children.filter(({ name }) => name?.startsWith("emit"));
    for(const emitter of emitters) {
        if(emitterShows(direction, emitter.name)) {
            emitter.gotoAndStop("show");
            continue;
        }

        emitter.vars.bubbleEffect = false;
    }
}

export function useClaw(scene, root, game, world, sub) {
    const space = isKeyDown(scene, SPACE);
    const armArm = sub.child("arm.arm");
    if(space && game.mouthOpen == false && game.pickupSmall == false) {
        sub.child("jaw").gotoAndStop("open");
        game.mouthOpen = true;
    }

    if(game.mouthOpen) {
        moveArm(scene, root, game, world, sub, armArm, space);
    }

    const tooFar = armArm.y > game.armYLimit;
    if(tooFar) {
        stopSFX(scene, "sndArmExtend");
        armArm.y = game.armYLimit;
    }

    if(!tooFar && game.mouthOpen) {
        sub.child("jaw.gear1").angle += game.armY * 2;
        sub.child("jaw.gear2").angle -= game.armY * 2;
    }

    sub.child("gears.gearsLeft").gotoAndStop(game.steerDirection);
    sub.child("gears.gearsRight").gotoAndStop(game.steerDirection);
}

function moveArm(scene, root, game, world, sub, armArm, space) {
    if(space) {
        extendArm(scene, game, world, sub, armArm);
    }

    if(!space) {
        retractArm(scene, root, game, world, sub, armArm);
    }

    game.armY *= 0.9;
    armArm.y += game.armY;
    const state = getArmState(armArm.y);
    if(game.armState != state) {
        armArm.gotoAndStop(state);
        game.armState = state;
    }

    if(armArm.y < game.armGround) {
        closeArm(scene, game, world, sub, armArm, space);
    }
}

function getArmState(y) {
    if(y > 10) {
        return "long";
    }

    if(y > -25) {
        return "medium";
    }

    return y > -60 ? "short" : "hide";
}

function extendArm(scene, game, world, sub, armArm) {
    if(armArm.y < game.armYLimit && game.pickupSmall == false) {
        game.armY++;
        stopSFX(scene, "sndArmRetract");
        if(game.soundAllowed) {
            addSFX(scene, "sndArmExtend", 99, 20);
        }
    }

    if(game.pickupSmall == false) {
        armArm.child("claw")?.gotoAndStop("open");
        game.clawOpen = true;
    }

    if(game.pickup) {
        letGo(game, world);
        armArm.y -= 20;
        game.armY -= 10;

        return;
    }

    if(game.pickupSmall) {
        game.armY -= 2;
        letGo(game, world);
    }
}

function retractArm(scene, root, game, world, sub, armArm) {
    if(game.pickup == false && game.clawOpen) {
        armArm.child("claw")?.gotoAndStop("closed");
        game.clawOpen = false;
        for(let i = 1; i <= game.shipparts; i++) {
            grabPart(root, game, world, sub, i);
        }
    }

    if(game.pickup == false) {
        game.armY -= 2;
        if(game.soundAllowed) {
            addSFX(scene, "sndArmRetract", 99, 20);
        }
    }

    stopSFX(scene, "sndArmExtend");
}

function grabPart(root, game, world, sub, index) {
    const part = world.child("shippart" + index);
    game.shippart_n = part;
    if(part == null || part.vars.collected !== false) {
        return;
    }

    if(getDistance(sub.x, sub.y, part.x, part.y) >= 300 || game.pickupSmall != false || game.pickup != false) {
        return;
    }

    const claw = clawPoint(sub);
    if(!hitTestPoint(part.child("hitBox"), world.x + claw.x, world.y + claw.y + 50)) {
        return;
    }

    if(part.vars.lockedCam == true) {
        part.vars.lockedCam = false;
        game.cameraLocked = false;
    }

    game.pickup = true;
    part.vars.pickup = true;
    part.vars.pauseMode = false;
    part.child("art")?.gotoAndStop("wobble");

    const popup = root.attach("ItemFoundpopup", "popuptxt", 3003);
    popup.x = 7;
    popup.y = 434;
    popup.vars.displaytxt = part.vars.displaytxt;
    const field = popup.child("popup.displaytxt");
    if(field != null) {
        field.text = part.vars.displaytxt;
    }

    game.armY = 0;
    game.partN = index;
    part.vars.offsetX = part.x - claw.x;
    part.vars.offsetY = part.y - claw.y;
}

function closeArm(scene, game, world, sub, armArm, space) {
    stopSFX(scene, "sndArmRetract");
    stopSFX(scene, "sndArmExtend");
    if(!game.pickupSmall) {
        addSFX(scene, "sndTrapDoor", 1, 50);
    }

    if(game.pickupSmall) {
        bankSmallItem(scene, game, world);
    }

    armArm.y = game.armGround;
    game.armY = 0;
    sub.child("jaw").gotoAndStop("close");
    game.mouthOpen = false;
    game.pickup = false;
    if(space) {
        sub.child("jaw").gotoAndStop("still");
    }
}

function bankSmallItem(scene, game, world) {
    const art = world.child("smallItem.art");
    addSFX(scene, "sndCowbell", 1, 80);
    const coins = art?.vars.appraise ?? 0;
    game.coins += coins;
    trackEarned("smallItem", coins);
    game.pickupSmall = false;
    art?.gotoAndStop("collected");
    if(art?.vars.secret == true) {
        game.completeC2 = true;
        game.detectAchievement(LEVELS[game.levelNum].stamps.treasure);

        return;
    }

    if(art?.vars.whitepearl == true) {
        game.whitepearlsfound++;
        if(game.whitepearlsfound == 4) {
            game.detectAchievement(STAMPS.pearlCapture);
        }
    }
}

export function carryPart(game, world, sub) {
    if(!game.pickup) {
        game.gravity = 0;
        return;
    }

    const part = world.child("shippart" + game.partN);
    const armArm = sub.child("arm.arm");
    game.gravity = part.vars.gravity;
    const reach = armArm.scaleY * 100 + (armArm.y - game.armGround) - sub.child("arm").y + part.vars.offsetY;
    const angle = Phaser.Math.DegToRad(sub.angle + 90);
    part.x = reach * Math.cos(angle) + sub.x;
    part.y = reach * Math.sin(angle) + sub.y;
    part.angle = sub.angle;
}
