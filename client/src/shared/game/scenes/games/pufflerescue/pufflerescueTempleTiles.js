import { random } from "../movie/moviePlayer.js";
import tiles from "../../../gamedata/games/pufflerescue/tiles.json";
import { resetTint, state, STEPS, tileCol } from "./pufflerescueClips.js";
import { homeTile, pickupPuffle } from "./pufflerescueHome.js";
import { lightFromTile, lightingEffect, lightOnPlayer, simpleLight, startPartTint, startTint, templeLit, tileLit } from "./pufflerescueLighting.js";
import { driftFloe, flattenRow, launchBat } from "./pufflerescueSnowTiles.js";
import { cellCheckpoint, distanceToPlayer, getTilesAround, hasNeighbour, neighbour, onPlayer, ownCell, setVars, speedOf, tilesOf } from "./pufflerescueTileHelper.js";

const BRIDGE_TILTS = {
    left: {
        own: "tiltR",
        others: [{ x: -1, tilt: "sunk" }, { x: -2, tilt: "tiltL" }]
    },
    right: {
        own: "tiltL",
        others: [{ x: 1, tilt: "sunk" }, { x: 2, tilt: "tiltR" }]
    },
    middle: {
        own: "sunk",
        others: [{ x: 1, tilt: "tiltR" }, { x: 2, tilt: "flat" }, { x: -1, tilt: "tiltL" }, { x: -2, tilt: "flat" }]
    }
};

const WATER_SPLASHES = [
    { name: "splat", forward: 12, sideways: 0 },
    { name: "splat2", forward: 6, sideways: 5 },
    { name: "splat3", forward: 6, sideways: -5 },
    { name: "splat4", forward: 8, sideways: 0 }
];

export function addTempleTiles(add) {
    add("templeTile", ["floor"], (context, clip) => {
        clip.vars.onEnterTile = () => footprint(context, clip);
        templeLit(context, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(context, clip);
    });
    add("templeTile", ["home"], (context, clip) => {
        homeTile(context, clip, "temple");
        clip.onEnterFrame = () => {
            lightingEffect(context, clip, 2);
            lightOnPlayer(context, clip);
        };
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
    });
    add("templeTile", ["litRock"], (context, clip) => {
        clip.onEnterFrame = () => simpleLight(context, clip);
        clip.vars.behaves = "wall";
    });
    add("templeTile", ["water"], (context, clip) => {
        clip.vars.behaves = "water";
    });
    add("templeTile", ["calmWater"], (context, clip) => {
        clip.vars.behaves = "water";
        clip.onEnterFrame = null;
    });
    add("templeTile", ["rock"], (context, clip) => {
        clip.vars.onEnterTile = () => {};
        clip.vars.behaves = "wall";
    });
    add("templeTile", ["darkRock"], (context, clip) => {
        templeLit(context, clip);
        setVars(clip, { behaves: "wall", unstable: false, stopSnowballs: true });
        startTint(context, clip);
    });
    add("templeTile", ["crumbling"], (context, clip) => crumbleTile(context, clip));
    add("templeTile", ["checkpoint"], (context, clip) => {
        clip.vars.onEnterTile = () => {};
        clip.onEnterFrame = () => {
            lightOnPlayer(context, clip);
            lightingEffect(context, clip, 2);
        };
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
        startTint(context, clip);
    });
    add("templeTile", ["pushSwitch"], (context, clip) => {
        clip.vars.onEnterTile = () => pushPlatform(context, clip);
        clip.onEnterFrame = () => simpleLight(context, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(context, clip);
    });
    add("templeTile", ["pit"], (context, clip) => {
        clip.vars.onEnterTile = () => fallInPit(context, clip);
        clip.onEnterFrame = () => simpleLight(context, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(context, clip);
    });
    add("templeTile", ["darkWater"], (context, clip) => {
        templeLit(context, clip);
        clip.vars.behaves = "water";
        startTint(context, clip);
    });
    add("templeTile", ["bridge"], (context, clip) => {
        clip.vars.onEnterTile = () => stepOnBridge(context, clip);
        clip.onEnterFrame = () => bridgeFrame(context, clip);
        setVars(clip, { behaves: "ground", unstable: false, bridge: true, currentState: "flat" });
        startTint(context, clip);
    });
    add("templeTile", ["bridgeEnd"], (context, clip) => {
        clip.vars.onEnterTile = () => flattenRow(context, clip);
        templeLit(context, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(context, clip);
    });
    add("templeTile", ["turnedWater"], (context, clip) => {
        templeLit(context, clip);
        clip.vars.behaves = "water";
        clip.child("art")?.setAngle(clip.vars.setR);
    });
    add("templeTile", ["decoratedFloor"], (context, clip) => plainFloor(context, clip));
    add("templeTile", ["randomFloor"], (context, clip) => {
        plainFloor(context, clip);
        clip.child("art")?.setAngle(90 * random(4));
    });
    add("templeTile", ["teleporter"], (context, clip) => {
        clip.vars.onEnterTile = () => {
            state(context).playerReady = false;
            context.engine.player()?.child("art")?.gotoAndStop("teleport");
        };
        clip.vars.behaves = "ground";
    });
    add("templeTile", ["plainFloor"], (context, clip) => {
        clip.vars.onEnterTile = () => {};
        setVars(clip, { behaves: "ground", unstable: false });
    });
    add("templeTile", ["hiddenFloor"], (context, clip) => {
        clip.vars.onEnterTile = () => clip.child("art")?.gotoAndStop("show");
        setVars(clip, { behaves: "ground", unstable: false });
    });
    add("templeTile", ["launchpadEdge"], (context, clip) => {
        clip.vars.onEnterTile = () => {
            state(context).launchpadActive = false;
        };
        templeLit(context, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(context, clip);
    });
    add("templeTile", ["launchpad"], (context, clip) => launchpad(context, clip));
}

function plainFloor(context, clip) {
    clip.vars.onEnterTile = () => {};
    templeLit(context, clip);
    setVars(clip, { behaves: "ground", unstable: false });
    startTint(context, clip);
}

function footprint(context, clip) {
    const game = state(context);
    const art = clip.child("art");
    art.gotoAndStop(1);
    art.gotoAndStop("footprint");
    const turns = { left: 3, right: 1, up: 0, down: 2 };
    art.child("art").angle = 90 * (turns[game.playerDirection] ?? random(4));
    const particles = context.engine.holder().child("environment.particles");
    const mud = particles.attach("mud", `mud${clip.vars.idN}`, clip.vars.idN);
    const player = context.engine.player();
    mud.setPosition(player.x + game.tileSize / 2, player.y + game.tileSize / 2);
}

function crumbleTile(context, clip) {
    const vars = clip.vars;
    vars.onEnterTile = () => {};
    setVars(clip, { behaves: "ground", unstable: true, stopSnowballs: false });
    if(!Number.isFinite(vars.setR)) {
        vars.setR = 90 * random(4);
    }

    clip.child("art")?.setAngle(vars.setR);
    if(vars.forcePlayerDetect !== true) {
        return;
    }

    vars.forcePlayerDetect = false;
    if(clip.x === context.engine.player()?.x && clip.y === context.engine.player()?.y) {
        clip.child("art")?.gotoAndStop("crack");
    }
}

function pushPlatform(context, clip) {
    context.engine.getInfo(1, 0, "behaves");
    if(state(context).gotVar !== "ground") {
        return;
    }

    const [column, row] = ownCell(state(context), clip);
    neighbour(clip, column + 1, row)?.gotoAndStop(tiles.templeTile.darkRock);
    clip.gotoAndStop(tiles.templeTile.floor);
}

export function setBridge(tile, next) {
    if(tile == null) {
        return;
    }

    tile?.child("art")?.gotoAndStop(`${next}From${tile.vars.currentState}`);
    tile.vars.currentState = next;
}

function fallInPit(context, clip) {
    const game = state(context);
    game.playerReady = false;
    context.engine.centerOnTile();
    context.engine.player()?.child("art")?.gotoAndStop("fallpit");
    game.platformPause = true;
    game.playerRiding = false;
    const [column, row] = ownCell(game, clip);
    const tilesAboveAndBelow = getTilesAround(2, 1).filter(({ y }) => y !== 0);
    for(const { x, y } of tilesAboveAndBelow) {
        if(hasNeighbour(context, x, y, "bridge")) {
            setBridge(neighbour(clip, column + x, row + y), "flat");
        }
    }
}

function getBridgePosition(context) {
    let position = "middle";
    if(!hasNeighbour(context, 1, 0, "bridge")) {
        position = "left";
    }

    if(!hasNeighbour(context, -1, 0, "bridge")) {
        position = "right";
    }

    return position;
}

function stepOnBridge(context, clip) {
    const { own, others } = BRIDGE_TILTS[getBridgePosition(context)];
    const [column, row] = ownCell(state(context), clip);
    setBridge(clip, own);
    for(const { x, tilt } of others) {
        if(hasNeighbour(context, x, 0, "bridge")) {
            setBridge(neighbour(clip, column + x, row), tilt);
        }
    }
}

function bridgeFrame(context, clip) {
    const game = state(context);
    lightingEffect(context, clip, 2);
    if(clip.vars.currentState !== "sunk" || game.playerReady !== false) {
        return;
    }

    if(context.engine.player()?.child("art")?.vars.playerState !== "fall") {
        return;
    }

    setBridge(clip, "flat");
    const [column, row] = ownCell(game, clip);
    for(const side of [-1, 1]) {
        const tile = neighbour(clip, column + side, row);
        if(isNextToBridge(context, side) && tile?.vars.currentState !== "flat") {
            setBridge(tile, "flat");
        }
    }
}

function isNextToBridge(context, side) {
    return getTilesAround(1, 1)
        .filter(({ x, y }) => y !== 0 && x !== -side)
        .some(({ x, y }) => hasNeighbour(context, x, y, "bridge"));
}

function launchpad(context, clip) {
    const game = state(context);
    clip.vars.onEnterTile = () => launchBat(context, clip);
    templeLit(context, clip);
    setVars(clip, { behaves: "ground", unstable: false });
    if(game.launchpads !== 1) {
        game.launchpads = 0;
    }

    game.launchpads++;
    if(game.launchpads <= 2) {
        game[`launchpad${game.launchpads}X`] = clip.x + 25;
        game[`launchpad${game.launchpads}Y`] = clip.y + 25;
    }

    startTint(context, clip);
}

export function addTempleParts(add) {
    add("templePart", ["empty"], (context, clip) => {
        clip.vars.lightingeffect = () => lightingEffect(context, clip, 5);
        clip.stop();
    });
    add("templePart", ["boulder"], (context, clip) => boulder(context, clip));
    add("templePart", ["logLeft"], (context, clip) => templeFloater(context, clip, -1));
    add("templePart", ["logRight"], (context, clip) => templeFloater(context, clip, 1));
    add("templePart", ["decoration"], (context, clip) => decoration(context, clip));
    add("templePart", ["randomDecoration"], (context, clip) => {
        decoration(context, clip);
        clip.child("art")?.gotoAndStop(random(4) + 1);
    });
    add("templePart", ["pipeAcross"], (context, clip) => pipe(context, clip, { left: "left", right: "right" }));
    add("templePart", ["pipeDown"], (context, clip) => pipe(context, clip, { up: "up", down: "down" }));
    add("templePart", ["pipeRightToUp"], (context, clip) => pipe(context, clip, { right: "up", down: "left" }));
    add("templePart", ["pipeRightToDown"], (context, clip) => pipe(context, clip, { right: "down", up: "left" }));
    add("templePart", ["pipeUpToRight"], (context, clip) => pipe(context, clip, { up: "right", left: "down" }));
    add("templePart", ["pipeLeftToUp"], (context, clip) => pipe(context, clip, { left: "up", down: "right" }));
    add("templePart", ["pipeSource"], (context, clip) => {
        pipe(context, clip, { source: "left" }, () => sourceTimer(clip));
        clip.vars.hasWater = true;
    });
    add("templePart", ["pipeBlastsDown"], (context, clip) => {
        pipe(context, clip, { left: "left", right: "right" }, () => blastDown(context, clip));
    });
    add("templePart", ["pipeBlastsUp"], (context, clip) => {
        pipe(context, clip, { left: "left", right: "right" }, () => blastPlayer(context, clip, -1));
    });
    add("templePart", ["turret"], (context, clip) => turret(context, clip));
    add("templePart", ["coinBag"], (context, clip) => coinBag(context, clip));
    add("templePart", ["batCounter"], (context) => {
        state(context).batsN = 0;
    });
    add("templePart", ["batDropNorth"], (context, clip) => setBatDropPoint(context, clip, "North"));
    add("templePart", ["batDropSouth"], (context, clip) => setBatDropPoint(context, clip, "South"));
    add("templePart", ["puffle"], (context, clip) => templePuffle(context, clip));
}

function decoration(context, clip) {
    clip.onEnterFrame = () => tileLit(context, clip);
    startPartTint(clip);
}

function setBatDropPoint(context, clip, side) {
    const game = state(context);
    game[`batDropPoint${side}X`] = clip.x + 25;
    game[`batDropPoint${side}Y`] = clip.y + 25;
}

function boulder(context, clip) {
    startPartTint(clip);
    setVars(clip, { currentState: "still", speedMotion: 0 });
    clip.onEnterFrame = () => {
        const vars = clip.vars;
        tileLit(context, clip);
        boulderState(context, clip);
        vars.speedMotion *= 0.9;
        clip.y += vars.speedMotion;
    };
}

function boulderState(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(vars.currentState === "still") {
        if(distanceToPlayer(context, clip) < 150) {
            clip.child("art")?.gotoAndStop("roll");
            vars.currentState = "roll";
            vars.playerfell = false;
        }

        return;
    }

    if(vars.currentState !== "roll" && vars.currentState !== "attack") {
        return;
    }

    vars.speedMotion += 0.6;
    if(game.playerState === "fall") {
        vars.playerfell = true;
    }

    if(vars.currentState === "roll") {
        boulderCatch(context, clip);
    }

    boulderSink(context, clip);
}

function boulderCatch(context, clip) {
    const game = state(context);
    if(distanceToPlayer(context, clip) >= 51) {
        return;
    }

    clip.child("art")?.gotoAndStop("attack");
    clip.vars.currentState = "attack";
    context.engine.player()?.child("art")?.gotoAndStop("hide");
    game.playerTarget = clip;
    game.playerRiding = true;
    game.playerReady = false;
}

function boulderSink(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const tile = tilesOf(context)?.child(`t_${tileCol(game, clip.x)}_${tileCol(game, clip.y)}`);
    if(tile?.vars.behaves !== "water") {
        return;
    }

    if(vars.currentState === "attack") {
        context.engine.player()?.child("art")?.gotoAndStop("fallwater");
    }

    if(vars.currentState === "roll" && vars.playerfell === false && game.outrunDone === false) {
        context.engine.achievementUnlocked("outrun", 0, 0);
    }

    vars.currentState = "sink";
    clip.child("art")?.gotoAndStop("sink");
}

function templeFloater(context, clip, side) {
    const game = state(context);
    const speed = () => (speedOf(game) + random(10)) * side;
    clip.child("art.art")?.gotoAndPlay(random(100));
    resetTint(clip, -255);
    clip.vars.tintLightSinceChange = -255;
    context.engine.updateColor(clip);
    setVars(clip, { motionX: speed(), motionY: 0, solidFloater: false, render: true });
    clip.onEnterFrame = () => {
        driftFloe(context, clip, clip.vars.motionX, () => {
            clip.vars.motionX = speed();
        });
        clip.vars.lightingeffect?.();
    };
}

function pipe(context, clip, turns, onFrame) {
    const game = state(context);
    clip.vars.sendWater = () => sendWater(context, clip, turns);
    clip.onEnterFrame = () => {
        tileLit(context, clip);
        onFrame?.();
    };
    startPartTint(clip);
    setVars(clip, { pipe: true, hasWater: false, motionX: speedOf(game) });
    const art = clip.child("art");
    if(art != null) {
        art.vars.speedBoost = speedOf(game);
    }
}

function sendWater(context, clip, turns) {
    const game = state(context);
    const direction = turns.source ?? turns[clip.vars.flow];
    const step = STEPS[direction] ?? { x: 0, y: 0 };
    const flow = direction ?? clip.vars.flow;
    const next = neighbour(clip, tileCol(game, clip.x) + step.x, tileCol(game, clip.y) + step.y);
    if(next == null) {
        return;
    }

    next.vars.hasWater = true;
    next.vars.flow = flow;
    next?.child("art")?.gotoAndStop("bulge");
}

function sourceTimer(clip) {
    const vars = clip.vars;
    if(vars.hasWater === true) {
        clip.child("art")?.gotoAndStop("bulge");
        vars.hasWater = false;
        vars.waitN = 100;

        return;
    }

    if(vars.waitN > 0) {
        vars.waitN--;
        vars.waitN -= (clip.child("art")?.vars.speedBoost - 2) / 4;

        return;
    }

    vars.hasWater = true;
}

function inBlast(clip, target, direction) {
    const distanceY = target?.y - clip.y;
    if(Math.abs(target?.x - clip.x) >= 30) {
        return false;
    }

    return direction > 0 ? distanceY > 0 && distanceY < 180 : distanceY < 0 && distanceY > -180;
}

function blastPlayer(context, clip, direction) {
    const game = state(context);
    const player = context.engine.player();
    if(clip.vars.blasting !== true || !inBlast(clip, player, direction)) {
        return;
    }

    const particles = context.engine.holder()?.child("particles");
    WATER_SPLASHES.forEach(({ name, forward, sideways }, position) => {
        const splat = particles?.attach("splatwater", name, position + 1);
        splat.setPosition(player?.x + game.tileSize / 2, player?.y + game.tileSize / 2);
        if(splat != null) {
            splat.vars.motionY = forward * direction;
            splat.vars.motionX = sideways;
        }
    });

    player?.setY(player?.y + game.tileSize * direction);
    game.playerReady = false;
    player.child("art")?.gotoAndStop("fallwater");
    game.playerRiding = false;
}

function blastDown(context, clip) {
    const game = state(context);
    blastPlayer(context, clip, 1);
    if(clip.vars.blasting !== true) {
        return;
    }

    const bag = ["coinbagone", "coinbagtwo", "coinbagthree"].map((name) => game[name]).find((target) => Math.abs(target?.x - clip.x) < 30);
    if(bag == null || !inBlast(clip, bag, 1)) {
        return;
    }

    bag?.setY(bag?.y + game.tileSize);
    bag.vars.collected = true;
    bag?.child("art")?.gotoAndStop("fall");
}

function turret(context, clip) {
    const game = state(context);
    startPartTint(clip);
    setVars(clip, {
        speedBoost: speedOf(game) * 0.8,
        looking: false,
        fullcharge: false,
        halfcharge: false,
        behaves: "cannon",
        damageTaken: 0,
        turretActivated: false
    });
    game.turretsDestroyedN = 0;
    clip.onEnterFrame = () => {
        turretFrame(context, clip);
        tileLit(context, clip);
        const tile = tilesOf(context)?.child(`t_${tileCol(game, clip.x)}_${tileCol(game, clip.y)}`);
        if(tile != null) {
            tile.vars.behaves = clip.vars.damageTaken < 3 ? "wall" : "ground";
        }
    };
}

function turretFrame(context, clip) {
    const vars = clip.vars;
    const gun = clip.child("turret");
    if(!(vars.damageTaken < 3)) {
        gun?.gotoAndStop("boom");
        vars.tintLight = 0;

        return;
    }

    clip.child("damage")?.gotoAndStop(vars.damageTaken + 1);
    const distance = distanceToPlayer(context, clip);
    if(vars.turretActivated === false) {
        spotPlayer(context, clip, distance);
    }

    if(vars.looking === true) {
        aimTurret(context, clip);
        return;
    }

    if(vars.turretActivated === false) {
        gun?.setAngle(gun?.angle + vars.speedBoost);
        vars.fullcharge = false;
        vars.halfcharge = false;
        gun?.gotoAndStop("still");
    }
}

function spotPlayer(context, clip, distance) {
    const game = state(context);
    const player = context.engine.player();
    if(!(distance <= 200)) {
        clip.vars.looking = false;
        return;
    }

    context.engine.findAngle(clip.x, clip.y, player?.x, player?.y);
    if(clip.vars.looking === false && Math.abs(game.Angle - clip.child("turret")?.angle) < 8) {
        clip.vars.looking = true;
    }
}

function aimTurret(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const gun = clip.child("turret");
    const player = context.engine.player();
    if(vars.turretActivated === false) {
        vars.turretActivated = true;
        gun?.setAngle(game.Angle);
    }

    if(vars.halfcharge === false) {
        context.engine.findAngle(clip.x, clip.y, player?.x, player?.y);
        gun?.setAngle(game.Angle);
    }

    if(game.playerState === "still" || game.playerState === "land") {
        gun?.gotoAndStop(vars.fullcharge === false ? "charge" : "shoot");
    }
}

function coinBag(context, clip) {
    const game = state(context);
    startPartTint(clip);
    clip.vars.collected = false;
    clip.onEnterFrame = () => {
        lightFromTile(context, clip);
        if(clip.vars.tintLight !== clip.vars.tintLightG) {
            context.engine.updateColor(clip);
        }

        if(clip.vars.collected === false && distanceToPlayer(context, clip) < 10) {
            clip.vars.collected = true;
            clip.child("art")?.gotoAndStop("collected");
        }
    };
    if(game.theme !== "temple") {
        return;
    }

    if(game.levelN === 1 && [1, 2, 3].includes(game.puffleSavedGoal)) {
        clip.vars.bagN = game.puffleSavedGoal;
        return;
    }

    if(game.levelN === 2) {
        claimBag(game, clip);
    }
}

function claimBag(game, clip) {
    const names = ["one", "two", "three"];
    const index = names.findIndex((name) => clip.x === game[`coinbag${name}X`] && clip.y === game[`coinbag${name}Y`]);
    if(index < 0) {
        return;
    }

    game[`coinbag${names[index]}`] = clip;
    clip.vars.bagN = index + 1;
}

function templePuffle(context, clip) {
    const body = clip.child("body");
    resetTint(body, 0);
    clip.onEnterFrame = () => {
        if(onPlayer(context, clip)) {
            const [column, row] = cellCheckpoint(context, clip);
            pickupPuffle(context, clip, 10, column, row);
            clip.remove();

            return;
        }

        if(body == null) {
            return;
        }

        lightFromTile(context, clip, body);
        if(body.vars.tintLightG === -256) {
            body.vars.tintLightG = -255;
        }

        if(body.vars.tintLight !== body.vars.tintLightG) {
            context.engine.updateColor(body);
        }
    };
}
