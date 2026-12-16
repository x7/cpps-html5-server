import { hitTestPoint } from "../movie/moviePlayer.js";
import { showHud } from "./aquagrabberEngine.js";
import { addSFX, stopSFX } from "./aquagrabberHelper.js";
import { hazardHit, tileMap } from "./aquagrabberMap.js";
import { getDistance, letGo, tileLink } from "./aquagrabberWorld.js";
import { STAMPS } from "./aquagrabberStamps.js";

const COIN_STEPS = [
    { above: 200, step: 25 },
    { above: 100, step: 15 },
    { above: 50, step: 5 },
    { above: 0, step: 1 }
];

export function parts(clip) {
    const game = clip.vars;
    const world = clip.child("mc");
    const sub = world?.child("sub");

    return { g: game, mc: world, sub };
}

export function evacuateSub(scene, root, game, world, sub) {
    showHud(root);
    const cabin = sub?.child("cabin");
    if(cabin.visible) {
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

export function updateShipParts(scene, root, game, world, sub) {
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
        part.child("art").gotoAndStop("hide");
    }

    if(shown && vars.hidden == true && vars.collected == false) {
        vars.hidden = false;
        part.child("art").gotoAndStop("still");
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

    if(vars.pickup == true && sub?.child("arm.arm").y > game.armYLimit) {
        game.speedY += vars.gravity;
    }

    if(vars.pickup == true && sub?.child("arm.arm").y <= game.armYLimit) {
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

export function countCoins(root, game) {
    if(game.coincount >= game.coins) {
        return;
    }

    const gap = game.coins - game.coincount;
    game.coincount += COIN_STEPS.find(({ above }) => gap > above).step;
    showHud(root);
}
