import { SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_POSTCARDS, SCENE_INTERFACE_STAMP_BOOK } from '../../sceneNames.js';
import { getOpenScene, showScene } from '../../sceneHelper.js';
import { getRelationship } from '../buddy/buddyHelper.js';
import { getRoom } from '../../../../network/packets/packetUtil.js';
import { sendGetPlayerPacket } from '../../../../network/packets/penguin/playerPacket.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { WORLD_SLOTS, loadClothingTexture, loadImageTexture, loadItemIcon } from '../../../penguin/penguinClothing.js';
import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';
import { drawInventory, resetInventoryPage } from './inventoryHelper.js';
import { onJoinIglooTrigger } from '../../world/triggers/joinRoomTrigger.js';

// where the swf paper_doll_mc, photo_mc and flag_mc sit on the 2x card
const PAPER_DOLL = { x: 441.5, y: 445.8 };
const PHOTO = { x: 236.1, y: 240 };
const PIN = { x: 288.5, y: 326, scale: 0.66 };

// which variant of each button the other player's card shows, from updatePlayerWidgetMenu
const CARD_ACTIONS = {
    None: { buddy: "Add", profile: "Off", home: "Off", mail: "On", stampbook: "On", ignore: "Add", report: "On" },
    Online: { buddy: "Remove", profile: "On", home: "On", mail: "On", stampbook: "On", ignore: "Add", report: "On" },
    Offline: { buddy: "Remove", profile: "Off", home: "On", mail: "On", stampbook: "On", ignore: "Add", report: "On" },
    Ignore: { buddy: "Off", profile: "Off", home: "Off", mail: "Off", stampbook: "Off", ignore: "Remove", report: "Off" },
    Mascot: { buddy: "Gift", profile: "Off", home: "Off", mail: "Off", stampbook: "Off", ignore: "Off", report: "Off" }
};

const MASCOTS = ["rockhopper", "aunt arctic", "cadence", "gary", "franky", "g billy", "petey k", "stompin bob", "sensei", "rookie", "phandler", "herbert"];

let inventoryOpen = false;
let sortType = "all";

// player is { username, color, member, membershipBadge, items } for someone else, null for your own card
export function showPlayerCard(player = null) {
    const card = getOpenPlayerCard();
    const username = player?.username ?? ClientPenguin.getClient().getUsername();
    if(card != null && getCardPlayer(card).username === username) {
        return;
    }

    showScene(SCENE_INTERFACE_PLAYER_CARD, { player });
}

export function openPlayerCard(username) {
    if(getRelationship(username) === "Player") {
        showPlayerCard();
        return;
    }

    const player = getRoom()?.getPlayer(username);
    if(!player) {
        sendGetPlayerPacket(username);
        return;
    }

    showPlayerCard({ username: player.getUsername(), color: player.getColor(), member: player.isMember(), membershipBadge: player.getMembershipBadge(), items: player.getItems() });
}

export function getOpenPlayerCard() {
    return getOpenScene(SCENE_INTERFACE_PLAYER_CARD);
}

export function isLocalCard(scene) {
    return scene.cardPlayer == null;
}

export function getCardPlayer(scene) {
    if(!isLocalCard(scene)) {
        return scene.cardPlayer;
    }

    const client = ClientPenguin.getClient();

    return { username: client.getUsername(), color: client.getColor(), member: client.isMember(), membershipBadge: client.getMembershipBadge(), items: client.getItems() };
}

export function openStampBook(scene) {
    const player = getCardPlayer(scene);
    const editable = isLocalCard(scene) && player.member;

    showScene(SCENE_INTERFACE_STAMP_BOOK, { username: player.username, editable: editable });
}

export function openPostcards(scene) {
    const player = getCardPlayer(scene);

    scene.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
    showScene(SCENE_INTERFACE_POSTCARDS, { recipient: player.username });
}

export function visitIgloo(scene) {
    const player = getCardPlayer(scene);

    scene.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
    onJoinIglooTrigger(player.username);
}

export function showMemberIcon(icons, member) {
    icons.member.setVisible(member);
    icons.free.setVisible(!member);
}

export function showBadgeChevron(chevron, level) {
    const visible = level >= 2 && level <= 5;
    chevron.setVisible(visible);
    if(!visible) {
        chevron.stop();
        return;
    }

    chevron.play(`playercard_badgeChevron${level}_play`, true);
}

export function showCardMode(scene) {
    const local = isLocalCard(scene);
    setPartsShown(scene.localParts, local);
    setPartsShown(scene.otherParts, !local);
    drawPaperDoll(scene);
    drawCardActions(scene);
    showMemberIcon(scene.badge, getCardPlayer(scene).member);
    showBadgeChevron(scene.badgeChevron, getCardPlayer(scene).membershipBadge);

    if(!local) {
        setPartsShown([...scene.closedParts, ...scene.openParts], false);
        closeSortMenu(scene);
        return;
    }

    showLastInventoryState(scene);
    sendGetInventoryPacket();
}

export function drawCardActions(scene) {
    const variants = isLocalCard(scene) ? {} : CARD_ACTIONS[getCardRelationship(scene.cardPlayer.username)];
    for(const [name, images] of Object.entries(scene.cardActions)) {
        for(const [variant, image] of Object.entries(images)) {
            setPartsShown([image], variants?.[name] === variant);
        }
    }
}

function getCardRelationship(username) {
    if(MASCOTS.includes(username.toLowerCase())) {
        return "Mascot";
    }

    return getRelationship(username);
}

export function showInventory(scene, open) {
    inventoryOpen = open;
    setPartsShown(scene.closedParts, !open);
    setPartsShown(scene.openParts, open);
    closeSortMenu(scene);
    drawInventory(scene);
}

export function showLastInventoryState(scene) {
    scene.sortType = sortType;
    scene.sortText.setFrame(`playercard/sortText_${sortType}`);
    showInventory(scene, inventoryOpen);
}

function setPartsShown(parts, shown) {
    for(const part of parts) {
        part.visible = shown;
        if(part.input) {
            part.input.enabled = shown;
        }

        if(part.list) {
            setInputShown(part, shown);
        }
    }
}

// paper doll
export function drawPaperDoll(scene) {
    const player = getCardPlayer(scene);
    const items = player.items;
    const paperDoll = scene.paperDoll;
    scene.paperDollDraw = (scene.paperDollDraw ?? 0) + 1;

    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    paperDoll.body.setTint(getColorTint(player.color));

    if(items.background) {
        addPhoto(scene, paperDoll.photo, items.background);
    }

    for(const slot of WORLD_SLOTS) {
        if(items[slot]) {
            addPaperItem(scene, paperDoll.items, slot, items[slot]);
        }
    }

    if(items.pin) {
        addPin(scene, paperDoll.items, items.pin);
    }
}

function addPhoto(scene, parent, itemId) {
    const key = `photo_${itemId}`;
    loadImageTexture(scene, key, `assets/clothing/photos/${itemId}.webp`, whenCurrent(scene, parent, () => {
        const photo = scene.add.image(PHOTO.x, PHOTO.y, key);
        photo.setOrigin(0, 0);
        addRemoveOnClick(scene, photo, "background");
        parent.add(photo);
    }));
}

function addPaperItem(scene, parent, slot, itemId) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", whenCurrent(scene, parent, () => {
        const paper = scene.add.image(PAPER_DOLL.x, PAPER_DOLL.y, key, `paper/${itemId}`);
        paper.depth = WORLD_SLOTS.indexOf(slot);
        addRemoveOnClick(scene, paper, slot);
        parent.add(paper);
        parent.sort("depth");
    }));
}

function addPin(scene, parent, itemId) {
    loadItemIcon(scene, itemId, whenCurrent(scene, parent, () => {
        const pin = scene.add.image(PIN.x, PIN.y, `icons_${itemId}`, `icons/${itemId}`);
        pin.setScale(PIN.scale);
        pin.depth = WORLD_SLOTS.length;
        addRemoveOnClick(scene, pin, "pin");
        parent.add(pin);
        parent.sort("depth");
    }));
}

// skips loads that finish after the card was redrawn or closed
function whenCurrent(scene, parent, callback) {
    const draw = scene.paperDollDraw;

    return () => {
        if(parent.active && draw === scene.paperDollDraw) {
            callback();
        }
    };
}

// only your own items come off
function addRemoveOnClick(scene, image, slot) {
    if(!isLocalCard(scene)) {
        return;
    }

    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        sendUpdateClothingPacket(slot, 0);
    });
}

// sort menu
export function addSortRowEvents(scene, row, highlight, type, showOther) {
    row.on("pointerover", () => {
        highlight.y = row.y + 3;
        highlight.visible = type != "other";
        setOtherMenuShown(scene, showOther);
    });

    row.on("pointerout", () => {
        highlight.visible = false;
    });

    row.on("pointerup", () => {
        sortType = type;
        scene.sortType = type;
        scene.sortText.setFrame(`playercard/sortText_${type}`);
        closeSortMenu(scene);
        resetInventoryPage(scene);
    });
}

export function toggleSortMenu(scene) {
    if(scene.sortMenu.menu.visible) {
        closeSortMenu(scene);
        return;
    }

    scene.sortMenu.menu.visible = true;
    setInputShown(scene.sortMenu.menu, true);
    setOtherMenuShown(scene, false);
}

export function closeSortMenu(scene) {
    scene.sortMenu.menu.visible = false;
    setInputShown(scene.sortMenu.menu, false);
    setOtherMenuShown(scene, false);
}

function setOtherMenuShown(scene, shown) {
    scene.sortMenu.other.visible = shown;
    scene.sortMenu.arrowHighlight.visible = shown;
    setInputShown(scene.sortMenu.other, shown);
}

function setInputShown(container, shown) {
    for(const child of container.list) {
        if(child.input) {
            child.input.enabled = shown;
        }
    }
}
