import { moveBy, resetTint, state, up } from "./pufflerescueClips.js";
import { PUFFLES } from "./pufflerescueParts.js";

const DONE_ANIMS = [
    "walk:7",
    "lateJumpUp:47",
    "lateJumpDown:52",
    "earlyJumpUp:46",
    "earlyJumpDown:49",
    "lateLeapUp:20",
    "lateLeapDown:24",
    "earlyLeapUp:12",
    "earlyLeapDown:22"
];
const READY_ANIMS = [
    "lateJumpUp:7",
    "lateJumpDown:7",
    "earlyJumpUp:7",
    "earlyJumpDown:7",
    "lateLeapUp:7",
    "lateLeapDown:7",
    "earlyLeapUp:7",
    "earlyLeapDown:7"
];
const RESPAWN_ANIMS = ["skierSinksUp:28", "skierSinksDown:24", "explorerFallsUp:33", "explorerFallsSideways:31", "explorerFallsDown:33"];
const DIE_ANIMS = [
    "skierSinksUp:32",
    "skierSinksDown:27",
    "skierHitByBuoy:34",
    "explorerFallsUp:81",
    "explorerFallsSideways:79",
    "explorerFallsDown:81"
];
const TOP_ANIMS = ["lateLeapUp:8", "lateLeapDown:3", "earlyLeapDown:4", "explorerFallsUp:13", "explorerFallsSideways:13", "explorerFallsDown:15"];

export function showCarried(game, base, frame, hide) {
    for(let i = 0; i < PUFFLES.length; i++) {
        const target = base?.child(PUFFLES[i]);
        if(game.carryN > i) {
            target.gotoAndStop(frame);
            continue;
        }

        if(hide) {
            target?.gotoAndStop("hide");
        }
    }
}

function faceAndCarry(context, clip) {
    const game = state(context);
    clip.child("art.penguin")?.gotoAndStop(game.playerDirection);
    showCarried(game, clip.child("art.penguin.art"), `show${game.playerDirection}`, true);
}

function dropBalanced(game) {
    game.tileBalanced?.child("art")?.gotoAndStop("show");
    game.tileBalanced = undefined;
}

function balanceOn(game) {
    if(game.playerRiding === true) {
        game.tileBalanced = game.playerTarget;
        return;
    }

    dropBalanced(game);
}

export function addPlayerScripts(add) {
    add(["skier:1"], (context, clip) => {
        const game = state(context);
        clip.stop();
        const floating = game.playerRiding === true && game.playerTarget?.vars.solidFloater !== true;
        if(floating) {
            game.tileBalanced = game.playerTarget;
        }

        if(!floating) {
            dropBalanced(game);
        }

        clip.child("art")?.gotoAndStop(floating ? "platform" : "ground");
        faceAndCarry(context, clip);
        game.playerState = "still";
    });
    add(["skier:2", "skier:5"], (context, clip, key) => {
        const game = state(context);
        if(key === "skier:2") {
            faceAndCarry(context, clip);
        }

        if(key === "skier:5") {
            showCarried(game, clip.child("art.penguin.art"), `show${game.playerDirection}`, true);
        }

        dropBalanced(game);
        game.playerState = key === "skier:2" ? "land" : "fallwater";
    });
    add(["skier:3", "skier:4"], (context, clip, key) => {
        const game = state(context);
        balanceOn(game);
        faceAndCarry(context, clip);
        game.playerState = key === "skier:3" ? "landlate" : "landearly";
    });

    add([
        "explorer:1",
        "explorer:2",
        "explorer:3",
        "explorer:4",
        "explorer:5"
    ], (context, clip, key) => indyFrame(context, clip, Number(key.split(":")[1])));
    add(["explorer:6"], (context, clip) => {
        const game = state(context);
        game.playerState = "teleport";
        showCarried(game, clip.child("art"), "showdown", true);
        clip.onEnterFrame = null;
    });
    add(["explorer:7"], (context, clip) => {
        state(context).playerState = "hide";
        clip.onEnterFrame = null;
    });

    add(["jet:1"], (context, clip) => {
        const game = state(context);
        clip.vars.updatePuffle = () => showCarried(game, clip.child("art.penguin.art"), `show${game.playerDirection}`, true);
        clip.stop();
        clip.vars.playerState = "still";
        game.playerState = "still";
        clip.child("art.penguin")?.gotoAndStop(game.playerDirection);
        clip.vars.updatePuffle();
        clip.onEnterFrame = null;
    });
    add(["jet:2"], (context, clip) => {
        const game = state(context);
        clip.onEnterFrame = () => {
            if(clip.vars.challengeSpeed > 16) {
                clip.child("art.penguin.art")?.nextFrame();
                clip.child("art.penguin.art")?.nextFrame();
            }
        };
        game.playerState = "land";
        clip.child("art.penguin")?.gotoAndStop(game.playerDirection);
        clip.vars.updatePuffle?.();
        clip.vars.challengeSpeed = game[`platformSpeed${game.levelN}`];
    });
    add(["jet:3"], (context, clip) => {
        clip.onEnterFrame = null;
    });
    add(["player:3"], (context, clip) => {
        resetTint(clip, 0);
        clip.onEnterFrame = () => {
            const shade = Math.max(0, state(context).playerPosZ * -2 + 200) || 0;
            clip.vars.tintLightG = -shade;
            clip.vars.tintLight = -shade;
            context.engine.updateColor(clip);
        };
    });

    add(DONE_ANIMS, (context, clip) => {
        readyAgain(context);
        up(clip, 3).gotoAndStop("still");
    });
    add(READY_ANIMS, (context) => readyAgain(context));
    add(["lateJumpUp:3", "lateJumpDown:3", "earlyJumpUp:3", "earlyJumpDown:3"], (context, clip) => tossSound(context, clip, 0, "puffle1soundUp"));
    add(["lateJumpUp:6", "lateJumpDown:6", "earlyJumpUp:6", "earlyJumpDown:6"], (context, clip) => tossSound(context, clip, 1, "puffle2soundUp"));
    add([
        "lateJumpUp:29",
        "lateJumpDown:35",
        "earlyJumpUp:29",
        "earlyJumpDown:35"
    ], (context, clip) => tossSound(context, clip, 0, "puffle1soundDown"));
    add([
        "lateJumpUp:39",
        "lateJumpDown:41",
        "earlyJumpUp:38",
        "earlyJumpDown:39"
    ], (context, clip) => tossSound(context, clip, 1, "puffle2soundDown"));
    add(["lateJumpUp:13", "lateJumpDown:13"], (context, clip) => topPuffle(context, clip, "showtop"));
    add(["lateJumpUp:18"], (context, clip) => topPuffle(context, clip, "showup"));
    add(["lateJumpDown:24"], (context, clip) => topPuffle(context, clip, "showdown"));
    add(TOP_ANIMS, (context, clip) => showCarried(state(context), clip, "showtop", false));
    add(["lateLeapUp:13"], (context, clip) => showCarried(state(context), clip, "showup", false));
    add(["lateLeapDown:19", "earlyLeapDown:20"], (context, clip) => showCarried(state(context), clip, "showdown", false));
    add(RESPAWN_ANIMS, (context, clip) => backToCheckpoint(context, up(clip, 4)));
    add(DIE_ANIMS, (context, clip) => {
        clip.stop();
        context.engine.dieReset();
    });
    add(["skierHitByBuoy:14"], (context, clip) => {
        clip.parent.vars.motionR = 0;
    });
    add(["skierHitByBuoy:31"], (context, clip) => {
        const player = up(clip, 4);
        backToCheckpoint(context, player);
        player.vars.hitBuoy = false;
    });
    add(["skierSinking:3", "skierSinking:4"], (context, clip, key) => buoyTumble(context, clip, key === "skierSinking:3" ? "right" : "left"));
    add(["jetFalls:30"], (context, clip) => {
        clip.stop();
        backToCheckpoint(context, up(clip, 2));
        context.engine.dieReset();
    });

    add(["explorerTeleports:35"], (context, clip) => {
        if(state(context).carryN > 0) {
            clip.child("puffle")?.gotoAndStop("hide");
        }
    });
    add(["explorerTeleports:38"], (context, clip) => {
        const game = state(context);
        if(game.carryN > 1) {
            clip.child("puffle2")?.gotoAndStop("hide");
        }

        if(game.carryN > 2) {
            clip.child("puffle3")?.gotoAndStop("hide");
        }
    });
    add(["explorerTeleports:52"], (context, clip) => teleportHome(context, clip));
    add(["explorerTeleports:71"], (context, clip) => moveBy(clip.parent, -clip.vars.offsetX, -clip.vars.offsetY));
    add(["explorerTeleports:94"], (context, clip) => showCarried(state(context), clip, "showdown", false));
    add(["explorerTeleports:121"], (context, clip) => {
        readyAgain(context);
        clip.parent?.gotoAndStop("still");
    });
}

function indyFrame(context, clip, frame) {
    const game = state(context);
    const states = { 1: "still", 2: "land", 3: "land", 4: "land", 5: "fall" };
    if(frame === 1) {
        clip.stop();
        clip.child("art")?.gotoAndStop("ground");
    }

    if(frame === 1 || frame === 5) {
        clip.vars.playerState = states[frame];
    }

    game.playerState = states[frame];
    faceAndCarry(context, clip);
    if(frame === 2) {
        clip.vars.challengeSpeed = game[`platformSpeed${game.levelN}`];
        return;
    }

    clip.onEnterFrame = null;
}

function readyAgain(context) {
    const game = state(context);
    if(game.levelDone === false) {
        game.playerReady = true;
    }
}

function tossSound(context, clip, position, name) {
    if(state(context).carryN > position) {
        clip.child(name)?.gotoAndStop("soundtoss");
    }
}

function topPuffle(context, clip, frame) {
    if(state(context).carryN > 2) {
        clip.child("puffle3")?.gotoAndStop(frame);
    }
}

function backToCheckpoint(context, player) {
    const game = state(context);
    player.setPosition(game.checkPointX * game.tileSize, game.checkPointY * game.tileSize);
    player.alpha = 0;
}

function buoyTumble(context, clip, side) {
    const vars = clip.vars;
    const other = side === "right" ? "left" : "right";
    Object.assign(vars, { motionX: -10, motionY: -20, gravity: 6, motionR: -55 });
    const art = clip.child("art");
    vars.groundY = art.y + 25;
    clip.onEnterFrame = () => {
        const hit = up(clip, 3)?.vars.hitBuoy;
        if(hit === other) {
            clip.gotoAndStop(other);
            return;
        }

        if(hit !== side) {
            return;
        }

        vars.motionY += vars.gravity;
        vars.motionR *= 0.9;
        vars.motionX *= 0.98;
        art?.setAngle(art?.angle + vars.motionR);
        moveBy(art, vars.motionX, vars.motionY);
        if(art?.y > vars.groundY) {
            art?.setY(vars.groundY);
        }
    };
}

function teleportHome(context, clip) {
    const game = state(context);
    const player = up(clip, 2);
    const startX = player?.x;
    const startY = player?.y;
    player.setPosition(game.homeX * game.tileSize, game.homeY * game.tileSize - game.tileSize);
    clip.vars.offsetX = (player?.x - startX) * -1;
    clip.vars.offsetY = (player?.y - startY) * -1;
    moveBy(clip.parent, clip.vars.offsetX, clip.vars.offsetY);
}

export function balloonTint(context, clip) {
    const vars = clip.vars;
    vars.tintLight = Math.max((vars.posZ - 100) * -2, 0);
    vars.tintLightG = vars.tintLight;
    if(!Number.isFinite(vars.tintLight)) {
        vars.tintLight = 0;
    }

    context.engine.updateColor(clip);
}

export function syncTwin(clip, withPosition) {
    const twin = clip.vars.twin;
    twin?.setScale(clip.scaleX);
    if(withPosition) {
        twin.setPosition(clip.x, clip.y);
    }
}

export function rise(clip, sink) {
    const vars = clip.vars;
    vars.motionZ += 0.04;
    if(sink && vars.posZ > 80) {
        vars.motionZ -= 2;
    }

    vars.motionZ *= 0.98;
}

export function drift(clip) {
    const vars = clip.vars;
    vars.motionX *= 0.98;
    vars.motionY *= 0.98;
    vars.posZ += vars.motionZ;
    moveBy(clip, vars.motionX, vars.motionY);
}

export function twinLayer(context, clip, onShow) {
    const game = state(context);
    const twin = clip.vars.twin;
    if(game.playerPosZ < clip.vars.posZ) {
        twin?.gotoAndStop("show");
        onShow?.(twin);

        return false;
    }

    twin?.gotoAndStop("hide");

    return game.playerPosZ - clip.vars.posZ < 5;
}
