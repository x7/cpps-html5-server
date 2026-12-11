import { newSymbol } from "./pufflescapeClip.js";
import { getTimer } from "./pufflescapeRuntime.js";
import { b2BodyDef, b2Body, b2CircleShape, b2FilterData, WORLD_RATIO, CATEGORY_STATIC, CATEGORY_DYNAMIC } from "./pufflescapePhysics.js";

export const PUFFLE_SCALE = 0.8;
const MAX_ANGULAR_VELOCITY = 16;
const TORQUE_PER_UPDATE = 160;
const KEY_LEFT = 37;
const KEY_RIGHT = 39;
const KEY_A = 65;
const KEY_D = 68;
const COLORS = ["blue", "green", "pink", "black", "purple", "red", "yellow", "white", "orange", "brown"];

// label and whether it loops, from the Animation subclasses
const ANIMATIONS = {
    idle: true,
    air: true,
    airIn: false,
    airOut: false,
    eat: false
};

// AnimationStackManager --------------------------------------------------------

function createAnimationManager(target) {
    const manager = { target: null, stack: [], current: null, handler: null };
    manager.handler = () => {
        animationEnterFrame(manager);
    };

    setAnimationTarget(manager, target);

    return manager;
}

export function setAnimationTarget(manager, target) {
    if(manager.target != null) {
        manager.target.enterFrame = manager.target.enterFrame.filter((fn) => fn !== manager.handler);
    }

    if(target != null) {
        target.enterFrame.push(manager.handler);
    }

    manager.target = target;
}

export function enqueueAnimation(manager, label) {
    if(manager.stack.includes(label)) {
        return;
    }

    manager.stack.push(label);
    manager.current = manager.stack[manager.stack.length - 1];
}

function removeAnimation(manager, label) {
    const idx = manager.stack.indexOf(label);
    if(idx >= 0) {
        manager.stack.splice(idx, 1);
    }

    manager.current = manager.stack[manager.stack.length - 1] ?? null;
}

function playCurrentAnimation(manager) {
    if(manager.current == null || manager.target == null) {
        return;
    }

    if(manager.target.currentLabel !== manager.current) {
        manager.target.gotoAndPlay(manager.current);
    }
}

function animationEnterFrame(manager) {
    if(manager.current == null || manager.target.currentLabel === manager.current) {
        return;
    }

    if(ANIMATIONS[manager.current]) {
        manager.target.gotoAndPlay(manager.current);
        return;
    }

    manager.stack.pop();
    manager.current = manager.stack[manager.stack.length - 1] ?? null;
    playCurrentAnimation(manager);
}

// Puffle -----------------------------------------------------------------------

export function createPuffle(game) {
    const clip = newSymbol(game.scene, "Main", "com.clubpenguin.games.collisioncourse.Puffle");
    const puffle = {
        isPuffle: true,
        hasMaterial: false,
        clip: clip,
        body: null,
        ball: clip.getChildByName("ball"),
        puffleColors: clip.getChildByName("puffleColors"),
        puffleAnimations: null,
        isActivelyRolling: false,
        airtimeBeforeAnimation: 50,
        inAir: false,
        animationManager: null,
        forceArrow: null,
        puffleRotationOffset: 0,
        airtimeStart: 0,
        colorIndex: 0
    };

    clip.owner = puffle;
    setPuffleColor(puffle, "blue");
    puffle.animationManager = createAnimationManager(puffle.puffleAnimations);
    enqueueAnimation(puffle.animationManager, "idle");

    return puffle;
}

export function initPuffle(game) {
    const puffle = game.puffle;
    const def = new b2BodyDef();
    def.position.Set(-1, -1);
    def.type = b2Body.b2_dynamicBody;
    puffle.body = game.sim.world.CreateBody(def);

    const fixture = puffle.body.CreateFixture2(new b2CircleShape(PUFFLE_SCALE), 3);
    fixture.SetRestitution(0.2);
    fixture.SetFriction(1.5);
    const filter = new b2FilterData();
    filter.categoryBits = CATEGORY_DYNAMIC;
    fixture.SetFilterData(filter);
    puffle.body.SetUserData(puffle);
    updatePuffle(game);
    puffle.clip.scaleX = PUFFLE_SCALE;
    puffle.clip.scaleY = PUFFLE_SCALE;
}

export function setPuffleColor(puffle, color) {
    puffle.puffleColors.gotoAndStop(color);
    puffle.puffleAnimations = puffle.puffleColors.getChildByName("puffleAnimations");
    puffle.colorIndex = Math.max(0, COLORS.indexOf(color));
    if(puffle.animationManager != null) {
        setAnimationTarget(puffle.animationManager, puffle.puffleAnimations);
    }
}

export function changePuffleScale(puffle, scale) {
    puffle.body.GetFixtureList().GetShape().SetRadius(scale);
    puffle.clip.scaleX = scale;
    puffle.clip.scaleY = scale;
}

function isDown(game, code) {
    return game.keys[code] === true;
}

export function updatePuffle(game) {
    const puffle = game.puffle;
    const body = puffle.body;
    updateAnimationState(game, puffle);
    puffle.clip.x = body.GetPosition().x * WORLD_RATIO;
    puffle.clip.y = body.GetPosition().y * WORLD_RATIO;
    puffle.ball.rotation = body.GetAngle() / (Math.PI * 2) * 360;
    puffle.ball.rotation = puffle.ball.rotation % 360;

    const left = isDown(game, KEY_LEFT) || isDown(game, KEY_A);
    const right = isDown(game, KEY_RIGHT) || isDown(game, KEY_D);
    if(!left && !right) {
        coast(puffle, body);
        return;
    }

    puffle.isActivelyRolling = true;
    if(right && body.GetAngularVelocity() < MAX_ANGULAR_VELOCITY) {
        body.ApplyTorque(TORQUE_PER_UPDATE);
        puffle.puffleColors.scaleX = 1;
        puffle.ball.scaleX = 1;
    }

    if(left && body.GetAngularVelocity() > -MAX_ANGULAR_VELOCITY) {
        body.ApplyTorque(-TORQUE_PER_UPDATE);
        puffle.puffleColors.scaleX = -1;
        puffle.ball.scaleX = -1;
    }

    puffle.puffleColors.rotation = body.GetAngularVelocity() * 2 + puffle.puffleRotationOffset;
}

// no key down: tilt back upright and bleed off spin
function coast(puffle, body) {
    puffle.isActivelyRolling = false;
    if(puffle.puffleColors.rotation > puffle.puffleRotationOffset) {
        puffle.puffleColors.rotation -= 2;
    }

    if(puffle.puffleColors.rotation < puffle.puffleRotationOffset) {
        puffle.puffleColors.rotation += 2;
    }

    const spin = Math.abs(body.GetAngularVelocity());
    const speed = Math.abs(body.GetLinearVelocity().Length());
    const keep = Math.max(0.5, Math.min(1, Math.min(spin, speed)));
    body.SetAngularVelocity(body.GetAngularVelocity() * keep);
}

function touchingGround(puffle) {
    let ret = false;
    let other = null;
    let edge = puffle.body.GetContactList();
    while(edge) {
        const contact = edge.contact;
        if(contact.GetFixtureA().GetBody() === puffle.body) {
            other = contact.GetFixtureB();
        }

        if(contact.GetFixtureB().GetBody() === puffle.body) {
            other = contact.GetFixtureA();
        }

        if(other != null && solidCategory(other) && !other.IsSensor()) {
            ret = true;
        }

        edge = edge.next;
    }

    return ret;
}

function solidCategory(fixture) {
    const bits = fixture.GetFilterData().categoryBits;

    return bits === CATEGORY_STATIC || bits === CATEGORY_DYNAMIC;
}

function updateAnimationState(game, puffle) {
    const now = getTimer(game);
    const manager = puffle.animationManager;
    if(touchingGround(puffle)) {
        puffle.airtimeStart = getTimer(game);
        removeAnimation(manager, "airIn");
        removeAnimation(manager, "air");
        puffle.inAir = false;
    }

    if(!puffle.inAir && now - puffle.airtimeStart > puffle.airtimeBeforeAnimation) {
        enqueueAnimation(manager, "airOut");
        enqueueAnimation(manager, "air");
        enqueueAnimation(manager, "airIn");
        puffle.inAir = true;
    }

    playCurrentAnimation(manager);
}

export function nextPuffleColor(puffle) {
    puffle.colorIndex++;

    return COLORS[puffle.colorIndex % 10];
}

