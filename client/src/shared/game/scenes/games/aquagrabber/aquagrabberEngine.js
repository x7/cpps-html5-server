import { hitTestPoint } from "../movie/moviePlayer.js";
import { STAMPS, addSFX, getDistance, letGo, stopSFX, tileLink } from "./aquagrabberHelper.js";
import { checkTile, clawDetectBig, hazardHit, hazardTileHitsSub, setupMaps, subDetectBig, tileMap, updateMaps } from "./aquagrabberMap.js";
import { pinkPuffleTick, setupPuffle, startCrumbs } from "./aquagrabberPuffle.js";
import { carryPart, keepInMap, moveSub, steer, updatePilot, useClaw } from "./aquagrabberSub.js";

function showHud(root) {
    const hud = root.child("hudbar");
    hud.gotoAndStop("show");
    const art = hud.child("art");
    if(art != null) {
        art.vars.wait = 120;
    }
}

export function startGameplay(scene, root) {
    root.stop();
    const game = root.vars;
    const world = root.child("mc");
    game.easyMode = true;

    const sub = world.attach("sub", "sub", 4);
    sub.setX(game.playerx);
    sub?.setY(game.playery);
    world.x = 380 - sub.x;
    world.y = 240 - sub.y;

    Object.assign(game, {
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
        armGround: sub.child("arm.arm").y,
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
    game.armYLimit = game.armGround + 100;

    if(game.hasPuffle) {
        startCrumbs(game);
        game.detectAchievement(STAMPS.aquaPuffle);
    }

    const mode = game[`l${game.levelNum}challengeMode`];
    game.compressed = mode == 5;
    if(mode == 4) {
        const alarm = root.attach("alarm", "alarmClock", 201);
        alarm.x = 760;
        alarm.y = 480;
    }

    setupMaps(game, world);
    updateMaps(game, world);
    changeDepth(root, game, world);
    if(game.hasPuffle) {
        setupPuffle(game, world);
    }

    root.onEnterFrame = () => engineTick(scene, root);
}

function changeDepth(root, game, world) {
    const top = world.y >= -160 ? 0 : world.y;
    const frame = Math.trunc(Math.abs(top / 480) * game.depthFactor) + 1;
    const background = root.child("bg_mc");
    if(background != null && background.frame != frame) {
        background.gotoAndStop(frame);
    }
}

function engineTick(scene, root) {
    const { g: game, mc: world, sub } = parts(root);
    if(sub == null) {
        return;
    }

    const thread = game.thread;
    game.atsurface = false;
    if(needsRefresh(game, world)) {
        game.refreshTiles = true;
    }

    updateMaps(game, world);
    game.refreshTiles = false;
    if(thread == 3 || thread == 0) {
        slowUpdate(root, game, world);
    }

    checkTile(scene, game, world, sub);
    if(thread > 0 && hazardTileHitsSub(game, world, sub)) {
        subDetectBig(scene, game, world, sub);
    }

    if(game.mouthOpen) {
        clawDetectBig(game, world, sub);
    }

    keepInMap(game, sub, thread);
    updatePilot(game, world, sub);
    if(game.subAlive) {
        steer(scene, game, sub);
        useClaw(scene, root, game, world, sub);
    }

    moveSub(game, sub);
    carryPart(game, world, sub);
    if(game.evacuate) {
        evacuateSub(scene, root, game, world, sub);
    }

    updateShipParts(scene, root, game, world, sub);
    if(game.hasPuffle) {
        pinkPuffleTick(game, world, sub);
    }

    countCoins(root, game);
    game.thread++;
    if(game.thread > 5) {
        game.thread = 1;
    }

    tickAlarm(root, game);
    updateHelperArrow(game, world, sub);
}

function needsRefresh(game, world) {
    if(Math.abs(world.x - game.lastx) > 2) {
        game.lastx = world.x;
        return true;
    }

    if(Math.abs(world.y - game.lasty) > 2) {
        game.lasty = world.y;
        return true;
    }

    return false;
}

function slowUpdate(root, game, world) {
    if(game.depthLocked == false) {
        changeDepth(root, game, world);
    }

    const mouseY = root.movie.mouse.y;
    if(mouseY >= 50) {
        return;
    }

    game.lastMouseY = game.currentMouseY;
    game.currentMouseY = mouseY;
    if(game.currentMouseY != game.lastMouseY) {
        showHud(root);
    }
}

function tickAlarm(root, game) {
    if(game.completeC4 <= 0) {
        return;
    }

    game.completeC4--;
    if(game[`l${game.levelNum}challengeMode`] == 4) {
        root.child("alarmClock.art")?.gotoAndStop(Math.round(100 * (game.completeC4 / game.timeLimit)));
    }
}

function bubbleDistance(bubble, sub) {
    if(bubble == null || bubble.removed) {
        return NaN;
    }

    return getDistance(bubble.x, bubble.y, sub.x, sub.y);
}

function nearestBubble(game, sub) {
    let best = bubbleDistance(game.foundBubble1, sub);
    game.foundBubble = game.foundBubble1;
    for(const name of ["foundBubble2", "foundBubble3"]) {
        const distance = bubbleDistance(game[name], sub);
        if(best > distance) {
            best = distance;
            game.foundBubble = game[name];
        }
    }

    return best;
}

function updateHelperArrow(game, world, sub) {
    if(game.flood > 10 && game.helperOver == false && game.helperOn == false) {
        const best = nearestBubble(game, sub);
        if(best < 2000 || best >= 50) {
            game.helperOn = true;
            world.attach("helperArrow", "helperArrow", 999);
        }
    }

    if(game.helperOn) {
        pointArrow(game, world, sub);
    }
}

function pointArrow(game, world, sub) {
    nearestBubble(game, sub);
    const bubble = game.foundBubble;
    const gone = bubble == null || bubble.removed;
    const distanceX = gone ? NaN : bubble.x - sub.x;
    const distanceY = gone ? NaN : bubble.y - sub.y;
    const roundX = Math.round(distanceX);
    const roundY = Math.round(distanceY);
    let distance = Math.round(Math.sqrt(roundX * roundX + roundY * roundY));
    const angle = Math.round(Math.atan2(distanceY, distanceX) / Math.PI * 180);
    const unitX = roundX / distance;
    const unitY = roundY / distance;
    const arrow = world.child("helperArrow");
    if(!Number.isFinite(distance) || distance > 2000) {
        arrow?.remove();
        game.helperOn = false;
    }

    if(distance > 250 && distance <= 2000) {
        distance = 250;
    }

    if(distance < 50) {
        arrow.remove();
        game.helperOn = false;
        game.helperOver = true;
    }

    if(arrow == null || arrow.removed) {
        return;
    }

    arrow.angle = angle;
    const hint = arrow.child("hintText");
    if(hint != null) {
        hint.angle = angle * -1;
    }

    arrow.x = sub.x + unitX * distance / 2;
    arrow.y = sub.y + 35 + unitY * distance / 2;
}

export function bubbleFound(game, bubble) {
    game.foundBubble3 = game.foundBubble2;
    game.foundBubble2 = game.foundBubble1;
    game.foundBubble1 = bubble;
}

function parts(clip) {
    const game = clip.vars;
    const world = clip.child("mc");
    const sub = world?.child("sub");

    return { g: game, mc: world, sub };
}

function evacuateSub(scene, root, game, world, sub) {
    showHud(root);
    const cabin = sub?.child("cabin");
    if(cabin?.visible) {
        ejectCabin(scene, game, world, sub, cabin);
    }

    game.speedY += 0.04;
    game.speedY *= 0.98;
}

function ejectCabin(scene, game, world, sub, cabin) {
    const pod = world?.attach("sub_cabin_evacuate", "cabin", 3002);
    pod.x = sub.x + cabin.x;
    pod.y = sub.y + cabin.y;
    pod.vars.speedX = game.speedX;
    pod.vars.speedY = game.speedY;
    sub?.gotoAndStop("flooded");
    cabin.visible = false;
    game.steerDirection = "none";
    stopSFX(scene, "sndArmRetract");
    stopSFX(scene, "sndArmExtend");
    addSFX(scene, "sndEjectPodAction", 1, 100);
    addSFX(scene, "sndEjectPodAfter", 1, 100, 1500);
    game.pickup = false;
}

function updateShipParts(scene, root, game, world, sub) {
    const carry = { center: undefined };
    for(let i = 1; i <= game.shipparts; i++) {
        const part = world.child("shippart" + i);
        if(part != null) {
            updateShipPart(scene, root, game, world, sub, part, carry);
        }
    }
}

function updateShipPart(scene, root, game, world, sub, part, carry) {
    const vars = part.vars;
    vars.inSafe = false;
    showPartIfNear(world, part);
    if(vars.pauseMode == false && vars.collected == false) {
        moveLoosePart(scene, root, game, world, sub, part, carry);
        return;
    }

    if(vars.pickup == false && vars.collected == false && vars.pauseMode == true && vars.popped == false) {
        settlePart(world, sub, part);
    }
}

function showPartIfNear(world, part) {
    const vars = part.vars;
    const shown = part.x + world.x < 900 && part.x + world.x > -140 && part.y + world.y < 620 && part.y + world.y > -140;
    if(!shown && vars.hidden != true) {
        vars.hidden = true;
        part.child("art")?.gotoAndStop("hide");
    }

    if(shown && vars.hidden == true && vars.collected == false) {
        vars.hidden = false;
        part.child("art")?.gotoAndStop("still");
    }
}

function moveLoosePart(scene, root, game, world, sub, part, carry) {
    const vars = part.vars;
    const halfWidth = part.width * 0.5;
    const halfHeight = part.height * 0.5;
    const left = hazardHit(world, world.x + part.x - halfWidth, world.y + part.y - halfHeight);
    const right = hazardHit(world, world.x + part.x + halfWidth, world.y + part.y - halfHeight);
    const column = Math.trunc(part.x / game.tileSize);
    const row = Math.trunc(part.y / game.tileSize);
    const link = tileLink(tileMap(world), row, column);
    carry.center = partCenter(game, world, sub, part, link, carry.center);
    vars.collision = left || right || carry.center == true;
    if(vars.pickup == false) {
        driftPart(scene, root, game, world, part, { left, right, center: carry.center, row, col: column, link });
        return;
    }

    heldPart(game, world, part, left, right);
}

function partCenter(game, world, sub, part, link, last) {
    const vars = part.vars;
    if(hazardHit(world, world.x + part.x, world.y + part.y)) {
        return true;
    }

    if(link > 1399 && link < 1700) {
        vars.motionX *= -1;
        vars.inSafe = true;

        return last;
    }

    if(vars.pickup == true && sub?.child("arm.arm")?.y > game.armYLimit) {
        game.speedY += vars.gravity;
    }

    if(vars.pickup == true && sub?.child("arm.arm")?.y <= game.armYLimit) {
        game.armY += vars.gravity * 10;
    }

    return false;
}

function driftPart(scene, root, game, world, part, hits) {
    const vars = part.vars;
    lockCameraOnNet(game, part);
    if(hits.link > 1099 && hits.link < 1200 && vars.collected == false) {
        checkNet(root, game, world, part, hits);
    }

    const free = vars.pauseMode == false && vars.collected == false;
    if(hits.center === false && vars.inSafe != true && free) {
        vars.motionY += 0.6;
        part.angle *= 0.98;
    }

    if(hits.center === true) {
        landPart(vars);
    }

    if(hits.left && free) {
        vars.motionX = Math.abs(vars.motionX);
    }

    if(!hits.left && hits.right && free) {
        vars.motionX = Math.abs(vars.motionX) * -1;
    }

    vars.motionY *= 0.9;
    part.y += vars.motionY;
    vars.motionX *= 0.98;
    part.x += vars.motionX;
}

function landPart(vars) {
    vars.motionX *= 0.5;
    if(vars.motionY > 1) {
        vars.motionY *= vars.gravity * -10 - 0.5;
        return;
    }

    vars.pauseMode = true;
    vars.popped = false;
    vars.motionY = 0;
    vars.motionX = 0;
    vars.currentMX = undefined;
}

function lockCameraOnNet(game, part) {
    const vars = part.vars;
    const near = getDistance(game.netX, game.netY, part.x, part.y) < 500 && vars.collected == false;
    if(near && vars.lockedCam != true) {
        game.cameraLocked = true;
        game.mcXtarget = (part.x - 380) * -1;
        game.mcYtarget = (part.y - 240) * -1;
        vars.lockedCam = true;
    }

    if(!near && vars.lockedCam == true) {
        vars.lockedCam = false;
        game.cameraLocked = false;
    }
}

function checkNet(root, game, world, part, hits) {
    const net = world.child(`tiles_mc.t_${hits.row}_${hits.col}.art`);
    if(!hitTestPoint(net, world.x + part.x, world.y + part.y)) {
        return;
    }

    if(part === world.child("shippart7")) {
        game.sendStamp(STAMPS.getTheWorm);
    }

    if(part.vars.lockedCam == true) {
        part.vars.lockedCam = false;
        game.cameraLocked = false;
    }

    part.vars.hitNet(part);
    if(game.treasure >= game.shippartsNeeded) {
        const popup = root.attach("allpartsfound", "popuptxt2", 3004);
        game.disableExit = true;
        game.soundAllowed = false;
        popup.x = 380;
        popup.y = 167;
    }
}

function heldPart(game, world, part, left, right) {
    const vars = part.vars;
    vars.motionY = 0;
    vars.lastMX = vars.currentMX;
    vars.currentMX = part.x;
    vars.motionX = game.speedX;
    if(vars.lastMX !== undefined && vars.currentMX !== undefined) {
        vars.motionX = vars.currentMX - vars.lastMX;
    }

    if(Math.abs(vars.motionX) > 10) {
        vars.motionX = game.speedX;
    }

    if(left && vars.motionX < -2) {
        bounceHeld(game, world, vars, -8, 1);
        return;
    }

    if(!left && right && vars.motionX > 2) {
        bounceHeld(game, world, vars, 8, -1);
    }
}

function bounceHeld(game, world, vars, spin, sign) {
    game.wallspin += spin;
    vars.motionX = Math.abs(vars.motionX) * sign;
    if(game.pickup) {
        letGo(game, world);
        game.armY -= 10;
    }
}

function settlePart(world, sub, part) {
    if(getDistance(sub.x, sub.y, part.x, part.y) > 500) {
        return;
    }

    const lifted = liftPart(world, part, { probe: part.height - 10, step: part.height, tries: 4 })
        || liftPart(world, part, { probe: 20, step: 10, tries: 3 })
        || liftPart(world, part, { probe: 11, step: 1, tries: 2 })
        || liftPart(world, part, { probe: 10, step: 0.1, tries: 1 });
    if(!lifted) {
        part.vars.popped = true;
    }
}

function liftPart(world, part, { probe, step, tries }) {
    let lifted = false;
    for(let i = 0; i < tries; i++) {
        if(!hazardHit(world, world.x + part.x, world.y + part.y - probe)) {
            return lifted;
        }

        part.y -= step;
        lifted = true;
    }

    return lifted;
}

function countCoins(root, game) {
    if(game.coincount >= game.coins) {
        return;
    }

    game.coincount += getCoinStep(game.coins - game.coincount);
    showHud(root);
}

function getCoinStep(coinsLeft) {
    if(coinsLeft > 200) {
        return 25;
    }

    if(coinsLeft > 100) {
        return 15;
    }

    return coinsLeft > 50 ? 5 : 1;
}
