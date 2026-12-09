import Phaser from "phaser";
import { addButtonStates } from "../buttonHelper.js";

const STAMP_PICTURE_POSITIONS = [[114, 116, 188, 250], [94, 118, 46, 250], [114, 116, 188, 250]];

export function createPolaroids(scene, slots) {
    scene.polaroids = slots.map((slot, idx) => createPolaroid(scene, slot, idx));
}

function createPolaroid(scene, slot, idx) {
    const bg = scene.add.image(0, 0, "stampbook", "stampbook/polaroidBg");
    const photo = scene.add.image(12, 12, "stampbook", "stampbook/polaroidBg");
    const body = scene.add.image(12, 12, "stampbook", "stampbook/polaroidBg");
    const frame = scene.add.image(0, 0, "stampbook", "stampbook/polaroidFrame");
    const tape = scene.add.image(0, 0, "stampbook", `stampbook/polaroid${idx + 1}Tape`);
    const logo = scene.add.image(0, 0, "stampbook", "stampbook/polaroidLogo");
    const count = scene.add.text(-4, -9, "", { fontFamily: "cpBurbankSmallBold", fontSize: "22px", color: "#666666" });
    const note = scene.add.container(0, 0, [logo, count]);
    const hover = scene.add.zone(0, 0, 221, 221);
    const right = scene.add.image(0, 0, "stampbook", "stampbook/polaroidRight");
    const left = scene.add.image(0, 0, "stampbook", "stampbook/polaroidLeft");

    body.setBlendMode(Phaser.BlendModes.ADD);
    count.setOrigin(1, 0);
    note.setAlpha(0.4);
    hover.setOrigin(0, 0);
    hover.setInteractive();
    right.setInteractive({ pixelPerfect: true, useHandCursor: true });
    left.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(right, "stampbook/polaroidRight");
    addButtonStates(left, "stampbook/polaroidLeft");
    slot.add([bg, photo, body, frame, tape, note, hover, right, left]);

    const polaroid = { bg, photo, body, frame, tape, note, count, hover, right, left, notePos: STAMP_PICTURE_POSITIONS[idx], photos: [], page: 0 };
    for(const item of [hover, right, left]) {
        item.on("pointerover", () => {
            note.setAlpha(1);
        });

        item.on("pointerout", () => {
            note.setAlpha(0.4);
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

    const list = category.polaroids ?? [];
    const owned = (category.stamps ?? []).filter((stamp) => scene.owned.has(stamp.id)).length;
    for(let i = 0; i < list.length; i++) {
        const polaroid = scene.polaroids[i % 3];
        if(owned < list[i].stamps) {
            showStampsNeeded(polaroid, list[i].stamps);
            return;
        }

        polaroid.photos.push(list[i].id);
        polaroid.page = polaroid.photos.length - 1;
        showPhoto(scene, polaroid);
    }
}

function clearPolaroid(polaroid) {
    const { bg, photo, body, frame, tape, note, right, left } = polaroid;
    for(const part of [bg, photo, body, frame, tape, note, right, left]) {
        part.visible = false;
    }

    polaroid.photos = [];
    polaroid.page = 0;
    polaroid.hover.input.cursor = false;
}

function showStampsNeeded(polaroid, stamps) {
    const pos = polaroid.notePos;
    const hasPhoto = polaroid.photos.length > 0;

    polaroid.note.setPosition(hasPhoto ? pos[2] : pos[0], hasPhoto ? pos[3] : pos[1]);
    polaroid.note.visible = true;
    polaroid.count.setText(stamps);
    polaroid.hover.input.cursor = "pointer";
}

function flipPolaroid(scene, polaroid, dir) {
    polaroid.page = Phaser.Math.Clamp(polaroid.page + dir, 0, polaroid.photos.length - 1);
    showPhoto(scene, polaroid);
}

function showPhoto(scene, polaroid) {
    const id = polaroid.photos[polaroid.page];
    const tex = scene.textures.get("stampbook");

    polaroid.bg.visible = true;
    polaroid.frame.visible = true;
    polaroid.tape.visible = true;
    polaroid.left.visible = polaroid.page > 0;
    polaroid.right.visible = polaroid.page < polaroid.photos.length - 1;

    polaroid.photo.visible = tex.has(`stampbook/polaroid/${id}`);
    if(polaroid.photo.visible) {
        polaroid.photo.setFrame(`stampbook/polaroid/${id}`);
    }

    polaroid.body.visible = tex.has(`stampbook/polaroidBody/${id}`);
    if(polaroid.body.visible) {
        polaroid.body.setFrame(`stampbook/polaroidBody/${id}`);
        polaroid.body.setTint(scene.polaroidTint ?? 0xffffff);
    }
}
