export function addCenteredText(scene, x, y, text, style) {
    const label = scene.add.text(x, y, text, { align: "center", ...style });
    label.setOrigin(0.5, 0.5);

    return label;
}

export function addTopCenteredText(scene, x, y, text, style) {
    const label = addCenteredText(scene, x, y, text, style);
    label.setOrigin(0.5, 0);

    return label;
}

export function addLeftText(scene, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0, 0.5);

    return label;
}
