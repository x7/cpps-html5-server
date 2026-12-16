import Phaser from "phaser";
import { followSimplePuffle, removeCareHat, showCareHat } from "./careHat";
import { createSimplePuffle, playSimpleReaction } from "./careSimplePuffle";
import { createGestureAreas, endGesture, trackGesture } from "./puffleGestures";
import { getPuffleLook, isHungry, isTired } from "./puffleMood";
import { createPart, getMiddleStop, playNextFrame, playPart, showFrame } from "./pufflePart";
import { createPupils, followPointer, lookAhead } from "./pufflePupils";

const RIGGED_COLOURS = ["blue", "pink", "black", "red", "white", "orange", "rainbow", "gold"];
const ART_ORIGIN = { x: 336, y: 408 };
const ART_SCALE = 2.4;
const PUFFLE = { x: 590, y: 529, scale: 1 };
const WHITE_PUFFLE = { x: 602, y: 562, scale: 0.9 };
const PUFFLE_AREA = new Phaser.Geom.Rectangle(592, 542, 336, 300);

const FRAME_TIME = 1000 / 24;
const MOST_FRAMES_PER_UPDATE = 4;
const START_FRAME = 2;
const BLINK_WAIT = { shortest: 800, longest: 3500 };
const RUMBLE_WAIT = { shortest: 800, longest: 2900 };

const GESTURE_REACTIONS = { poke: "PokeReaction", pet: "PettingReaction", tickle: "TickleReaction" };

export function getPuffleTexture(artColour) {
    return `carerig_${artColour}`;
}

export function createCarePuffle(scene, onHatPressed) {
    scene.carePuffle = {
        holder: null,
        simplePuffle: null,
        idle: null,
        hat: null,
        onHatPressed,
        reaction: null,
        waitingReactions: [],
        gettingReady: false,
        timeSinceFrame: 0
    };

    // TODO: green, purple, yellow, brown, cat and dog use their adoption art, their care art isn't archived
    if(!RIGGED_COLOURS.includes(scene.artColour)) {
        const simplePuffle = createSimplePuffle(scene, getPuffleTexture(scene.artColour));
        scene.carePuffle.simplePuffle = simplePuffle;
        scene.carePuffle.holder = scene.add.container(0, 0, [simplePuffle]);
        showCareHat(scene);
        return;
    }

    const { x, y, scale } = scene.artColour === "white" ? WHITE_PUFFLE : PUFFLE;
    const holder = scene.add.container(x, y);
    holder.setScale(scale);
    scene.carePuffle.holder = holder;
    scene.input.on("pointermove", (pointer) => trackGesture(scene, pointer));
    scene.input.on("pointerup", (pointer) => endGesture(scene, pointer));
    showIdle(scene);
}

export function updateCarePuffle(scene, delta) {
    const { carePuffle } = scene;
    if(carePuffle == null) {
        return;
    }

    followSimplePuffle(carePuffle);
    if(carePuffle.idle != null) {
        followPointer(scene, carePuffle.idle.pupils, delta);
    }

    carePuffle.timeSinceFrame += delta;
    const frames = Math.min(Math.floor(carePuffle.timeSinceFrame / FRAME_TIME), MOST_FRAMES_PER_UPDATE);
    carePuffle.timeSinceFrame = Math.min(carePuffle.timeSinceFrame - frames * FRAME_TIME, FRAME_TIME);
    for(let frame = 0; frame < frames; frame++) {
        playPuffleFrame(scene);
    }
}

function playPuffleFrame(scene) {
    const { idle } = scene.carePuffle;
    if(idle != null) {
        playNextFrame(idle.body);
        playNextFrame(idle.eyes);
        playNextFrame(idle.mouth);
    }

    const { reaction } = scene.carePuffle;
    if(reaction == null) {
        return;
    }

    playNextFrame(reaction);
    if(reaction.frame >= reaction.lastFrame) {
        reaction.sprites[0].destroy();
        scene.carePuffle.reaction = null;
        showNextReaction(scene);
    }
}

export function isOverPuffle(scene, image) {
    return scene.carePuffle != null && Phaser.Geom.Intersects.RectangleToRectangle(image.getBounds(), PUFFLE_AREA);
}

function addPuffleImage(scene, frame) {
    const image = scene.add.image(0, 0, getPuffleTexture(scene.artColour), `${scene.artColour}/${frame}`);
    image.setDisplayOrigin(ART_ORIGIN.x, ART_ORIGIN.y);
    scene.carePuffle.holder.add(image);

    return image;
}

function addPufflePart(scene, animations) {
    const images = animations.map((animation) => addPuffleImage(scene, `${animation}/1`));

    return createPart(images, animations.map((animation) => `${scene.artColour}/${animation}`));
}

function showIdle(scene) {
    const { puffle, carePuffle } = scene;
    const look = getPuffleLook(puffle);
    const idle = { body: addPufflePart(scene, [`body/${look.body}`]) };
    addPuffleImage(scene, `hair/${look.hair}/1`);
    const pupils = addPuffleImage(scene, `pupils/${look.eyes}`);
    idle.eyes = addPufflePart(scene, [`eyes/${look.eyes}/back`, `eyes/${look.eyes}/front`]);
    idle.mouth = addPufflePart(scene, [`mouth/${look.mouth}`]);
    idle.pupils = createPupils(pupils, isTired(puffle), ART_SCALE);
    carePuffle.holder.moveAbove(pupils, idle.eyes.sprites[0]);
    carePuffle.holder.add(createGestureAreas(scene, (gesture) => reactToGesture(scene, gesture)));
    carePuffle.idle = idle;
    showCareHat(scene);

    playPart(idle.mouth, START_FRAME);
    waitToBlink(scene, idle);
    if(isHungry(puffle)) {
        waitToRumble(scene, idle);
    }
}

function waitToBlink(scene, idle) {
    scene.time.delayedCall(Phaser.Math.FloatBetween(BLINK_WAIT.shortest, BLINK_WAIT.longest), () => {
        if(scene.carePuffle.idle !== idle) {
            return;
        }

        playPart(idle.eyes, START_FRAME, () => {
            showFrame(idle.eyes, 1);
            waitToBlink(scene, idle);
        });
    });
}

function waitToRumble(scene, idle) {
    scene.time.delayedCall(Phaser.Math.FloatBetween(RUMBLE_WAIT.shortest, RUMBLE_WAIT.longest), () => {
        if(scene.carePuffle.idle === idle) {
            playPart(idle.body, START_FRAME, () => waitToRumble(scene, idle));
        }
    });
}

function reactToGesture(scene, gesture) {
    if(gesture === "pet" && scene.puffle.hat > 0) {
        return;
    }

    // TODO: send pufflegesture once the server handles it
    playReaction(scene, GESTURE_REACTIONS[gesture]);
}

export function playReaction(scene, name) {
    const { carePuffle, artColour } = scene;
    if(carePuffle?.simplePuffle != null) {
        playSimpleReaction(carePuffle.simplePuffle, name);
        return;
    }

    if(carePuffle == null || !scene.textures.get(getPuffleTexture(artColour)).has(`${artColour}/reaction/${name}/1`)) {
        return;
    }

    carePuffle.waitingReactions.push(name);
    if(carePuffle.reaction == null && !carePuffle.gettingReady) {
        getReadyToReact(scene);
    }
}

function getReadyToReact(scene) {
    const { carePuffle } = scene;
    const { mouth, pupils } = carePuffle.idle;
    const waitingFor = new Set(["mouth", "pupils"]);
    const onReady = (part) => {
        waitingFor.delete(part);
        if(waitingFor.size === 0) {
            carePuffle.gettingReady = false;
            showNextReaction(scene);
        }
    };

    carePuffle.gettingReady = true;
    playPart(mouth, getMiddleStop(mouth) + 1, () => onReady("mouth"));
    lookAhead(scene, pupils, () => onReady("pupils"));
}

function showNextReaction(scene) {
    const { carePuffle } = scene;
    const name = carePuffle.waitingReactions.shift();
    if(name == null) {
        showIdle(scene);
        return;
    }

    if(carePuffle.idle != null) {
        removeCareHat(carePuffle);
        carePuffle.holder.removeAll(true);
        carePuffle.idle = null;
        scene.gesture = null;
    }

    carePuffle.reaction = addPufflePart(scene, [`reaction/${name}`]);
    playPart(carePuffle.reaction, START_FRAME);
}
