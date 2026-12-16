import { getCareIconFrame } from "../../../../puffles/puffleHelper";
import { CARE_TEXTURE, addCareImage, addCareText, addItemIcon, getCareBounds, setBrightness, setCareButton } from "./careImageHelper";
import { isDisliked, isFavourite } from "./careItemData";
import { startDrag } from "./careItemDrag";

const TABS_WITH_QUANTITY = ["food", "head"];
const QUANTITY_CIRCLE = { x: 60, y: -12 };
const QUANTITY_TEXT = { x: 76, y: -3 };
const QUANTITY_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "18px", color: "#666666" };

const ICON_MIDDLE = 45;
const ERROR_SCALE = 0.5;
const ERROR_BRIGHTNESS = 0.4;
const DISLIKED_ALPHA = 0.5;
const FADE_TIME = 250;

const SPARKLES_SCALE = 0.3;
const SPARKLES_WAIT = 4000;

export function createItem(scene, item, x, y) {
    const background = addCareImage(scene, 0, 0, "item/out");
    const over = addCareImage(scene, 0, 0, "item/over");
    over.setAlpha(0);

    const itemBox = scene.add.container(x, y, [background, over]);
    const hasIcon = scene.textures.get("careicons").has(getCareIconFrame(item.info.asset));
    if(hasIcon) {
        itemBox.add(addItemIcon(scene, item, ICON_MIDDLE, ICON_MIDDLE));
        setupItemInput(scene, item, background, over);
    }

    if(TABS_WITH_QUANTITY.includes(item.info.type)) {
        addQuantity(scene, itemBox, item);
    }

    if(isFavourite(item)) {
        itemBox.add(createSparkles(scene));
    }

    if(item.info.type === "play" && isDisliked(item)) {
        scene.tweens.add({ targets: itemBox, alpha: DISLIKED_ALPHA, duration: FADE_TIME });
    }

    if(!hasIcon) {
        showMissingIcon(scene, itemBox);
    }

    return itemBox;
}

function addQuantity(scene, itemBox, item) {
    itemBox.quantity = addCareText(scene, QUANTITY_TEXT.x, QUANTITY_TEXT.y, String(item.quantity), QUANTITY_STYLE);
    itemBox.add([addCareImage(scene, QUANTITY_CIRCLE.x, QUANTITY_CIRCLE.y, "whiteIcon"), itemBox.quantity]);
}

function showMissingIcon(scene, itemBox) {
    // TODO: only the food and hat care_icons are archived, the rest show the original load error
    const error = addCareImage(scene, ICON_MIDDLE, ICON_MIDDLE, "errorIcon");
    error.setScale(ERROR_SCALE);
    itemBox.add(error);
    setBrightness(itemBox, ERROR_BRIGHTNESS);
}

function createSparkles(scene) {
    const sparkles = addCareImage(scene, 0, 0, "sparkles/1");
    sparkles.setScale(SPARKLES_SCALE);
    sparkles.anims.create({
        key: "sparkles",
        frames: sparkles.anims.generateFrameNames(CARE_TEXTURE, { prefix: "pufflecare/sparkles/", start: 1, end: 52 }),
        frameRate: 24,
        repeat: -1,
        repeatDelay: SPARKLES_WAIT
    });
    sparkles.play("sparkles");

    return sparkles;
}

function setupItemInput(scene, item, background, over) {
    setCareButton(background);
    background.on("pointerover", () => scene.tweens.add({ targets: over, alpha: 1, duration: FADE_TIME }));
    background.on("pointerout", () => scene.tweens.add({ targets: over, alpha: 0, duration: FADE_TIME }));
    background.on("pointerdown", (pointer) => {
        const list = getCareBounds(scene, "itemListMask");
        if(pointer.x >= list.x && pointer.x <= list.x + list.width) {
            startDrag(scene, item, pointer);
        }
    });
}
