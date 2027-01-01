import Phaser from "phaser";
import { ASSET_TYPES } from "../../assets/assetTypes.js";
import { addButtonStates } from "../../scenes/buttonHelper.js";
import { showPage } from "./treasurebookHelper.js";
import tags from "./treasurebookTags.json";

const ATLAS = "treasurebookredeem";
const EXCLUSIVES = "exclusives";
const CODE_FONTS = ["cpBurbankSmall", "cpBurbankSmallBold"];
const TEXT_COLOR = "#333333";

const TAG_ORIGIN = { x: 0.5633, y: 0.481 };
const TAG_SCALE = 0.5;
const LABEL_FADE_TIME = 500;
const LABEL_HIDE_DISTANCE = 20;
const WHITEOUT_ALPHA = 0.4;

export const LEAVE_WARNING = "You have more items to unlock.\nYou can use your code later, but will need to choose new items.\nStill want to quit?";

export function loadCodeAssets(scene) {
    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: ATLAS,
        paths: ["/shared/assets/catalogs/treasurebook/redeem.json"]
    });

    for(const font of CODE_FONTS) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: font,
            paths: [`assets/fonts/${font}.ttf`]
        });
    }
}

export function createCodeMode(scene) {
    scene.cart = { items: [], puffles: [], coinBags: 0 };
    scene.shownLabel = null;

    const header = addRedeemImage(scene, 0, 0, "header");
    createHeaderTexts(scene);
    scene.headerButtons = [header];

    scene.codePages = scene.spreads.map((spread) => createCodePage(scene, spread));
    scene.input.on("pointermove", (pointer) => hideMovedLabel(scene, pointer));
    updateCounters(scene);
}

function addRedeemImage(scene, x, y, name) {
    const image = scene.add.image(x, y, ATLAS, `treasurebook/redeem/${name}`);
    image.setOrigin(0, 0);

    return image;
}

function createHeaderTexts(scene) {
    const remainingText = scene.add.text(1077.6, 62, "", { fontFamily: "cpBurbankSmallBold", fontSize: "42px", color: TEXT_COLOR });
    remainingText.setOrigin(0.5, 0);

    const unlockedText = scene.add.text(1077.9, 120, "", { fontFamily: "cpBurbankSmall", fontSize: "27.6px", color: TEXT_COLOR });
    unlockedText.setOrigin(0.5, 0);

    const lockedText = scene.add.text(809, 58, getLockedMessage(scene), { fontFamily: "cpBurbankSmallBold", fontSize: "32.4px", color: TEXT_COLOR, wordWrap: { width: 555 } });

    scene.remainingText = remainingText;
    scene.unlockedText = unlockedText;
    scene.lockedText = lockedText;
}

function getLockedMessage(scene) {
    return `You'll need to enter ${scene.book.codesLeft} more Treasure Book code(s) to unlock this page.`;
}

function createCodePage(scene, spread) {
    const pageName = spread.frame.name.replace("treasurebook/", "");
    const locked = pageName === EXCLUSIVES && scene.book.codesLeft > 0;
    const page = { view: scene.add.container(0, 0), locked };

    if(pageName === EXCLUSIVES) {
        spread.setTexture(ATLAS, "treasurebook/redeem/exclusives");
    }

    for(const tag of tags[pageName] ?? []) {
        addTag(scene, page, tag);
    }

    if(locked) {
        page.view.add(createWhiteout(scene));
        scene.children.bringToTop(scene.prevZone);
        scene.children.bringToTop(scene.nextZone);
    }

    return page;
}

function createWhiteout(scene) {
    const whiteout = addRedeemImage(scene, 0, 0, EXCLUSIVES);
    whiteout.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    whiteout.setAlpha(WHITEOUT_ALPHA);
    whiteout.setInteractive({ pixelPerfect: true, useHandCursor: true });

    whiteout.on("pointerup", () => {
        scene.showNotice({ errorMessage: getLockedMessage(scene) });
    });

    return whiteout;
}

function addTag(scene, page, tag) {
    const frame = page.locked ? "tagLocked" : "tag";
    const image = addRedeemImage(scene, tag.x, tag.y, frame);
    const scale = tag.scale * TAG_SCALE;
    image.setOrigin(TAG_ORIGIN.x, TAG_ORIGIN.y);
    image.setScale(tag.flipped ? -scale : scale, scale);
    image.setAngle(tag.angle);
    page.view.add(image);

    if(page.locked) {
        return;
    }

    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(image, `treasurebook/redeem/${frame}`);
    image.on("pointerup", () => pickTag(scene, tag));

    if(tag.label != null) {
        addLabel(scene, page, image, tag);
    }
}

function addLabel(scene, page, image, tag) {
    const label = addRedeemImage(scene, tag.labelX, tag.labelY, `label/${tag.label}`);
    label.setAlpha(0);
    page.view.add(label);

    image.on("pointerover", (pointer) => {
        scene.shownLabel = { label, x: pointer.x, y: pointer.y };
        fadeLabel(scene, label, 1);
    });
}

function hideMovedLabel(scene, pointer) {
    const shown = scene.shownLabel;
    if(shown == null || Math.hypot(pointer.x - shown.x, pointer.y - shown.y) < LABEL_HIDE_DISTANCE) {
        return;
    }

    scene.shownLabel = null;
    fadeLabel(scene, shown.label, 0);
}

function fadeLabel(scene, label, alpha) {
    scene.tweens.killTweensOf(label);
    scene.tweens.add({ targets: label, alpha: alpha, duration: LABEL_FADE_TIME });
}

function countPicked({ items, puffles, coinBags }) {
    return items.length + puffles.length + coinBags;
}

function updateCounters(scene) {
    const picked = countPicked(scene.cart);
    const remaining = scene.book.picks - picked;

    scene.remainingText.setText(`${remaining} ${remaining === 1 ? "item" : "items"} remaining`);
    scene.unlockedText.setText(`You have unlocked ${picked} item(s)!`);
}

function getPickProblem({ book, cart }, { type, id }) {
    if(type === "item") {
        return cart.items.includes(id) || book.owned.includes(id) ? "redemption_already_have_item" : null;
    }

    if(type !== "puffle") {
        return null;
    }

    if(cart.puffles.length > 0) {
        return "redemption_puffle_code_max";
    }

    return book.puffleRoom ? null : "redemption_puffles_max";
}

function pickTag(scene, tag) {
    const problem = getPickProblem(scene, tag);
    if(problem != null) {
        scene.showNotice({ key: problem });
        return;
    }

    scene.askQuestion(`Are you sure you want to redeem ${tag.name}?`, () => addToCart(scene, tag));
}

function addToCart(scene, { type, id }) {
    const { cart, book } = scene;
    const addTo = {
        item: () => cart.items.push(id),
        puffle: () => cart.puffles.push(id),
        coins: () => cart.coinBags++
    };

    addTo[type]();
    updateCounters(scene);

    if(countPicked(cart) >= book.picks) {
        scene.onPicked(cart);
    }
}

export function showCodePage(scene, page) {
    scene.codePages.forEach(({ view }, position) => {
        view.visible = position === page - 1;
    });

    const isLocked = scene.codePages[page - 1]?.locked ?? false;
    const hasHeader = page > 1;
    scene.remainingText.visible = hasHeader && !isLocked;
    scene.unlockedText.visible = hasHeader && !isLocked;
    scene.lockedText.visible = isLocked;
}

export function askToLeave(scene) {
    scene.askQuestion(LEAVE_WARNING, () => scene.onQuit());
}

export function showExclusivesUnlocked(scene) {
    const exclusives = scene.spreads.findIndex((spread) => spread.frame.name.endsWith(EXCLUSIVES));
    showPage(scene, exclusives + 1);

    const popup = addRedeemImage(scene, 0, 0, "unlocked");
    const ok = addRedeemImage(scene, 0, 0, "ok");
    popup.setInteractive();
    ok.setInteractive({ useHandCursor: true });
    addButtonStates(ok, "treasurebook/redeem/ok");

    ok.on("pointerup", () => {
        popup.destroy();
        ok.destroy();
    });
}
