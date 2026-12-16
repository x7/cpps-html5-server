export const MIN_USERNAME_LENGTH = 4;
export const MIN_PASSWORD_LENGTH = 4;

const BLOCKED_NAME_CHARACTERS = /[^A-Za-z0-9 ]/g;

let fakeTexts = [];

export function restrictInput(node, blocked = BLOCKED_NAME_CHARACTERS) {
    const value = node.value.replace(blocked, "");
    if(value == node.value) {
        return;
    }

    const position = node.selectionStart - (node.value.length - value.length);
    node.value = value;
    node.setSelectionRange(position, position);
}

export function toTitleCase(text) {
    return text.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getLengthError(value, minLength, missingKey, shortKey) {
    if(value.length == 0) {
        return missingKey;
    }

    if(value.length < minLength) {
        return shortKey;
    }

    return null;
}

export function hideInputs(game) {
    if(game.domContainer.style.display == "none") {
        return;
    }

    for(const scene of game.scene.getScenes(true)) {
        const inputs = getVisibleInputs(scene);
        inputs.forEach((input) => fakeTexts.push(drawInputText(scene, input)));
    }

    game.domContainer.style.display = "none";
}

export function getVisibleInputs(scene) {
    return scene.children.list.filter((child) => child.node?.tagName == "INPUT" && child.visible);
}

export function showInputs(game) {
    fakeTexts.forEach((text) => text.destroy());
    fakeTexts = [];
    game.domContainer.style.display = "";
}

function drawInputText(scene, input) {
    const node = input.node;
    const style = getComputedStyle(node);
    const value = node.type == "password" ? "•".repeat(node.value.length) : node.value;

    const fontStyle = parseInt(style.fontWeight) >= 600 ? "bold" : "normal";
    const text = scene.add.text(input.x, input.y + parseFloat(style.height) / 2, value, { fontFamily: style.fontFamily, fontSize: style.fontSize, fontStyle: fontStyle, color: style.color });
    text.setOrigin(0, 0.5);

    if(style.textAlign == "center") {
        text.x += parseFloat(style.width) / 2;
        text.setOrigin(0.5, 0.5);
    }

    return text;
}
