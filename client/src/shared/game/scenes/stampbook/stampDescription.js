const MIN_WIDTH = 256;
const TITLE_PADDING = 100;
const TEXT_PADDING = 8;
const RIGHT_EDGE = 17;
const MIDDLE_LEFT = 110;
const MIDDLE_PIECE_WIDTH = 2;

export function createStamp(scene, stamp, x, y, getDescriptionSpot) {
    const type = scene.owned.has(stamp.id) ? "stamp" : "stampLocked";
    const image = scene.add.image(x, y, "stampbook", `stampbook/${type}/${stamp.id}`);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });

    image.on("pointerover", () => {
        const spot = getDescriptionSpot(image);
        showDescription(scene, stamp, spot.x, spot.y);
    });

    image.on("pointerout", () => {
        hideDescription(scene);
    });

    return image;
}

export function showDescription(scene, stamp, x, y) {
    scene.descBox.setPosition(x, y);
    scene.descTitle.setText(stamp.name);

    const width = Math.max(scene.descTitle.width + TITLE_PADDING, MIN_WIDTH);
    scene.descText.setWordWrapWidth(width - TEXT_PADDING);
    scene.descText.setText(stamp.description);

    const badgeWidth = stamp.member ? scene.descBadge.frame.cutWidth : 0;
    const rightX = width - RIGHT_EDGE + badgeWidth;
    scene.descRight.x = rightX;
    scene.descBadge.x = rightX;
    scene.descBadge.visible = stamp.member;
    scene.descMiddle.scaleX = (rightX - MIDDLE_LEFT) / MIDDLE_PIECE_WIDTH;
    scene.descBox.visible = true;
}

export function hideDescription(scene) {
    scene.descBox.visible = false;
}
