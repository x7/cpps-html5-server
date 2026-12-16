import Phaser from "phaser";
import { isKeyDown } from "../movie/movieGameHelper.js";
import { hitTestPoint } from "../movie/moviePlayer.js";
import { addSFX, stopSFX } from "./aquagrabberHelper.js";
import { clawPoint, getDistance, letGo } from "./aquagrabberWorld.js";
import { STAMPS } from "./aquagrabberStamps.js";
import { SPACE } from "../keys.js";

const ARM_STATES = [
    [10, "long"],
    [-25, "medium"],
    [-60, "short"],
    [-Infinity, "hide"]
];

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
    const [, state] = ARM_STATES.find(([limit]) => armArm.y > limit) ?? ARM_STATES[ARM_STATES.length - 1];
    if(game.armState != state) {
        armArm.gotoAndStop(state);
        game.armState = state;
    }

    if(armArm.y < game.armGround) {
        closeArm(scene, game, world, sub, armArm, space);
    }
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
    part?.child("art")?.gotoAndStop("wobble");

    const popup = root.attach("ItemFoundpopup", "popuptxt", 3003);
    popup.x = 7;
    popup.y = 434;
    popup.vars.displaytxt = part.vars.displaytxt;
    const field = popup?.child("popup.displaytxt");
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
    game.coins += art?.vars.appraise ?? 0;
    game.pickupSmall = false;
    art?.gotoAndStop("collected");
    if(art?.vars.secret == true) {
        game.completeC2 = true;
        game.detectAchievement(game.levelNum == 1 ? STAMPS.clamTreasure : STAMPS.sodaTreasure);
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
    const armArm = sub?.child("arm.arm");
    game.gravity = part.vars.gravity;
    const reach = armArm.scaleY * 100 + (armArm.y - game.armGround) - sub?.child("arm").y + part.vars.offsetY;
    const angle = Phaser.Math.DegToRad(sub.angle + 90);
    part.x = reach * Math.cos(angle) + sub.x;
    part.y = reach * Math.sin(angle) + sub.y;
    part.angle = sub.angle;
}
