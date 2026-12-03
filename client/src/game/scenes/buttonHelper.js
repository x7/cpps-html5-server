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
