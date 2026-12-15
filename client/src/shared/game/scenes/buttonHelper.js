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

export function addTintStates(button, overTint, downTint) {
    button.on("pointerover", () => {
        button.setTint(overTint);
    });

    button.on("pointerout", () => {
        button.clearTint();
    });

    button.on("pointerdown", () => {
        button.setTint(downTint);
    });

    button.on("pointerup", () => {
        button.setTint(overTint);
    });
}

export function setContainerInput(container, enabled) {
    for(const child of container.list) {
        const shown = enabled && child.visible;
        if(child.input) {
            child.input.enabled = shown;
        }

        if(child.list) {
            setContainerInput(child, shown);
        }
    }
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

export function addModeratorButton(scene, container, texture, frame, onClick) {
    const button = scene.add.image(620, 268, texture, frame);
    container.add(button);

    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, frame);
    button.on("pointerup", onClick);

    return button;
}
