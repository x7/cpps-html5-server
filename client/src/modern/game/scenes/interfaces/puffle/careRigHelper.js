import Phaser from "phaser";
import { addCareImage, randomBetween } from "./careImageHelper";

const RIG_COLOURS = ["blue", "pink", "black", "red", "white", "orange", "rainbow", "gold"];
const RIG_ORIGIN = { x: 336, y: 408 };
const PUFFLE = { x: 589.6, y: 528.8, scale: 2.4, areaScale: 1.2 };
const WHITE_PUFFLE = { scale: 0.9, x: 12, y: 33.6 };
const PUFFLE_AREA = { x: 1, y: 5.5, width: 140, height: 125 };
const FRAME_TIME = 1000 / 24;
const MAX_TICKS = 4;
const BLINK = { min: 800, max: 3500, start: 2 };
const RUMBLE = { min: 800, max: 2900, start: 2 };
const PUPILS = { rate: 10, decay: 0.3, tired: 0.4, neutralTime: 200, width: 1520, height: 960 };
const REACTION_START = 2;

const FACES = [
    { mood: "superHappy", eyes: "neutral", mouth: "happy" },
    { mood: "happy", eyes: "neutral", mouth: "neutral" },
    { mood: "angry", eyes: "angry", tiredEyes: "sleepy", mouth: "angry" },
    { mood: "sad", eyes: "sad", tiredEyes: "sleepy", mouth: "sad" },
    { mood: "tired", eyes: "sleepy", mouth: "neutral" }
];

const GESTURE_REACTIONS = {
    poke: "PokeReaction",
    pet: "PettingReaction",
    tickle: "TickleReaction"
};

const GESTURES = {
    pet: { time: 800, distance: 30 },
    poke: { time: 400, distance: 1 },
    tickle: { time: 800, distance: 5, changes: 2 }
};

export function getCareRigColour(colour) {
    if(!RIG_COLOURS.includes(colour)) {
        return null;
    }

    return colour;
}

export function getRigTexture(colour) {
    return `carerig_${colour}`;
}

export function getPuffleMood(puffle) {
    const average = Math.ceil((puffle.food + puffle.play + puffle.rest) / 3);

    return {
        superHappy: average >= 80,
        happy: average >= 50 && average < 80,
        sad: average >= 10 && average <= 49,
        angry: average <= 9,
        tired: puffle.rest <= 20,
        hungry: puffle.food <= 20,
        dirty: puffle.clean === 0
    };
}

export function getPuffleArea() {
    return new Phaser.Geom.Rectangle(
        PUFFLE.x + PUFFLE_AREA.x * PUFFLE.scale,
        PUFFLE.y + PUFFLE_AREA.y * PUFFLE.scale,
        PUFFLE_AREA.width * PUFFLE.scale,
        PUFFLE_AREA.height * PUFFLE.scale
    );
}

export function createCareRig(scene, layer) {
    // TODO: green, purple, yellow, brown and the creature puffles have no archived care asset library yet
    if(scene.rigColour == null) {
        return;
    }

    const holder = scene.add.container(PUFFLE.x, PUFFLE.y);
    if(scene.rigColour === "white") {
        holder.setPosition(PUFFLE.x + WHITE_PUFFLE.x, PUFFLE.y + WHITE_PUFFLE.y);
        holder.setScale(WHITE_PUFFLE.scale);
    }

    layer.add(holder);
    scene.rig = { holder: holder, texture: getRigTexture(scene.rigColour), robot: null, reaction: null, queue: [], neutralising: false, elapsed: 0 };
    scene.input.on("pointermove", (pointer) => trackGesture(scene, pointer));
    scene.input.on("pointerup", (pointer) => endGesture(scene, pointer));
    createRobot(scene);
}

export function updateCareRig(scene, delta) {
    const rig = scene.rig;
    if(rig == null) {
        return;
    }

    updatePupils(scene, rig, delta);
    rig.elapsed += delta;
    let ticks = 0;
    while(rig.elapsed >= FRAME_TIME && ticks < MAX_TICKS) {
        rig.elapsed -= FRAME_TIME;
        ticks++;
        tickRig(scene, rig);
    }

    rig.elapsed = Math.min(rig.elapsed, FRAME_TIME);
}

export function playCareReaction(scene, name) {
    const rig = scene.rig;
    if(rig == null || !hasReaction(scene, name)) {
        return;
    }

    rig.queue.push(name);
    if(rig.reaction != null || rig.neutralising) {
        return;
    }

    switchToNeutral(scene, rig);
}

export function getItemReaction(reaction) {
    // TODO: the base colours take these from the puppet library, which isn't archived
    const reactions = ["NegativeReaction", "NeutralReaction", "HappyReaction", "HappyReaction"];

    return reactions[reaction] ?? "NeutralReaction";
}

export function getConsumptionReaction(consumption) {
    const reactions = { brush: "Brush", bathe: "Bath" };

    return reactions[consumption] ?? "Consumption";
}

// robot
function createRobot(scene) {
    const rig = scene.rig;
    const puffle = scene.puffle;
    const mood = getPuffleMood(puffle);
    const face = getFace(mood);
    const body = getBodyState(mood);

    const bodyImage = addRigImage(scene, rig.texture, `${scene.rigColour}/body/${body}/1`);
    const hairImage = addRigImage(scene, rig.texture, `${scene.rigColour}/hair/${mood.dirty ? "dirty" : "neutral"}/1`);
    const eyesBack = addRigImage(scene, rig.texture, `${scene.rigColour}/eyes/${face.eyes}/back/1`);
    const pupilsImage = addRigImage(scene, rig.texture, `${scene.rigColour}/pupils/${face.eyes}`);
    const eyesFront = addRigImage(scene, rig.texture, `${scene.rigColour}/eyes/${face.eyes}/front/1`);
    const mouthImage = addRigImage(scene, rig.texture, `${scene.rigColour}/mouth/${face.mouth}/1`);
    const areas = createGestureAreas(scene);
    const images = [bodyImage, hairImage, eyesBack, pupilsImage, eyesFront, mouthImage, ...areas];
    rig.holder.add(images);

    const pupilData = scene.textures.getFrame(rig.texture, `${scene.rigColour}/pupils/${face.eyes}`).customData.pupils;
    const robot = {
        images: images,
        body: createPart(scene, [bodyImage], [`${scene.rigColour}/body/${body}`]),
        eyes: createPart(scene, [eyesBack, eyesFront], [`${scene.rigColour}/eyes/${face.eyes}/back`, `${scene.rigColour}/eyes/${face.eyes}/front`]),
        mouth: createPart(scene, [mouthImage], [`${scene.rigColour}/mouth/${face.mouth}`]),
        pupils: createPupils(pupilsImage, pupilData, mood.tired),
        hungry: mood.hungry
    };
    rig.robot = robot;

    playPart(scene, robot.mouth, 2, null);
    scheduleBlink(scene, robot);
    if(robot.hungry) {
        scheduleRumble(scene, robot);
    }
}

function removeRobot(scene) {
    const rig = scene.rig;
    for(const image of rig.robot.images) {
        image.destroy();
    }

    rig.robot.removed = true;
    rig.robot = null;
    scene.gesture = null;
}

function getFace(mood) {
    for(const face of FACES) {
        if(mood[face.mood]) {
            return { eyes: mood.tired && face.tiredEyes != null ? face.tiredEyes : face.eyes, mouth: face.mouth };
        }
    }

    return { eyes: "neutral", mouth: "neutral" };
}

function getBodyState(mood) {
    if(mood.hungry) {
        return "hungry";
    }

    if(mood.dirty) {
        return "dirty";
    }

    return "neutral";
}

function addRigImage(scene, texture, frame) {
    const image = scene.add.image(0, 0, texture, frame);
    image.setDisplayOrigin(RIG_ORIGIN.x, RIG_ORIGIN.y);

    return image;
}

function scheduleBlink(scene, robot) {
    scene.time.delayedCall(randomBetween(BLINK.min, BLINK.max), () => {
        if(robot.removed) {
            return;
        }

        playPart(scene, robot.eyes, BLINK.start, () => {
            showPartFrame(scene, robot.eyes, 1);
            scheduleBlink(scene, robot);
        });
    });
}

function scheduleRumble(scene, robot) {
    scene.time.delayedCall(randomBetween(RUMBLE.min, RUMBLE.max), () => {
        if(robot.removed) {
            return;
        }

        playPart(scene, robot.body, RUMBLE.start, () => scheduleRumble(scene, robot));
    });
}

// parts
function createPart(scene, sprites, prefixes) {
    const texture = sprites[0].texture;
    let count = 1;
    while(texture.has(`${prefixes[0]}/${count + 1}`)) {
        count++;
    }

    return { sprites: sprites, prefixes: prefixes, frame: 1, count: count, playing: false, onStop: null };
}

function playPart(scene, part, frame, onStop) {
    part.playing = true;
    part.onStop = onStop;
    showPartFrame(scene, part, frame);
}

function showPartFrame(scene, part, frame) {
    setPartFrame(part, frame);
    const script = part.sprites[0].frame.customData;
    if(script.goto != null) {
        setPartFrame(part, script.goto);
        if(script.gotoStop) {
            stopPart(part);
        }

        return;
    }

    if(script.stop) {
        stopPart(part);
    }
}

function setPartFrame(part, frame) {
    part.frame = frame;
    for(let idx = 0; idx < part.sprites.length; idx++) {
        part.sprites[idx].setFrame(`${part.prefixes[idx]}/${frame}`);
    }
}

function stopPart(part) {
    part.playing = false;
    const callback = part.onStop;
    part.onStop = null;
    callback?.();
}

function tickPart(scene, part) {
    if(!part.playing) {
        return;
    }

    showPartFrame(scene, part, part.frame >= part.count ? 1 : part.frame + 1);
}

function getMouthMiddle(part) {
    const texture = part.sprites[0].texture;
    for(let frame = 2; frame < part.count; frame++) {
        if(texture.get(`${part.prefixes[0]}/${frame}`).customData.stop) {
            return frame;
        }
    }

    return 1;
}

function tickRig(scene, rig) {
    if(rig.robot != null) {
        tickPart(scene, rig.robot.body);
        tickPart(scene, rig.robot.eyes);
        tickPart(scene, rig.robot.mouth);
    }

    if(rig.reaction == null) {
        return;
    }

    tickPart(scene, rig.reaction);
    if(rig.reaction.frame >= rig.reaction.count) {
        finishReaction(scene, rig);
    }
}

// pupils
function createPupils(image, data, tired) {
    const maxRight = data.maxRight;
    const maxDown = data.maxDown;
    const pupils = { image: image, data: data, tired: tired, maxRight: maxRight, maxDown: maxDown, x: Math.floor(maxRight / 2), y: Math.floor(maxDown / 2), locked: false };
    placePupils(pupils);

    return pupils;
}

function placePupils(pupils) {
    pupils.image.setPosition((pupils.data.x + pupils.x) * PUFFLE.scale, (pupils.data.y + pupils.y) * PUFFLE.scale);
}

function updatePupils(scene, rig, delta) {
    const pupils = rig.robot?.pupils;
    if(pupils == null || pupils.locked) {
        return;
    }

    const pointer = scene.input.activePointer;
    const horizontal = Math.min(pointer.x / PUPILS.width, 1);
    const vertical = Math.max(Math.min(pointer.y / PUPILS.height, 1), pupils.tired ? PUPILS.tired : -Infinity);
    const decay = 1 - Math.pow(1 - PUPILS.decay, delta / PUPILS.rate);
    pupils.x += (Math.floor(horizontal * pupils.maxRight) - pupils.x) * decay;
    pupils.y += (Math.floor(vertical * pupils.maxDown) - pupils.y) * decay;
    placePupils(pupils);
}

// reactions
function hasReaction(scene, name) {
    return scene.textures.get(scene.rig.texture).has(`${scene.rigColour}/reaction/${name}/1`);
}

function switchToNeutral(scene, rig) {
    const robot = rig.robot;
    if(robot == null) {
        startReaction(scene, rig);
        return;
    }

    rig.neutralising = true;
    const pupils = robot.pupils;
    pupils.locked = true;
    let waiting = 2;
    const done = () => {
        waiting--;
        if(waiting === 0) {
            rig.neutralising = false;
            startReaction(scene, rig);
        }
    };

    playPart(scene, robot.mouth, getMouthMiddle(robot.mouth) + 1, done);
    scene.tweens.add({
        targets: pupils,
        x: Math.floor(pupils.maxRight / 2),
        y: Math.floor(pupils.maxDown / 2),
        duration: PUPILS.neutralTime,
        ease: "Quad.easeInOut",
        onUpdate: () => placePupils(pupils),
        onComplete: done
    });
}

function startReaction(scene, rig) {
    const name = rig.queue.shift();
    if(name == null) {
        createRobot(scene);
        return;
    }

    if(rig.robot != null) {
        removeRobot(scene);
    }

    const prefix = `${scene.rigColour}/reaction/${name}`;
    const image = addRigImage(scene, rig.texture, `${prefix}/1`);
    rig.holder.add(image);
    rig.reaction = createPart(scene, [image], [prefix]);
    playPart(scene, rig.reaction, REACTION_START, null);
}

function finishReaction(scene, rig) {
    rig.reaction.sprites[0].destroy();
    rig.reaction = null;
    startReaction(scene, rig);
}

// gestures
function createGestureAreas(scene) {
    const body = createGestureArea(scene, "body", ["poke", "tickle"]);
    const hair = createGestureArea(scene, "hair", ["pet"]);

    return [body, hair];
}

function createGestureArea(scene, frame, types) {
    const area = addCareImage(scene, 0, 0, `area/${frame}`);
    area.setScale(PUFFLE.areaScale);
    area.setAlpha(0.001);
    area.setInteractive({ pixelPerfect: true });
    area.on("pointerdown", (pointer) => startGesture(scene, types, pointer));

    return area;
}

function startGesture(scene, types, pointer) {
    const scale = PUFFLE.scale * scene.rig.holder.scaleX;
    scene.gesture = {
        types: types,
        scale: scale,
        startX: pointer.x,
        startY: pointer.y,
        time: scene.time.now,
        tickle: createTickle(pointer.x / scale, pointer.y / scale, scene.time.now)
    };
}

function createTickle(x, y, time) {
    return { time: time, changes: 0, x: { start: x, last: x, dir: 0 }, y: { start: y, last: y, dir: 0 } };
}

function trackGesture(scene, pointer) {
    const gesture = scene.gesture;
    if(gesture == null || !pointer.isDown) {
        return;
    }

    const elapsed = scene.time.now - gesture.time;
    const distance = Math.max(Math.abs(pointer.x - gesture.startX), Math.abs(pointer.y - gesture.startY)) / gesture.scale;
    if(gesture.types.includes("pet") && elapsed <= GESTURES.pet.time && distance >= GESTURES.pet.distance) {
        fireGesture(scene, "pet");
        return;
    }

    if(gesture.types.includes("tickle") && trackTickle(scene, gesture, pointer)) {
        fireGesture(scene, "tickle");
    }
}

function trackTickle(scene, gesture, pointer) {
    const x = pointer.x / gesture.scale;
    const y = pointer.y / gesture.scale;
    if(scene.time.now - gesture.tickle.time > GESTURES.tickle.time) {
        gesture.tickle = createTickle(x, y, scene.time.now);
        return false;
    }

    gesture.tickle.changes += trackTickleAxis(gesture.tickle.x, x) + trackTickleAxis(gesture.tickle.y, y);

    return gesture.tickle.changes >= GESTURES.tickle.changes;
}

function trackTickleAxis(axis, pos) {
    const moving = Math.sign(pos - axis.last);
    axis.last = pos;
    if(axis.dir === 0) {
        axis.dir = moving;
        return 0;
    }

    if(moving === 0 || moving === axis.dir) {
        return 0;
    }

    axis.dir = moving;
    if(Math.abs(pos - axis.start) < GESTURES.tickle.distance) {
        return 0;
    }

    axis.start = pos;

    return 1;
}

function endGesture(scene, pointer) {
    const gesture = scene.gesture;
    if(gesture == null) {
        return;
    }

    scene.gesture = null;
    const elapsed = scene.time.now - gesture.time;
    const moved = Math.abs(pointer.x - gesture.startX) / gesture.scale;
    if(gesture.types.includes("poke") && elapsed <= GESTURES.poke.time && moved <= GESTURES.poke.distance) {
        fireGesture(scene, "poke");
    }
}

function fireGesture(scene, type) {
    scene.gesture = null;
    if(type === "pet" && scene.puffle.hat > 0) {
        return;
    }

    // TODO: send pufflegesture once the server handles it
    playCareReaction(scene, GESTURE_REACTIONS[type]);
}
