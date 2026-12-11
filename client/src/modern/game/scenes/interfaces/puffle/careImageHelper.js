export const CARE_TEXTURE = "pufflecare";

const CARE_ORIGIN = 80;
const CARE_PADDING = 3;
const BRIGHTNESS_TIME = 250;

export function addCareImage(scene, x, y, frame) {
    const image = scene.add.image(x, y, CARE_TEXTURE, `pufflecare/${frame}`);
    image.setDisplayOrigin(CARE_ORIGIN, CARE_ORIGIN);

    return image;
}

export function setCareButton(image) {
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
}

export function getCareBounds(scene, frame) {
    const size = scene.textures.getFrame(CARE_TEXTURE, `pufflecare/${frame}`).data.spriteSourceSize;

    return {
        x: size.x - CARE_ORIGIN + CARE_PADDING,
        y: size.y - CARE_ORIGIN + CARE_PADDING,
        width: size.w - CARE_PADDING * 2,
        height: size.h - CARE_PADDING * 2
    };
}

export function cropCareImage(image, left, width) {
    image.setCrop(CARE_ORIGIN + left, 0, width, image.frame.realHeight);
}

export function placeCarePiece(image, sourceLeft, destLeft, scale) {
    image.scaleX = scale;
    image.x = destLeft - sourceLeft * scale;
}

export function setBrightness(target, value) {
    if(target.brightnessFilter == null) {
        target.enableFilters();
        target.brightnessFilter = target.filters.internal.addColorMatrix();
    }

    target.brightnessValue = value;
    target.brightnessFilter.colorMatrix.brightness(value);
}

export function tweenBrightness(target, value) {
    target.scene.tweens.killTweensOf(target.brightnessTween ?? {});
    target.brightnessTween = { value: target.brightnessValue ?? 1 };
    target.scene.tweens.add({
        targets: target.brightnessTween,
        value: value,
        duration: BRIGHTNESS_TIME,
        onUpdate: () => setBrightness(target, target.brightnessTween.value)
    });
}

export function addCareText(scene, style, text) {
    const label = scene.add.text(style.x, style.y, text, {
        fontFamily: style.font,
        fontSize: `${style.size}px`,
        color: style.color,
        align: "center",
        wordWrap: { width: style.width }
    });
    label.setOrigin(style.originX ?? 0.5, style.originY ?? 0);

    return label;
}

export function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

export function addCareButtonStates(image, prefix) {
    setCareButton(image);
    image.on("pointerover", () => image.setFrame(`pufflecare/${prefix}/over`));
    image.on("pointerout", () => image.setFrame(`pufflecare/${prefix}/up`));
    image.on("pointerdown", () => image.setFrame(`pufflecare/${prefix}/down`));
    image.on("pointerup", () => image.setFrame(`pufflecare/${prefix}/over`));
}
