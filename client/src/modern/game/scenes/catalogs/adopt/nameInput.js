const TEXT_COLOR = "#181a2c";
const MAX_LENGTH = 12;

export function addNameInput(scene, layout) {
    const style = `
        box-sizing: border-box;
        width: ${layout.width}px;
        height: ${layout.height}px;
        font-size: ${layout.fontSize}px;
        font-family: cpBurbankSmallBold;
        text-align: ${layout.align ?? "left"};
        color: ${TEXT_COLOR};
        background: transparent;
        border: none;
        outline: none;
        box-shadow: none;
    `;

    scene.game.domContainer.style.display = "block";
    const input = scene.add.dom(layout.x, layout.y, "input", style);
    input.node.type = "text";
    input.node.autocomplete = "off";
    input.node.spellcheck = false;
    input.node.maxLength = MAX_LENGTH;
    scene.events.once("shutdown", () => input.destroy());

    return input;
}

export function addNameMirror(scene, layout) {
    const text = scene.add.text(layout.x, layout.y, "", {
        fontFamily: "cpBurbankSmallBold",
        fontSize: `${layout.fontSize}px`,
        color: TEXT_COLOR
    });
    text.setOrigin(layout.align === "center" ? 0.5 : 0, 0.5);
    text.visible = false;

    return text;
}
