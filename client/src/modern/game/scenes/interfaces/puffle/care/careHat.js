import { invert, multiply, transformPoint } from "../../../../../../shared/game/scenes/games/movie/player/matrix";
import { loadPuffleHat } from "../../../../puffles/puffleHat";

const ART_MIDDLE = { x: 144, y: 240 };
const HAT_SPOT = { x: -46, y: -70 };
const STANDING_BODY = [2.4, 0, 0, 2.4, 166.68, 299.76];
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
    const { holder, idle, onHatPressed } = scene.carePuffle;
    if(scene.textures.get(texture).has("care/back")) {
        const back = addHatPart(scene, hat, texture, "care/back");
        holder.addAt(back, 0);
    }

    const front = addHatPart(scene, hat, texture, "care/front");
    holder.add(front);
    if(idle == null) {
        hatFollowsBody(scene.carePuffle);
        return;
    }

    front.setInteractive({ pixelPerfect: true, useHandCursor: true });
    front.on("pointerdown", onHatPressed);
}

function addHatPart(scene, hat, texture, frame) {
    const part = scene.add.image(HAT_SPOT.x, HAT_SPOT.y, texture, frame);
    part.setDisplayOrigin(ART_MIDDLE.x, ART_MIDDLE.y);
    hat.parts.push(part);

    return part;
}

export function refreshCareHat(scene) {
    const { carePuffle, puffle } = scene;
    const wornHat = carePuffle.hat?.id ?? 0;
    if(carePuffle.idle == null || wornHat === puffle.hat) {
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

export function hatFollowsBody({ hat, reaction }) {
    const body = reaction?.root.find("body");
    if(hat == null || body == null) {
        return;
    }

    const moved = multiply(multiply(reaction.root.getMatrix(), body.getMatrix()), invert(STANDING_BODY));
    const [a, b, c, d] = moved;
    const { x, y } = transformPoint(moved, HAT_SPOT.x, HAT_SPOT.y);
    for(const part of hat.parts) {
        part.setPosition(x, y);
        part.setRotation(Math.atan2(b, a));
        part.setScale(Math.hypot(a, b), Math.hypot(c, d));
    }
}
