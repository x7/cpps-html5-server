import { getDisplayName } from "../../penguin/displayNames.js";
import { POSTCARD_COST, drawPostcard, drawPostcardThumb, flattenCategories } from "./postcardHelper.js";

const BUDDIES_PER_PAGE = 12;
const POSTCARDS_PER_PAGE = 6;

const COINS_TEXT = "Failed to send Postcard.\nYou need more coins.";
const FULL_TEXT = "This penguin's mailbox is full. Your postcard could not be sent. Please try again later.";
const UNAVAILABLE_TEXT = "This postcard is not currently available.";
const RESULT_TEXTS = { coins: COINS_TEXT, unavailable: UNAVAILABLE_TEXT };

export function createBook(scene, categories) {
    scene.pages = flattenCategories(categories, POSTCARDS_PER_PAGE);
    scene.cardPage = 0;
    scene.buddyPage = 0;
}

function showView(scene, name) {
    for(const view of scene.allViews) {
        view.visible = false;
    }

    for(const view of scene.views[name]) {
        view.visible = true;
    }
}

export function openBook(scene) {
    if(scene.recipient != null) {
        showPostcards(scene);
        return;
    }

    showBuddies(scene);
}

function showBuddies(scene) {
    showView(scene, "buddies");
    drawBuddies(scene);
}

function setBuddyRow(row, buddy) {
    row.container.visible = buddy != null;
    row.buddy = buddy;
    if(buddy == null) {
        return;
    }

    row.name.setText(getDisplayName(buddy.username));
    row.online.setFrame(buddy.online ? "postcards/buddyOnline" : "postcards/buddyOffline");
}

function drawBuddies(scene) {
    const buddies = scene.getBuddies();
    const start = scene.buddyPage * BUDDIES_PER_PAGE;

    scene.buddyRows.forEach((row, index) => {
        setBuddyRow(row, buddies[start + index]);
    });
}

export function pageBuddies(scene, step) {
    const page = scene.buddyPage + step;
    if(page < 0 || page * BUDDIES_PER_PAGE >= scene.getBuddies().length) {
        return;
    }

    scene.buddyPage = page;
    drawBuddies(scene);
}

export function pickBuddy(scene, row) {
    scene.recipient = row.buddy.username;
    showPostcards(scene);
}

function showPostcards(scene) {
    showView(scene, "postcards");
    drawCardPage(scene);
}

function setTile(scene, tile, postcard) {
    tile.container.visible = postcard != null;
    tile.postcard = postcard;
    if(postcard == null) {
        return;
    }

    tile.name.setText(postcard.subject);
    drawPostcardThumb(scene, tile.thumb, postcard.id, 286, 194, tile.loading);
}

function drawCardPage(scene) {
    const page = scene.pages[scene.cardPage];

    scene.cardTitle.setText(page.title);
    scene.cardPageText.setText(`Page ${scene.cardPage + 1} of ${scene.pages.length}`);
    scene.tiles.forEach((tile, index) => {
        setTile(scene, tile, page.postcards[index]);
    });
}

export function pageCards(scene, step) {
    const page = scene.cardPage + step;
    if(page < 0 || page >= scene.pages.length) {
        return;
    }

    scene.cardPage = page;
    drawCardPage(scene);
}

function setSending(scene, sending) {
    for(const part of scene.previewButtons) {
        part.visible = !sending;
    }
}

export function previewPostcard(scene, tile) {
    scene.postcard = tile.postcard;
    scene.previewError.visible = false;
    scene.previewText.setText(`Send this postcard to ${getDisplayName(scene.recipient)} for ${POSTCARD_COST} coins?`);
    setSending(scene, false);
    showView(scene, "preview");

    drawPostcard(scene, scene.previewCard, tile.postcard.id, scene.username, {
        loading: scene.previewLoading,
        joinRoom: scene.joinRoom,
        error: () => {
            scene.previewError.visible = true;
        }
    });
}

export function closePreview(scene) {
    scene.previewCard.removeAll(true);
    showPostcards(scene);
}

export function sendPostcard(scene) {
    setSending(scene, true);
    scene.packets.send(scene.recipient, scene.postcard.id);
}

export function showSendResult(scene, packet) {
    if(packet.success) {
        scene.resultText.sent.setText("Postcard sent");
        showView(scene, "sent");

        return;
    }

    if(packet.error === "coins" && scene.views.failed) {
        scene.resultText.failed.setText(COINS_TEXT);
        showView(scene, "failed");

        return;
    }

    scene.resultText.full.setText(RESULT_TEXTS[packet.error] ?? FULL_TEXT);
    showView(scene, "full");
}
