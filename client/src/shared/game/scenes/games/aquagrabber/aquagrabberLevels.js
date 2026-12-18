import clamWaters from "../../../gamedata/games/aquagrabber/clamWaters.json";
import sodaSeas from "../../../gamedata/games/aquagrabber/sodaSeas.json";
import { setupClamWaters, startCaveController } from "./aquagrabberClamWaters.js";
import { setupSodaSeas, startSodaCaveController } from "./aquagrabberSodaSeas.js";

export const LEVELS = {
    1: { ...buildLevel(clamWaters), gameVars: { whitepearlsfound: 0 }, setup: setupClamWaters, startCave: startCaveController },
    2: { ...buildLevel(sodaSeas), setup: setupSodaSeas, startCave: startSodaCaveController }
};

function buildLevel(data) {
    const creatures = [];
    const objects = [];
    const counts = {};
    for(const entry of data.creatures) {
        addCreature(creatures, objects, entry, nextNumber(counts, entry.type));
    }

    for(const item of data.treasure) {
        objects.push({ name: "shippart" + nextNumber(counts, "treasure"), x: item.x ?? -1000, y: item.y ?? -1000, ...treasureArt(item.item) });
    }

    for(const vent of data.bubbleVents) {
        const crater = { name: "crater" + nextNumber(counts, "vent"), art: craterArt(vent.style), x: vent.x, y: vent.y };
        if(vent.popAfter != null) {
            crater.vars = { popTime: vent.popAfter };
        }

        objects.push(crater);
    }

    const plants = (data.plants ?? []).map((plant) => ({ ...plant, name: plantName(plant, nextNumber(counts, plantGroup(plant.kind))) }));

    return {
        tiles: data.map,
        music: data.music,
        timeLimit: data.timeLimitSeconds * 24,
        depthFactor: data.backgroundDepth,
        partsNeeded: data.partsNeeded,
        player: data.start,
        net: data.net,
        stamps: data.stamps,
        creatures: creatures,
        objects: objects,
        plants: plants
    };
}

function nextNumber(counts, type) {
    counts[type] = (counts[type] ?? 0) + 1;

    return counts[type];
}

function addCreature(creatures, objects, entry, number) {
    const at = { x: entry.x, y: entry.y };
    const plainFirst = number == 1 ? "" : number;
    if(entry.type == "clam") {
        creatures.push({ name: "clam_small" + number, art: "clamSmall", frame: "show", ...at });
        return;
    }

    if(entry.type == "bigClam") {
        creatures.push({ name: "clam_big_back", art: "clamBig", frame: "back", vars: { clamPart: "back" }, ...at });
        objects.push({ name: "clam_big_front", art: "clamBig", layer: "front", frame: "front", vars: { clamPart: "front" }, ...at });

        return;
    }

    if(entry.type == "fluffy" || entry.type == "mullet") {
        const fish = { name: entry.type + plainFirst, art: entry.type, appearsAfterPearl: entry.appearsAfterPearl, ...at };
        if(!entry.appearsAfterPearl) {
            fish.frame = "show";
        }

        creatures.push(fish);

        return;
    }

    if(entry.type == "kraken") {
        objects.push({ name: "kraken", art: "kraken", layer: "back", rare: true, ...at });
        return;
    }

    if(entry.type == "puffy") {
        creatures.push({ name: "puffy" + plainFirst, art: "puffy", frame: "show", vars: { inOrbit: entry.orbit == true }, ...at });
        return;
    }

    if(entry.type == "grandPuffy") {
        creatures.push({ name: "grandpuffy", art: "grandpuffy", frame: "hide", ...at });
        objects.push({ name: "grandbubbles", art: "grandpuffy", layer: "top", frame: "hidebubbles", ...entry.bubbles });

        return;
    }

    if(entry.type == "crabby") {
        creatures.push({ name: "treasurepile", art: "treasurePile", ...entry.pile });
        creatures.push({ name: "crabby", art: "crabby", frame: "hide", ...at });
        creatures.push({ name: "crabbyhouse", art: "crabby", frame: "househide", ...at });

        return;
    }

    if(entry.type == "bait") {
        creatures.push({ name: "bait", art: "bait", ...at });
        return;
    }

    if(entry.type == "sodaFluffy") {
        creatures.push({ name: "fluffy", art: "fluffy2", ...at });
        return;
    }

    if(entry.type == "sodaMullet") {
        creatures.push({ name: "mullet", art: "mullet2", ...at });
        return;
    }

    throw new Error("Unknown Aqua Grabber creature: " + entry.type);
}

function treasureArt(item) {
    if(item == "pearlRock") {
        return { art: "shippartL1", frame: 1 };
    }

    if(item == "grandPearl") {
        return { art: "shippartL1", frame: 2 };
    }

    if(item == "amethyst") {
        return { art: "shippartL2", frame: 2, vars: { trapSet: false } };
    }

    if(item == "worm") {
        return { art: "shippartL2", frame: 3, vars: { definition: "worm" } };
    }

    if(item == "bottle") {
        return { art: "shippartL2", frame: 1 };
    }

    throw new Error("Unknown Aqua Grabber treasure: " + item);
}

function craterArt(style) {
    if(style == "sodaBubbles") {
        return "crater2";
    }

    if(style == "geyser") {
        return "crater2b";
    }

    if(style == "bubbles") {
        return "crater";
    }

    throw new Error("Unknown Aqua Grabber bubble vent: " + style);
}

function plantGroup(kind) {
    if(kind.startsWith("door")) {
        return "door";
    }

    if(kind == "tallAnemones") {
        return "anemones";
    }

    return kind;
}

function plantName(plant, number) {
    if(plant.kind == "windy") {
        return "plantWindy" + number;
    }

    return plantGroup(plant.kind) + number;
}
