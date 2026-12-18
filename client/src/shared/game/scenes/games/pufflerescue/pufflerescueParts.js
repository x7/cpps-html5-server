import tileTypes from "../../../gamedata/games/pufflerescue/tileTypes.json";
import { random } from "../movie/moviePlayer.js";
import { addBalloonScripts } from "./pufflerescueFlyers.js";
import { addPlayerScripts } from "./pufflerescuePlayer.js";
import { addSnowParts, addSnowTiles } from "./pufflerescueSnowTiles.js";
import { addTempleArtScripts } from "./pufflerescueTemple.js";
import { addTempleParts, addTempleTiles } from "./pufflerescueTempleTiles.js";
import { moveBy, state, up, swapRes } from "./pufflerescueTileHelper.js";
import { addVolcanoParts, addVolcanoTiles } from "./pufflerescueVolcanoTiles.js";

export const PUFFLES = ["puffle", "puffle2", "puffle3"];

const SHARK_BITES = {
    "sharkEatsRight:30": "right",
    "sharkEatsLeft:30": "left",
    "sharkEatsUp:26": "up",
    "sharkEatsDown:23": "down",
    "sharkSwimsDown:23": "down"
};

export function createPartScripts(scene, engine) {
    const context = { scene, engine };
    const frames = createTileScripts(scene, engine);
    const add = (keys, handler) => {
        for(const key of keys) {
            frames[key] = (clip) => handler(context, clip, key);
        }
    };

    addPlayerScripts(add);
    addBalloonScripts(add);
    addTileArtScripts(add);
    addTempleArtScripts(add);
    addEffectScripts(add);

    return { frames };
}

export function distanceTo(context, fromX, fromY, toX, toY) {
    context.engine.findDistance(fromX, fromY, toX, toY);

    return state(context).Distance;
}

export function findSoundClip(clip, sounds, distance) {
    const sound = Object.keys(sounds).find((name) => distance <= sounds[name]);

    return sound == null ? null : clip.child(sound);
}

function addTileArtScripts(add) {
    add(["volcanoGround:1"], (context, clip) => {
        clip.angle = 90 * random(4);
        clip.gotoAndStop(random(5) + 1);
    });
    add(["fanWind:33"], (context, clip) => {
        if(up(clip, 3).scaleX < 1.1) {
            clip.gotoAndStop("stall");
            clip.play();
        }
    });
    add(["randomArt:1"], (context, clip) => clip.gotoAndStop(random(10) + 2));
    add(["bobbingArt:1"], (context, clip) => clip.gotoAndPlay(random(40) + 1));
    add(["iceArt:1"], (context, clip) => {
        clip.stop();
        clip.gotoAndStop(random(20) + 1);
    });
    add(["smokeShape:1"], (context, clip) => clip.gotoAndStop(random(3) + 1));
    add(["crumblingFloor:1"], (context, clip) => {
        clip.parent.vars.forcePlayerDetect = true;
    });
    add(["crumblingFloor:87"], (context, clip) => {
        clip.parent.vars.behaves = "ground";
    });
    add(["crumblingFloor:95"], (context, clip) => {
        clip.parent.vars.forcePlayerDetect = true;
        clip.parent?.gotoAndStop(tileTypes.templeTile.crumbling);
    });
    add(["sharkBite:1"], (context, clip) => {
        clip.onEnterFrame = () => {
            const tile = clip.parent;
            if(tile.vars.shark?.vars.eatenN > tile.vars.countN + 5) {
                tile.vars.behaves = "ground";
                clip.gotoAndPlay(2);
            }
        };
        clip.stop();
    });
    add(["crackingIce:17"], (context, clip) => {
        const game = state(context);
        const tile = up(clip, 2);
        game.tilesCrackedN++;
        if(game.tilesCrackedN >= 21) {
            context.engine.achievementUnlocked("snapcracklepop", tile.x, tile.y);
        }

        tile.gotoAndStop(tileTypes.snowTile.water[0]);
    });
    add(["octopusArt:1", "octopusArt:12"], (context, clip, key) => {
        clip.vars.ready = key.endsWith(":12");
    });
    add(["octopusCharge:19", "octopusGrab:23"], (context, clip) => {
        up(clip, 2).vars.octoState = "idle";
        clip.parent?.gotoAndStop("still");
    });
    add(["plant:1"], (context, clip) => plant(context, clip));
    add(["sharkEatsRight:2", "sharkEatsLeft:2", "sharkEatsUp:2", "sharkEatsDown:2"], (context, clip) => {
        const shark = up(clip, 2);
        const target = shark.vars.target;
        target?.gotoAndStop(tileTypes.snowTile.bittenIce);
        if(target != null) {
            target.vars.shark = shark;
            target.vars.countN = shark.vars.eatenN;
        }
    });
    add(Object.keys(SHARK_BITES), (context, clip, key) => {
        up(clip, 2).vars.swim = true;
        clip.parent?.gotoAndStop(SHARK_BITES[key]);
    });
    add(["shark:1", "shark:2", "shark:3", "shark:4", "shark:5", "shark:6", "shark:7", "shark:8"], (context, clip, key) => {
        const frame = Number(key.split(":")[1]);
        clip.vars.renderFalse = () => clip.child("art")?.gotoAndStop("hide");
        clip.vars.renderTrue = () => {
            clip.child("art")?.gotoAndStop("show");
            if(frame >= 5) {
                clip.child("art.art")?.gotoAndPlay(clip.child("timeManager")?.frame);
            }
        };
        if(frame === 1) {
            clip.stop();
        }

        if(clip.parent.vars.render === false) {
            clip.vars.renderFalse();
        }
    });
}

function plant(context, clip) {
    const vars = clip.vars;
    const pick = random(30) + 2;
    vars.noPlant = pick > 11;
    clip.child("art").gotoAndStop(pick);
    vars.randomScale = random(80) + 21;
    const inner = clip.child("art.art");
    inner?.setScale(vars.randomScale / 100);
    inner?.setAngle(90 * random(4));
    vars.currentRes = "high";
    clip.onEnterFrame = () => {
        if(vars.noPlant !== false) {
            return;
        }

        swapRes(clip, [clip.child("art.art")], vars.randomScale * up(clip, 3).scaleX, 90, 50);
    };
}

function addEffectScripts(add) {
    add(["splashArt:19", "burstArt:20", "lightupBalloonShrink:13", "smokeArt:50"], (context, clip) => clip.parent.remove());
    add([
        "keyBalloonPop:6",
        "coinBalloonPop:76",
        "arrowBalloonPop:6",
        "puffleBalloonPop:16",
        "coinBagPop:11",
        "snowballSplat:9"
    ], (context, clip) => up(clip, 2)?.remove());
    add(["mud:8", "glow:12", "cheatAlert:126", "pointsPopup:25", "themeIntro:243", "screenFade:34"], (context, clip) => clip.remove());
    add(["smokeArt:10", "smokeArt:20", "smokeArt:30", "smokeArt:40"], (context, clip) => {
        if(random(5) === 1) {
            clip.parent.remove();
        }
    });
    add(["waterSplash:1"], (context, clip) => {
        clip.onEnterFrame = () => {
            clip.vars.motionX *= 0.98;
            clip.vars.motionY *= 0.98;
            moveBy(clip, clip.vars.motionX, clip.vars.motionY);
        };
        clip.stop();
    });
    add(["smoke:1"], (context, clip) => {
        clip.onEnterFrame = () => moveBy(clip, clip.vars.motionX, clip.vars.motionY);
        clip.stop();
    });
    add(["snowflake:1"], (context, clip) => {
        clip.onEnterFrame = () => snowflake(context, clip);
        clip.stop();
    });
}

function snowflake(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(distanceTo(context, clip.x, clip.y, vars.targetX, vars.targetY) > 100) {
        context.engine.findAngle(clip.x, clip.y, vars.targetX, vars.targetY);
        context.engine.findMotionFromAngle(game.Angle, 0.4);
        vars.motionX += game.pushX;
        vars.motionY += game.pushY;
    }

    if(!(game.Distance > 100)) {
        vars.targetX = random(vars.spreadX) + 1;
        vars.targetY = random(vars.spreadY) + 1;
    }

    vars.motionX = (vars.motionX + 1) * 0.8;
    vars.motionY = (vars.motionY + 1) * 0.8;
    moveBy(clip, vars.motionX, vars.motionY);
    if(clip.x > vars.spreadX) {
        clip.x = 0;
        return;
    }

    if(clip.y > vars.spreadY) {
        clip.y = 0;
    }
}

function createTileScripts(scene, engine) {
    const context = { scene, engine };
    const frames = {};
    const add = (sprite, kinds, handler) => {
        for(const frame of kinds.flatMap((kind) => tileTypes[sprite][kind])) {
            frames[`${sprite}:${frame}`] = (clip) => handler(context, clip);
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
