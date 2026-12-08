import Phaser from "phaser";

export function addButtonStates(button, frame) {
    const downFrame = button.texture.has(`${frame}Down`) ? `${frame}Down` : `${frame}Over`;

    button.on("pointerover", () => {
        button.setFrame(`${frame}Over`);
    });

    button.on("pointerout", () => {
        button.setFrame(frame);
    });

    button.on("pointerdown", () => {
        button.setFrame(downFrame);
    });

    button.on("pointerup", () => {
        button.setFrame(`${frame}Over`);
    });
}

export function setHitBar(button, x, y, width, height) {
    button.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(x, y, width, height),
        hitAreaCallback: (bar, pointX, pointY) => {
            if(Phaser.Geom.Rectangle.Contains(bar, pointX, pointY)) {
                return true;
            }

            return button.scene.textures.getPixelAlpha(pointX, pointY, button.texture.key, button.frame.name) > 0;
        },
        useHandCursor: true
    });
}

export function addHoverAnimation(hit, over, animKey) {
    hit.on("pointerover", () => {
        over.visible = true;
        over.play(animKey);
    });

    hit.on("pointerout", () => {
        over.visible = false;
    });
}
