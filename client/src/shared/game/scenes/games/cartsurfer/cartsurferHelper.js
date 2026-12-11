import Phaser from "phaser";
import { uiData, trackData } from "./cartsurferData.js";

export function playSound(scene, key, volume) {
    if(!scene.cache.audio.exists(key)) {
        return;
    }

    scene.sound.play(key, { volume: volume });
}

export function addImage(scene, parent, name) {
    const position = uiData.images[name];
    const image = scene.add.image(position.x, position.y, "cartsurfer", `ui/${name}`);
    image.setOrigin(0, 0);
    parent.add(image);

    return image;
}

export function addBodyImage(scene, parent, name, color) {
    const image = addImage(scene, parent, name);
    image.setTint(color);
    image.setBlendMode(Phaser.BlendModes.ADD);

    return image;
}

export function addButton(scene, parent, name) {
    const button = addImage(scene, parent, name);
    button.setInteractive({ useHandCursor: true, pixelPerfect: true });

    button.on("pointerover", () => {
        button.setFrame(getStateFrame(scene, name, "Over"));
    });

    button.on("pointerout", () => {
        button.setFrame(`ui/${name}`);
    });

    button.on("pointerdown", () => {
        button.setFrame(getStateFrame(scene, name, "Down"));
    });

    button.on("pointerup", () => {
        button.setFrame(getStateFrame(scene, name, "Over"));
    });

    return button;
}

function getStateFrame(scene, name, state) {
    const frame = `ui/${name}${state}`;
    if(!scene.textures.get("cartsurfer").has(frame)) {
        return `ui/${name}`;
    }

    return frame;
}

export function addField(scene, parent, field, text) {
    const style = {
        fontFamily: field.font,
        fontSize: `${field.size}px`,
        color: field.color,
        align: field.align,
        lineSpacing: field.leading
    };

    if(field.wrap) {
        style.wordWrap = { width: field.width - 8, useAdvancedWrap: true };
    }

    const origins = { left: 0, top: 0, right: 1, center: 0.5 };
    const label = scene.add.text(getFieldX(field), getFieldY(field), text, style);
    label.setOrigin(origins[field.align], origins[field.valign ?? "top"]);
    if(field.outline != null) {
        label.setStroke(field.outline.color, field.outline.thickness);
        label.setShadow(0, 0, field.outline.color, field.outline.blur, true, true);
    }

    parent.add(label);

    return label;
}

function getFieldX(field) {
    const positions = {
        left: field.x + 4,
        right: field.x + field.width - 4,
        center: field.x + field.width / 2
    };

    return positions[field.align];
}

function getFieldY(field) {
    if(field.valign === "center") {
        return field.y + field.height / 2;
    }

    return field.y + 4;
}

export function createLifeIcons(scene, parent) {
    const lives = uiData.lives;
    const image = uiData.images.lifeIcon;
    const icons = [];
    for(const icon of lives.icons) {
        const lifeIcon = addImage(scene, parent, "lifeIcon");
        lifeIcon.setPosition(lives.x + lives.scale * icon.x + image.x - image.originX, lives.y + lives.scale * icon.y + image.y - image.originY);
        icons.push(lifeIcon);
    }

    return icons;
}

export function setupMusic(scene) {
    scene.music = scene.sound.add("backgroundLoop", { loop: true, volume: 0.75 });
    scene.music.play();
}

export function closeGame(scene) {
    scene.music.stop();
    scene.music.destroy();
    scene.showWorld();

    scene.sceneManager.stop(scene.sys.settings.key);
}

export function createClipView(scene, parent, x, y) {
    const container = scene.add.container(x, y);
    parent.add(container);

    return { scene, container, slots: [] };
}

export function drawClip(view, items, bodyColor) {
    const leaves = [];
    collectLeaves(items, [1, 0, 0, 1, 0, 0], 1, false, leaves);

    while(view.slots.length < leaves.length) {
        view.slots.push(createSlot(view));
    }

    for(let i = 0; i < view.slots.length; i++) {
        const slot = view.slots[i];
        if(i >= leaves.length) {
            slot.holder.setVisible(false);
            continue;
        }

        applyLeaf(slot, leaves[i], bodyColor);
    }
}

function collectLeaves(items, matrix, alpha, body, leaves) {
    for(const item of items) {
        const world = multiply(matrix, item.m);
        const itemAlpha = alpha * (item.alpha ?? 1);
        const itemBody = body || item.body === true;
        if(item.clip != null) {
            collectLeaves(trackData.clips[item.clip][item.frame - 1], world, itemAlpha, itemBody, leaves);
            continue;
        }

        leaves.push({ key: item.key, matrix: world, alpha: itemAlpha, fill: item.fill, body: itemBody });
    }
}

function multiply(outer, inner) {
    const [a1, b1, c1, d1, x1, y1] = outer;
    const [a2, b2, c2, d2, x2, y2] = inner;

    return [
        a1 * a2 + c1 * b2,
        b1 * a2 + d1 * b2,
        a1 * c2 + c1 * d2,
        b1 * c2 + d1 * d2,
        a1 * x2 + c1 * y2 + x1,
        b1 * x2 + d1 * y2 + y1
    ];
}

function createSlot(view) {
    const holder = view.scene.add.container(0, 0);
    const image = view.scene.add.image(0, 0, "cartsurfer");
    image.setOrigin(0, 0);
    holder.add(image);
    view.container.add(holder);

    return { holder, image };
}

function decompose(matrix) {
    const [a, b, c, d] = matrix;
    const even = (a + d) / 2;
    const odd = (a - d) / 2;
    const skew = (b + c) / 2;
    const turn = (b - c) / 2;
    const first = Math.hypot(even, turn);
    const second = Math.hypot(odd, skew);
    const angleOne = Math.atan2(skew, odd);
    const angleTwo = Math.atan2(turn, even);

    return {
        scaleX: first + second,
        scaleY: first - second,
        outer: (angleTwo + angleOne) / 2,
        inner: (angleTwo - angleOne) / 2
    };
}

function pickBand(piece, scale) {
    const band = Math.max(0, Math.floor(2 * Math.log2(piece.max / scale) + 1e-6));
    for(const option of [band, band - 1, band + 1]) {
        if(piece.bands[option] != null) {
            return option;
        }
    }

    return null;
}

function applyLeaf(slot, leaf, bodyColor) {
    const piece = trackData.pieces[leaf.key];
    if(piece == null) {
        slot.holder.setVisible(false);
        return;
    }

    const parts = decompose(leaf.matrix);
    const band = pickBand(piece, Math.abs(parts.scaleX));
    if(band == null) {
        slot.holder.setVisible(false);
        return;
    }

    const info = piece.bands[band];
    const cos = Math.cos(parts.inner);
    const sin = Math.sin(parts.inner);
    slot.holder.setVisible(true);
    slot.holder.setPosition(leaf.matrix[4], leaf.matrix[5]);
    slot.holder.setRotation(parts.outer);
    slot.holder.setScale(parts.scaleX, parts.scaleY);

    const image = slot.image;
    image.setFrame(`${leaf.key}/${band}`);
    image.setRotation(parts.inner);
    image.setScale(1 / info.res);
    image.setPosition(cos * info.x - sin * info.y, sin * info.x + cos * info.y);
    image.setAlpha(leaf.alpha);
    applyTint(image, leaf, bodyColor);
}

function applyTint(image, leaf, bodyColor) {
    if(leaf.body) {
        image.setTint(bodyColor);
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    if(leaf.fill != null) {
        image.setTint(parseInt(leaf.fill.replace("#", ""), 16));
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    image.clearTint();
    image.setTintMode(Phaser.TintModes.MULTIPLY);
}
