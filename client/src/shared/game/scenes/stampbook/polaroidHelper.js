import Phaser from "phaser";
import { addButtonStates } from "../buttonHelper.js";

const NOTE_ON_RIGHT = { noPhoto: { x: 114, y: 116 }, withPhoto: { x: 188, y: 250 } };
const NOTE_ON_LEFT = { noPhoto: { x: 94, y: 118 }, withPhoto: { x: 46, y: 250 } };
const FADED = 0.4;

export function createPolaroids(scene, slots) {
    scene.polaroids = slots.map((slot, position) => createPolaroid(scene, slot, position + 1));
}

function createPolaroid(scene, slot, number) {
    const background = scene.add.image(0, 0, "stampbook", "stampbook/polaroidBg");
    const photo = scene.add.image(12, 12, "stampbook", "stampbook/polaroidBg");
    const body = scene.add.image(12, 12, "stampbook", "stampbook/polaroidBg");
    const frame = scene.add.image(0, 0, "stampbook", "stampbook/polaroidFrame");
    const tape = scene.add.image(0, 0, "stampbook", `stampbook/polaroid${number}Tape`);
    const logo = scene.add.image(0, 0, "stampbook", "stampbook/polaroidLogo");
    const count = scene.add.text(-4, -9, "", { fontFamily: "cpBurbankSmallBold", fontSize: "22px", color: "#666666" });
    const note = scene.add.container(0, 0, [logo, count]);
    const hover = scene.add.zone(0, 0, 221, 221);
    const right = scene.add.image(0, 0, "stampbook", "stampbook/polaroidRight");
    const left = scene.add.image(0, 0, "stampbook", "stampbook/polaroidLeft");

    body.setBlendMode(Phaser.BlendModes.ADD);
    count.setOrigin(1, 0);
    note.setAlpha(FADED);
    hover.setOrigin(0, 0);
    hover.setInteractive();
    right.setInteractive({ pixelPerfect: true, useHandCursor: true });
    left.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(right, "stampbook/polaroidRight");
    addButtonStates(left, "stampbook/polaroidLeft");
    slot.add([background, photo, body, frame, tape, note, hover, right, left]);

    const noteSpots = number === 2 ? NOTE_ON_LEFT : NOTE_ON_RIGHT;
    const polaroid = { background, photo, body, frame, tape, note, count, hover, right, left, noteSpots, photos: [], page: 0 };
    for(const item of [hover, right, left]) {
        item.on("pointerover", () => {
            note.setAlpha(1);
        });

        item.on("pointerout", () => {
            note.setAlpha(FADED);
        });
    }

    right.on("pointerup", () => {
        flipPolaroid(scene, polaroid, 1);
    });

    left.on("pointerup", () => {
        flipPolaroid(scene, polaroid, -1);
    });

    return polaroid;
}

export function showPolaroids(scene, category) {
    for(const polaroid of scene.polaroids) {
        clearPolaroid(polaroid);
    }

    const pictures = category.polaroids ?? [];
    const ownedStamps = (category.stamps ?? []).filter((stamp) => scene.owned.has(stamp.id));
    const unlocked = pictures.filter((picture) => ownedStamps.length >= picture.stamps);
    unlocked.forEach((picture, position) => {
        const polaroid = getPolaroid(scene, position);
        polaroid.photos.push(picture.id);
        polaroid.page = polaroid.photos.length - 1;
        showPhoto(scene, polaroid);
    });

    const nextPicture = pictures[unlocked.length];
    if(nextPicture != null) {
        showStampsNeeded(getPolaroid(scene, unlocked.length), nextPicture.stamps);
    }
}

function getPolaroid(scene, picturePosition) {
    return scene.polaroids[picturePosition % scene.polaroids.length];
}

function clearPolaroid(polaroid) {
    const { background, photo, body, frame, tape, note, right, left } = polaroid;
    for(const part of [background, photo, body, frame, tape, note, right, left]) {
        part.visible = false;
    }

    polaroid.photos = [];
    polaroid.page = 0;
    polaroid.hover.input.cursor = false;
}

function showStampsNeeded(polaroid, stamps) {
    const { noPhoto, withPhoto } = polaroid.noteSpots;
    const spot = polaroid.photos.length > 0 ? withPhoto : noPhoto;

    polaroid.note.setPosition(spot.x, spot.y);
    polaroid.note.visible = true;
    polaroid.count.setText(stamps);
    polaroid.hover.input.cursor = "pointer";
}

function flipPolaroid(scene, polaroid, direction) {
    polaroid.page = Phaser.Math.Clamp(polaroid.page + direction, 0, polaroid.photos.length - 1);
    showPhoto(scene, polaroid);
}

function showPhoto(scene, polaroid) {
    const id = polaroid.photos[polaroid.page];
    const texture = scene.textures.get("stampbook");

    polaroid.background.visible = true;
    polaroid.frame.visible = true;
    polaroid.tape.visible = true;
    polaroid.left.visible = polaroid.page > 0;
    polaroid.right.visible = polaroid.page < polaroid.photos.length - 1;

    polaroid.photo.visible = texture.has(`stampbook/polaroid/${id}`);
    if(polaroid.photo.visible) {
        polaroid.photo.setFrame(`stampbook/polaroid/${id}`);
    }

    polaroid.body.visible = texture.has(`stampbook/polaroidBody/${id}`);
    if(polaroid.body.visible) {
        polaroid.body.setFrame(`stampbook/polaroidBody/${id}`);
        polaroid.body.setTint(scene.polaroidTint ?? 0xffffff);
    }
}
