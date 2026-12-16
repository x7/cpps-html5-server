import Phaser from "phaser";
import uiData from "../../../gamedata/games/cartsurfer/ui.json";

const LIFE_SPACING = 55.5;
const ORIGINS = { left: 0, top: 0, right: 1, center: 0.5 };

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

    return scene.textures.get("cartsurfer").has(frame) ? frame : `ui/${name}`;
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

    const label = scene.add.text(getFieldX(field), getFieldY(field), text, style);
    label.setOrigin(ORIGINS[field.align], ORIGINS[field.valign ?? "top"]);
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
    return field.valign === "center" ? field.y + field.height / 2 : field.y + 4;
}

export function createLifeIcons(scene, parent) {
    return Array.from({ length: uiData.rules.lives - 1 }, (_, position) => {
        const lifeIcon = addImage(scene, parent, "lifeIcon");
        lifeIcon.x += position * LIFE_SPACING;

        return lifeIcon;
    });
}
