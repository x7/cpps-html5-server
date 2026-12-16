import { registerHudElement } from "./pufflescapeHud.js";
import { getBodyAngle, placeOnBody } from "./pufflescapePhysics.js";
import { newEmptyClip } from "./pufflescapeParts.js";

const GLOW_COLOR = 0xf1bd25;
const HINT_GLOW = 0.5;

export function createSkin(game, body, art) {
    const clip = newEmptyClip(game);
    const skin = { clip: clip, body: body, art: art, selected: false, isGrabbable: true, hasMaterial: true, hasGlow: false, forceArrow: null };
    art.x = 0;
    art.y = 0;
    body.SetUserData(skin);
    updateSkin(skin);
    art.angle -= getBodyAngle(body);
    clip.attachClip(art);

    const overlay = art.getPart("overlay");
    if(overlay != null) {
        art.attachClip(overlay);
        registerHudElement(game, overlay);
    }

    return skin;
}

export function updateSkin({ clip, body }) {
    placeOnBody(clip, body);
    clip.angle = getBodyAngle(body) % 360;
}

export function addHoverGlow(game, skin) {
    if(skin.hasGlow) {
        return;
    }

    skin.hasGlow = true;
    skin.clip.on("mouseOver", () => {
        if(!skin.selected) {
            setSkinGlow(skin, 1);
        }
    });

    skin.clip.on("mouseOut", () => {
        if(!skin.selected) {
            resetGlow(game, skin);
        }
    });
}

export function resetGlow(game, skin) {
    if(game.hud.clip.visible) {
        setSkinGlow(skin, HINT_GLOW);
        return;
    }

    skin.art.setGlow(null);
}

export function setSkinGlow(skin, amount) {
    skin.art.setGlow({ color: GLOW_COLOR, blur: 20, strength: 1.5 * amount });
}
