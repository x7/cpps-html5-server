import clamWaters from "../../../gamedata/games/aquagrabber/clamWaters.json";
import sodaSeas from "../../../gamedata/games/aquagrabber/sodaSeas.json";
import { random } from "../movie/moviePlayer.js";

export const LEVELS = {
    1: clamWaters,
    2: sodaSeas
};

const LAYERS = {
    tiles_mc: 1,
    hazards_mc: 2,
    creatures: 3,
    fg_mc: 3001
};

const BACK_DEPTH = -1;
const OBJECTS_DEPTH = 501;
const CLAM_FRONT_DEPTH = 2999;
const ABOVE_FOREGROUND_DEPTH = 3003;

const PLANT_KINDS = {
    starfish: { frame: 1, thread: 1 },
    shellfish: { frame: 2, thread: 2 },
    seaweed: { frame: 3, thread: 3 },
    anemones: { frame: 4, thread: 4 },
    coral: { frame: 5, thread: 5 },
    doorUp: { frame: 6, thread: 5 },
    doorRight: { frame: 7, thread: 5 },
    doorLeft: { frame: 8, thread: 5 },
    doorDown: { frame: 9, thread: 5 },
    tallAnemones: { frame: 10, thread: 4 },
    windy: { frame: 11, thread: 5 }
};

export function createLevelClips(world, level) {
    for(const [name, depth] of Object.entries(LAYERS)) {
        world.createEmpty(name, depth);
    }

    level.creatures.forEach((creature, position) => {
        createClip(world.child("creatures"), creature, position + 1);
    });

    const objects = [...level.objects, ...(level.plants ?? []), { name: "bgController", x: 0, y: 0 }];
    objects.forEach((object, position) => {
        createClip(world, object, getDepth(object) ?? OBJECTS_DEPTH + position);
    });
}

function getDepth(object) {
    if(object.layer === "back") {
        return BACK_DEPTH;
    }

    if(object.layer === "front") {
        return object.name === "clam_big_front" ? CLAM_FRONT_DEPTH : ABOVE_FOREGROUND_DEPTH;
    }

    return null;
}

function createClip(parent, object, depth) {
    const clip = parent.createEmpty(object.name, depth);
    clip.x = object.x;
    clip.y = object.y;
    clip.scaleX = object.scaleX ?? 1;
    clip.scaleY = object.scaleY ?? 1;
    clip.angle = object.angle ?? 0;
}

export function loadLevelArt(world, level) {
    for(const layer of ["tiles_mc", "fg_mc", "hazards_mc"]) {
        world.child(layer).load(level.tiles);
    }

    const showRare = random(20) == random(20);
    for(const object of level.objects) {
        if(!object.rare || showRare) {
            world.child(object.name).load(object.art);
        }
    }

    for(const creature of level.creatures) {
        world.child("creatures").child(creature.name).load(creature.art);
    }

    for(const plant of level.plants ?? []) {
        world.child(plant.name).load("foilage");
    }
}

export function setupPlants(world, level) {
    for(const plant of level.plants) {
        const clip = world.child(plant.name);
        const kind = PLANT_KINDS[plant.kind];
        clip.vars.plantType = kind.frame;
        clip.gotoAndStop("show");
        clip.vars.stateN = 1;
        clip.vars.thread = kind.thread;
    }

    const windyPlants = level.plants.filter(({ kind }) => kind === "windy");
    windyPlants.forEach((plant, position) => {
        world.child(plant.name).vars.idN = position + 1;
    });
}
