import { random } from "../movie/moviePlayer.js";
import { bubblesTick, bumpPuffy, crabbyDone, crabbyHidden, crabbyTakes, crabbyTick, dotTick, grandHidden, grandTick, orbitPuffies, pileHidden, pileTick, puffyHidden, puffyTick } from "./aquagrabberCreatures.js";
import { baitHidden, baitTick, fluffyHidden, fluffyPart, fluffySwim, mulletHidden, mulletPart, mulletRunAway, mulletSwim, wormPart } from "./aquagrabberFish.js";
import { angleTo, getDistance, getGame, hasSub, hitNet, inView, onScreen, partStart, subGap } from "./aquagrabberHelper.js";

const PLANT_PUSH = {
    up: (game, angle) => {
        game.speedY = Math.min(Math.sin(angle) * 7, -5);
    },
    down: (game, angle) => {
        game.speedY = Math.max(Math.sin(angle) * 7, 5);
    },
    left: (game, angle) => {
        game.speedX = Math.min(Math.cos(angle) * 7, -5);
    },
    right: (game, angle) => {
        game.speedX = Math.max(Math.cos(angle) * 7, 5);
    }
};

function wobblePlant(clip, vars) {
    const settle = (axis, wobble) => {
        const scale = clip[axis];
        if(scale > 1.01) {
            vars[wobble] -= 2;
            return;
        }

        if(scale < 0.99) {
            vars[wobble] += 2;
            return;
        }

        vars[wobble] = 0;
        clip[axis] = 1;
    };
    settle("scaleX", "wobbleX");
    settle("scaleY", "wobbleY");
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
    art?.vars.specificBehavior?.();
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

function bouncePlant(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    const angle = angleTo(vars.thisx, vars.thisy, vars.subx, vars.suby);
    const push = PLANT_PUSH[vars.direct];
    if(push != null) {
        push(game, angle);
    }

    if(push == null) {
        game.speedX = Math.cos(angle) * 7;
        game.speedY = Math.sin(angle) * 7;
    }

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

const DOOR_SIDES = {
    6: { radius: 100, direct: "up", side: (sub, plant) => sub.y > plant.y - 50, hard: (game) => game.speedY > 1 },
    7: { radius: 180, direct: "right", side: (sub, plant) => sub.x < plant.x + 100, hard: (game) => game.speedX < -1 },
    8: { radius: 140, direct: "left", side: (sub, plant) => sub.x > plant.x - 50, hard: (game) => game.speedX > 1 },
    9: { radius: 200, direct: "down", side: (sub, plant) => sub.y < plant.y - 20, hard: (game) => game.speedY < -1 }
};

function doorFrame(frame) {
    const door = DOOR_SIDES[frame];

    return (clip) => {
        clip.vars.myRadius = door.radius;
        clip.vars.direct = door.direct;
        clip.vars.specificBehavior = () => {
            const plant = clip.parent;
            const game = getGame(clip);
            const sub = game.mc()?.child("sub");
            if(!(plant.vars.dist < door.radius) || !door.side(sub, plant) || plant.vars.blocked != true) {
                return;
            }

            plant.vars.hardEmpact = door.hard(game);
            plant.vars.direct = door.direct;
            plant.vars.bounce();
            if(door.direct == "down") {
                sub.y += 10;
            }
        };
    };
}

function windyNext(clip, wanted, frame) {
    const plant = clip.parent?.parent?.parent;
    if(wanted != null && clip.vars.nextPlant != wanted) {
        return;
    }

    const next = getGame(clip).mc()?.child("plantWindy" + (plant?.vars.idN + 1));
    next?.child("art.art")?.gotoAndStop(frame);
}

function doorBlock(clip, vars, game) {
    const world = game.mc();
    const blocked = (name) => world.child(name)?.vars.blocked == true;
    const near = (x, y) => {
        vars.dist = getDistance(x, y, clip.x, clip.y);

        return vars.dist;
    };
    if(vars.motionX > 0 && blocked("door1") && clip.x > 1815 && near(1825, 1765) < 140) {
        vars.motionX = Math.abs(vars.motionX) * -1;
        vars.pickup = false;
    }

    if(vars.motionX < 0 && blocked("door4") && clip.x < 610 && near(600, 1200) < 140) {
        vars.motionX = Math.abs(vars.motionX) * 2;
        vars.pickup = false;
    }

    if(vars.motionY > 0 && blocked("door2") && clip.y > 1970 && near(990, 1970) < 300) {
        vars.motionY = Math.abs(vars.motionX) * -2;
        vars.motionX += random(6) - 3;
        vars.pickup = false;
    }
}

function bottlePart(clip) {
    clip.stop();
    partStart(clip, "pickup_creamsoda", 50, 0.02, false);
    clip.onEnterFrame = () => {
        const game = getGame(clip);
        if(game.thread == 5) {
            doorBlock(clip, clip.vars, game);
        }
    };
}

function amethystPart(clip) {
    clip.stop();
    partStart(clip, "pickup_amethyst", 600, 0.01, true);
    clip.vars.hitNet = () => {
        hitNet(clip, true);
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
    game.bg()?.child("seaGradient.sea")?.gotoAndStop(game.partsFound + 1);
    const plants = game.mc()?.children.filter(({ name, vars }) => vars.plantType != null && !name.startsWith("plantWindy")) ?? [];
    for(const plant of plants) {
        plant.vars.newStateN = game.partsFound + 1;
        plant.vars.stateN = game.partsFound;
    }

    part?.remove();
}

function trapFrame(clip) {
    clip.stop();
    const part = clip.parent;
    if(part.vars.trapSet != false) {
        return;
    }

    part.vars.trapSet = true;
    const grand = getGame(clip).mc()?.child("creatures.grandpuffy");
    if(grand != null) {
        grand.vars.passed = true;
    }
}

const SEA_ZONES = [
    [(world) => world.y < -2885 && world.y > -4650 && world.x < -850, "underground"],
    [(world) => world.y < -2150 && world.y > -3530 && world.x > -1144, "undergroundlight"],
    [(world) => world.y < -1912 && world.y > -2592 && world.x < -1280, "undergrounddark"]
];

function sodaCaveTick(clip) {
    const game = getGame(clip);
    const sea = game.bg().child("seaGradient.sea");
    const zone = SEA_ZONES.find(([test]) => test(clip.parent));
    if(zone != null) {
        sea?.gotoAndStop(zone[1]);
        clip.vars.inZone = true;
        return;
    }

    if(clip.vars.inZone == true) {
        sea?.gotoAndStop(game.partsFound + 1);
        clip.vars.inZone = false;
    }
}

export function startSodaCaveController(clip) {
    clip.onEnterFrame = () => sodaCaveTick(clip);
}

function withTick(tick, setup) {
    return (clip) => {
        clip.stop();
        setup?.(clip);
        clip.onEnterFrame = () => tick(clip);
    };
}

export const SODA_SEAS_FRAMES = {
    "bait:1": (clip) => {
        Object.assign(clip.vars, { isAlive: true, hasWorm: true, wormHasGrip: true, wormMotionY: 0 });
    },
    "bait:2": withTick(baitTick),
    "bait:3": withTick(baitHidden),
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
    "crabby:4": withTick(crabbyTick),
    "crabby:5": withTick(crabbyHidden, (clip) => {
        getGame(clip).cameraLocked = false;
    }),
    "crabbyClaw:11": crabbyTakes,
    "crabbyTakes:99": crabbyDone,
    "crabbyLeaves:32": crabbyDone,
    "treasurePile:1": (clip) => {
        clip.vars.mass = 101;
    },
    "treasurePile:2": withTick(pileTick, (clip) => clip.child("art").gotoAndStop(clip.vars.mass)),
    "treasurePile:3": withTick(pileHidden),
    "puffy:1": (clip) => {
        clip.stop();
        Object.assign(clip.vars, { groundX: clip.x, groundY: clip.y, offsetX: 100, offsetY: 100 });
    },
    "puffy:2": withTick(puffyTick, (clip) => {
        const vars = clip.vars;
        vars.bounce = () => bumpPuffy(clip);
        Object.assign(vars, { startled: false, inflated: false, motionX: 0, motionY: 0 });
        clip.x = vars.groundX;
        clip.y = vars.groundY;
        if(vars.inOrbit == true) {
            clip.child("puffy").gotoAndStop("orbit");
        }
    }),
    "puffy:3": withTick(puffyHidden),
    "grandpuffy:1": (clip) => {
        clip.stop();
        clip.vars.groundX = clip.x;
        clip.vars.groundY = clip.y;
    },
    "grandpuffy:2": withTick(grandTick, (clip) => {
        clip.vars.radius = 0;
        if(clip.vars.passed != true) {
            orbitPuffies(clip, "position");
        }
    }),
    "grandpuffy:3": withTick(bubblesTick, (clip) => {
        clip.vars.hideBubbles = false;
        clip.vars.dotN = 1;
    }),
    "grandpuffy:4": (clip) => {
        clip.stop();
        clip.vars.hideBubbles = true;
    },
    "grandpuffy:5": withTick(grandHidden),
    "puffyDot:1": withTick((clip) => dotTick(clip, false)),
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
    "fluffy2:2": withTick(fluffySwim),
    "fluffy2:3": withTick(fluffyHidden, (clip) => {
        getGame(clip).cameraLocked = false;
        clip.vars.dropTime = 100;
    }),
    "fluffyTurn:18": (clip) => {
        clip.parent.parent.scaleX *= -1;
        clip.parent.gotoAndStop("still");
    },
    "mullet2:1": (clip) => {
        Object.assign(clip.vars, { offsetX: 100, offsetY: 100, pickup: false });
    },
    "mullet2:2": withTick(mulletSwim),
    "mullet2:3": withTick(mulletHidden, (clip) => {
        clip.vars.dropTime = 100;
    }),
    "mullet2:4": withTick(mulletRunAway),
    "foilage:1": (clip) => {
        Object.assign(clip.vars, { wobble: false, blocked: true });
        clip.stop();
    },
    "foilage:2": plantStart,
    "foilage:3": withTick(plantHidden),
    "plantArt:6": doorFrame(6),
    "plantArt:7": doorFrame(7),
    "plantArt:8": doorFrame(8),
    "plantArt:9": doorFrame(9),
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
