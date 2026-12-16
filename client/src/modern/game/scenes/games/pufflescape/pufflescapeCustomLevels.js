import { b2Vec2 } from "./pufflescapePhysics.js";

const ICE_DENSITY = 0.85;

function addMotor(level, name, torque) {
    level.joints[name].SetMaxMotorTorque(torque);
    level.joints[name].EnableMotor(true);
}

function limitJoint(level, name, lowest, highest) {
    level.joints[name].SetLimits(lowest, highest);
    level.joints[name].EnableLimit(true);
}

function tuneBody(body, { density, friction, restitution }) {
    const fixture = body.GetFixtureList();
    fixture.SetFriction(friction ?? fixture.GetFriction());
    fixture.SetRestitution(restitution ?? fixture.GetRestitution());
    if(density != null) {
        fixture.SetDensity(density);
        body.ResetMassData();
    }
}

function tuneBodies(level, names, settings) {
    for(const name of names) {
        tuneBody(level.bodies[name], settings);
    }
}

function pushPuffle(game, x, y) {
    const { body } = game.puffle;
    body.ApplyImpulse(new b2Vec2(x, y), body.GetWorldCenter());
}

function hideHints(game, level) {
    level.hasHints = false;
    game.ui.hudButton.clip.visible = false;
}

function setupRamp(game, level) {
    addMotor(level, "ramp", 1000);
}

function pushWithFlow(game, level) {
    for(const bodies of game.sim.sensorContacts) {
        if(bodies.includes(level.bodies.flowZone)) {
            const body = bodies.find((other) => other !== level.bodies.flowZone);
            body.ApplyForce(new b2Vec2(-4, 0), body.GetWorldCenter());
        }
    }
}

function isPuffleInZone(game, zone) {
    return game.sim.sensorContacts.some((bodies) => bodies.includes(zone) && bodies.includes(game.puffle.body));
}

function addBoosts(game, level) {
    const velocity = () => game.puffle.body.GetLinearVelocity();
    let boostedJump = false;
    let boostedTunnel = false;
    level.onUpdate = () => {
        if(!boostedJump && isPuffleInZone(game, level.bodies.rightJump)) {
            boostedJump = true;
            boostJump(velocity());
        }

        if(!boostedTunnel && isPuffleInZone(game, level.bodies.rightTunnel)) {
            boostedTunnel = true;
            boostTunnel(velocity());
        }
    };
}

function boostJump(velocity) {
    if(velocity.x < -6.5 && velocity.y < -4.4) {
        velocity.x = -7.8;
        velocity.y = -5.6;
    }
}

function boostTunnel(velocity) {
    if(velocity.y < -6) {
        velocity.y -= 1.5;
    }
}

export const CUSTOM_LEVELS = {
    Level1: setupRamp,
    Level1Reverse: setupRamp,
    LevelChooseTunnel: setupRamp,

    Level4(game, level) {
        for(const name of ["IBBreakableA", "IBBreakableB", "IBBreakableC"]) {
            limitJoint(level, name, 0, 0);
        }
    },

    LevelBlockPath(game, level) {
        tuneBodies(level, ["block1", "block2"], { density: 10 });
    },

    LevelBridges(game, level) {
        const angle = level.joints.bridge1.GetJointAngle();
        limitJoint(level, "bridge1", angle, Math.PI);
        limitJoint(level, "bridge2", angle, Math.PI);
    },

    LevelEasy2(game, level) {
        addMotor(level, "j1", 1000);
        limitJoint(level, "j1", -Math.PI, 0);
        addMotor(level, "ramp", 1000);
        limitJoint(level, "ramp", 0, Math.PI / 2);
    },

    LevelEasyTangram(game, level) {
        tuneBodies(level, ["ramp1", "ramp2"], { friction: 0.3, density: 3 });
        tuneBodies(level, ["block1", "block2", "block3"], { friction: 0.3 });
    },

    LevelFinal1(game, level) {
        hideHints(game, level);
        game.sim.buoyancy.density = 8;
        tuneBody(game.puffle.body, { density: 2 });
        addMotor(level, "leverjoint", 1000);
        level.joints.leverjoint.SetLimits(0, Math.PI / 3);
        game.ui.finalScore.normalCollectables = 0;
        level.onUpdate = () => pushWithFlow(game, level);
    },

    LevelFinal2(game, level) {
        hideHints(game, level);
        game.sim.buoyancy.density = 8;
        pushPuffle(game, -10, 0);
        tuneBody(game.puffle.body, { density: 2 });
        addMotor(level, "leverJoint", 1000);
        addMotor(level, "block1Rev", 1000);
        level.onUpdate = () => pushWithFlow(game, level);
    },

    LevelFinal3(game, level) {
        hideHints(game, level);
        pushPuffle(game, 0, 30);
        addMotor(level, "block1Rev", 1000);
        limitJoint(level, "block1Rev", -25 * Math.PI / 180, 42 * Math.PI / 180);
        addBoosts(game, level);
    },

    LevelFrictionFlip(game, level) {
        for(const name of ["block1Rev", "block2Rev", "block3Rev"]) {
            addMotor(level, name, 1700);
        }
    },

    LevelFrozenWater(game, level) {
        tuneBodies(level, ["icicle1", "icicle2", "icicle3"], { density: ICE_DENSITY * 4, friction: 0.2 });
        game.sim.buoyancy.density = 4;
    },

    LevelFunHole(game, level) {
        tuneBodies(level, ["ramp1", "ramp2", "ramp4", "ramp5"], { friction: 0.3, density: 3 });
        tuneBodies(level, ["block1", "block2", "block4"], { friction: 0.3 });
    },

    LevelHalfPipe(game, level) {
        level.bodies.iceBlockArea.GetFixtureList().SetSensor(true);
        for(let i = 0; i < 6; i++) {
            const name = "IBBreakable" + i;
            limitJoint(level, name, 0, 0);
            level.joints[name].GetUserData().breakForce = 1;
        }
    },

    LevelMountainTops2(game, level) {
        tuneBody(level.bodies.iceSheet, { friction: 0 });
    },

    LevelWaterIntro(game, level) {
        tuneBody(level.bodies.rampFat, { density: ICE_DENSITY * 5, restitution: 0.1 });
        tuneBody(level.bodies.rampThin, { density: ICE_DENSITY * 5 });
        game.sim.buoyancy.density = 5;
    },

    LevelWaterLoop(game, level) {
        tuneBody(level.bodies.iceBlock, { density: ICE_DENSITY * 5, friction: 0.2 });
        tuneBody(level.bodies.rockBlock, { density: 6, friction: 0.5 });
        game.sim.buoyancy.density = 5;
    }
};
