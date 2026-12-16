import { createCollectable } from "./pufflescapeCollect.js";
import { setHudOverlay } from "./pufflescapeHud.js";
import { addJoint } from "./pufflescapeJoints.js";
import { newPart, placePart } from "./pufflescapeParts.js";
import { b2Body, createMovingBody, createPolygonBody, createStaticBody, toMeters } from "./pufflescapePhysics.js";
import { createSkin } from "./pufflescapeSkin.js";
import { createWater, createZone } from "./pufflescapeZones.js";

const GOAL_KINDS = ["goal", "sectionGoal", "finalGoal"];
const BODY_TYPES = { static: b2Body.b2_staticBody, dynamic: b2Body.b2_dynamicBody, kinematic: b2Body.b2_kinematicBody };
const MATERIALS = {
    snow: { friction: 0.8 },
    ice: { friction: 0.15 },
    iceSticky: { friction: 0.3 },
    iceSlick: { friction: 0.08 },
    zeroFriction: { friction: 0, bounce: 0 }
};

export function buildLevel(game, level) {
    const { art } = level;
    const goalKind = GOAL_KINDS.find((kind) => art.getPart(kind) != null);
    createZone(game, goalKind, art.getPart(goalKind));
    if(art.getPart("overlay") != null) {
        setHudOverlay(game, art.getPart("overlay"));
    }

    for(const marker of getMarkers(art, "staticPhysicsBodies")) {
        createStaticBody(game, measure(marker));
    }

    addCollectables(game, level);
    addExit(game, level);
    addTriggers(game, level);
    const materialZones = getMarkers(art, "materials").map((marker) => [createZone(game, "material", marker), splitName(marker)[0]]);
    addComplexBodies(game, level);
    for(const [zone, name] of materialZones) {
        applyMaterial(game, zone, MATERIALS[name]);
    }

    level.clip.attachClip(level.collectableLayer);
}

function getMarkers(parent, name) {
    return parent.getPart(name)?.childClips ?? [];
}

function splitName({ name }) {
    return (name ?? "").split("$");
}

function measure(marker, isCircle = false) {
    const { x, y, angle } = marker;
    marker.angle = 0;
    const { width, height } = marker;
    marker.angle = angle;

    return { x: x, y: y, width: width, height: height, angle: angle, isCircle: isCircle };
}

function addCollectables(game, level) {
    for(const marker of getMarkers(level.art, "collectables")) {
        const [name, seconds] = splitName(marker);
        const kind = name === "hard" || name === "key" ? name : "normal";
        const collectable = createCollectable(game, kind, marker, Number(seconds ?? 0));
        level.collectableLayer.attachClip(collectable.clip);
        if(kind === "normal") {
            level.totalCollectables++;
        }

        if(kind === "key") {
            level.hasKey = true;
        }

        if(collectable.timeLimit > 0) {
            level.timedCollectables.push(collectable);
        }
    }
}

function addExit(game, level) {
    const exit = level.background.getPart("exit");
    if(exit == null) {
        return;
    }

    const side = level.exitsLeft ? -1 : 1;
    const front = newPart(game, "art.ExitForeground");
    placePart(front, exit.x, exit.y);
    front.scaleX = exit.scaleX * side;
    front.scaleY = exit.scaleY;
    level.foreground.attachClip(front, 0);
    level.gate = exit.getPart("gate");
    if(!level.hasKey) {
        level.gate.visible = false;
        return;
    }

    level.gateBody = createStaticBody(game, {
        x: exit.x + side * exit.width / 1.5,
        y: exit.y + exit.height * 0.58,
        width: 182 * exit.scaleX,
        height: 155 * exit.scaleY,
        angle: 0
    });
}

function addTriggers(game, level) {
    for(const marker of getMarkers(level.art, "triggers")) {
        const [kind, type, name] = splitName(marker);
        if(kind !== "zone") {
            continue;
        }

        if(type === "buoyancy") {
            createWater(game, marker);
        }

        if(type === "kill") {
            createZone(game, "kill", marker);
        }

        if(type === "custom") {
            level.bodies[name] = createZone(game, "custom", marker);
        }
    }
}

function applyMaterial(game, zone, { friction, bounce }) {
    game.sim.world.QueryShape((fixture) => {
        if(!fixture.GetBody().GetUserData()?.hasMaterial) {
            return true;
        }

        fixture.SetFriction(friction);
        if(bounce != null) {
            fixture.SetRestitution(bounce);
        }

        return true;
    }, zone.GetFixtureList().GetShape(), zone.GetTransform());
}

function addComplexBodies(game, level) {
    const holder = level.art.getPart("complexPhysicsBodies");
    const getParts = (kind) => getMarkers(level.art, "complexPhysicsBodies").map((marker) => [marker, ...splitName(marker)]).filter((part) => part[1] === kind);
    const skinArt = {};
    for(const [marker, , name] of getParts("art")) {
        skinArt[name] = marker;
        holder.detachClip(marker);
    }

    for(const [marker, , name, type, shape] of getParts("body")) {
        const body = createComplexBody(game, marker, type, shape);
        level.bodies[name] = body;
        level.skins[name] = createSkin(game, body, skinArt[name]);
        level.clip.attachClip(level.skins[name].clip);
    }

    for(const [marker, , name, type, nameA, nameB] of getParts("joint")) {
        level.joints[name] = addJoint(game, type, marker, level.skins[nameA], level.skins[nameB]);
    }
}

function createComplexBody(game, marker, type, shape) {
    if(shape === "polygon") {
        const points = marker.childClips.map((vertex, index) => marker.getPart("vertex$" + (index + 1)));

        return createPolygonBody(game, BODY_TYPES[type], marker.x, marker.y, points.map(({ x, y }) => toMeters(x, y)));
    }

    const size = measure(marker, shape === "circle");

    return type === "static" ? createStaticBody(game, size) : createMovingBody(game, BODY_TYPES[type], size);
}
