import { addButtonStates } from "../scenes/buttonHelper.js";

const PAPER_ORDER = ["feet", "body", "neck", "hand", "face", "head"];
const BIG_CARD_LIMIT = 3;
const FOUR_CARDS = { left: 198, right: 898, top: 358, rows: 2, rowHeight: 300 };
const SIX_CARDS = { left: 240, right: 860, top: 280, rows: 3, rowHeight: 220 };

export function addSavedCards(scene, parent, players, style) {
    const count = players.length;
    const background = scene.add.image(0, 0, "saved", `saved/layout${count}`);
    background.setOrigin(0, 0);
    parent.add(background);

    const isSmall = count > BIG_CARD_LIMIT;
    const addCard = isSmall ? addSmallCard : addBigCard;
    players.forEach((player, index) => {
        const { x, y } = isSmall ? getSmallCardSpot(index, count) : getBigCardSpot(index, count);
        parent.add(addCard(scene, x, y, player, style));
    });
}

export function addLoginCard(scene, parent, player, style) {
    parent.add(addBigCard(scene, 480, 376, player, style));
}

function getBigCardSpot(index, count) {
    const spacing = count == 2 ? 520 : 432;

    return { x: 760 + (index - (count - 1) / 2) * spacing, y: 362 };
}

function getSmallCardSpot(index, count) {
    const grid = count == 4 ? FOUR_CARDS : SIX_CARDS;
    const column = Math.floor(index / grid.rows);
    const row = index % grid.rows;

    return { x: column == 0 ? grid.left : grid.right, y: grid.top + row * grid.rowHeight };
}

function addBigCard(scene, x, y, player, style) {
    const card = createCard(scene, x, y, "saved/card", player, style);
    addPaperDoll(scene, card, player, style);
    addName(scene, card, 0, 239, 44, player.username, style.font);

    return card;
}

function addSmallCard(scene, x, y, player, style) {
    const card = createCard(scene, x, y, "saved/smallCard", player, style);
    addPaperDoll(scene, card, player, style, { x: -90, y: -158, width: 260, height: 196 });
    addName(scene, card, 286, -80, 48, player.username, style.font);

    return card;
}

function createCard(scene, x, y, frame, player, style) {
    const card = scene.add.container(x, y);

    const background = scene.add.image(0, 0, "saved", frame);
    background.setInteractive({ useHandCursor: true });
    card.add(background);

    addButtonStates(background, frame);
    background.on("pointerup", () => {
        style.onSelect(player);
    });

    return card;
}

function addPaperDoll(scene, card, player, style, crop = null) {
    const body = scene.add.image(0, 0, "saved", "saved/paperBody");
    body.setTint(style.tint(player.color));
    addPaper(card, body, 1, crop);
    addPaper(card, scene.add.image(0, 0, "saved", "saved/paperOverlay"), 2, crop);

    for(const slot of PAPER_ORDER) {
        const itemId = player.items[slot];
        if(!itemId) {
            continue;
        }

        const key = `paper_${itemId}`;
        style.loadTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", () => {
            if(card.active) {
                addPaper(card, scene.add.image(0, 0, key, `paper/${itemId}`), PAPER_ORDER.indexOf(slot) + 3, crop);
            }
        });
    }
}

function addPaper(card, image, depth, crop) {
    image.depth = depth;
    if(crop) {
        cropPaper(image, crop);
    }

    card.add(image);
    card.sort("depth");
}

function cropPaper(image, crop) {
    const left = crop.x + image.displayOriginX;
    const top = crop.y + image.displayOriginY;
    const x = Math.max(0, left);
    const y = Math.max(0, top);

    image.setCrop(x, y, crop.width - (x - left), crop.height - (y - top));
}

function addName(scene, card, x, y, size, username, font) {
    const name = scene.add.text(x, y, username.toUpperCase(), { fontFamily: font, fontSize: `${size}px`, color: "#ffffff" });
    name.setOrigin(0.5, 0);
    name.depth = 20;

    const height = name.height;
    while(name.width > 372) {
        size--;
        name.setFontSize(size);
    }

    name.y += height - name.height;
    card.add(name);
}
