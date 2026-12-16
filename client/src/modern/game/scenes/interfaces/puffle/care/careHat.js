import { loadPuffleHat } from "../../../../puffles/puffleHat";

const ART_MIDDLE = { x: 144, y: 240 };
const HAT_SPOT = { x: -46, y: -70 };
const SIMPLE_HAT_SPOT = { x: 555, y: 487, scale: 0.95 };
const FADE_TIME = 250;

export function showCareHat(scene) {
    const { carePuffle, puffle } = scene;
    removeCareHat(carePuffle);
    if(puffle.hat === 0) {
        return;
    }

    const hat = { id: puffle.hat, parts: [] };
    carePuffle.hat = hat;
    loadPuffleHat(scene, hat.id, (texture) => {
        if(carePuffle.hat === hat && carePuffle.holder.active) {
            addHatParts(scene, hat, texture);
        }
    });
}

function addHatParts(scene, hat, texture) {
    const { holder, onHatPressed } = scene.carePuffle;
    if(scene.textures.get(texture).has("care/back")) {
        const back = addHatPart(scene, hat, texture, "care/back");
        holder.addAt(back, 0);
    }

    const front = addHatPart(scene, hat, texture, "care/front");
    front.setInteractive({ pixelPerfect: true, useHandCursor: true });
    front.on("pointerdown", onHatPressed);
    holder.add(front);
    followSimplePuffle(scene.carePuffle);
}

function addHatPart(scene, hat, texture, frame) {
    const part = scene.add.image(HAT_SPOT.x, HAT_SPOT.y, texture, frame);
    part.setDisplayOrigin(ART_MIDDLE.x, ART_MIDDLE.y);
    hat.parts.push(part);

    return part;
}

export function refreshCareHat(scene) {
    const { carePuffle, puffle } = scene;
    const isReacting = carePuffle.idle == null && carePuffle.simplePuffle == null;
    const wornHat = carePuffle.hat?.id ?? 0;
    if(isReacting || wornHat === puffle.hat) {
        return;
    }

    showCareHat(scene);
}

export function removeCareHat(carePuffle) {
    for(const part of carePuffle.hat?.parts ?? []) {
        part.destroy();
    }

    carePuffle.hat = null;
}

export function fadeCareHat(scene, alpha) {
    scene.tweens.add({ targets: scene.carePuffle.hat?.parts ?? [], alpha, duration: FADE_TIME });
}

export function followSimplePuffle({ simplePuffle, hat }) {
    if(simplePuffle == null || hat == null) {
        return;
    }

    const moved = simplePuffle.frame.customData.hat;
    for(const part of hat.parts) {
        part.setPosition(SIMPLE_HAT_SPOT.x + moved.x, SIMPLE_HAT_SPOT.y + moved.y);
        part.setScale(SIMPLE_HAT_SPOT.scale);
    }
}
