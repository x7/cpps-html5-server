import { b2Body, b2RevoluteJointDef, b2WeldJointDef, BREAK_FORCE, toMeters } from "./pufflescapePhysics.js";
import { addHoverGlow } from "./pufflescapeSkin.js";

const BREAKABLE_TORQUE = 50000;

export function addJoint(game, type, marker, skinA, skinB) {
    const isBreakable = type === "breakable";
    const definition = type === "weld" ? new b2WeldJointDef() : new b2RevoluteJointDef();
    for(const skin of [skinA, skinB]) {
        if(skin.body.GetType() === b2Body.b2_dynamicBody) {
            addHoverGlow(game, skin);
        }
    }

    definition.Initialize(skinA.body, skinB.body, toMeters(marker.x, marker.y));
    definition.collideConnected = false;
    if(isBreakable) {
        definition.enableMotor = true;
        definition.maxMotorTorque = BREAKABLE_TORQUE;
    }

    const joint = game.sim.world.CreateJoint(definition);
    joint.SetUserData({ isBreakable: isBreakable, breakForce: BREAK_FORCE });

    return joint;
}
