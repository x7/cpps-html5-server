import { random } from "../movie/moviePlayer.js";
import tiles from "../../../gamedata/games/pufflerescue/tiles.json";
import { moveBy, state, STEPS, tileCol, up } from "./pufflerescueClips.js";
import { groundPuffle, homeTile } from "./pufflerescueHome.js";
import { setBridge } from "./pufflerescueTempleTiles.js";
import { cullArt, distanceToPlayer, getTilesAround, hasNeighbour, isOffScreen, neighbour, ownCell, setVars, speedOf } from "./pufflerescueTileHelper.js";

export function flattenRow(context, clip) {
    const [column, row] = ownCell(state(context), clip);
    for(const { x } of getTilesAround(3, 0)) {
        if(hasNeighbour(context, x, 0, "bridge")) {
            setBridge(neighbour(clip, column + x, row), "flat");
        }
    }
}

export function launchBat(context, clip) {
    const game = state(context);
    game.launchpadActive = true;
    const [column, row] = ownCell(game, clip);
    for(const { x, y } of getTilesAround(1, 1)) {
        const tile = neighbour(clip, column + x, row + y);
        if(tile != null) {
            tile.vars.tintLight = 0;
        }
    }

    game.batN++;
    const holder = context.engine.holder()?.child("environmentUpper.parts.t_0_0.batholder");
    const bat = holder?.attach("bat", `bat${game.batN}`, game.batN);
    bat?.setPosition(clip.x + 50, clip.y - 300);
}

export function addSnowTiles(add) {
    add("snowTile", ["ice"], (context, clip) => setVars(clip, { behaves: "ground", unstable: false }));
    add("snowTile", ["water", "bittenIce"], (context, clip) => {
        clip.vars.behaves = "water";
    });
    add("snowTile", ["home"], (context, clip) => {
        homeTile(context, clip, "snow");
        setVars(clip, { behaves: "ground", unstable: false, checkpoint: true });
    });
    add("snowTile", ["sharkBait"], (context, clip) => setVars(clip, { behaves: "ground", sharkbait: true, unstable: false }));
    add("snowTile", ["crackedIce"], (context, clip) => {
        setVars(clip, { behaves: "ground", unstable: true });
        clip.child("art")?.setAngle(90 * random(4));
    });
    add("snowTile", ["checkpoint"], (context, clip) => setVars(clip, { behaves: "ground", unstable: false, checkpoint: true }));
    add("snowTile", ["keyhole"], (context, clip) => {
        setVars(clip, { behaves: "ground", unstable: false });
        state(context).secretkeyhole = clip;
    });
}

function occupy(tiles, column, row, clip) {
    const tile = tiles.child(`t_${column}_${row}`);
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

function release(tiles, column, row, clip) {
    const tile = tiles.child(`t_${column}_${row}`);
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

export function driftFloe(context, clip, step, onWrap) {
    const game = state(context);
    const tiles = up(clip, 2).child("tiles");
    const width = game.levelMap[0].length;
    if(game.platformPause === false) {
        clip.x += step;
    }

    let column = tileCol(game, clip.x);
    const row = tileCol(game, clip.y);
    if(step > 0) {
        occupy(tiles, column + 1, row, clip);
        release(tiles, column - 1, row, clip);
    }

    if(step < 0) {
        occupy(tiles, column, row, clip);
        column += 2;
        if(column > width) {
            column -= width + 1;
        }

        release(tiles, column, row, clip);
    }

    wrapFloe(context, clip, step, onWrap);
}

function wrapFloe(context, clip, step, onWrap) {
    const game = state(context);
    const span = game.levelMap[0].length * game.tileSize;
    if(step > 0 && clip.x > span) {
        clip.x -= span + game.tileSize;
        onWrap?.();

        return;
    }

    if(step < 0 && clip.x < -game.tileSize) {
        clip.x += span + game.tileSize;
        onWrap?.();
    }
}

function hideBalanced(context, clip) {
    if(state(context).tileBalanced === clip) {
        clip.child("art")?.gotoAndStop("hide");
        clip.vars.render = false;
    }
}

function buoyFrame(context, clip) {
    const game = state(context);
    cullArt(context, clip, 0, "still");
    if(clip.vars.render !== true || distanceToPlayer(context, clip) >= 40) {
        return;
    }

    clip.child("art")?.gotoAndStop("bump");
    const playerX = context.engine.player()?.x;
    const side = buoySide(game, playerX < clip.x);
    shiftRider(context, side);
    if(side.fall) {
        dropRider(context);
    }
}

function buoySide(game, playerLeft) {
    if(game.playerState === "land" && game.playerDirection === "right") {
        return { dx: -1, fall: false };
    }

    if(game.playerState === "land" && game.playerDirection === "left") {
        return { dx: 1, fall: false };
    }

    if(game.playerState === "land") {
        return { dx: playerLeft ? -1 : 1, fall: true };
    }

    return { dx: -1, fall: true };
}

function shiftRider(context, side) {
    const game = state(context);
    const player = context.engine.player();
    player?.setX(player?.x + side.dx * game.tileSize);
    game.playerTargetOffsetX += side.dx * game.tileSize;
}

function dropRider(context) {
    const game = state(context);
    if(game.playerRiding !== true || game.playerTarget?.vars.solidFloater !== false) {
        return;
    }

    game.playerReady = false;
    const art = context.engine.player()?.child("art");
    art?.gotoAndStop("still");
    art?.gotoAndStop("fallwater");
    game.playerRiding = false;
}

export function addSnowParts(add) {
    add("snowPart", ["floeRight"], (context, clip) => snowFloe(context, clip, 1, false));
    add("snowPart", ["floeLeft"], (context, clip) => snowFloe(context, clip, -1, false));
    add("snowPart", ["pushingBuoy"], (context, clip) => {
        clip.vars.pushDirection = "right";
        clip.onEnterFrame = () => pusherFrame(context, clip);
    });
    add("snowPart", ["safeFloeRight"], (context, clip) => snowFloe(context, clip, 1, true));
    add("snowPart", ["safeFloeLeft"], (context, clip) => snowFloe(context, clip, -1, true));
    add("snowPart", ["buoy"], (context, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => buoyFrame(context, clip);
    });
    add("snowPart", ["shark"], (context, clip) => shark(context, clip));
    add("snowPart", ["puffle"], (context, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => groundPuffle(context, clip, { visiblePart: 0, multiplier: 3, hover: false });
    });
}

function snowFloe(context, clip, side, solid) {
    const game = state(context);
    setVars(clip, { motionX: speedOf(game) * side, motionY: 0, solidFloater: solid, render: true });
    const force = side > 0 ? context.engine.forceLeft : context.engine.forceRight;
    clip.onEnterFrame = () => {
        if(solid) {
            cullArt(context, clip, 0);
        }

        hideBalanced(context, clip);
        driftFloe(context, clip, speedOf(game) * side, () => {
            if(solid && game.playerTarget === clip) {
                force();
            }
        });
    };
}

function pusherFrame(context, clip) {
    const game = state(context);
    const player = context.engine.player();
    const playerX = player?.x;
    const distance = distanceToPlayer(context, clip);
    if((distance > 100 || player?.y !== clip.y) && clip.x !== playerX) {
        clip.vars.pushDirection = clip.x < playerX ? "right" : "left";
    }

    if(!(distance < 40)) {
        return;
    }

    clip.child("art")?.gotoAndStop("bump");
    const right = clip.vars.pushDirection === "right";
    player.setPosition(clip.x + (right ? 50 : -50), clip.y);
    game.playerReady = false;
    const art = player?.child("art");
    art?.gotoAndStop("still");
    art?.gotoAndStop("fallwater");
    art?.child("penguin")?.gotoAndStop(right ? "left" : "right");
    game.playerDirection = right ? "left" : "right";
    art.scaleX = right ? -1 : 1;
    game.playerRiding = false;
    player.vars.hitBuoy = right ? "right" : "left";
}

function shark(context, clip) {
    const game = state(context);
    setVars(clip, { swimDirection: "right", swim: true, render: true, eatenN: 0 });
    const start = up(clip, 2)?.child(`tiles.t_${tileCol(game, clip.x, 25)}_${tileCol(game, clip.y, 25)}`);
    if(start?.vars.behaves === "ground") {
        start?.gotoAndStop(tiles.snowTile.bittenIce);
        start.vars.shark = clip;
        start.vars.countN = clip.vars.eatenN;
    }

    clip.onEnterFrame = () => {
        sharkCull(context, clip);
        if(clip.vars.swim === true) {
            sharkTurn(context, clip);
            sharkSwim(context, clip);
        }
    };
}

function sharkCull(context, clip) {
    const outside = isOffScreen(clip, 0);
    const art = clip.child("art");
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

function sharkTurn(context, clip) {
    const game = state(context);
    if(STEPS[clip.vars.swimDirection] == null) {
        return;
    }

    const marker = context.engine.holder()?.child(`environmentUpper.parts.t_${tileCol(game, clip.x, 25)}_${tileCol(game, clip.y, 25)}`);
    const direction = marker?.vars.moveDirection;
    if(STEPS[direction] == null || clip.vars.swimDirection === direction) {
        return;
    }

    clip.setPosition(marker?.x, marker?.y);
    clip.vars.swimDirection = direction;
    clip.child("art")?.gotoAndStop(direction);
}

function sharkSwim(context, clip) {
    const game = state(context);
    const direction = clip.vars.swimDirection;
    const step = STEPS[direction];
    if(step == null) {
        return;
    }

    const speed = speedOf(game);
    moveBy(clip, step.x * speed, step.y * speed);
    const mouthX = 25 + step.x * 25;
    const mouthY = 25 + step.y * 25;
    const tile = up(clip, 2)?.child(`tiles.t_${tileCol(game, clip.x, mouthX)}_${tileCol(game, clip.y, mouthY)}`);
    if(tile?.vars.behaves !== "ground" || tile.vars.sharkbait !== true) {
        return;
    }

    clip.vars.target = tile;
    clip.child("art")?.gotoAndStop(`eat${direction}`);
    clip.vars.swim = false;
    clip.vars.eatenN++;
}
