import { getTime, Timer } from "./pufflescapeClock.js";
import { takeCollectable } from "./pufflescapeCollect.js";
import { dragBody } from "./pufflescapeDrag.js";
import { updateHud } from "./pufflescapeHud.js";
import { endLevel, updateLevel } from "./pufflescapeLevel.js";
import { b2ContactListener, b2TimeStep, b2Vec2, b2World, STEP_DURATION } from "./pufflescapePhysics.js";
import { enqueueAnimation, updatePuffle } from "./pufflescapePuffle.js";
import { updateSkin } from "./pufflescapeSkin.js";
import { enterZone, leaveZone } from "./pufflescapeZones.js";

const GRAVITY = 9.8;
const STEP_ITERATIONS = 10;

export function createSimulation(game) {
    const world = new b2World(new b2Vec2(0, GRAVITY), false);
    const listener = new b2ContactListener();
    listener.BeginContact = (contact) => beginContact(game, contact);
    listener.EndContact = (contact) => endContact(game, contact);
    world.SetContactListener(listener);

    const timeStep = new b2TimeStep();
    timeStep.dt = STEP_DURATION;
    timeStep.velocityIterations = STEP_ITERATIONS;
    timeStep.positionIterations = STEP_ITERATIONS;

    return {
        world: world,
        timeStep: timeStep,
        stepTimer: new Timer(game, STEP_DURATION * 1000, 0, () => updateSimulation(game)),
        lastStepTime: 0,
        paused: false,
        levelEnding: false,
        endingGame: false,
        buoyancy: null,
        destroyList: [],
        sensorContacts: []
    };
}

function updateSimulation(game) {
    const { sim, currentLevel } = game;
    if(currentLevel != null && sim.levelEnding) {
        sim.paused = true;
        endLevel(game);

        return;
    }

    if(currentLevel != null && !sim.paused) {
        stepLevel(game, sim, currentLevel);
    }

    sim.lastStepTime = getTime(game);
}

function stepLevel(game, sim, level) {
    const elapsed = getTime(game) - sim.lastStepTime;
    if(game.drag.mouseJoint != null) {
        dragBody(game);
    }

    sim.world.Step(elapsed / 1000, STEP_ITERATIONS, STEP_ITERATIONS);
    sim.world.ClearForces();
    if(sim.endingGame) {
        return;
    }

    updatePuffle(game);
    updateHud(game);
    updateLevel(game, level);
    for(const skin of Object.values(level.skins)) {
        updateSkin(skin);
    }

    sim.buoyancy?.Step(sim.timeStep);
    for(const body of sim.destroyList) {
        sim.world.DestroyBody(body);
    }

    sim.destroyList = [];
}

function beginContact(game, contact) {
    if(game.currentLevel == null) {
        return;
    }

    const fixtureA = contact.GetFixtureA();
    const fixtureB = contact.GetFixtureB();
    const isTouched = (kind) => [[fixtureA, fixtureB], [fixtureB, fixtureA]].find(([fixture]) => fixture.GetBody().GetUserData()?.[kind]);
    const collectable = isTouched("isCollectable");
    if(collectable != null) {
        takeCollectable(game, collectable[0].GetBody().GetUserData(), collectable[1]);
        enqueueAnimation(game.puffle.animations, "eat");

        return;
    }

    const zone = isTouched("isZone");
    if(zone != null) {
        game.sim.sensorContacts.push([fixtureA.GetBody(), fixtureB.GetBody()]);
        enterZone(game, zone[0].GetBody().GetUserData(), zone[1]);
    }
}

function endContact(game, contact) {
    const bodyA = contact.GetFixtureA().GetBody();
    const bodyB = contact.GetFixtureB().GetBody();
    const { sensorContacts } = game.sim;
    for(let i = 0; i < sensorContacts.length; i++) {
        if(!sensorContacts[i].includes(bodyA) || !sensorContacts[i].includes(bodyB)) {
            continue;
        }

        leaveZone(game, bodyA, bodyB);
        leaveZone(game, bodyB, bodyA);
        sensorContacts.splice(i, 1);
    }
}
