import uiData from "../../../gamedata/games/beancounters/ui.json";

const { styles } = uiData;

export function addImage(scene, parent, frame, x, y) {
    const image = scene.add.image(x, y, "beancounters", `beancounters/${frame}`);
    image.setOrigin(0, 0);
    parent?.add(image);

    return image;
}

export function addArt(scene, parent, frame, x, y) {
    const art = scene.add.image(x, y, "beancounters", `beancounters/${frame}`);
    parent?.add(art);

    return art;
}

export function addText(scene, parent, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0.5);
    parent.add(label);

    return label;
}

export function addButtonLabel(scene, parent, button, text) {
    return addText(scene, parent, button.x + button.width / 2, button.y + button.height / 2, text, styles.button);
}

export function addBanner(scene, parent, x, y, text) {
    const banner = addText(scene, parent, x, y, text, styles.banner);
    banner.visible = false;

    return banner;
}

export function addInstructionTexts(scene, parent, sections) {
    for(const section of sections) {
        const title = scene.add.text(section.x, section.y, section.title, styles.instructionTitle);
        const content = scene.add.text(section.x, section.bodyY, section.text, styles.instructionBody);
        title.setOrigin(1, 0);
        content.setOrigin(1, 0);
        parent.add([title, content]);
    }
}

export function addHudText(scene, parent, text, x) {
    const hud = scene.add.container(0, 0);
    const label = scene.add.text(x, 22, text, styles.hud);
    const value = scene.add.text(x + 15, 22, "", styles.hud);
    label.setOrigin(1, 0);
    hud.add([label, value]);
    parent.add(hud);

    return value;
}

export function setFrameAt(sprite, frame, x, y) {
    sprite.setFrame(`beancounters/${frame}`);
    sprite.setPosition(x, y);
}

export function playSound(scene, key, volume) {
    scene.sound.play(key, { volume: volume });
}
