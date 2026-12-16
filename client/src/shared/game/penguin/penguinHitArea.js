import Phaser from "phaser";

const BODY_HALF_WIDTH = 43;
const BODY_TOP = 69;
const BODY_BOTTOM = 4;

export function setPenguinInteractive(sprite) {
    const pixelHit = Phaser.Input.CreatePixelPerfectHandler(sprite.scene.textures, 1);
    sprite.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, sprite.width, sprite.height),
        hitAreaCallback: (area, x, y, object) => isPenguinHit(area, x, y, object, pixelHit),
        useHandCursor: true
    });
}

function isPenguinHit(area, x, y, sprite, pixelHit) {
    const frame = sprite.frame;
    const isBlankFrame = frame.cutWidth <= 1 && frame.cutHeight <= 1;
    if(!isBlankFrame) {
        return pixelHit(area, x, y, sprite);
    }

    const fromMiddleX = Math.abs(x - frame.realWidth / 2);
    const fromMiddleY = y - frame.realHeight / 2;

    return fromMiddleX <= BODY_HALF_WIDTH && fromMiddleY >= -BODY_TOP && fromMiddleY <= BODY_BOTTOM;
}
