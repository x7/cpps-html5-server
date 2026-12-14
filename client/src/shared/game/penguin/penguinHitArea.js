import Phaser from "phaser";

const HOTSPOT = { left: 43, top: 69, width: 86, height: 73 };

export function setPenguinInteractive(sprite) {
    const pixelHit = Phaser.Input.CreatePixelPerfectHandler(sprite.scene.textures, 1);
    sprite.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, sprite.width, sprite.height),
        hitAreaCallback: (area, x, y, obj) => isPenguinHit(area, x, y, obj, pixelHit),
        useHandCursor: true
    });
}

function isPenguinHit(area, x, y, sprite, pixelHit) {
    const frame = sprite.frame;
    if(frame.cutWidth > 1 || frame.cutHeight > 1) {
        return pixelHit(area, x, y, sprite);
    }

    const left = frame.realWidth / 2 - HOTSPOT.left;
    const top = frame.realHeight / 2 - HOTSPOT.top;

    return x >= left && x <= left + HOTSPOT.width && y >= top && y <= top + HOTSPOT.height;
}
