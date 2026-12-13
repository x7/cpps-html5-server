import { addButtonStates } from "../scenes/buttonHelper.js";

const PAPER_ORDER = ["feet", "body", "neck", "hand", "face", "head"];

export function addSavedCards(scene, parent, players, style) {
    const count = players.length;
    const background = scene.add.image(0, 0, "saved", `saved/layout${count}`);
    background.setOrigin(0, 0);
    parent.add(background);

    const addCard = count > 3 ? addSmallCard : addBigCard;
    getCardSpots(count).forEach(([x, y], idx) => {
        parent.add(addCard(scene, x, y, players[idx], style));
    });
}

export function addLoginCard(scene, parent, player, style) {
    parent.add(addBigCard(scene, 480, 376, player, style));
}

function getCardSpots(count) {
    if(count == 1) {
        return [[760, 362]];
    }

    if(count == 2) {
        return [[500, 362], [1020, 362]];
    }

    if(count == 3) {
        return [[328, 362], [760, 362], [1192, 362]];
    }

    if(count == 4) {
        return [[198, 358], [198, 658], [898, 358], [898, 658]];
    }

    return [[240, 280], [240, 500], [240, 720], [860, 280], [860, 500], [860, 720]].slice(0, count);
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
