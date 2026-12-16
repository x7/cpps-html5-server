import Box2D from "./box2d.js";
import { addHoverGlow } from "./pufflescapePuffle.js";

export const { b2Vec2, b2Math } = Box2D.Common.Math;
export const { b2World, b2Body, b2BodyDef, b2FilterData, b2ContactListener, b2TimeStep } = Box2D.Dynamics;
export const { b2CircleShape, b2PolygonShape } = Box2D.Collision.Shapes;
export const { b2RevoluteJointDef, b2WeldJointDef, b2MouseJointDef } = Box2D.Dynamics.Joints;
export const { b2BuoyancyController } = Box2D.Dynamics.Controllers;

export const STEP_DURATION = 1 / 45;
export const PIXELS_PER_METER = 30;
export const CATEGORY_STATIC = 1;
export const CATEGORY_DYNAMIC = 2;

export function toMeters(x, y) {
    return new b2Vec2(x / PIXELS_PER_METER, y / PIXELS_PER_METER);
}

export function getBodyAngle(body) {
    return body.GetAngle() / (Math.PI * 2) * 360;
}

export function placeOnBody(clip, body) {
    clip.x = body.GetPosition().x * PIXELS_PER_METER;
    clip.y = body.GetPosition().y * PIXELS_PER_METER;
}

export function createBody(game, type, x, y, angle = 0) {
    const definition = new b2BodyDef();
    definition.position = toMeters(x, y);
    definition.type = type;
    const body = game.sim.world.CreateBody(definition);
    body.SetAngle(angle / 360 * Math.PI * 2);

    return body;
}

function createShape(width, height, isCircle) {
    if(isCircle) {
        return new b2CircleShape(width / PIXELS_PER_METER / 2);
    }

    const shape = new b2PolygonShape();
    shape.SetAsBox(width / PIXELS_PER_METER / 2, height / PIXELS_PER_METER / 2);

    return shape;
}

export function addSensor(body, width, height, isCircle) {
    const fixture = body.CreateFixture2(createShape(width, height, isCircle), 1);
    fixture.SetSensor(true);
}

export function setCategory(fixture, category) {
    const filter = new b2FilterData();
    filter.categoryBits = category;
    fixture.SetFilterData(filter);
}

function addSolidShape(body, shape, category) {
    const fixture = body.CreateFixture2(shape, 1);
    fixture.SetFriction(0.8);
    setCategory(fixture, category);
}

export function createStaticBody(game, { x, y, width, height, angle, isCircle }) {
    const body = createBody(game, b2Body.b2_staticBody, x, y, angle);
    addSolidShape(body, createShape(width, height, isCircle), CATEGORY_STATIC);
    body.SetUserData({ hasMaterial: true });

    return body;
}

export function createMovingBody(game, type, { x, y, width, height, angle, isCircle }) {
    const body = createBody(game, type, x, y, angle);
    addSolidShape(body, createShape(width, height, isCircle), CATEGORY_DYNAMIC);
    body.SetBullet(true);

    return body;
}

export function createPolygonBody(game, type, x, y, points) {
    const body = createBody(game, type, x, y);
    const shape = new b2PolygonShape();
    shape.SetAsArray(points, points.length);
    addSolidShape(body, shape, type === b2Body.b2_dynamicBody ? CATEGORY_DYNAMIC : CATEGORY_STATIC);
    body.SetBullet(true);

    return body;
}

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
        definition.maxMotorTorque = 50000;
    }

    const joint = game.sim.world.CreateJoint(definition);
    joint.SetUserData({ isBreakable: isBreakable, breakForce: 10600 });

    return joint;
}
