import { playSteps } from "../../stepHelper.js";

const TEXT_COLOR = "#333333";

export function addPaper(scene, data, paper, issue) {
    const drawer = scene.add.container(paper.x, paper.y);
    drawer.setScale(paper.scaleX, paper.scaleY);

    const art = scene.add.container(0, data.artY[0]);
    art.add(scene.add.image(0, 0, "newsarchive-drawer", "art"));
    art.add(addText(scene, data.texts.date, issue.date, "cpBurbankSmall", 20, "left"));
    art.add(addText(scene, data.texts.issue, `Issue #${issue.issue}`, "cpBurbankSmall", 20, "right"));
    art.add(addText(scene, data.texts.title, issue.title.toUpperCase(), "cpBurbankSmallBold", 50, "center", 2));
    drawer.add(art);

    const hitArea = scene.add.zone(data.hit.x, data.hit.y, data.hit.width, data.hit.height);
    hitArea.setOrigin(0, 0);
    hitArea.setInteractive({ useHandCursor: true });
    drawer.add(hitArea);

    hitArea.on("pointerover", () => moveArt(scene, art, data, data.up));
    hitArea.on("pointerout", () => moveArt(scene, art, data, data.down));
    hitArea.on("pointerup", () => scene.sceneManager.launch(scene.hooks.paperScene, { issue: issue.key }));
}

function addText(scene, rect, value, font, size, align, spacing = 0) {
    return scene.add.text(rect.x, rect.y, value, {
        fontFamily: font,
        fontSize: `${size}px`,
        color: TEXT_COLOR,
        align: align,
        fixedWidth: rect.width,
        letterSpacing: spacing
    });
}

function moveArt(scene, art, data, [from, to]) {
    playSteps(scene, art, from, to, (frame) => {
        art.y = data.artY[frame];
    });
}
