import { named, placeAt, resetTint, scaleTo, show, state, tileCol, up } from "./pufflerescueClips.js";
import {
    attachMovie,
    getDepth,
    getRotation,
    getX,
    getXScale,
    getY,
    gotoAndPlay,
    gotoAndStop,
    random,
    removeMovieClip,
    setRotation,
    setX,
    setXScale,
    setY,
    stop
} from "./pufflerescueMovie.js";

const FAN_SOUNDS = [[1, "snd100"], [75, "snd75"], [150, "snd50"], [300, "snd25"]];
const PIT_BRIDGES = [[0, 1], [-1, 1], [-2, 1], [1, 1], [2, 1], [0, -1], [-1, -1], [-2, -1], [1, -1], [2, -1]];
const SUNK_BRIDGES = [[0, -1, 1], [0, -1, -1], [0, 1, 1], [0, 1, -1], [-1, 1, -1], [1, 1, 1], [-1, -1, -1], [1, -1, 1]];
const LAUNCHPAD_LIGHTS = [[0, -1], [-1, -1], [1, -1], [1, 0], [-1, 0], [-1, 1], [0, 1], [1, 1]];
const PLATFORM_LINKS = [1, 2, 3, -1, -2, -3];

const BRIDGE_MODES = {
    left: ["tiltR", [[-1, "sunk"], [-2, "tiltL"]]],
    right: ["tiltL", [[1, "sunk"], [2, "tiltR"]]],
    all: ["sunk", [[1, "tiltR"], [2, "flat"], [-1, "tiltL"], [-2, "flat"]]]
};

// pipe turns
const PIPE_TURNS = {
    straightH: { left: ["left", -1, 0], right: ["right", 1, 0] },
    straightV: { up: ["up", 0, -1], down: ["down", 0, 1] },
    rightUp: { right: ["up", 0, -1], down: ["left", -1, 0] },
    rightDown: { right: ["down", 0, 1], up: ["left", -1, 0] },
    upRight: { up: ["right", 1, 0], left: ["down", 0, 1] },
    leftUp: { left: ["up", 0, -1], down: ["right", 1, 0] },
    source: { "*": ["left", -1, 0] }
};

const OCTO_FACES = [
    [23, "right", "left"],
    [68, "downright", "downleft"],
    [113, "down", "down"],
    [158, "downleft", "downright"],
    [181, "left", "right"]
];

const OCTO_FACES_UP = [
    [-23, "right", "left"],
    [-68, "upright", "upleft"],
    [-113, "up", "up"],
    [-158, "upleft", "upright"],
    [-181, "left", "right"]
];

const BALLOON_SPREAD = [[10, 0, -50], [20, 0, 50], [30, -50, 0], [40, 50, 0], [50, -50, -50], [60, 50, -50], [70, -50, 50], [80, 50, 50]];

export function createTileScripts(scene, engine) {
    const ctx = { scene, engine };
    const frames = {};
    const add = (sprite, list, handler) => {
        for(const frame of list) {
            frames[`${sprite}:${frame}`] = (clip) => handler(ctx, clip, frame);
        }
    };

    addVolcanoTiles(add);
    addTempleTiles(add);
    addSnowTiles(add);
    addVolcanoParts(add);
    addTempleParts(add);
    addSnowParts(add);

    return frames;
}

function setVars(clip, values) {
    Object.assign(clip.vars, values);
}

function speedOf(g) {
    return g[`platformSpeed${g.levelN}`];
}

function tilesOf(ctx) {
    return named(ctx.engine.holder(), "environment.tiles");
}

function neighbour(clip, col, row) {
    return named(clip.parent, `t_${col}_${row}`);
}

function ownCell(g, clip) {
    return [tileCol(g, getX(clip), g.tileSize / 2), tileCol(g, getY(clip), g.tileSize / 2)];
}

function onPlayer(ctx, clip) {
    const player = ctx.engine.player();

    return getX(player) - getX(clip) === 0 && getY(player) - getY(clip) === 0;
}

function distanceToPlayer(ctx, clip, offset = 0) {
    const player = ctx.engine.player();
    ctx.engine.findDistance(getX(clip), getY(clip), getX(player) + offset, getY(player) + offset);

    return state(ctx).Distance;
}

function hasNeighbour(ctx, dx, dy, name) {
    ctx.engine.getInfo(dx, dy, name);

    return state(ctx).gotVar === true;
}

// lighting

function startTint(ctx, clip) {
    if(clip.vars.setup === true) {
        return;
    }

    resetTint(clip, -255);
    clip.vars.tintLightSinceChange = -255;
    ctx.engine.updateColor(clip);
    clip.vars.setup = true;
}

function startPartTint(clip) {
    resetTint(clip, 0);
}

function lightingEffect(ctx, clip, skipGap) {
    const g = state(ctx);
    const vars = clip.vars;
    const dist = distanceToPlayer(ctx, clip);
    if(dist === 0) {
        vars.tintLightG = 0;
        if(vars.tintLight !== vars.tintLightG) {
            ctx.engine.updateColor(clip);
            vars.tintLightSinceChange = vars.tintLight;
        }

        return;
    }

    if(dist < 300) {
        fadeTowards(ctx, clip, dist * g.flashLightN, skipGap);
        return;
    }

    vars.tintLightG = -255;
    if(vars.tintLight === -255) {
        return;
    }

    if(dist > 400) {
        vars.tintLight = -255;
    }

    ctx.engine.updateColor(clip);
    vars.tintLightSinceChange = vars.tintLight;
}

function fadeTowards(ctx, clip, goal, skipGap) {
    const vars = clip.vars;
    vars.tintLightG = goal < -100 ? -255 : goal;
    if(vars.tintLight === vars.tintLightG) {
        return;
    }

    const skip = Math.abs(vars.tintLightSinceChange - vars.tintLightG) < skipGap;
    ctx.engine.updateColor(clip, skip);
    if(!skip) {
        vars.tintLightSinceChange = vars.tintLight;
    }
}

function simpleLight(ctx, clip) {
    const g = state(ctx);
    const dist = distanceToPlayer(ctx, clip);
    if(dist < 300) {
        clip.vars.tintLightG = dist * g.flashLightN;
        ctx.engine.updateColor(clip);

        return;
    }

    clip.vars.tintLightG = -255;
    if(clip.vars.tintLight !== -255) {
        ctx.engine.updateColor(clip);
    }
}

function lightFromTile(ctx, clip, target = clip) {
    const g = state(ctx);
    const tile = named(tilesOf(ctx), `t_${tileCol(g, getX(clip))}_${tileCol(g, getY(clip))}`);
    target.vars.tintLightG = tile?.vars.tintLight ?? -256;
}

function tileLit(ctx, clip) {
    lightFromTile(ctx, clip);
    ctx.engine.updateColor(clip);
}

function templeLit(ctx, clip) {
    clip.onEnterFrame = () => lightingEffect(ctx, clip, 2);
}

function lightOnPlayer(ctx, clip) {
    if(onPlayer(ctx, clip)) {
        state(ctx).flashLightN = -0.3;
    }
}

// res swaps

function pickRes(scale, high, low) {
    if(scale > high) {
        return "high";
    }

    if(scale > low) {
        return "low";
    }

    return "crap";
}

function swapRes(clip, targets, scale, high, low) {
    const res = pickRes(scale, high, low);
    if(clip.vars.currentRes === res) {
        return;
    }

    for(const target of targets) {
        gotoAndStop(target, `${res}res`);
    }

    clip.vars.currentRes = res;
}

// puffles brought home

function depositPuffles(ctx, clip, rules) {
    const g = state(ctx);
    const player = ctx.engine.player();
    if(!(g.carryN > 0) || !rules.ready(ctx, clip)) {
        return;
    }

    const count = g.carryN;
    g.carryN = 0;
    show(player, "art.carryon", "empty");
    g.totalPuffles += count;
    rescueMilestone(ctx, rules.milestones);
    if(rules.glow) {
        ctx.engine.showGlow();
    }

    g.checkPointX = Math.floor(getX(player) / g.tileSize);
    g.checkPointY = Math.floor(getY(player) / g.tileSize);
    g.pufflePoints += count;
    const points = (10 + g.pufflePoints) * rules.mult * count;
    g.scoreN += points;
    g.pts = `+ ${points}`;
    ctx.engine.showPoints();
    g[`platformSpeed${g.levelN}`] += count;
    if(g.pufflesSaved === g.puffleSavedGoal) {
        finishLevel(ctx, rules);
    }

    rules.after?.(ctx);
}

function rescueMilestone(ctx, milestones) {
    const name = milestones[state(ctx).totalPuffles];
    if(name != null) {
        ctx.engine.achievementUnlocked(name);
    }
}

function finishLevel(ctx, rules) {
    const g = state(ctx);
    if(rules.stopPlayer) {
        g.playerReady = false;
    }

    g.levelDone = true;
    g[`platformSpeed${g.levelN}`]--;
    if(g[`puffleSavedGoal${g.levelN}`] < 3) {
        g[`puffleSavedGoal${g.levelN}`]++;
    }

    const popup = attachMovie(named(ctx.engine.root(), "hud"), rules.popup, "popup", 10);
    placeAt(popup, 380, 240);
}

function atHome(ctx) {
    const g = state(ctx);
    const player = ctx.engine.player();

    return getX(player) - g.homeX * g.tileSize === 0 && getY(player) - g.homeY * g.tileSize === 0;
}

function hovering(ctx) {
    const z = state(ctx).playerPosZ;

    return z > 99 && z < 110;
}

const HOME_RULES = {
    volcanoe: { ready: (ctx) => atHome(ctx) && hovering(ctx), mult: 3, stopPlayer: true, popup: "popup_stagecomplete", milestones: { 1: "rescue1" } },
    temple: { ready: atHome, mult: 10, popup: "popup_stagecomplete", milestones: { 1: "rescue1" } },
    snow: { ready: atHome, mult: 3, popup: "popup_stagecomplete", milestones: { 1: "rescue1", 30: "rescue30", 60: "rescue60" } }
};

const SECRET_EXIT = {
    ready: (ctx, clip) => onPlayer(ctx, clip) && hovering(ctx),
    mult: 3,
    glow: true,
    stopPlayer: true,
    popup: "popup_secretEntrance",
    milestones: { 1: "rescue1" },
    after: (ctx) => {
        if(state(ctx).secretexitDone === false) {
            ctx.engine.achievementUnlocked("rescue1", 0, 0);
            ctx.engine.achievementUnlocked("secretexit", 0, 0);
        }
    }
};

function homeTile(ctx, clip, theme) {
    clip.vars.onEnterTile = () => depositPuffles(ctx, clip, HOME_RULES[theme]);
}

// puffles picked up

export function pickupPuffle(ctx, clip, mult, checkX, checkY) {
    const g = state(ctx);
    const player = ctx.engine.player();
    g.checkPointX = checkX;
    g.checkPointY = checkY;
    g.carryN++;
    show(player, "art.carryon", "puffle");
    named(player, "art")?.vars.updatePuffle?.();
    g.scoreN += (10 + g.pufflePoints) * mult;
    g.pufflesSaved++;
    ctx.engine.showSaved();
    g.pts = `+ ${(10 + g.pufflePoints) * mult}`;
    ctx.engine.showPoints();
    g.pufflePoints++;
}

function cellCheckpoint(ctx, clip) {
    const g = state(ctx);

    return [Math.floor(getX(clip) / g.tileSize), Math.floor(getY(clip) / g.tileSize)];
}

function cullArt(ctx, clip, bounds, visibleFrame = "show") {
    const gameplay = up(clip, 3);
    const x = getX(clip) + getX(gameplay);
    const y = getY(clip) + getY(gameplay);
    const outside = x < bounds[0] || x > bounds[1] || y < bounds[2] || y > bounds[3];
    if(outside && clip.vars.render === true) {
        show(clip, "art", "hide");
        clip.vars.render = false;

        return;
    }

    if(!outside && clip.vars.render === false) {
        show(clip, "art", visibleFrame);
        clip.vars.render = true;
    }
}

function groundPuffle(ctx, clip, rules) {
    cullArt(ctx, clip, rules.bounds);
    if(clip.vars.render !== true || !onPlayer(ctx, clip)) {
        return;
    }

    if(rules.hover && !hovering(ctx)) {
        return;
    }

    const [col, row] = cellCheckpoint(ctx, clip);
    pickupPuffle(ctx, clip, rules.mult, col, row);
    removeMovieClip(clip);
}

// volcano tiles

function addVolcanoTiles(add) {
    add(74, [1], (ctx, clip) => {
        setVars(clip, { behaves: "ground", unstable: false });
        gotoAndPlay(named(clip, "art"), random(40) + 1);
    });
    add(74, [2, 10, 11, 12, 13], (ctx, clip) => setVars(clip, { behaves: "ground", gravity: "down" }));
    add(74, [3], (ctx, clip) => {
        homeTile(ctx, clip, "volcanoe");
        setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true, finishpoint: true });
    });
    add(74, [4], (ctx, clip) => setVars(clip, { behaves: "ground", gravity: "still" }));
    add(74, [5], (ctx, clip) => {
        clip.onEnterFrame = () => fanFrame(ctx, clip);
        clip.vars.onEnterTile = () => gotoAndPlay(clip.vars.sndcurrent, "playsound");
        setVars(clip, { behaves: "ground", gravity: "up", currentRes: "high" });
    });
    add(74, [6], (ctx, clip) => {
        clip.vars.onEnterTile = () => {};
        setVars(clip, { behaves: "ground", gravity: "weakup" });
        gotoAndPlay(named(clip, "art"), random(21) + 1);
        clip.onEnterFrame = null;
    });
    add(74, [7, 8, 9], (ctx, clip) => {
        setVars(clip, { behaves: "ground", gravity: "weakup" });
        gotoAndPlay(named(clip, "art"), random(21) + 1);
    });
    add(74, [14], (ctx, clip) => setVars(clip, { behaves: "wall", gravity: "cloudwall" }));
    add(74, [16], (ctx, clip) => setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true }));
    add(74, [17], (ctx, clip) => {
        clip.vars.onEnterTile = () => depositPuffles(ctx, clip, SECRET_EXIT);
        setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true });
    });
}

function fanFrame(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const dist = distanceToPlayer(ctx, clip) + Math.round(Math.abs(g.playerPosZ - 100)) * 5;
    const entry = FAN_SOUNDS.find(([limit]) => dist < limit);
    if(entry == null) {
        gotoAndStop(vars.cliprunning, "off");
        vars.cliprunning = "none";
    }

    const sound = entry == null ? null : named(clip, entry[1]);
    if(entry != null && vars.cliprunning !== sound) {
        gotoAndStop(vars.cliprunning, "off");
        vars.cliprunning = sound;
        gotoAndStop(sound, "playsound");
    }

    swapRes(clip, [named(clip, "art.fan.art"), named(clip, "art.art")], getXScale(up(clip, 2)), 110, 90);
}

// temple tiles

function addTempleTiles(add) {
    add(201, [1], (ctx, clip) => {
        clip.vars.onEnterTile = () => footprint(ctx, clip);
        templeLit(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
    });
    add(201, [2], (ctx, clip) => {
        clip.vars.onEnterTile = () => {};
        clip.vars.behaves = "wall";
    });
    add(201, [3], (ctx, clip) => {
        homeTile(ctx, clip, "temple");
        clip.onEnterFrame = () => {
            lightingEffect(ctx, clip, 2);
            lightOnPlayer(ctx, clip);
        };
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
    });
    add(201, [4], (ctx, clip) => {
        clip.onEnterFrame = () => simpleLight(ctx, clip);
        clip.vars.behaves = "wall";
    });
    add(201, [5, 29], (ctx, clip, frame) => {
        clip.vars.behaves = "water";
        if(frame === 29) {
            clip.onEnterFrame = null;
        }
    });
    add(201, [6, 7, 8, 9, 10, 11, 12, 13, 44], (ctx, clip) => {
        clip.vars.behaves = "wall";
    });
    add(201, [14], (ctx, clip) => {
        templeLit(ctx, clip);
        setVars(clip, { behaves: "wall", unstable: false, stopSnowballs: true });
        startTint(ctx, clip);
    });
    add(201, [15], (ctx, clip) => crumbleTile(ctx, clip));
    add(201, [16], (ctx, clip) => {
        clip.vars.onEnterTile = () => {};
        clip.onEnterFrame = () => {
            lightOnPlayer(ctx, clip);
            lightingEffect(ctx, clip, 2);
        };
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
        startTint(ctx, clip);
    });
    add(201, [17], (ctx, clip) => {
        clip.vars.onEnterTile = () => pushPlatform(ctx, clip);
        clip.onEnterFrame = () => simpleLight(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
    });
    add(201, [18, 19, 20, 21, 23, 24, 25, 26], (ctx, clip) => {
        clip.vars.onEnterTile = () => fallInPit(ctx, clip);
        clip.onEnterFrame = () => simpleLight(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
    });
    add(201, [22], (ctx, clip) => {
        templeLit(ctx, clip);
        clip.vars.behaves = "water";
        startTint(ctx, clip);
    });
    add(201, [27], (ctx, clip) => {
        clip.vars.onEnterTile = () => stepOnBridge(ctx, clip);
        clip.onEnterFrame = () => bridgeFrame(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false, bridge: true, currentState: "flat" });
        startTint(ctx, clip);
    });
    add(201, [28], (ctx, clip) => {
        clip.vars.onEnterTile = () => flattenRow(ctx, clip);
        templeLit(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
    });
    add(201, [30], (ctx, clip) => {
        templeLit(ctx, clip);
        clip.vars.behaves = "water";
        setRotation(named(clip, "art"), clip.vars.setR);
    });
    add(201, [31, 32, 33, 34, 35, 36, 37, 38, 40, 41, 42, 43, 45, 48, 49, 50, 51, 53, 54], (ctx, clip, frame) => {
        clip.vars.onEnterTile = () => {};
        templeLit(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
        if(frame === 45) {
            setRotation(named(clip, "art"), 90 * random(4));
        }
    });
    add(201, [39], (ctx, clip) => {
        clip.vars.onEnterTile = () => {
            state(ctx).playerReady = false;
            show(ctx.engine.player(), "art", "teleport");
        };
        clip.vars.behaves = "ground";
    });
    add(201, [46], (ctx, clip) => {
        clip.vars.onEnterTile = () => {};
        setVars(clip, { behaves: "ground", unstable: false });
    });
    add(201, [52], (ctx, clip) => {
        clip.vars.onEnterTile = () => show(clip, "art", "show");
        setVars(clip, { behaves: "ground", unstable: false });
    });
    add(201, [55, 56, 57, 58, 60, 61, 62, 63], (ctx, clip) => {
        clip.vars.onEnterTile = () => {
            state(ctx).launchpadActive = false;
        };
        templeLit(ctx, clip);
        setVars(clip, { behaves: "ground", unstable: false });
        startTint(ctx, clip);
    });
    add(201, [59], (ctx, clip) => launchpad(ctx, clip));
}

function footprint(ctx, clip) {
    const g = state(ctx);
    const art = named(clip, "art");
    gotoAndStop(art, 1);
    gotoAndStop(art, "footprint");
    const turns = { left: 3, right: 1, up: 0, down: 2 };
    setRotation(named(art, "art"), 90 * (turns[g.playerDirection] ?? random(4)));
    const particles = named(ctx.engine.holder(), "environment.particles");
    const mud = attachMovie(particles, "mud", `mud${clip.vars.idN}`, clip.vars.idN);
    const player = ctx.engine.player();
    placeAt(mud, getX(player) + g.tileSize / 2, getY(player) + g.tileSize / 2);
}

function crumbleTile(ctx, clip) {
    const vars = clip.vars;
    vars.onEnterTile = () => {};
    setVars(clip, { behaves: "ground", unstable: true, stopSnowballs: false });
    if(!Number.isFinite(vars.setR)) {
        vars.setR = 90 * random(4);
    }

    setRotation(named(clip, "art"), vars.setR);
    if(vars.forcePlayerDetect !== true) {
        return;
    }

    vars.forcePlayerDetect = false;
    if(getX(clip) === getX(ctx.engine.player()) && getY(clip) === getY(ctx.engine.player())) {
        show(clip, "art", "crack");
    }
}

function pushPlatform(ctx, clip) {
    ctx.engine.getInfo(1, 0, "behaves");
    if(state(ctx).gotVar !== "ground") {
        return;
    }

    const [col, row] = ownCell(state(ctx), clip);
    gotoAndStop(neighbour(clip, col + 1, row), 14);
    gotoAndStop(clip, 1);
}

function setBridge(tile, next) {
    if(tile == null) {
        return;
    }

    show(tile, "art", `${next}From${tile.vars.currentState}`);
    tile.vars.currentState = next;
}

function fallInPit(ctx, clip) {
    const g = state(ctx);
    g.playerReady = false;
    ctx.engine.centerOnTile();
    show(ctx.engine.player(), "art", "fallpit");
    g.platformPause = true;
    g.playerRiding = false;
    const [col, row] = ownCell(g, clip);
    for(const [dx, dy] of PIT_BRIDGES) {
        if(hasNeighbour(ctx, dx, dy, "bridge")) {
            setBridge(neighbour(clip, col + dx, row + dy), "flat");
        }
    }
}

function bridgeMode(ctx) {
    let mode = "all";
    if(!hasNeighbour(ctx, 1, 0, "bridge")) {
        mode = "left";
    }

    if(!hasNeighbour(ctx, -1, 0, "bridge")) {
        mode = "right";
    }

    return mode;
}

function stepOnBridge(ctx, clip) {
    const [own, links] = BRIDGE_MODES[bridgeMode(ctx)];
    const [col, row] = ownCell(state(ctx), clip);
    setBridge(clip, own);
    for(const [dx, next] of links) {
        if(hasNeighbour(ctx, dx, 0, "bridge")) {
            setBridge(neighbour(clip, col + dx, row), next);
        }
    }
}

function bridgeFrame(ctx, clip) {
    const g = state(ctx);
    lightingEffect(ctx, clip, 2);
    if(clip.vars.currentState !== "sunk" || g.playerReady !== false) {
        return;
    }

    if(named(ctx.engine.player(), "art")?.vars.playerState !== "fall") {
        return;
    }

    setBridge(clip, "flat");
    const [col, row] = ownCell(g, clip);
    for(const [dx, dy, step] of SUNK_BRIDGES) {
        const tile = neighbour(clip, col + step, row);
        if(hasNeighbour(ctx, dx, dy, "bridge") && tile?.vars.currentState !== "flat") {
            setBridge(tile, "flat");
        }
    }
}

function flattenRow(ctx, clip) {
    const [col, row] = ownCell(state(ctx), clip);
    for(const dx of PLATFORM_LINKS) {
        if(hasNeighbour(ctx, dx, 0, "bridge")) {
            setBridge(neighbour(clip, col + dx, row), "flat");
        }
    }
}

function launchpad(ctx, clip) {
    const g = state(ctx);
    clip.vars.onEnterTile = () => launchBat(ctx, clip);
    templeLit(ctx, clip);
    setVars(clip, { behaves: "ground", unstable: false });
    if(g.launchpads !== 1) {
        g.launchpads = 0;
    }

    g.launchpads++;
    if(g.launchpads <= 2) {
        g[`launchpad${g.launchpads}X`] = getX(clip) + 25;
        g[`launchpad${g.launchpads}Y`] = getY(clip) + 25;
    }

    startTint(ctx, clip);
}

function launchBat(ctx, clip) {
    const g = state(ctx);
    g.launchpadActive = true;
    const [col, row] = ownCell(g, clip);
    for(const [dx, dy] of LAUNCHPAD_LIGHTS) {
        const tile = neighbour(clip, col + dx, row + dy);
        if(tile != null) {
            tile.vars.tintLight = 0;
        }
    }

    g.batN++;
    const holder = named(ctx.engine.holder(), "environmentUpper.parts.t_0_0.batholder");
    const bat = attachMovie(holder, "bat", `bat${g.batN}`, g.batN);
    placeAt(bat, getX(clip) + 50, getY(clip) - 300);
}

// snow tiles

function addSnowTiles(add) {
    add(319, [1], (ctx, clip) => setVars(clip, { behaves: "ground", unstable: false }));
    add(319, [2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 17, 18, 19, 20], (ctx, clip) => {
        clip.vars.behaves = "water";
    });
    add(319, [3], (ctx, clip) => {
        homeTile(ctx, clip, "snow");
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
    });
    add(319, [13], (ctx, clip) => setVars(clip, { behaves: "ground", sharkbait: true, unstable: false }));
    add(319, [15], (ctx, clip) => {
        setVars(clip, { behaves: "ground", unstable: true });
        setRotation(named(clip, "art"), 90 * random(4));
    });
    add(319, [16], (ctx, clip) => setVars(clip, { behaves: "ground", unstable: false, checkpoint: true }));
    add(319, [21], (ctx, clip) => {
        setVars(clip, { behaves: "ground", unstable: false });
        state(ctx).secretkeyhole = clip;
    });
}

// floes and platforms

function occupy(tiles, col, row, clip) {
    const tile = named(tiles, `t_${col}_${row}`);
    if(tile == null) {
        return;
    }

    if(tile.vars.occupied === false) {
        tile.vars.occupied = true;
        tile.vars.occupee = clip;

        return;
    }

    if(tile.vars.occupied === true && tile.vars.occupee !== clip && tile.vars.occupieLine === false) {
        tile.vars.nextoccupee = clip;
        tile.vars.occupieLine = true;
    }
}

function release(tiles, col, row, clip) {
    const tile = named(tiles, `t_${col}_${row}`);
    if(tile == null || tile.vars.occupee !== clip) {
        return;
    }

    if(tile.vars.occupieLine === true) {
        tile.vars.occupee = tile.vars.nextoccupee;
        tile.vars.occupieLine = false;

        return;
    }

    if(tile.vars.occupieLine === false) {
        tile.vars.occupied = false;
        tile.vars.occupee = undefined;
    }
}

function driftFloe(ctx, clip, step, onWrap) {
    const g = state(ctx);
    const tiles = named(up(clip, 2), "tiles");
    const width = g.levelMap[0].length;
    if(g.platformPause === false) {
        setX(clip, getX(clip) + step);
    }

    let col = tileCol(g, getX(clip));
    const row = tileCol(g, getY(clip));
    if(step > 0) {
        occupy(tiles, col + 1, row, clip);
        release(tiles, col - 1, row, clip);
    }

    if(step < 0) {
        occupy(tiles, col, row, clip);
        col += 2;
        if(col > width) {
            col -= width + 1;
        }

        release(tiles, col, row, clip);
    }

    wrapFloe(ctx, clip, step, onWrap);
}

function wrapFloe(ctx, clip, step, onWrap) {
    const g = state(ctx);
    const span = g.levelMap[0].length * g.tileSize;
    if(step > 0 && getX(clip) > span) {
        setX(clip, getX(clip) - (span + g.tileSize));
        onWrap?.();

        return;
    }

    if(step < 0 && getX(clip) < -g.tileSize) {
        setX(clip, getX(clip) + span + g.tileSize);
        onWrap?.();
    }
}

function hideBalanced(ctx, clip) {
    if(state(ctx).tileBalanced === clip) {
        show(clip, "art", "hide");
        clip.vars.render = false;
    }
}

// buoys
function buoyFrame(ctx, clip) {
    const g = state(ctx);
    cullArt(ctx, clip, [-50, 760, -50, 480], "still");
    if(clip.vars.render !== true || distanceToPlayer(ctx, clip) >= 40) {
        return;
    }

    show(clip, "art", "bump");
    const playerX = getX(ctx.engine.player());
    const side = buoySide(g, playerX < getX(clip));
    shiftRider(ctx, side);
    if(side.fall) {
        dropRider(ctx);
    }
}

function buoySide(g, playerLeft) {
    if(g.playerState === "land" && g.playerDirection === "right") {
        return { dx: -1, fall: false };
    }

    if(g.playerState === "land" && g.playerDirection === "left") {
        return { dx: 1, fall: false };
    }

    if(g.playerState === "land") {
        return { dx: playerLeft ? -1 : 1, fall: true };
    }

    return { dx: -1, fall: true };
}

function shiftRider(ctx, side) {
    const g = state(ctx);
    const player = ctx.engine.player();
    setX(player, getX(player) + side.dx * g.tileSize);
    g.playerTargetOffsetX += side.dx * g.tileSize;
}

function dropRider(ctx) {
    const g = state(ctx);
    if(g.playerRiding !== true || g.playerTarget?.vars.solidFloater !== false) {
        return;
    }

    g.playerReady = false;
    const art = named(ctx.engine.player(), "art");
    gotoAndStop(art, "still");
    gotoAndStop(art, "fallwater");
    g.playerRiding = false;
}

// volcano parts

function addVolcanoParts(add) {
    add(1541, [1], (ctx, clip) => {
        clip.vars.generateBalloon = (offsetX, offsetY, offsetD, continous) => generateBalloon(ctx, clip, offsetX, offsetY, offsetD, continous);
        stop(clip);
    });
    add(1541, [2], (ctx, clip) => octopus(ctx, clip));
    add(1541, [3], (ctx, clip) => {
        setVars(clip, { waitN: random(100), started: false });
        clip.onEnterFrame = () => {
            if(clip.vars.started !== false) {
                return;
            }

            if(clip.vars.waitN > 0) {
                clip.vars.waitN--;
                return;
            }

            clip.vars.started = true;
            clip.vars.generateBalloon();
        };
    });
    add(1541, [4], (ctx, clip) => {
        setVars(clip, { activated: false, krakenGone: false, frameCount: 0, bubbleN: 0 });
        clip.onEnterFrame = () => krakenFrame(ctx, clip);
    });
    add(1541, [38], (ctx, clip) => {
        const g = state(ctx);
        [g.specialCheckPointX, g.specialCheckPointY] = cellCheckpoint(ctx, clip);
    });
    add(1541, [39], (ctx, clip) => puffleBalloon(ctx, clip));
    add(1541, [40], (ctx, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => groundPuffle(ctx, clip, { bounds: [-20, 730, -20, 450], mult: 3, hover: true });
    });

    for(const sprite of [1541, 2069]) {
        add(sprite, [31], (ctx, clip) => setVars(clip, { moveDirection: "up" }));
        add(sprite, [32], (ctx, clip) => setVars(clip, { moveDirection: "down" }));
        add(sprite, [33], (ctx, clip) => setVars(clip, { moveDirection: "left" }));
        add(sprite, [34], (ctx, clip) => setVars(clip, { moveDirection: "right" }));
    }
}

function numberOr(value) {
    return Number.isFinite(value) ? value : 0;
}

function generateBalloon(ctx, clip, offsetX, offsetY, offsetD, continous) {
    const depth = getDepth(clip) + numberOr(offsetD);
    const x = getX(clip) + 25 + numberOr(offsetX);
    const y = getY(clip) + 25 + numberOr(offsetY);
    const balloon = attachMovie(clip.parent, "skyballoon", `skyballoon${depth}`, depth + 1000);
    const twinHolder = named(ctx.engine.holder(), "aboveHolder.balloonHolder");
    const twin = attachMovie(twinHolder, "skyballoontwin", `twin${depth}`, depth);
    const roll = random(101);
    const spread = BALLOON_SPREAD.find(([limit]) => roll < limit) ?? [0, 0, 0];
    for(const target of [balloon, twin]) {
        placeAt(target, x + spread[1], y + spread[2]);
        scaleTo(target, 0);
    }

    if(balloon == null) {
        return;
    }

    balloon.vars.master = clip;
    clip.vars.continous = continous;
    balloon.vars.twin = twin;
}

function krakenFrame(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(vars.activated === false) {
        if(g.pufflePoints === 1) {
            vars.activated = true;
            const kraken = attachMovie(named(ctx.engine.holder(), "environment.bottombit"), "kraken", "krakensquid", 1);
            vars.kraken = kraken;
            placeAt(kraken, getX(clip), getY(clip));
            gotoAndStop(kraken, "show");
        }

        return;
    }

    if(vars.krakenGone !== false) {
        return;
    }

    const kraken = vars.kraken;
    setY(kraken, getY(kraken) - 3);
    scaleTo(kraken, Math.round(getY(kraken) / 10));
    if(getY(kraken) <= 100) {
        gotoAndStop(kraken, "gone");
        vars.krakenGone = true;

        return;
    }

    vars.frameCount++;
    if(vars.frameCount >= 50) {
        vars.frameCount = 0;
        vars.bubbleN++;
        generateBalloon(ctx, clip, getX(kraken) - getX(clip), getY(kraken) - getY(clip), vars.bubbleN, false);
    }
}

function octopus(ctx, clip) {
    const g = state(ctx);
    const max = { 1: 19, 2: 17 }[g.levelN];
    setVars(clip, { octoState: "idle", floatDirection: "right", dN: getDepth(clip), speed: speedOf(g) });
    if(clip.vars.speed < 16 && clip.vars.speed > max) {
        clip.vars.speed = max;
    }

    clip.onEnterFrame = () => {
        octoSteer(ctx, clip);
        octoMove(clip);
        octoAttack(ctx, clip);
        octoFace(ctx, clip);
        octoRes(clip);
    };
}

function octoProbe(g, clip) {
    const x = getX(clip);
    const y = getY(clip);
    const probes = {
        up: [x + 25, y + 50],
        down: [x + 25, y],
        left: [x + 50, y + 25],
        right: [x, y + 25]
    };
    const probe = probes[clip.vars.floatDirection];
    if(probe == null) {
        return [NaN, NaN];
    }

    return [tileCol(g, probe[0]), tileCol(g, probe[1])];
}

function octoSteer(ctx, clip) {
    const g = state(ctx);
    const [col, row] = octoProbe(g, clip);
    const marker = named(ctx.engine.holder(), `environment.parts.t_${col}_${row}`);
    const direction = marker?.vars.moveDirection;
    if(direction == null || !["up", "down", "left", "right"].includes(direction)) {
        return;
    }

    if(clip.vars.floatDirection !== direction) {
        placeAt(clip, getX(marker), getY(marker));
        clip.vars.floatDirection = direction;
    }
}

function octoMove(clip) {
    const vars = clip.vars;
    const steps = { up: [0, -1], down: [0, 1], right: [1, 0], left: [-1, 0] };
    const step = steps[vars.floatDirection];
    if(step == null) {
        return;
    }

    setX(clip, getX(clip) + step[0] * vars.speed);
    setY(clip, getY(clip) + step[1] * vars.speed);
    if(step[0] !== 0 && vars.octoState !== "attack") {
        setXScale(named(clip, "art"), 100 * step[0]);
    }
}

function octoAttack(ctx, clip) {
    const g = state(ctx);
    const player = ctx.engine.player();
    ctx.engine.findDistance(getX(player) + 25, getY(player) + 25, getX(clip) + 25, getY(clip) + 25);
    if(g.playerAbove !== false || g.platformPause !== false) {
        return;
    }

    if(g.Distance < 80) {
        grabbedByOcto(ctx, clip);
        return;
    }

    if(g.Distance < 160 && clip.vars.octoState !== "charging") {
        clip.vars.octoState = "charging";
        show(clip, "art", "charge");
    }
}

function grabbedByOcto(ctx, clip) {
    const g = state(ctx);
    const player = ctx.engine.player();
    g.playerPosZ = 100;
    g.playerMotionZ = 0;
    g.playerReady = false;
    setRotation(named(player, "art"), 0);
    g.playerDirection = "up";
    show(player, "art", "fallwater");
    g.platformPause = true;
    g.playerRiding = false;
    show(clip, "art", "kapow");
    ctx.engine.findAngle(getX(clip) + 25, getY(clip) + 25, getX(player) + 25, getY(player) + 25);
    clip.vars.octoState = "attack";
    setXScale(named(clip, "art"), getX(clip) > getX(player) ? -100 : 100);
}

function octoFace(ctx, clip) {
    if(clip.vars.octoState !== "charging") {
        return;
    }

    const g = state(ctx);
    const player = ctx.engine.player();
    ctx.engine.findAngle(getX(clip) + 25, getY(clip) + 25, getX(player) + 25, getY(player) + 25);
    const angle = g.Angle;
    const facingRight = getXScale(named(clip, "art")) === 100;
    const entry = angle > 0 ? OCTO_FACES.find(([limit]) => angle < limit) : OCTO_FACES_UP.find(([limit]) => angle > limit);
    if(entry == null) {
        return;
    }

    show(clip, "art.art.octoface", facingRight ? entry[1] : entry[2]);
}

function octoRes(clip) {
    if(clip.vars.octoState !== "idle" || named(clip, "art.art.art")?.vars.ready !== true) {
        return;
    }

    swapRes(clip, [named(clip, "art.art")], getXScale(up(clip, 2)), 110, 90);
}

function puffleBalloon(ctx, clip) {
    const g = state(ctx);
    g.balloonList.push(clip);
    setVars(clip, {
        posZ: 100,
        startX: getX(clip),
        startY: getY(clip),
        goalX: getX(clip),
        goalY: getY(clip),
        motionX: 0,
        motionY: 0,
        collected: false,
        speed: speedOf(g) / 20
    });
    clip.onEnterFrame = () => {
        if(clip.vars.collected === false) {
            wanderBalloon(ctx, clip);
            catchBalloon(ctx, clip);
        }
    };
}

function wanderBalloon(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    ctx.engine.findDistance(getX(clip), getY(clip), vars.goalX, vars.goalY);
    if(g.Distance > 100) {
        ctx.engine.findAngle(getX(clip), getY(clip), vars.goalX, vars.goalY);
        ctx.engine.findMotionFromAngle(g.Angle, vars.speed);
        vars.motionX += g.pushX;
        vars.motionY += g.pushY;
    }

    if(!(g.Distance > 100)) {
        vars.goalX = vars.startX + random(1001) - 500;
        vars.goalY = vars.startY + random(1001) - 500;
    }

    vars.motionX *= 0.9;
    vars.motionY *= 0.9;
    setX(clip, getX(clip) + vars.motionX);
    setY(clip, getY(clip) + vars.motionY);
}

function catchBalloon(ctx, clip) {
    const g = state(ctx);
    if(!(g.playerPosZ > 109 && g.playerPosZ < 115) || distanceToPlayer(ctx, clip, 25) >= 80) {
        return;
    }

    g.playerMotionZ = 10;
    show(clip, "balloon", "pop");
    pickupPuffle(ctx, clip, 3, g.specialCheckPointX, g.specialCheckPointY);
    show(clip, "puffle", "hide");
    clip.vars.collected = true;
}

// temple parts

function addTempleParts(add) {
    add(1915, [1], (ctx, clip) => {
        clip.vars.lightingeffect = () => lightingEffect(ctx, clip, 5);
        stop(clip);
    });
    add(1915, [2], (ctx, clip) => boulder(ctx, clip));
    add(1915, [7, 8], (ctx, clip, frame) => templeFloater(ctx, clip, frame === 7 ? -1 : 1));
    add(1915, [10, 11, 12, 13], (ctx, clip, frame) => {
        clip.onEnterFrame = () => tileLit(ctx, clip);
        if(frame === 12) {
            gotoAndStop(named(clip, "art"), random(4) + 1);
        }

        startPartTint(clip);
    });
    add(1915, [14, 20, 23, 24], (ctx, clip, frame) => pipe(ctx, clip, "straightH", frame));
    add(1915, [15, 21], (ctx, clip) => pipe(ctx, clip, "straightV"));
    add(1915, [16], (ctx, clip) => pipe(ctx, clip, "rightUp"));
    add(1915, [17], (ctx, clip) => pipe(ctx, clip, "rightDown"));
    add(1915, [18], (ctx, clip) => pipe(ctx, clip, "upRight"));
    add(1915, [19], (ctx, clip) => pipe(ctx, clip, "leftUp"));
    add(1915, [22], (ctx, clip) => {
        pipe(ctx, clip, "source");
        clip.vars.hasWater = true;
    });
    add(1915, [25], (ctx, clip) => turret(ctx, clip));
    add(1915, [27], (ctx, clip) => coinBag(ctx, clip));
    add(1915, [28], (ctx) => {
        state(ctx).batsN = 0;
    });
    add(1915, [31, 32], (ctx, clip, frame) => {
        const g = state(ctx);
        const side = frame === 31 ? "North" : "South";
        g[`batDropPoint${side}X`] = getX(clip) + 25;
        g[`batDropPoint${side}Y`] = getY(clip) + 25;
    });
    add(1915, [40], (ctx, clip) => templePuffle(ctx, clip));
}

function boulder(ctx, clip) {
    startPartTint(clip);
    setVars(clip, { currentState: "still", speedMotion: 0 });
    clip.onEnterFrame = () => {
        const vars = clip.vars;
        tileLit(ctx, clip);
        boulderState(ctx, clip);
        vars.speedMotion *= 0.9;
        setY(clip, getY(clip) + vars.speedMotion);
    };
}

function boulderState(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(vars.currentState === "still") {
        if(distanceToPlayer(ctx, clip) < 150) {
            show(clip, "art", "roll");
            vars.currentState = "roll";
            vars.playerfell = false;
        }

        return;
    }

    if(vars.currentState !== "roll" && vars.currentState !== "attack") {
        return;
    }

    vars.speedMotion += 0.6;
    if(g.playerState === "fall") {
        vars.playerfell = true;
    }

    if(vars.currentState === "roll") {
        boulderCatch(ctx, clip);
    }

    boulderSink(ctx, clip);
}

function boulderCatch(ctx, clip) {
    const g = state(ctx);
    if(distanceToPlayer(ctx, clip) >= 51) {
        return;
    }

    show(clip, "art", "attack");
    clip.vars.currentState = "attack";
    show(ctx.engine.player(), "art", "hide");
    g.playerTarget = clip;
    g.playerRiding = true;
    g.playerReady = false;
}

function boulderSink(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const tile = named(tilesOf(ctx), `t_${tileCol(g, getX(clip))}_${tileCol(g, getY(clip))}`);
    if(tile?.vars.behaves !== "water") {
        return;
    }

    if(vars.currentState === "attack") {
        show(ctx.engine.player(), "art", "fallwater");
    }

    if(vars.currentState === "roll" && vars.playerfell === false && g.outrunDone === false) {
        ctx.engine.achievementUnlocked("outrun", 0, 0);
    }

    vars.currentState = "sink";
    show(clip, "art", "sink");
}

function templeFloater(ctx, clip, side) {
    const g = state(ctx);
    const speed = () => (speedOf(g) + random(10)) * side;
    gotoAndPlay(named(clip, "art.art"), random(100));
    resetTint(clip, -255);
    clip.vars.tintLightSinceChange = -255;
    ctx.engine.updateColor(clip);
    setVars(clip, { motionX: speed(), motionY: 0, solidFloater: false, render: true });
    clip.onEnterFrame = () => {
        driftFloe(ctx, clip, clip.vars.motionX, () => {
            clip.vars.motionX = speed();
        });
        clip.vars.lightingeffect?.();
    };
}

function pipe(ctx, clip, kind, frame) {
    const g = state(ctx);
    clip.vars.sendWater = () => sendWater(ctx, clip, PIPE_TURNS[kind]);
    clip.onEnterFrame = () => {
        tileLit(ctx, clip);
        pipeExtra(ctx, clip, kind, frame);
    };
    startPartTint(clip);
    setVars(clip, { pipe: true, hasWater: false, motionX: speedOf(g) });
    const art = named(clip, "art");
    if(art != null) {
        art.vars.speedBoost = speedOf(g);
    }
}

function pipeExtra(ctx, clip, kind, frame) {
    if(kind === "source") {
        sourceTimer(clip);
        return;
    }

    if(frame === 23 && clip.vars.blasting === true) {
        blastDown(ctx, clip);
        return;
    }

    if(frame === 24 && clip.vars.blasting === true) {
        blastPlayer(ctx, clip, -1);
    }
}

function sendWater(ctx, clip, turns) {
    const g = state(ctx);
    let col = tileCol(g, getX(clip));
    let row = tileCol(g, getY(clip));
    const turn = turns["*"] ?? turns[clip.vars.flow];
    if(turn != null) {
        clip.vars.flow = turn[0];
        col += turn[1];
        row += turn[2];
    }

    const next = neighbour(clip, col, row);
    if(next == null) {
        return;
    }

    next.vars.hasWater = true;
    next.vars.flow = clip.vars.flow;
    show(next, "art", "bulge");
}

function sourceTimer(clip) {
    const vars = clip.vars;
    if(vars.hasWater === true) {
        show(clip, "art", "bulge");
        vars.hasWater = false;
        vars.waitN = 100;

        return;
    }

    if(vars.waitN > 0) {
        vars.waitN--;
        vars.waitN -= (named(clip, "art")?.vars.speedBoost - 2) / 4;

        return;
    }

    vars.hasWater = true;
}

function inBlast(clip, target, dir) {
    const dy = getY(target) - getY(clip);
    if(Math.abs(getX(target) - getX(clip)) >= 30) {
        return false;
    }

    return dir > 0 ? dy > 0 && dy < 180 : dy < 0 && dy > -180;
}

function blastPlayer(ctx, clip, dir) {
    const g = state(ctx);
    const player = ctx.engine.player();
    if(!inBlast(clip, player, dir)) {
        return;
    }

    const particles = named(ctx.engine.holder(), "particles");
    const splashes = [[12, 0], [6, 5], [6, -5], [8, 0]];
    for(let i = 0; i < splashes.length; i++) {
        const splat = attachMovie(particles, "splatwater", i === 0 ? "splat" : `splat${i + 1}`, i + 1);
        placeAt(splat, getX(player) + g.tileSize / 2, getY(player) + g.tileSize / 2);
        if(splat != null) {
            splat.vars.motionY = splashes[i][0] * dir;
            splat.vars.motionX = splashes[i][1];
        }
    }

    setY(player, getY(player) + g.tileSize * dir);
    g.playerReady = false;
    show(player, "art", "fallwater");
    g.playerRiding = false;
}

function blastDown(ctx, clip) {
    const g = state(ctx);
    blastPlayer(ctx, clip, 1);
    const bag = ["coinbagone", "coinbagtwo", "coinbagthree"].map((name) => g[name]).find((target) => Math.abs(getX(target) - getX(clip)) < 30);
    if(bag == null || !inBlast(clip, bag, 1)) {
        return;
    }

    setY(bag, getY(bag) + g.tileSize);
    bag.vars.collected = true;
    show(bag, "art", "fall");
}

function turret(ctx, clip) {
    const g = state(ctx);
    startPartTint(clip);
    setVars(clip, {
        speedBoost: speedOf(g) * 0.8,
        looking: false,
        fullcharge: false,
        halfcharge: false,
        behaves: "cannon",
        damageTaken: 0,
        turretActivated: false
    });
    g.turretsDestroyedN = 0;
    clip.onEnterFrame = () => {
        turretFrame(ctx, clip);
        tileLit(ctx, clip);
        const tile = named(tilesOf(ctx), `t_${tileCol(g, getX(clip))}_${tileCol(g, getY(clip))}`);
        if(tile != null) {
            tile.vars.behaves = clip.vars.damageTaken < 3 ? "wall" : "ground";
        }
    };
}

function turretFrame(ctx, clip) {
    const vars = clip.vars;
    const gun = named(clip, "turret");
    if(!(vars.damageTaken < 3)) {
        gotoAndStop(gun, "boom");
        vars.tintLight = 0;

        return;
    }

    gotoAndStop(named(clip, "damage"), vars.damageTaken + 1);
    const dist = distanceToPlayer(ctx, clip);
    if(vars.turretActivated === false) {
        spotPlayer(ctx, clip, dist);
    }

    if(vars.looking === true) {
        aimTurret(ctx, clip);
        return;
    }

    if(vars.turretActivated === false) {
        setRotation(gun, getRotation(gun) + vars.speedBoost);
        vars.fullcharge = false;
        vars.halfcharge = false;
        gotoAndStop(gun, "still");
    }
}

function spotPlayer(ctx, clip, dist) {
    const g = state(ctx);
    const player = ctx.engine.player();
    if(!(dist <= 200)) {
        clip.vars.looking = false;
        return;
    }

    ctx.engine.findAngle(getX(clip), getY(clip), getX(player), getY(player));
    if(clip.vars.looking === false && Math.abs(g.Angle - getRotation(named(clip, "turret"))) < 8) {
        clip.vars.looking = true;
    }
}

function aimTurret(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const gun = named(clip, "turret");
    const player = ctx.engine.player();
    if(vars.turretActivated === false) {
        vars.turretActivated = true;
        setRotation(gun, g.Angle);
    }

    if(vars.halfcharge === false) {
        ctx.engine.findAngle(getX(clip), getY(clip), getX(player), getY(player));
        setRotation(gun, g.Angle);
    }

    if(g.playerState === "still" || g.playerState === "land") {
        gotoAndStop(gun, vars.fullcharge === false ? "charge" : "shoot");
    }
}

function coinBag(ctx, clip) {
    const g = state(ctx);
    startPartTint(clip);
    clip.vars.collected = false;
    clip.onEnterFrame = () => {
        lightFromTile(ctx, clip);
        if(clip.vars.tintLight !== clip.vars.tintLightG) {
            ctx.engine.updateColor(clip);
        }

        if(clip.vars.collected === false && distanceToPlayer(ctx, clip) < 10) {
            clip.vars.collected = true;
            show(clip, "art", "collected");
        }
    };
    if(g.theme !== "temple") {
        return;
    }

    if(g.levelN === 1 && [1, 2, 3].includes(g.puffleSavedGoal)) {
        clip.vars.bagN = g.puffleSavedGoal;
        return;
    }

    if(g.levelN === 2) {
        claimBag(g, clip);
    }
}

function claimBag(g, clip) {
    const names = ["one", "two", "three"];
    const idx = names.findIndex((name) => getX(clip) === g[`coinbag${name}X`] && getY(clip) === g[`coinbag${name}Y`]);
    if(idx < 0) {
        return;
    }

    g[`coinbag${names[idx]}`] = clip;
    clip.vars.bagN = idx + 1;
}

function templePuffle(ctx, clip) {
    const body = named(clip, "body");
    resetTint(body, 0);
    clip.onEnterFrame = () => {
        if(onPlayer(ctx, clip)) {
            const [col, row] = cellCheckpoint(ctx, clip);
            pickupPuffle(ctx, clip, 10, col, row);
            removeMovieClip(clip);

            return;
        }

        if(body == null) {
            return;
        }

        lightFromTile(ctx, clip, body);
        if(body.vars.tintLightG === -256) {
            body.vars.tintLightG = -255;
        }

        if(body.vars.tintLight !== body.vars.tintLightG) {
            ctx.engine.updateColor(body);
        }
    };
}

// snow parts

function addSnowParts(add) {
    add(2069, [2, 3], (ctx, clip, frame) => snowFloe(ctx, clip, frame === 2 ? 1 : -1, false));
    add(2069, [4], (ctx, clip) => {
        clip.vars.pushDirection = "right";
        clip.onEnterFrame = () => pusherFrame(ctx, clip);
    });
    add(2069, [5, 7, 10], (ctx, clip) => snowFloe(ctx, clip, 1, true));
    add(2069, [6, 8, 11], (ctx, clip) => snowFloe(ctx, clip, -1, true));
    add(2069, [9, 12], (ctx, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => buoyFrame(ctx, clip);
    });
    add(2069, [30], (ctx, clip) => shark(ctx, clip));
    add(2069, [40], (ctx, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => groundPuffle(ctx, clip, { bounds: [-50, 760, -50, 480], mult: 3, hover: false });
    });
}

function snowFloe(ctx, clip, side, solid) {
    const g = state(ctx);
    setVars(clip, { motionX: speedOf(g) * side, motionY: 0, solidFloater: solid, render: true });
    const force = side > 0 ? ctx.engine.forceLeft : ctx.engine.forceRight;
    clip.onEnterFrame = () => {
        if(solid) {
            cullArt(ctx, clip, [-50, 760, -50, 480]);
        }

        hideBalanced(ctx, clip);
        driftFloe(ctx, clip, speedOf(g) * side, () => {
            if(solid && g.playerTarget === clip) {
                force();
            }
        });
    };
}

function pusherFrame(ctx, clip) {
    const g = state(ctx);
    const player = ctx.engine.player();
    const playerX = getX(player);
    const dist = distanceToPlayer(ctx, clip);
    if((dist > 100 || getY(player) !== getY(clip)) && getX(clip) !== playerX) {
        clip.vars.pushDirection = getX(clip) < playerX ? "right" : "left";
    }

    if(!(dist < 40)) {
        return;
    }

    show(clip, "art", "bump");
    const right = clip.vars.pushDirection === "right";
    placeAt(player, getX(clip) + (right ? 50 : -50), getY(clip));
    g.playerReady = false;
    const art = named(player, "art");
    gotoAndStop(art, "still");
    gotoAndStop(art, "fallwater");
    gotoAndStop(named(art, "penguin"), right ? "left" : "right");
    g.playerDirection = right ? "left" : "right";
    setXScale(art, right ? -100 : 100);
    g.playerRiding = false;
    player.vars.hitBuoy = right ? "right" : "left";
}

const SHARK_LOOK = {
    up: [25, 0, 0, -1],
    down: [25, 50, 0, 1],
    right: [50, 25, 1, 0],
    left: [0, 25, -1, 0]
};

function shark(ctx, clip) {
    const g = state(ctx);
    setVars(clip, { swimDirection: "right", swim: true, render: true, eatenN: 0 });
    const start = named(up(clip, 2), `tiles.t_${tileCol(g, getX(clip), 25)}_${tileCol(g, getY(clip), 25)}`);
    if(start?.vars.behaves === "ground") {
        gotoAndStop(start, 14);
        start.vars.shark = clip;
        start.vars.countN = clip.vars.eatenN;
    }

    clip.onEnterFrame = () => {
        sharkCull(ctx, clip);
        if(clip.vars.swim === true) {
            sharkTurn(ctx, clip);
            sharkSwim(ctx, clip);
        }
    };
}

function sharkCull(ctx, clip) {
    const gameplay = up(clip, 3);
    const x = getX(clip) + getX(gameplay);
    const y = getY(clip) + getY(gameplay);
    const outside = x < -50 || x > 760 || y < -50 || y > 480;
    const art = named(clip, "art");
    if(outside && clip.vars.render === true) {
        art?.vars.renderFalse?.();
        clip.vars.render = false;

        return;
    }

    if(!outside && clip.vars.render === false) {
        art?.vars.renderTrue?.();
        clip.vars.render = true;
    }
}

function sharkTurn(ctx, clip) {
    const g = state(ctx);
    if(SHARK_LOOK[clip.vars.swimDirection] == null) {
        return;
    }

    const marker = named(ctx.engine.holder(), `environmentUpper.parts.t_${tileCol(g, getX(clip), 25)}_${tileCol(g, getY(clip), 25)}`);
    const direction = marker?.vars.moveDirection;
    if(SHARK_LOOK[direction] == null || clip.vars.swimDirection === direction) {
        return;
    }

    placeAt(clip, getX(marker), getY(marker));
    clip.vars.swimDirection = direction;
    show(clip, "art", direction);
}

function sharkSwim(ctx, clip) {
    const g = state(ctx);
    const direction = clip.vars.swimDirection;
    const look = SHARK_LOOK[direction];
    if(look == null) {
        return;
    }

    const speed = speedOf(g);
    setX(clip, getX(clip) + look[2] * speed);
    setY(clip, getY(clip) + look[3] * speed);
    const tile = named(up(clip, 2), `tiles.t_${tileCol(g, getX(clip), look[0])}_${tileCol(g, getY(clip), look[1])}`);
    if(tile?.vars.behaves !== "ground" || tile.vars.sharkbait !== true) {
        return;
    }

    clip.vars.target = tile;
    show(clip, "art", `eat${direction}`);
    clip.vars.swim = false;
    clip.vars.eatenN++;
}
