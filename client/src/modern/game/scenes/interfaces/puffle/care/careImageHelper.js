import { getCareIconFrame } from "../../../../puffles/puffleHelper";

export const CARE_TEXTURE = "pufflecare";
export const ITEM_ICON_SCALE = 0.5;

export const ART_ORIGIN = 80;
const ART_PADDING = 3;
const BRIGHTNESS_TIME = 250;

export function addCareImage(scene, x, y, frame) {
    const image = scene.add.sprite(x, y, CARE_TEXTURE, `pufflecare/${frame}`);
    image.setDisplayOrigin(ART_ORIGIN, ART_ORIGIN);

    return image;
}

export function addCentredCareImage(scene, x, y, frame) {
    const image = addCareImage(scene, x, y, frame);
    const art = image.frame.data.spriteSourceSize;
    image.setDisplayOrigin(art.x + art.w / 2, art.y + art.h / 2);

    return image;
}

export function addItemIcon(scene, item, x, y) {
    const icon = scene.add.image(x, y, "careicons", getCareIconFrame(item.info.asset));
    icon.setScale(ITEM_ICON_SCALE);

    return icon;
}

export function addCareText(scene, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0);

    return label;
}

export function setCareButton(image) {
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
}

export function getCareBounds(scene, frame) {
    const art = scene.textures.getFrame(CARE_TEXTURE, `pufflecare/${frame}`).data.spriteSourceSize;

    return {
        x: art.x - ART_ORIGIN + ART_PADDING,
        y: art.y - ART_ORIGIN + ART_PADDING,
        width: art.w - ART_PADDING * 2,
        height: art.h - ART_PADDING * 2
    };
}

export function setBrightness(target, brightness) {
    if(target.brightnessFilter == null) {
        target.enableFilters();
        target.brightnessFilter = target.filters.internal.addColorMatrix();
    }

    target.brightness = brightness;
    target.brightnessFilter.colorMatrix.brightness(brightness);
}

export function tweenBrightness(target, brightness) {
    target.brightnessTween?.stop();
    target.brightnessTween = target.scene.tweens.addCounter({
        from: target.brightness ?? 1,
        to: brightness,
        duration: BRIGHTNESS_TIME,
        onUpdate: (tween) => setBrightness(target, tween.getValue())
    });
}
