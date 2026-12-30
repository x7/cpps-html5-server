import { SCENE_ERROR } from "../../sceneNames";

const TEXT_COLOR = "#181a2c";
const MAX_LENGTH = 12;
const INPUT_PADDING = 2;

export function addNameInput(scene, layout) {
    const style = `
        box-sizing: border-box;
        padding: 0 ${INPUT_PADDING}px;
        width: ${layout.width}px;
        height: ${layout.height}px;
        font-size: ${layout.fontSize}px;
        font-family: cpBurbankSmallBold;
        text-align: ${layout.align ?? "left"};
        color: ${layout.color ?? TEXT_COLOR};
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
    const centered = layout.align === "center";
    const x = centered ? layout.x : layout.x - layout.width / 2 + INPUT_PADDING;
    const text = scene.add.text(x, layout.y, "", {
        fontFamily: "cpBurbankSmallBold",
        fontSize: `${layout.fontSize}px`,
        color: layout.color ?? TEXT_COLOR
    });
    text.setOrigin(centered ? 0.5 : 0, 0.5);
    text.visible = false;

    return text;
}

export function hideNameUntilErrorClosed(scene) {
    scene.nameMirror.setText(scene.nameInput.node.value);
    scene.nameMirror.visible = true;
    scene.nameInput.setVisible(false);
    scene.scene.get(SCENE_ERROR).events.once("shutdown", () => {
        if(!scene.sys.isActive()) {
            return;
        }

        scene.nameMirror.visible = false;
        scene.nameInput.setVisible(true);
        scene.events.once("render", () => scene.nameInput.node.focus());
    });
}
