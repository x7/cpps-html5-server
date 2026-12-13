import { addSFX, stopSFX } from "./aquagrabberHelper.js";
import { HALF_SCREEN_X, HALF_SCREEN_Y, hazardHit, hazardTileHitsSub, setupMaps, tileMap, updateMaps } from "./aquagrabberMap.js";
import { attachMovie, gotoAndStop, hitTest, hitTestPoint, random, removeMovieClip, stop } from "./aquagrabberMovie.js";
import { pinkPuffleTick, setupPuffle, startCrumbs } from "./aquagrabberPuffle.js";
import { DEG, HALF_DEG, clawPoint, distance, letGo, int, kid, rnd, spawnTinyBubble, tileLink } from "./aquagrabberWorld.js";

const KEY_SPACE = 32;
const KEY_LEFT = 37;
const KEY_UP = 38;
const KEY_RIGHT = 39;
const KEY_DOWN = 40;
const EMITTERS = ["emitR_up", "emitL_up", "emitR_down", "emitL_down"];

const PILOT_STATES = [
    [90, "evacuate"],
    [60, "freakin"],
    [40, "concerned"],
    [0, "calm"]
];

const ARM_STATES = [
    [10, "long"],
    [-25, "medium"],
    [-60, "short"],
    [-Infinity, "hide"]
];

// how a stuck ship part gets nudged out of the rocks: [offset, step, tries]
const LIFT_RULES = [
    (height) => [height - 10, height, 4],
    () => [20, 10, 3],
    () => [11, 1, 2],
    () => [10, 0.1, 1]
];

function isDown(scene, code) {
    return scene.keys[code]?.isDown === true;
}

function parts(clip) {
    const g = clip.vars;
    const mc = kid(clip, "mc");
    const sub = kid(mc, "sub");

    return { g, mc, sub };
}

export function updateFloodGraphics(g, sub) {
    const frame = rnd(g.flood);
    gotoAndStop(kid(sub, "cabin.water"), frame);
    gotoAndStop(kid(sub, "cabin.water2"), frame);
}

function updateFloodRotation(sub) {
    const water = kid(sub, "cabin.water");
    if(water == null) {
        return;
    }

    water._rotation = sub._rotation * -1;
    kid(sub, "cabin.water2")._rotation = water._rotation;
}

function setEmitters(sub, shown) {
    for(const name of EMITTERS) {
        const emitter = kid(sub, name);
        if(shown.includes(name)) {
            gotoAndStop(emitter, "show");
            continue;
        }

        if(emitter != null) {
            emitter.vars.bubbleEffect = false;
        }
    }
}

export function showHud(root) {
    const hud = kid(root, "hudbar");
    gotoAndStop(hud, "show");
    const art = kid(hud, "art");
    if(art != null) {
        art.vars.wait = 120;
    }
}

// start of the game frame

export function startGameplay(scene, root) {
    stop(root);
    const g = root.vars;
    const mc = kid(root, "mc");
    g.easyMode = true;

    const sub = attachMovie(mc, "sub", "sub", 4);
    sub._x = g.playerx;
    sub._y = g.playery;
    mc._x = 380 - sub._x;
    mc._y = 240 - sub._y;

    Object.assign(g, {
        currentX2: undefined,
        currentY2: undefined,
        lastx: 0,
        lasty: 0,
        refreshTiles: true,
        depthLocked: false,
        disableExit: false,
        mainTreasureFound: false,
        pickupSmall: false,
        speedBoost: 1.5,
        subAlive: true,
        treasure: 0,
        evacuate: false,
        bubbleN: 0,
        tinyBubbleN: 0,
        tinyBubbleCount: 4,
        flood: 1,
        streng: 0.2,
        speed: 0,
        speedX: 0,
        speedY: 0,
        subMotionX: 0,
        subMotionY: 0,
        armGround: kid(sub, "arm.arm")._y,
        clawOpen: false,
        armY: 0,
        mouthOpen: false,
        pickup: false,
        subgravity: 0,
        gravity: 0,
        steerDirection: "none",
        wallspin: 0,
        atsurface: false,
        soundAllowed: true,
        thread: 0,
        cameraLocked: false,
        mcMotionX: 0,
        mcMotionY: 0,
        playerInvincible: false
    });
    g.armYLimit = g.armGround + 100;

    if(g.hasPuffle) {
        startCrumbs(g);
        g.detectAchievement(73);
    }

    const mode = g[`l${g.levelNum}challengeMode`];
    g.compressed = mode == 5;
    if(mode == 4) {
        const alarm = attachMovie(root, "alarm", "alarmClock", 201);
        alarm._x = 760;
        alarm._y = 480;
    }

    setupMaps(g, mc);
    updateMaps(g, mc, sub._x - HALF_SCREEN_X, sub._y - HALF_SCREEN_Y);
    changeDepth(root, g, mc);
    if(g.hasPuffle) {
        setupPuffle(g, mc);
    }

    root.onEnterFrame = () => engineTick(scene, root);
}

function changeDepth(root, g, mc) {
    const top = mc._y >= -160 ? 0 : mc._y;
    const frame = int(Math.abs(top / 480) * g.depthFactor) + 1;
    const bg = kid(root, "bg_mc");
    if(bg != null && bg.frame != frame) {
        gotoAndStop(bg, frame);
    }
}

// every frame of the game

function engineTick(scene, root) {
    const { g, mc, sub } = parts(root);
    if(sub == null) {
        return;
    }

    const thread = g.thread;
    g.atsurface = false;
    if(needsRefresh(g, mc)) {
        g.refreshTiles = true;
    }

    updateMaps(g, mc, sub._x - HALF_SCREEN_X, sub._y - HALF_SCREEN_Y);
    g.refreshTiles = false;
    if(thread == 3 || thread == 0) {
        slowUpdate(root, g, mc);
    }

    checkTile(scene, g, mc, sub);
    if(thread > 0 && hazardTileHitsSub(mc, sub)) {
        subDetectBig(scene, g, mc, sub);
    }

    if(g.mouthOpen) {
        clawDetectBig(g, mc, sub);
    }

    keepInMap(g, sub, thread);
    updatePilot(g, mc, sub);
    if(g.subAlive) {
        steer(scene, g, sub);
        useClaw(scene, root, g, mc, sub);
    }

    moveSub(g, sub);
    carryPart(g, mc, sub);
    if(g.evacuate) {
        evacuateSub(scene, root, g, mc, sub);
    }

    updateShipParts(scene, root, g, mc, sub);
    if(g.hasPuffle) {
        pinkPuffleTick(g, mc, sub);
    }

    countCoins(root, g);
    g.thread++;
    if(g.thread > 5) {
        g.thread = 1;
    }

    tickAlarm(root, g);
    updateHelperArrow(g, mc, sub);
}

function needsRefresh(g, mc) {
    if(Math.abs(mc._x - g.lastx) > 2) {
        g.lastx = mc._x;
        return true;
    }

    if(Math.abs(mc._y - g.lasty) > 2) {
        g.lasty = mc._y;
        return true;
    }

    return false;
}

function slowUpdate(root, g, mc) {
    if(g.depthLocked == false) {
        changeDepth(root, g, mc);
    }

    const mouseY = root.movie.mouse.y;
    if(mouseY >= 50) {
        return;
    }

    g.lastMouseY = g.currentMouseY;
    g.currentMouseY = mouseY;
    if(g.currentMouseY != g.lastMouseY) {
        showHud(root);
    }
}

function keepInMap(g, sub, thread) {
    if(thread == 1 && sub._x < 50) {
        sub._x = 50;
        g.speedX = Math.abs(g.speedX);
    }

    if(thread == 2 && sub._x > g.mapx2 - 50) {
        sub._x = g.mapx2 - 50;
        g.speedX = Math.abs(g.speedX) * -1;
    }

    if(thread == 3 && sub._y > g.mapy2 - 50) {
        sub._y = g.mapy2 - 50;
        g.speedY = Math.abs(g.speedY) * -1;
    }

    if(sub._y < 0) {
        sub._y = 0;
        g.speedY = Math.min(Math.abs(g.speedY) * 10, 30);
    }
}

function updatePilot(g, mc, sub) {
    if(g.flood >= 100) {
        startEvacuate(g, mc, sub);
        return;
    }

    const [, state] = PILOT_STATES.find(([limit]) => g.flood >= limit) ?? PILOT_STATES[PILOT_STATES.length - 1];
    if(g.playerState != state) {
        gotoAndStop(kid(sub, "cabin.pilot"), state);
        g.playerState = state;
    }
}

function startEvacuate(g, mc, sub) {
    if(g.evacuate != false) {
        return;
    }

    g.evacuate = true;
    g.subAlive = false;
    setEmitters(sub, []);
    letGo(g, mc);
    g.armY = 0;
    kid(sub, "arm.arm")._y = -60.1;
    g.disableExit = true;
}

// steering

function steer(scene, g, sub) {
    if(isDown(scene, KEY_UP)) {
        thrust(g, sub, "UP", "up", 100, 40);
        return;
    }

    if(isDown(scene, KEY_DOWN)) {
        thrust(g, sub, "DOWN", "down", 70, 16);
        return;
    }

    const right = isDown(scene, KEY_RIGHT);
    const left = isDown(scene, KEY_LEFT);
    if(right) {
        turnRight(g, sub, left);
    }

    if(!right) {
        idleFlipper(g, sub, "flipperL");
        gotoAndStop(kid(sub, "cabin.pilot.penguin"), "still");
    }

    if(left) {
        turnLeft(g, sub, right);
        return;
    }

    idleFlipper(g, sub, "flipperR");
    if(!right && g.steerDirection != "none") {
        g.steerDirection = "none";
        setEmitters(sub, []);
    }
}

function thrust(g, sub, paddle, direction, reach, angle) {
    if(g.flood >= 100) {
        return;
    }

    gotoAndStop(kid(sub, "flipperL"), "paddle" + paddle);
    gotoAndStop(kid(sub, "flipperR"), "paddle" + paddle);
    gotoAndStop(kid(sub, "cabin.pilot.penguin"), direction);
    g.steerDirection = direction;
    if(direction === "up" && g.atsurface == false) {
        g.speed += g.streng - g.gravity;
        g.speedY -= 0.05 - g.gravity;
    }

    if(direction === "down") {
        g.speed -= g.streng * 0.5;
        g.speedY += 0.05;
    }

    setBubbleOffset(g, sub, g.tinyBubbleN % 2 == 0 ? -reach : reach, g.tinyBubbleN % 2 == 0 ? -angle : angle);
    loseAir(g, sub.parent, sub);
}

function setBubbleOffset(g, sub, reach, angle) {
    const turn = (sub._rotation + angle) * HALF_DEG;
    g.tinyBubbleOffsetX = reach * Math.cos(turn);
    g.tinyBubbleOffsetY = reach * Math.sin(turn);
}

function turnRight(g, sub, left) {
    if(g.flood >= 100) {
        return;
    }

    rotateSub(g, sub, g.speed * 0.5);
    g.speedX += 0.2;
    gotoAndStop(kid(sub, "flipperL"), "paddleUP");
    const penguin = kid(sub, "cabin.pilot.penguin");
    gotoAndStop(penguin, "left");
    penguin._xscale = -100;
    g.steerDirection = left ? "up" : "right";
    if(!left) {
        setBubbleOffset(g, sub, -100, -40);
    }

    loseAir(g, sub.parent, sub);
}

function turnLeft(g, sub, right) {
    if(g.flood >= 100) {
        return;
    }

    rotateSub(g, sub, g.speed * -0.5);
    g.speedX -= 0.2;
    gotoAndStop(kid(sub, "flipperR"), "paddleUP");
    const penguin = kid(sub, "cabin.pilot.penguin");
    gotoAndStop(penguin, right ? "up" : "left");
    g.steerDirection = right ? "up" : "left";
    if(!right) {
        penguin._xscale = 100;
    }

    setBubbleOffset(g, sub, 100, 40);
    loseAir(g, sub.parent, sub);
}

function rotateSub(g, sub, amount) {
    sub._rotation += amount;
    updateFloodRotation(sub);
    if(g.atsurface == false) {
        g.speed += g.streng * 0.5;
        g.speedY -= 0.025;
    }
}

function idleFlipper(g, sub, name) {
    const flipper = kid(sub, name);
    gotoAndStop(flipper, "still");
    if(g.steerDirection == "down") {
        gotoAndStop(kid(flipper, "flipper"), "fromDown");
    }
}

// air

const AIR_PUSH = {
    left: (push, odd) => [push + random(10), push + random(10), ["emitR_up"]],
    right: (push, odd) => [-push - random(10), push + random(10), ["emitL_up"]],
    up: (push, odd) => [odd ? -push - random(10) : push + random(10), push + random(10), ["emitR_up", "emitL_up"]],
    down: (push, odd) => [odd ? -random(10) : random(10), -push - random(10), ["emitR_down", "emitL_down"]]
};

function loseAir(g, mc, sub) {
    if(g.tinyBubbleCount > 0) {
        g.tinyBubbleCount--;
        return;
    }

    const bubble = spawnTinyBubble(g, mc, "tinyBubble");
    bubble.vars.air = 1;
    const push = g.compressed ? 20 : 5;
    const odd = g.tinyBubbleN % 2 != 0;
    if(g.steerDirection === "up") {
        setBubbleOffset(g, sub, odd ? -100 : 100, odd ? -40 : 40);
    }

    const pick = AIR_PUSH[g.steerDirection];
    if(pick != null) {
        const [speedX, speedY, emitters] = pick(push, odd);
        bubble.vars.speedX = speedX;
        bubble.vars.speedY = speedY;
        setEmitters(sub, emitters);
    }

    g.tinyBubbleCount = 4;
    bubble._x = sub._x + g.tinyBubbleOffsetX;
    bubble._y = sub._y + g.tinyBubbleOffsetY;
    g.flood += g.easyMode ? 0.5 : 1;
    updateFloodGraphics(g, sub);
}

// claw

function useClaw(scene, root, g, mc, sub) {
    const space = isDown(scene, KEY_SPACE);
    const armArm = kid(sub, "arm.arm");
    if(space && g.mouthOpen == false && g.pickupSmall == false) {
        gotoAndStop(kid(sub, "jaw"), "open");
        g.mouthOpen = true;
    }

    if(g.mouthOpen) {
        moveArm(scene, root, g, mc, sub, armArm, space);
    }

    const tooFar = armArm._y > g.armYLimit;
    if(tooFar) {
        stopSFX(scene, "sndArmExtend");
        armArm._y = g.armYLimit;
    }

    if(!tooFar && g.mouthOpen) {
        kid(sub, "jaw.gear1")._rotation += g.armY * 2;
        kid(sub, "jaw.gear2")._rotation -= g.armY * 2;
    }

    gotoAndStop(kid(sub, "gears.gearsLeft"), g.steerDirection);
    gotoAndStop(kid(sub, "gears.gearsRight"), g.steerDirection);
}

function moveArm(scene, root, g, mc, sub, armArm, space) {
    if(space) {
        extendArm(scene, g, mc, sub, armArm);
    }

    if(!space) {
        retractArm(scene, root, g, mc, sub, armArm);
    }

    g.armY *= 0.9;
    armArm._y += g.armY;
    const [, state] = ARM_STATES.find(([limit]) => armArm._y > limit) ?? ARM_STATES[ARM_STATES.length - 1];
    if(g.armState != state) {
        gotoAndStop(armArm, state);
        g.armState = state;
    }

    if(armArm._y < g.armGround) {
        closeArm(scene, g, mc, sub, armArm, space);
    }
}

function extendArm(scene, g, mc, sub, armArm) {
    if(armArm._y < g.armYLimit && g.pickupSmall == false) {
        g.armY++;
        stopSFX(scene, "sndArmRetract");
        if(g.soundAllowed) {
            addSFX(scene, "sndArmExtend", 99, 20);
        }
    }

    if(g.pickupSmall == false) {
        gotoAndStop(kid(armArm, "claw"), "open");
        g.clawOpen = true;
    }

    if(g.pickup) {
        letGo(g, mc);
        armArm._y -= 20;
        g.armY -= 10;
        return;
    }

    if(g.pickupSmall) {
        g.armY -= 2;
        letGo(g, mc);
    }
}

function retractArm(scene, root, g, mc, sub, armArm) {
    if(g.pickup == false && g.clawOpen) {
        gotoAndStop(kid(armArm, "claw"), "closed");
        g.clawOpen = false;
        for(let i = 1; i <= g.shipparts; i++) {
            grabPart(root, g, mc, sub, i);
        }
    }

    if(g.pickup == false) {
        g.armY -= 2;
        if(g.soundAllowed) {
            addSFX(scene, "sndArmRetract", 99, 20);
        }
    }

    stopSFX(scene, "sndArmExtend");
}

function grabPart(root, g, mc, sub, idx) {
    const part = kid(mc, "shippart" + idx);
    g.shippart_n = part;
    if(part == null || part.vars.collected !== false) {
        return;
    }

    if(distance(sub._x, sub._y, part._x, part._y) >= 300 || g.pickupSmall != false || g.pickup != false) {
        return;
    }

    const claw = clawPoint(sub);
    if(!hitTestPoint(kid(part, "hitBox"), mc._x + claw.x, mc._y + claw.y + 50)) {
        return;
    }

    if(part.vars.lockedCam == true) {
        part.vars.lockedCam = false;
        g.cameraLocked = false;
    }

    g.pickup = true;
    part.vars.pickup = true;
    part.vars.pauseMode = false;
    gotoAndStop(kid(part, "art"), "wobble");

    const popup = attachMovie(root, "ItemFoundpopup", "popuptxt", 3003);
    popup._x = 7;
    popup._y = 434;
    popup.vars.displaytxt = part.vars.displaytxt;
    const field = kid(popup, "popup.displaytxt");
    if(field != null) {
        field.text = part.vars.displaytxt;
    }

    g.armY = 0;
    g.partN = idx;
    part.vars.offsetX = part._x - claw.x;
    part.vars.offsetY = part._y - claw.y;
}

function closeArm(scene, g, mc, sub, armArm, space) {
    stopSFX(scene, "sndArmRetract");
    stopSFX(scene, "sndArmExtend");
    if(!g.pickupSmall) {
        addSFX(scene, "sndTrapDoor", 1, 50);
    }

    if(g.pickupSmall) {
        bankSmallItem(scene, g, mc);
    }

    armArm._y = g.armGround;
    g.armY = 0;
    gotoAndStop(kid(sub, "jaw"), "close");
    g.mouthOpen = false;
    g.pickup = false;
    if(space) {
        gotoAndStop(kid(sub, "jaw"), "still");
    }
}

function bankSmallItem(scene, g, mc) {
    const art = kid(mc, "smallItem.art");
    addSFX(scene, "sndCowbell", 1, 80);
    g.coins += art?.vars.appraise ?? 0;
    g.pickupSmall = false;
    gotoAndStop(art, "collected");
    if(art?.vars.secret == true) {
        g.completeC2 = true;
        g.detectAchievement(g.levelNum == 1 ? 82 : 83);
        return;
    }

    if(art?.vars.whitepearl == true) {
        g.whitepearlsfound++;
        if(g.whitepearlsfound == 4) {
            g.detectAchievement(81);
        }
    }
}

// movement

function moveSub(g, sub) {
    g.speed = Math.min(g.speed, 6);
    clampOneSpeed(g);
    g.speed *= 0.95;
    g.speedX *= 0.99;
    g.speedY *= 0.99;
    g.subgravity = g.flood * 0.0005;
    g.speedY += g.subgravity;
    g.subMotionX = Math.sin(sub._rotation * HALF_DEG) * g.speed + g.speedX;
    g.subMotionY = Math.cos(sub._rotation * HALF_DEG) * g.speed * -1.2 + g.speedY;
    pushOffGround(g, sub);
    boostSpeed(g);

    sub._x += g.subMotionX;
    sub._y += g.subMotionY;
    if(Math.abs(g.wallspin) > 0.1) {
        g.wallspin *= 0.6;
        sub._rotation += g.wallspin;
        updateFloodRotation(sub);
    }

    const tilt = Math.abs(sub._rotation);
    if(tilt > 2) {
        sub._rotation *= tilt > 30 ? 0.978 : 0.98;
        updateFloodRotation(sub);
    }
}

// only the first limit that matches gets applied, same as the swf
function clampOneSpeed(g) {
    const limits = [["speedX", 6], ["speedX", -6], ["speedY", 6], ["speedY", -6]];
    const hit = limits.find(([name, limit]) => limit > 0 ? g[name] > limit : g[name] < limit);
    if(hit != null) {
        g[hit[0]] = hit[1];
    }
}

function armBottom(sub) {
    return sub._y + kid(sub, "arm")._y + kid(sub, "arm.arm")._y;
}

function pushOffGround(g, sub) {
    const armArm = kid(sub, "arm.arm");
    if(g.subMotionY > 0) {
        while(armBottom(sub) > g.seaGround + 0.1) {
            armArm._y -= 0.1;
            sub._y -= 0.1;
            g.speedY -= 0.02;
            g.subMotionY -= 0.02;
            turnJawGears(sub);
        }

        return;
    }

    if(armBottom(sub) > g.seaGround) {
        armArm._y += g.armY * 0.1;
        sub._y -= g.armY * 0.1;
        g.subMotionY = g.armY * -1;
        g.speedY = g.armY * -1;
        g.armY *= 0.9;
        turnJawGears(sub);
    }
}

function turnJawGears(sub) {
    kid(sub, "jaw.gear1")._rotation -= 2;
    kid(sub, "jaw.gear2")._rotation += 2;
}

function boostSpeed(g) {
    if(g.compressed) {
        g.speedBoost = 4;
    }

    if(!g.compressed && g.speedBoost > 1.5) {
        g.speedBoost = Math.max(g.speedBoost * 0.9, 1.5);
    }

    g.subMotionX *= g.speedBoost;
    g.subMotionY *= g.speedBoost;
}

function carryPart(g, mc, sub) {
    if(!g.pickup) {
        g.gravity = 0;
        return;
    }

    const part = kid(mc, "shippart" + g.partN);
    const armArm = kid(sub, "arm.arm");
    g.gravity = part.vars.gravity;
    const reach = armArm._yscale + (armArm._y - g.armGround) - kid(sub, "arm")._y + part.vars.offsetY;
    const angle = (sub._rotation + 90) * DEG;
    part._x = reach * Math.cos(angle) + sub._x;
    part._y = reach * Math.sin(angle) + sub._y;
    part._rotation = sub._rotation;
}

function evacuateSub(scene, root, g, mc, sub) {
    showHud(root);
    const cabin = kid(sub, "cabin");
    if(cabin.visible) {
        ejectCabin(scene, g, mc, sub, cabin);
    }

    g.speedY += 0.04;
    g.speedY *= 0.98;
}

function ejectCabin(scene, g, mc, sub, cabin) {
    const pod = attachMovie(mc, "sub_cabin_evacuate", "cabin", 3002);
    pod._x = sub._x + cabin._x;
    pod._y = sub._y + cabin._y;
    pod.vars.speedX = g.speedX;
    pod.vars.speedY = g.speedY;
    gotoAndStop(sub, "flooded");
    cabin.visible = false;
    g.steerDirection = "none";
    stopSFX(scene, "sndArmRetract");
    stopSFX(scene, "sndArmExtend");
    addSFX(scene, "sndEjectPodAction", 1, 100);
    addSFX(scene, "sndEjectPodAfter", 1, 100, 1500);
    g.pickup = false;
}

// ship parts

function updateShipParts(scene, root, g, mc, sub) {
    // the swf keeps the centre hit around between parts, so this does too
    const carry = { center: undefined };
    for(let i = 1; i <= g.shipparts; i++) {
        const part = kid(mc, "shippart" + i);
        if(part != null) {
            updateShipPart(scene, root, g, mc, sub, part, carry);
        }
    }
}

function updateShipPart(scene, root, g, mc, sub, part, carry) {
    const v = part.vars;
    v.inSafe = false;
    showPartIfNear(mc, part);
    if(v.pauseMode == false && v.collected == false) {
        moveLoosePart(scene, root, g, mc, sub, part, carry);
        return;
    }

    if(v.pickup == false && v.collected == false && v.pauseMode == true && v.popped == false) {
        settlePart(mc, sub, part);
    }
}

function showPartIfNear(mc, part) {
    const v = part.vars;
    const shown = part._x + mc._x < 900 && part._x + mc._x > -140 && part._y + mc._y < 620 && part._y + mc._y > -140;
    if(!shown && v.hidden != true) {
        v.hidden = true;
        gotoAndStop(kid(part, "art"), "hide");
    }

    if(shown && v.hidden == true && v.collected == false) {
        v.hidden = false;
        gotoAndStop(kid(part, "art"), "still");
    }
}

function moveLoosePart(scene, root, g, mc, sub, part, carry) {
    const v = part.vars;
    const halfWidth = part._width * 0.5;
    const halfHeight = part._height * 0.5;
    const left = hazardHit(mc, mc._x + part._x - halfWidth, mc._y + part._y - halfHeight);
    const right = hazardHit(mc, mc._x + part._x + halfWidth, mc._y + part._y - halfHeight);
    const col = int(part._x / g.tileSize);
    const row = int(part._y / g.tileSize);
    const link = tileLink(tileMap(mc), row, col);
    carry.center = partCenter(g, mc, sub, part, link, carry.center);
    v.collision = left || right || carry.center == true;
    if(v.pickup == false) {
        driftPart(scene, root, g, mc, part, { left, right, center: carry.center, row, col, link });
        return;
    }

    heldPart(g, mc, part, left, right);
}

function partCenter(g, mc, sub, part, link, last) {
    const v = part.vars;
    if(hazardHit(mc, mc._x + part._x, mc._y + part._y)) {
        return true;
    }

    if(link > 1399 && link < 1700) {
        v.motionX *= -1;
        v.inSafe = true;

        return last;
    }

    if(v.pickup == true && kid(sub, "arm.arm")._y > g.armYLimit) {
        g.speedY += v.gravity;
    }

    if(v.pickup == true && kid(sub, "arm.arm")._y <= g.armYLimit) {
        g.armY += v.gravity * 10;
    }

    return false;
}

function driftPart(scene, root, g, mc, part, hits) {
    const v = part.vars;
    lockCameraOnNet(g, part);
    if(hits.link > 1099 && hits.link < 1200 && v.collected == false) {
        checkNet(root, g, mc, part, hits);
    }

    const free = v.pauseMode == false && v.collected == false;
    if(hits.center === false && v.inSafe != true && free) {
        v.motionY += 0.6;
        part._rotation *= 0.98;
    }

    if(hits.center === true) {
        landPart(v);
    }

    if(hits.left && free) {
        v.motionX = Math.abs(v.motionX);
    }

    if(!hits.left && hits.right && free) {
        v.motionX = Math.abs(v.motionX) * -1;
    }

    v.motionY *= 0.9;
    part._y += v.motionY;
    v.motionX *= 0.98;
    part._x += v.motionX;
}

function landPart(v) {
    v.motionX *= 0.5;
    if(v.motionY > 1) {
        v.motionY *= v.gravity * -10 - 0.5;
        return;
    }

    v.pauseMode = true;
    v.popped = false;
    v.motionY = 0;
    v.motionX = 0;
    v.currentMX = undefined;
}

function lockCameraOnNet(g, part) {
    const v = part.vars;
    const near = distance(g.netX, g.netY, part._x, part._y) < 500 && v.collected == false;
    if(near && v.lockedCam != true) {
        g.cameraLocked = true;
        g.mcXtarget = (part._x - 380) * -1;
        g.mcYtarget = (part._y - 240) * -1;
        v.lockedCam = true;
    }

    if(!near && v.lockedCam == true) {
        v.lockedCam = false;
        g.cameraLocked = false;
    }
}

function checkNet(root, g, mc, part, hits) {
    const net = kid(mc, `tiles_mc.t_${hits.row}_${hits.col}.art`);
    if(!hitTestPoint(net, mc._x + part._x, mc._y + part._y)) {
        return;
    }

    if(part === kid(mc, "shippart7")) {
        g.sendStamp(79);
    }

    if(part.vars.lockedCam == true) {
        part.vars.lockedCam = false;
        g.cameraLocked = false;
    }

    part.vars.hitNet(part);
    if(g.treasure >= g.shippartsNeeded) {
        const popup = attachMovie(root, "allpartsfound", "popuptxt2", 3004);
        g.disableExit = true;
        g.soundAllowed = false;
        popup._x = 380;
        popup._y = 167;
    }
}

function heldPart(g, mc, part, left, right) {
    const v = part.vars;
    v.motionY = 0;
    v.lastMX = v.currentMX;
    v.currentMX = part._x;
    v.motionX = g.speedX;
    if(v.lastMX !== undefined && v.currentMX !== undefined) {
        v.motionX = v.currentMX - v.lastMX;
    }

    if(Math.abs(v.motionX) > 10) {
        v.motionX = g.speedX;
    }

    if(left && v.motionX < -2) {
        bounceHeld(g, mc, v, -8, 1);
        return;
    }

    if(!left && right && v.motionX > 2) {
        bounceHeld(g, mc, v, 8, -1);
    }
}

function bounceHeld(g, mc, v, spin, sign) {
    g.wallspin += spin;
    v.motionX = Math.abs(v.motionX) * sign;
    if(g.pickup) {
        letGo(g, mc);
        g.armY -= 10;
    }
}

function settlePart(mc, sub, part) {
    if(distance(sub._x, sub._y, part._x, part._y) > 500) {
        return;
    }

    const height = part._height;
    for(const rule of LIFT_RULES) {
        const [offset, step, tries] = rule(height);
        if(liftPart(mc, part, offset, step, tries)) {
            return;
        }
    }

    part.vars.popped = true;
}

function liftPart(mc, part, offset, step, tries) {
    let lifted = false;
    for(let i = 0; i < tries; i++) {
        if(!hazardHit(mc, mc._x + part._x, mc._y + part._y - offset)) {
            return lifted;
        }

        part._y -= step;
        lifted = true;
    }

    return lifted;
}

// hud bits

function countCoins(root, g) {
    if(g.coincount >= g.coins) {
        return;
    }

    const gap = g.coins - g.coincount;
    const steps = [[200, 25], [100, 15], [50, 5]];
    const step = steps.find(([limit]) => gap > limit);
    g.coincount += step == null ? 1 : step[1];
    showHud(root);
}

function tickAlarm(root, g) {
    if(g.completeC4 <= 0) {
        return;
    }

    g.completeC4--;
    if(g[`l${g.levelNum}challengeMode`] == 4) {
        gotoAndStop(kid(root, "alarmClock.art"), rnd(100 * (g.completeC4 / g.timeLimit)));
    }
}

function bubbleDistance(bubble, sub) {
    if(bubble == null || bubble.removed) {
        return NaN;
    }

    return distance(bubble._x, bubble._y, sub._x, sub._y);
}

function nearestBubble(g, sub) {
    let best = bubbleDistance(g.foundBubble1, sub);
    g.foundBubble = g.foundBubble1;
    for(const name of ["foundBubble2", "foundBubble3"]) {
        const dist = bubbleDistance(g[name], sub);
        if(best > dist) {
            best = dist;
            g.foundBubble = g[name];
        }
    }

    return best;
}

function updateHelperArrow(g, mc, sub) {
    if(g.flood > 10 && g.helperOver == false && g.helperOn == false) {
        const best = nearestBubble(g, sub);
        if(best < 2000 || best >= 50) {
            g.helperOn = true;
            attachMovie(mc, "helperArrow", "helperArrow", 999);
        }
    }

    if(g.helperOn) {
        pointArrow(g, mc, sub);
    }
}

function pointArrow(g, mc, sub) {
    nearestBubble(g, sub);
    const bubble = g.foundBubble;
    const gone = bubble == null || bubble.removed;
    const dx = gone ? NaN : bubble._x - sub._x;
    const dy = gone ? NaN : bubble._y - sub._y;
    const roundX = rnd(dx);
    const roundY = rnd(dy);
    let dist = rnd(Math.sqrt(roundX * roundX + roundY * roundY));
    const angle = rnd(Math.atan2(dy, dx) / Math.PI * 180);
    const unitX = roundX / dist;
    const unitY = roundY / dist;
    const arrow = kid(mc, "helperArrow");
    if(!Number.isFinite(dist) || dist > 2000) {
        removeMovieClip(arrow);
        g.helperOn = false;
    }

    if(dist > 250 && dist <= 2000) {
        dist = 250;
    }

    if(dist < 50) {
        removeMovieClip(arrow);
        g.helperOn = false;
        g.helperOver = true;
    }

    if(arrow == null || arrow.removed) {
        return;
    }

    arrow._rotation = angle;
    const hint = kid(arrow, "hintText");
    if(hint != null) {
        hint._rotation = angle * -1;
    }

    arrow._x = sub._x + unitX * dist / 2;
    arrow._y = sub._y + 35 + unitY * dist / 2;
}

export function bubbleFound(g, bubble) {
    g.foundBubble3 = g.foundBubble2;
    g.foundBubble2 = g.foundBubble1;
    g.foundBubble1 = bubble;
}

// tiles under the sub

function checkTile(scene, g, mc, sub) {
    const col = int(sub._x / g.tileSize);
    const row = int(sub._y / g.tileSize);
    const map = tileMap(mc);
    const here = tileLink(map, row, col);
    const below = tileLink(map, row + 1, col);
    const tiles = kid(mc, "tiles_mc");
    const hereTile = kid(tiles, `t_${row}_${col}`);
    if(here == 1) {
        // the tile clip never exists for empty water, so this is NaN like in the swf
        g.safeX = hereTile?._x + 0.5 * g.tileSize;
        g.safeY = hereTile?._y + 0.5 * g.tileSize;
    }

    if(g.thread % 2 == 0 && here >= 2) {
        detectCollision(scene, g, sub, here, hereTile);
    }

    if(g.thread % 2 != 0 && below >= 2) {
        detectCollision(scene, g, sub, below, kid(tiles, `t_${row + 1}_${col}`));
    }

    if(here > 1 && here < 499) {
        if(g.splashPlaced == false && g.subMotionY < -2) {
            const splash = attachMovie(mc, "splash", "splash", 100);
            splash._x = sub._x;
            splash._y = sub._y + 26;
        }

        g.splashPlaced = true;
        return;
    }

    g.splashPlaced = false;
}

function detectCollision(scene, g, sub, type, tile) {
    if(tile == null || tile.vars.affectPenguin != true) {
        return;
    }

    if(!hitTest(kid(sub, "hit"), kid(tile, "art"))) {
        return;
    }

    if(type > 1999) {
        hurtPlayer(scene, g);
        return;
    }

    if(type > 1199) {
        gotoAndStop(tile, 1);
        return;
    }

    if(type > 499) {
        if(g.speedY > 0) {
            g.speedY *= 0.98;
        }

        return;
    }

    g.speedY += 0.8;
    if(g.flood > 1) {
        g.speedY -= 0.2;
        g.flood = 1;
        updateFloodGraphics(g, sub);
    }

    g.atsurface = true;
}

// rock collisions

const SUB_PROBES = {
    up: [["hit2", -30, 6], ["hit5", 0, 6], ["hit1", 30, 6]],
    upSide: [["hit3", -45, 60], ["hit4", 45, 60]],
    down: [["hit6", 0, 60], ["hit4", -45, 60], ["hit3", 45, 60]],
    downSide: [["hit2", -30, 6], ["hit1", 30, 6]]
};

function subDetectBig(scene, g, mc, sub) {
    g.hazardTileX = int(sub._x / g.tileSize2);
    g.hazardTileY = int(sub._y / g.tileSize2);
    const x = sub._x + mc._x;
    const y = sub._y + mc._y;
    for(let i = 1; i <= 8; i++) {
        g["hit" + i] = 0;
    }

    const rising = g.subMotionY < 0;
    const probes = rising ? SUB_PROBES.up.slice() : SUB_PROBES.down.slice();
    const side = rising ? SUB_PROBES.upSide : SUB_PROBES.downSide;
    probes.push(g.subMotionX < 0 ? side[0] : side[1]);
    for(const [flag, offsetX, offsetY] of probes) {
        if(hazardHit(mc, x + offsetX, y + offsetY)) {
            g[flag] = 1;
        }
    }

    g.totalHits = g.hit1 + g.hit2 + g.hit3 + g.hit4 + g.hit5 + g.hit6;
    if(g.totalHits >= 5) {
        sub._x = g.safeX;
        sub._y = g.safeY;
        g.speedX = 0;
        g.speedY = 0;
        return;
    }

    if(g.totalHits > 0 && g.playerInvincible == false) {
        hurtPlayer(scene, g);
    }
}

function clawDetectBig(g, mc, sub) {
    const part = kid(mc, "shippart" + g.partN);
    const armY = sub._y + kid(sub, "arm")._y + kid(sub, "arm.arm")._y;
    g.offsetClaw = 0;
    if(g.pickup) {
        g.offsetClaw = part._height * 0.5 - (part._height - (part._y - armY));
    }

    const claw = clawPoint(sub);
    const x = mc._x + claw.x;
    const grounded = hazardHit(mc, x, mc._y + armY + 40 + g.offsetClaw);
    if(grounded) {
        g.seaGround = armY + g.offsetClaw;
        if(g.subMotionY > 0) {
            g.speedY *= -1;
            g.speed *= -1;
        }
    }

    if(!grounded && g.seaGround !== undefined) {
        g.armY = g.speedY * -1;
        g.seaGround = undefined;
    }

    const sideX = g.subMotionX < 0 ? x - 20 : x + 20;
    if(!hazardHit(mc, sideX, mc._y + armY + 30)) {
        return;
    }

    g.wallspin += g.subMotionX < 0 ? -0.8 : 0.8;
    if(g.pickup) {
        letGo(g, mc);
    }
}

// each row: did it hit, the crash sounds check, what happens after
const HURT_RULES = [
    {
        test: (g) => g.hit2 + g.hit5 + g.hit1 > 1 || g.hit5 == 1,
        loud: (g) => g.speedY < -2,
        soft: (g) => g.speedY < 0,
        apply: (g, sub) => {
            g.speedY = Math.abs(g.speedY) + 0.5;
            sub._y++;
        }
    },
    {
        test: (g) => g.hit4 + g.hit6 + g.hit3 > 1 || g.hit6 == 1,
        loud: (g) => Math.abs(g.speedY) > 2,
        soft: (g) => Math.abs(g.speedY) > 0,
        apply: (g, sub) => {
            g.speedY = Math.abs(g.speedY) * -1 - 0.5;
            sub._y--;
        }
    },
    {
        test: (g) => g.hit1 == 1 && g.hit3 == 1,
        loud: (g) => g.speedX > 2,
        soft: (g) => g.speedX > 0,
        apply: (g) => {
            g.speedX = Math.abs(g.speedX) * -1 - 0.5;
        }
    },
    {
        test: (g) => g.hit2 == 1 && g.hit4 == 1,
        loud: (g) => g.speedX < -2,
        soft: (g) => g.speedX < 0,
        apply: (g) => {
            g.speedX = Math.abs(g.speedX) + 0.5;
        }
    },
    {
        test: (g) => g.hit1 == 1,
        loud: (g) => g.speedX > 2 || g.speedY < -2,
        soft: (g) => g.speedX > 0 || g.speedY < 0,
        apply: (g, sub) => bumpCorner(g, sub, sub._rotation < 5, 10, -1, 1)
    },
    {
        test: (g) => g.hit2 == 1,
        loud: (g) => g.speedX < -2 || g.speedY < -2,
        soft: (g) => g.speedX < 0 || g.speedY < 0,
        apply: (g, sub) => bumpCorner(g, sub, sub._rotation > -5, -10, 1, 1)
    },
    {
        test: (g) => g.hit3 == 1,
        loud: (g) => g.speedX > 2 || g.speedY > 2,
        soft: (g) => g.speedX > 0 || g.speedY > 0,
        apply: (g, sub) => bumpCorner(g, sub, sub._rotation > -5, -10, -1, -1)
    },
    {
        test: (g) => g.hit4 == 1,
        loud: (g) => g.speedX < -2 || g.speedY > 2,
        soft: (g) => g.speedX < 0 || g.speedY > 0,
        apply: (g, sub) => bumpCorner(g, sub, sub._rotation < 5, 10, 1, -1)
    }
];

function bumpCorner(g, sub, spin, wallspin, signX, signY) {
    if(spin) {
        g.wallspin = wallspin;
    }

    g.speedX = Math.abs(g.speedX) * signX + 0.5 * signX;
    g.speedY = Math.abs(g.speedY) * signY + 0.5 * signY;
}

export function hurtPlayer(scene, g) {
    const mc = kid(scene.movie.root, "mc");
    const sub = kid(mc, "sub");
    if(sub == null) {
        return;
    }

    const rule = HURT_RULES.find((entry) => entry.test(g));
    if(rule != null) {
        crashSound(scene, rule, g);
        rule.apply(g, sub);
    }

    if(g.pickup) {
        letGo(g, mc);
        g.armY -= 10;
    }

    if(g.flood >= 100) {
        return;
    }

    if(g.compressed) {
        g.flood = 100;
    }

    if(!g.compressed) {
        g.flood += g.easyMode ? 1 : 5;
    }

    updateFloodGraphics(g, sub);
    const bubble = spawnTinyBubble(g, mc, "tinyBubble");
    bubble.vars.air = 1;
    bubble.vars.speedX = random(6) - 4;
    bubble.vars.speedY = random(10) * -1;
    bubble._x = sub._x - 25 + random(51);
    bubble._y = sub._y - 4;
}

function crashSound(scene, rule, g) {
    if(rule.loud(g)) {
        addSFX(scene, "sndCrashLoud", 1, 90);
        return;
    }

    if(rule.soft(g)) {
        addSFX(scene, "sndCrashSoft", 1, 80);
    }
}
