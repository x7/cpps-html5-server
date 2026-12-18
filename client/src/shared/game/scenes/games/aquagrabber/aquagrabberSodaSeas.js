import { random } from "../movie/moviePlayer.js";
import { bubblesTick, bumpPuffy, crabbyDone, crabbyHidden, crabbyTakes, crabbyTick, dotTick, grandHidden, grandTick, orbitPuffies, pileHidden, pileTick, puffyHidden, puffyTick } from "./aquagrabberCreatures.js";
import { baitHidden, baitTick, fluffyHidden, fluffyPart, fluffySwim, mulletHidden, mulletPart, mulletRunAway, mulletSwim, wormPart } from "./aquagrabberFish.js";
import { angleTo, collectPart, getDistance, getGame, hasSub, inView, onScreen, startPart, startTick, subGap } from "./aquagrabberHelper.js";

function settleScale(clip, vars, scaleName, wobbleName) {
    const scale = clip[scaleName];
    if(scale > 1.01) {
        vars[wobbleName] -= 2;
        return;
    }

    if(scale < 0.99) {
        vars[wobbleName] += 2;
        return;
    }

    vars[wobbleName] = 0;
    clip[scaleName] = 1;
}

function wobblePlant(clip, vars) {
    settleScale(clip, vars, "scaleX", "wobbleX");
    settleScale(clip, vars, "scaleY", "wobbleY");
    if(clip.scaleY == 1 && clip.scaleX == 1) {
        vars.wobble = false;
        return;
    }

    vars.wobbleX *= 0.9;
    vars.wobbleY *= 0.9;
    clip.scaleX += vars.wobbleX / 100;
    clip.scaleY += vars.wobbleY / 100;
}

function plantNear(clip, vars, game) {
    const world = clip.parent;
    const x = clip.x + world.x;
    const y = clip.y + world.y;
    if(!inView(x, y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("hide");
        return;
    }

    if(!(x < 700 && x > 90 && y < 420 && y > 90) || !hasSub(game)) {
        return;
    }

    const gap = subGap(game, clip.x, clip.y);
    Object.assign(vars, { subx: gap.subX, suby: gap.subY, thisx: clip.x, thisy: clip.y, dist: gap.dist });
    if(vars.stateN < vars.newStateN) {
        vars.stateN = vars.newStateN;
    }

    const art = clip.child("art");
    art.vars.specificBehavior?.();
    art.child("art").gotoAndStop(vars.stateN);
}

function plantTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.thread == vars.thread) {
        plantNear(clip, vars, game);
    }

    if(vars.wobble == true) {
        wobblePlant(clip, vars);
    }
}

function pushSubAway(game, direct, angle) {
    if(direct == "up") {
        game.speedY = Math.min(Math.sin(angle) * 7, -5);
        return;
    }

    if(direct == "down") {
        game.speedY = Math.max(Math.sin(angle) * 7, 5);
        return;
    }

    if(direct == "left") {
        game.speedX = Math.min(Math.cos(angle) * 7, -5);
        return;
    }

    if(direct == "right") {
        game.speedX = Math.max(Math.cos(angle) * 7, 5);
        return;
    }

    game.speedX = Math.cos(angle) * 7;
    game.speedY = Math.sin(angle) * 7;
}

function bouncePlant(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    pushSubAway(game, vars.direct, angleTo(vars.thisx, vars.thisy, vars.subx, vars.suby));
    if(vars.wobble != false || vars.hardEmpact != true) {
        return;
    }

    vars.wobble = true;
    vars.wobbleX = Math.abs(game.speedY);
    vars.wobbleY = Math.abs(game.speedX);
    if(vars.wobbleX > vars.wobbleY) {
        vars.wobbleY *= -1;
    }

    if(vars.wobbleY > vars.wobbleX) {
        vars.wobbleX *= -1;
    }

    clip.scaleX += vars.wobbleX / 100;
    clip.scaleY += vars.wobbleY / 100;
}

function plantStart(clip) {
    const vars = clip.vars;
    vars.bounce = () => bouncePlant(clip);
    clip.onEnterFrame = () => plantTick(clip);
    clip.stop();
    const art = clip.child("art");
    art.gotoAndStop(vars.plantType);
    vars.offsetX = art.width;
    vars.offsetY = art.height;
    art.child("art").gotoAndStop(vars.stateN);
    for(const name of ["art", "art2", "art3", "art4"]) {
        art.child("art." + name)?.gotoAndStop("end");
    }
}

function plantHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.thread == vars.thread && onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }
}

function subOnDoorSide(direct, sub, plant) {
    if(direct == "up") {
        return sub.y > plant.y - 50;
    }

    if(direct == "right") {
        return sub.x < plant.x + 100;
    }

    if(direct == "left") {
        return sub.x > plant.x - 50;
    }

    return sub.y < plant.y - 20;
}

function hitsDoorHard(direct, game) {
    if(direct == "up") {
        return game.speedY > 1;
    }

    if(direct == "right") {
        return game.speedX < -1;
    }

    if(direct == "left") {
        return game.speedX > 1;
    }

    return game.speedY < -1;
}

function pushThroughDoor(clip) {
    const { myRadius, direct } = clip.vars;
    const plant = clip.parent;
    const game = getGame(clip);
    const sub = game.mc().child("sub");
    if(!(plant.vars.dist < myRadius) || !subOnDoorSide(direct, sub, plant) || plant.vars.blocked != true) {
        return;
    }

    plant.vars.hardEmpact = hitsDoorHard(direct, game);
    plant.vars.direct = direct;
    plant.vars.bounce();
    if(direct == "down") {
        sub.y += 10;
    }
}

function startDoor(clip, radius, direct) {
    clip.vars.myRadius = radius;
    clip.vars.direct = direct;
    clip.vars.specificBehavior = () => pushThroughDoor(clip);
}

function windyNext(clip, wanted, frame) {
    if(wanted != null && clip.vars.nextPlant != wanted) {
        return;
    }

    const plant = clip.parent.parent.parent;
    const next = getGame(clip).mc().child("plantWindy" + (plant.vars.idN + 1));
    next?.child("art.art")?.gotoAndStop(frame);
}

function isDoorBlocked(world, name) {
    return world.child(name)?.vars.blocked == true;
}

function measureDistance(clip, x, y) {
    clip.vars.dist = getDistance(x, y, clip.x, clip.y);

    return clip.vars.dist;
}

function bottleHitsDoor(clip) {
    const vars = clip.vars;
    const world = getGame(clip).mc();
    if(vars.motionX > 0 && isDoorBlocked(world, "door1") && clip.x > 1815 && measureDistance(clip, 1825, 1765) < 140) {
        vars.motionX = Math.abs(vars.motionX) * -1;
        vars.pickup = false;
    }

    if(vars.motionX < 0 && isDoorBlocked(world, "door4") && clip.x < 610 && measureDistance(clip, 600, 1200) < 140) {
        vars.motionX = Math.abs(vars.motionX) * 2;
        vars.pickup = false;
    }

    if(vars.motionY > 0 && isDoorBlocked(world, "door2") && clip.y > 1970 && measureDistance(clip, 990, 1970) < 300) {
        vars.motionY = Math.abs(vars.motionX) * -2;
        vars.motionX += random(6) - 3;
        vars.pickup = false;
    }
}

function bottlePart(clip) {
    startPart(clip, "pickup_creamsoda", 50, 0.02, false);
    clip.onEnterFrame = () => {
        if(getGame(clip).thread == 5) {
            bottleHitsDoor(clip);
        }
    };
}

function amethystPart(clip) {
    startPart(clip, "pickup_amethyst", 600, 0.01, true);
    clip.vars.hitNet = () => {
        collectPart(clip, true);
        clip.remove();
    };
}

function bottleFound(clip) {
    clip.stop();
    const part = clip.parent;
    if(part.vars.collected != true) {
        return;
    }

    const game = getGame(clip);
    game.bg().child("seaGradient.sea").gotoAndStop(game.partsFound + 1);
    const plants = game.mc().children.filter(({ name, vars }) => vars.plantType != null && !name.startsWith("plantWindy"));
    for(const plant of plants) {
        plant.vars.newStateN = game.partsFound + 1;
        plant.vars.stateN = game.partsFound;
    }

    part.remove();
}

function trapFrame(clip) {
    clip.stop();
    const part = clip.parent;
    if(part.vars.trapSet != false) {
        return;
    }

    part.vars.trapSet = true;
    getGame(clip).mc().child("creatures.grandpuffy").vars.passed = true;
}

function seaZone(world) {
    if(world.y < -2885 && world.y > -4650 && world.x < -850) {
        return "underground";
    }

    if(world.y < -2150 && world.y > -3530 && world.x > -1144) {
        return "undergroundlight";
    }

    if(world.y < -1912 && world.y > -2592 && world.x < -1280) {
        return "undergrounddark";
    }

    return null;
}

function sodaCaveTick(clip) {
    const game = getGame(clip);
    const sea = game.bg().child("seaGradient.sea");
    const zone = seaZone(clip.parent);
    if(zone != null) {
        sea.gotoAndStop(zone);
        clip.vars.inZone = true;

        return;
    }

    if(clip.vars.inZone == true) {
        sea.gotoAndStop(game.partsFound + 1);
        clip.vars.inZone = false;
    }
}

export function startSodaCaveController(clip) {
    clip.onEnterFrame = () => sodaCaveTick(clip);
}

export function setupSodaSeas(world) {
    world.child("shippart7.art").gotoAndStop("hide");
    world.child("creatures.treasurepile.art").gotoAndStop(100);
}

function startPuffy(clip) {
    const vars = clip.vars;
    clip.stop();
    vars.bounce = () => bumpPuffy(clip);
    Object.assign(vars, { startled: false, inflated: false, motionX: 0, motionY: 0 });
    clip.x = vars.groundX;
    clip.y = vars.groundY;
    if(vars.inOrbit == true) {
        clip.child("puffy").gotoAndStop("orbit");
    }

    clip.onEnterFrame = () => puffyTick(clip);
}

function startGrandPuffy(clip) {
    clip.stop();
    clip.vars.radius = 0;
    if(clip.vars.passed != true) {
        orbitPuffies(clip, "position");
    }

    clip.onEnterFrame = () => grandTick(clip);
}

export const SODA_SEAS_FRAMES = {
    "bait:1": (clip) => {
        Object.assign(clip.vars, { isAlive: true, hasWorm: true, wormHasGrip: true, wormMotionY: 0 });
    },
    "bait:2": (clip) => startTick(clip, baitTick),
    "bait:3": (clip) => startTick(clip, baitHidden),
    "crabby:1": (clip) => {
        clip.stop();
        Object.assign(clip.vars, {
            groundX: clip.x,
            groundY: clip.y,
            motionX: 0,
            motionY: 0,
            carry: false,
            treasureX: clip.parent.child("treasurepile")?.x,
            decisionMade: false,
            crabspeed: 4
        });
    },
    "crabby:4": (clip) => startTick(clip, crabbyTick),
    "crabby:5": (clip) => {
        clip.stop();
        getGame(clip).cameraLocked = false;
        clip.onEnterFrame = () => crabbyHidden(clip);
    },
    "crabbyClaw:11": crabbyTakes,
    "crabbyTakes:99": crabbyDone,
    "crabbyLeaves:32": crabbyDone,
    "treasurePile:1": (clip) => {
        clip.vars.mass = 101;
    },
    "treasurePile:2": (clip) => {
        clip.stop();
        clip.child("art").gotoAndStop(clip.vars.mass);
        clip.onEnterFrame = () => pileTick(clip);
    },
    "treasurePile:3": (clip) => startTick(clip, pileHidden),
    "puffy:1": (clip) => {
        clip.stop();
        Object.assign(clip.vars, { groundX: clip.x, groundY: clip.y, offsetX: 100, offsetY: 100 });
    },
    "puffy:2": startPuffy,
    "puffy:3": (clip) => startTick(clip, puffyHidden),
    "grandpuffy:1": (clip) => {
        clip.stop();
        clip.vars.groundX = clip.x;
        clip.vars.groundY = clip.y;
    },
    "grandpuffy:2": startGrandPuffy,
    "grandpuffy:3": (clip) => {
        clip.stop();
        clip.vars.hideBubbles = false;
        clip.vars.dotN = 1;
        clip.onEnterFrame = () => bubblesTick(clip);
    },
    "grandpuffy:4": (clip) => {
        clip.stop();
        clip.vars.hideBubbles = true;
    },
    "grandpuffy:5": (clip) => startTick(clip, grandHidden),
    "puffyDot:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => dotTick(clip, false);
    },
    "fluffy2:1": (clip) => {
        Object.assign(clip.vars, {
            isAlive: true,
            offsetX: 0,
            offsetY: 0,
            destination: "wormHole",
            lastDestination: "bottomLeft",
            destinationComplete: true,
            motionX: 0,
            motionY: 0,
            pickup: false
        });
    },
    "fluffy2:2": (clip) => startTick(clip, fluffySwim),
    "fluffy2:3": (clip) => {
        clip.stop();
        getGame(clip).cameraLocked = false;
        clip.vars.dropTime = 100;
        clip.onEnterFrame = () => fluffyHidden(clip);
    },
    "fluffyTurn:18": (clip) => {
        clip.parent.parent.scaleX *= -1;
        clip.parent.gotoAndStop("still");
    },
    "mullet2:1": (clip) => {
        Object.assign(clip.vars, { offsetX: 100, offsetY: 100, pickup: false });
    },
    "mullet2:2": (clip) => startTick(clip, mulletSwim),
    "mullet2:3": (clip) => {
        clip.stop();
        clip.vars.dropTime = 100;
        clip.onEnterFrame = () => mulletHidden(clip);
    },
    "mullet2:4": (clip) => startTick(clip, mulletRunAway),
    "foilage:1": (clip) => {
        Object.assign(clip.vars, { wobble: false, blocked: true });
        clip.stop();
    },
    "foilage:2": plantStart,
    "foilage:3": (clip) => startTick(clip, plantHidden),
    "plantArt:6": (clip) => startDoor(clip, 100, "up"),
    "plantArt:7": (clip) => startDoor(clip, 180, "right"),
    "plantArt:8": (clip) => startDoor(clip, 140, "left"),
    "plantArt:9": (clip) => startDoor(clip, 200, "down"),
    "windyPlant:1": (clip) => {
        clip.vars.nextPlant = random(3) + 1;
    },
    "windyPlant:3": (clip) => windyNext(clip, 1, "movein"),
    "windyPlant:5": (clip) => windyNext(clip, 2, "movein"),
    "windyPlant:7": (clip) => windyNext(clip, 3, "movein"),
    "windyPlantOut:3": (clip) => windyNext(clip, null, "moveout"),
    "shippartL2:1": bottlePart,
    "shippartL2:2": amethystPart,
    "shippartL2:3": wormPart,
    "shippartL2:4": fluffyPart,
    "shippartL2:5": mulletPart,
    "bottle:3": bottleFound,
    "trap:2": trapFrame
};
