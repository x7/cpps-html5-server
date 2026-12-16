import Phaser from "phaser";
import { getLastFrame } from "./pufflePart";

const FEET = { x: 760, y: 842 };
const ART_FEET = { x: 260, y: 420 };
const FRAME_RATE = 24;

const WAITING_CLIPS = ["idle", "look"];
const WAIT_TIME = { shortest: 1000, longest: 3500 };
const HAPPY_REACTIONS = ["HappyReaction", "Consumption", "Brush", "Bath", "HundredPercent"];

export function createSimplePuffle(scene, texture) {
    const puffle = scene.add.sprite(FEET.x, FEET.y, texture, `${scene.artColour}/idle/1`);
    puffle.setDisplayOrigin(ART_FEET.x, ART_FEET.y);
    for(const clip of [...WAITING_CLIPS, "happy"]) {
        addClip(scene, puffle, clip);
    }

    puffle.setInteractive({ pixelPerfect: true });
    puffle.on("pointerdown", () => playHappy(puffle));
    puffle.on("animationcomplete", () => waitForNextClip(scene, puffle));
    waitForNextClip(scene, puffle);

    return puffle;
}

function addClip(scene, puffle, clip) {
    const prefix = `${scene.artColour}/${clip}/`;
    const end = getLastFrame(puffle.texture, `${scene.artColour}/${clip}`);
    puffle.anims.create({
        key: clip,
        frames: puffle.anims.generateFrameNames(puffle.texture.key, { prefix, start: 1, end }),
        frameRate: FRAME_RATE
    });
}

function waitForNextClip(scene, puffle) {
    const waitTime = Phaser.Math.Between(WAIT_TIME.shortest, WAIT_TIME.longest);
    puffle.waitTimer?.remove();
    puffle.waitTimer = scene.time.delayedCall(waitTime, () => puffle.play(Phaser.Utils.Array.GetRandom(WAITING_CLIPS)));
}

function playHappy(puffle) {
    puffle.waitTimer.remove();
    puffle.play("happy", true);
}

export function playSimpleReaction(puffle, name) {
    if(HAPPY_REACTIONS.includes(name)) {
        playHappy(puffle);
    }
}
