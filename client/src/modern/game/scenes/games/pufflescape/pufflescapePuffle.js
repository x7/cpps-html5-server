import { getTime } from "./pufflescapeClock.js";
import { newPart } from "./pufflescapeParts.js";
import { b2Body, b2CircleShape, b2Vec2, CATEGORY_DYNAMIC, CATEGORY_STATIC, createBody, getBodyAngle, PIXELS_PER_METER, placeOnBody, setCategory, toMeters } from "./pufflescapePhysics.js";
import { A, D, LEFT, RIGHT } from "../../../../../shared/game/scenes/games/keys.js";

export const PUFFLE_SCALE = 0.8;

const DENSITY = 3;
const MAX_SPIN = 16;
const ROLL_TORQUE = 160;
const LEAN_STEP = 2;
const AIR_DELAY = 50;
const LEFT_KEYS = [LEFT, A];
const RIGHT_KEYS = [RIGHT, D];
const LOOPED_ANIMATIONS = ["idle", "air"];

export function createPuffle(game) {
    const clip = newPart(game, "Puffle");
    const body = createBody(game, b2Body.b2_dynamicBody, -PIXELS_PER_METER, -PIXELS_PER_METER);
    const puffle = {
        clip: clip,
        ball: clip.getPart("ball"),
        colors: clip.getPart("puffleColors"),
        body: body,
        animations: { clip: null, names: ["idle"] },
        forceArrow: null,
        inAir: false,
        airStart: 0
    };
    const fixture = body.CreateFixture2(new b2CircleShape(PUFFLE_SCALE), DENSITY);
    fixture.SetRestitution(0.2);
    fixture.SetFriction(1.5);
    setCategory(fixture, CATEGORY_DYNAMIC);
    body.SetUserData(puffle);
    setPuffleColor(puffle, "blue");
    changePuffleScale(puffle, PUFFLE_SCALE);

    return puffle;
}

export function setPuffleColor({ colors, animations }, color) {
    if(animations.clip != null) {
        animations.clip.onEnterFrame = null;
    }

    colors.gotoAndStop(color);
    animations.clip = colors.getPart("puffleAnimations");
    animations.clip.onEnterFrame = () => finishAnimation(animations);
}

export function changePuffleScale({ clip, body }, scale) {
    body.GetFixtureList().GetShape().SetRadius(scale);
    clip.scaleX = scale;
    clip.scaleY = scale;
}

export function resetPuffle(game, spawn) {
    const { body } = game.puffle;
    body.GetFixtureList().SetDensity(DENSITY);
    body.ResetMassData();
    body.SetPosition(toMeters(spawn.x, spawn.y));
    body.SetAngle(0);
    body.SetAngularVelocity(0);
    body.SetLinearVelocity(new b2Vec2(0, 0));
    updatePuffle(game);
}

export function enqueueAnimation({ names }, name) {
    if(!names.includes(name)) {
        names.push(name);
    }
}

function playAnimation({ clip, names }) {
    const name = names.at(-1);
    if(name != null && clip.currentLabel !== name) {
        clip.gotoAndPlay(name);
    }
}

function finishAnimation(animations) {
    const name = animations.names.at(-1);
    if(name == null || animations.clip.currentLabel === name) {
        return;
    }

    if(!LOOPED_ANIMATIONS.includes(name)) {
        animations.names.pop();
    }

    playAnimation(animations);
}

export function updatePuffle(game) {
    const { puffle, keys } = game;
    const { clip, ball, colors, body } = puffle;
    updateAir(game, puffle);
    placeOnBody(clip, body);
    ball.angle = getBodyAngle(body) % 360;

    const left = LEFT_KEYS.some((key) => keys[key]);
    const right = RIGHT_KEYS.some((key) => keys[key]);
    if(!left && !right) {
        slowDown(colors, body);
        return;
    }

    if(right && body.GetAngularVelocity() < MAX_SPIN) {
        roll(puffle, 1);
    }

    if(left && body.GetAngularVelocity() > -MAX_SPIN) {
        roll(puffle, -1);
    }

    colors.angle = body.GetAngularVelocity() * 2;
}

function roll({ body, colors, ball }, direction) {
    body.ApplyTorque(ROLL_TORQUE * direction);
    colors.scaleX = direction;
    ball.scaleX = direction;
}

function slowDown(colors, body) {
    if(colors.angle > 0) {
        colors.angle -= LEAN_STEP;
    }

    if(colors.angle < 0) {
        colors.angle += LEAN_STEP;
    }

    const speed = Math.min(Math.abs(body.GetAngularVelocity()), body.GetLinearVelocity().Length());
    body.SetAngularVelocity(body.GetAngularVelocity() * Math.max(0.5, Math.min(1, speed)));
}

function isSolid(fixture) {
    return !fixture.IsSensor() && [CATEGORY_STATIC, CATEGORY_DYNAMIC].includes(fixture.GetFilterData().categoryBits);
}

function isOnGround(body) {
    for(let edge = body.GetContactList(); edge != null; edge = edge.next) {
        const fixtures = [edge.contact.GetFixtureA(), edge.contact.GetFixtureB()];
        if(isSolid(fixtures.find((fixture) => fixture.GetBody() !== body))) {
            return true;
        }
    }

    return false;
}

function updateAir(game, puffle) {
    const { animations } = puffle;
    const now = getTime(game);
    if(isOnGround(puffle.body)) {
        puffle.airStart = now;
        puffle.inAir = false;
        animations.names = animations.names.filter((name) => name !== "airIn" && name !== "air");
    }

    if(!puffle.inAir && now - puffle.airStart > AIR_DELAY) {
        puffle.inAir = true;
        for(const name of ["airOut", "air", "airIn"]) {
            enqueueAnimation(animations, name);
        }
    }

    playAnimation(animations);
}
