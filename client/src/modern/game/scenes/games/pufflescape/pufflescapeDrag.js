import { Timer } from "./pufflescapeClock.js";
import { createPoof } from "./pufflescapeEffects.js";
import { addForceArrow } from "./pufflescapeHud.js";
import { b2Body, b2FilterData, b2Math, b2MouseJointDef, CATEGORY_DYNAMIC, PIXELS_PER_METER, STEP_DURATION, toMeters } from "./pufflescapePhysics.js";
import { resetGlow, setSkinGlow } from "./pufflescapeSkin.js";

const MOUSE_FORCE = 10300;
const FORCE_PER_METER = 0.022;
const SETTLE_SPEED = 8;
const SETTLE_DAMPING = 20;

export function createDrag(game) {
    game.main.on("mouseDown", () => grabBody(game));
    game.main.on("mouseUp", () => dropBody(game));

    return {
        fixture: null,
        filter: null,
        mouseJoint: null,
        settlingFixture: null,
        settleTimer: new Timer(game, 16, 90, () => updateSettling(game), () => finishSettling(game))
    };
}

function setDamping(fixture, linear, angular = linear) {
    fixture.GetBody().SetLinearDamping(linear);
    fixture.GetBody().SetAngularDamping(angular);
}

function setFilter(fixture, filter) {
    const body = fixture.GetBody();
    body.SetActive(false);
    fixture.SetFilterData(filter);
    body.SetActive(true);
}

function getSkin(fixture) {
    return fixture.GetBody().GetUserData();
}

function unselect(game, fixture) {
    const skin = getSkin(fixture);
    skin.selected = false;
    resetGlow(game, skin);
}

function findBodyAtMouse(game) {
    let found = null;
    game.sim.world.QueryPoint((fixture) => {
        const body = fixture.GetBody();
        const type = body.GetType();
        if(type === b2Body.b2_staticBody || body === game.puffle.body) {
            return true;
        }

        if(type === b2Body.b2_dynamicBody && !body.GetUserData().isGrabbable) {
            return true;
        }

        found = type === b2Body.b2_dynamicBody ? fixture : null;

        return false;
    }, toMeters(game.mouseX, game.mouseY));

    return found;
}

function grabBody(game) {
    const { drag, sim } = game;
    dropBody(game);
    const fixture = findBodyAtMouse(game);
    if(fixture == null) {
        return;
    }

    drag.fixture = fixture;
    stopSettling(game, fixture);
    drag.filter = fixture.GetFilterData();
    const filter = new b2FilterData();
    filter.maskBits = ~CATEGORY_DYNAMIC;
    filter.categoryBits = drag.filter.categoryBits;
    setFilter(fixture, filter);
    setGrabDamping(game, fixture);

    const body = fixture.GetBody();
    const definition = new b2MouseJointDef();
    definition.bodyA = sim.world.GetGroundBody();
    definition.bodyB = body;
    definition.target = toMeters(game.mouseX, game.mouseY);
    definition.maxForce = MOUSE_FORCE;
    definition.frequencyHz = 100;
    drag.mouseJoint = sim.world.CreateJoint(definition);
    drag.mouseJoint.SetUserData({ isBreakable: false });
    showBreakForce(game, body);

    const skin = getSkin(fixture);
    skin.selected = true;
    setSkinGlow(skin, 1);
    skin.clip.alpha = 0.5;
}

function stopSettling(game, fixture) {
    const { settlingFixture, settleTimer } = game.drag;
    if(settlingFixture != null && settlingFixture !== fixture) {
        setDamping(settlingFixture, 0);
        unselect(game, settlingFixture);
        getSkin(settlingFixture).clip.alpha = 1;
    }

    settleTimer.stop();
}

function setGrabDamping(game, fixture) {
    const center = fixture.GetBody().GetWorldCenter();
    const extents = fixture.GetAABB().GetExtents();
    const size = (extents.x + extents.y) / 2;
    const offset = toMeters(game.mouseX, game.mouseY);
    offset.x = Math.abs(offset.x - center.x) / size;
    offset.y = Math.abs(offset.y - center.y) / size;
    setDamping(fixture, offset.LengthSquared() * 100, 100 - offset.Length() * 2);
}

function getJoints(body) {
    const joints = [];
    for(let edge = body.GetJointList(); edge != null; edge = edge.next) {
        joints.push(edge.joint);
    }

    return joints;
}

function showBreakForce(game, body) {
    const isBreakable = getJoints(body).some((joint) => joint.GetUserData().isBreakable);
    if(isBreakable && body.GetUserData().forceArrow == null) {
        addForceArrow(game, body);
    }
}

export function dragBody(game) {
    const { fixture, mouseJoint } = game.drag;
    mouseJoint.SetTarget(toMeters(game.mouseX, game.mouseY));
    mouseJoint.SetMaxForce(b2Math.Distance(mouseJoint.GetAnchorA(), mouseJoint.GetAnchorB()) * MOUSE_FORCE * FORCE_PER_METER + MOUSE_FORCE);
    for(const joint of getJoints(fixture.GetBody())) {
        breakJoint(game, joint);
    }
}

function breakJoint(game, joint) {
    const { isBreakable, breakForce } = joint.GetUserData();
    if(!isBreakable || joint.GetReactionForce(1 / STEP_DURATION).Length() <= breakForce) {
        return;
    }

    const anchor = joint.GetAnchorA();
    createPoof(game, anchor.x * PIXELS_PER_METER, anchor.y * PIXELS_PER_METER);
    game.sim.world.DestroyJoint(joint);
}

function settle(game, fixture) {
    const { drag } = game;
    if(fixture.GetBody().GetLinearVelocity().Length() >= SETTLE_SPEED) {
        return false;
    }

    setDamping(fixture, SETTLE_DAMPING);
    drag.settlingFixture = fixture;
    drag.settleTimer.restart();

    return true;
}

function dropBody(game) {
    const { fixture } = game.drag;
    if(fixture != null) {
        restoreBody(game, fixture);
        if(!settle(game, fixture)) {
            setDamping(fixture, 0);
            unselect(game, fixture);
        }
    }

    releaseMouse(game);
}

export function cancelDrag(game) {
    const { fixture } = game.drag;
    if(fixture != null) {
        restoreBody(game, fixture);
        setDamping(fixture, 0);
        settle(game, fixture);
    }

    releaseMouse(game);
}

function restoreBody(game, fixture) {
    setFilter(fixture, game.drag.filter);
    getSkin(fixture).clip.alpha = 1;
}

function releaseMouse(game) {
    const { drag, sim } = game;
    drag.fixture = null;
    if(drag.mouseJoint != null) {
        sim.world.DestroyJoint(drag.mouseJoint);
        drag.mouseJoint = null;
    }
}

function updateSettling(game) {
    const { settlingFixture, settleTimer } = game.drag;
    const { progress } = settleTimer;
    const ratio = progress > 0.7 ? 1 : progress;
    setSkinGlow(getSkin(settlingFixture), game.hud.clip.visible ? 1 - progress / 2 : 1 - progress);
    setDamping(settlingFixture, SETTLE_DAMPING - ratio * ratio * 20, SETTLE_DAMPING - ratio * ratio * 10);
}

function finishSettling(game) {
    const { settlingFixture } = game.drag;
    const skin = getSkin(settlingFixture);
    skin.selected = false;
    if(!game.hud.clip.visible) {
        skin.art.setGlow(null);
    }

    setDamping(settlingFixture, 0);
}
