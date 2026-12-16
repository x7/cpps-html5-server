export const HUD_X = 188;
export const HUD_Y = 491;

export function addHudImage(hud, frame) {
    const image = hud.scene.add.sprite(HUD_X, HUD_Y, "trickshud", `trickshud/${frame}`);
    image.setOrigin(0, 0);
    hud.container.add(image);

    return image;
}
