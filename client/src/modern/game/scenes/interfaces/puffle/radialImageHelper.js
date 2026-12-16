export const RADIAL_TEXTURE = "puffleradial";

const ART_ORIGIN = { x: 172, y: 163 };

export function addRadialImage(scene, x, y, frame) {
    const image = scene.add.sprite(x, y, RADIAL_TEXTURE, `radial/${frame}`);
    image.setDisplayOrigin(ART_ORIGIN.x, ART_ORIGIN.y);

    return image;
}

export function playRadialFrames(sprite, art, { start, end }, onComplete = () => {}) {
    const key = `${art}_${start}`;
    sprite.anims.create({
        key,
        frames: sprite.anims.generateFrameNames(RADIAL_TEXTURE, { prefix: `radial/${art}/`, start, end }),
        frameRate: 24
    });
    sprite.play(key);
    sprite.once(`animationcomplete-${key}`, onComplete);
}
