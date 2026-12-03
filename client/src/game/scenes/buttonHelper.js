export function addButtonStates(button, frame) {
    button.on("pointerover", () => {
        button.setFrame(`${frame}Over`);
    });

    button.on("pointerout", () => {
        button.setFrame(frame);
    });

    button.on("pointerdown", () => {
        button.setFrame(`${frame}Down`);
    });

    button.on("pointerup", () => {
        button.setFrame(`${frame}Over`);
    });
}
