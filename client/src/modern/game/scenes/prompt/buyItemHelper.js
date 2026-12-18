import { getSceneManager } from "../../../main";
import { sendBuyItemPacket, sendMascotItemPacket } from "../../../network/packets/penguin/buyItemPacket";
import { sendBuyCardsPacket } from "../../../network/packets/penguin/buyCardsPacket";
import { sendBuyIglooItemPacket } from "../../../network/packets/world/iglooPacket";
import { sendPufflePacket } from "../../../network/packets/puffle/pufflePacket";
import { displayError } from "../error/errorHelper";
import { ClientPenguin } from "../../penguin/clientPenguin";
import { SCENE_BUY_ITEM_PROMPT, SCENE_GAME_PROMPT, SCENE_POWER_CARDS_PROMPT } from "../sceneNames";

const COINS_TEXT = /^(Your [Cc]oins:\s*)[\d,]+$/;

const CATALOG_IGLOO_TYPES = {
    Furniture: "furniture",
    IglooUpgrade: "igloo",
    IglooFloor: "floor",
    IglooLocation: "location"
};

const PUFFLE_ICONS = { path: "assets/puffles/buyicons", prefix: "puffle_buy_icons" };

const IGLOO_ITEMS = {
    furniture: { label: "furniture", icons: "assets/furniture/icons_large", found: "Would you like to pick it up?" },
    igloo: { label: "igloos", icons: null, found: "Would you like to upgrade your igloo?" },
    floor: { label: "flooring", icons: null, found: "Would you like to pick it up?" },
    location: { label: "locations", icons: null, found: "Would you like to pick it up?" }
};

let mascotItem = null;

export function buyItem(itemId) {
    mascotItem = null;
    sendBuyItemPacket(itemId, false);
}

export function getMascotBackground(mascot) {
    mascotItem = mascot;
    sendMascotItemPacket(mascot, false);
}

export function confirmBuyItem(itemId) {
    if(mascotItem != null) {
        sendMascotItemPacket(mascotItem, true);
        return;
    }

    sendBuyItemPacket(itemId, true);
}

export function showBuyItemPrompt(item, bought) {
    if(bought) {
        getSceneManager().launch(SCENE_BUY_ITEM_PROMPT, { item: item, message: `${item.name} has been added to your inventory.` });
        return;
    }

    getSceneManager().launch(SCENE_BUY_ITEM_PROMPT, { item: item, message: getBuyMessage(item), onConfirm: confirmBuyItem });
}

export function buyPowerCards() {
    sendBuyCardsPacket(false);
}

export function showPowerCardsPrompt(packet) {
    if(packet.bought) {
        getSceneManager().launch(SCENE_POWER_CARDS_PROMPT, { message: `These ${packet.cards.length} Power Cards have been added to your inventory.`, cards: packet.cards });
        return;
    }

    const message = `Would you like to buy 3 Power Cards for ${packet.cost} coins? You currently have ${packet.coins} coins.`;
    getSceneManager().launch(SCENE_POWER_CARDS_PROMPT, { message: message, onConfirm: () => sendBuyCardsPacket(true) });
}

export function buyIglooItem(catalogType, itemId) {
    sendBuyIglooItemPacket(CATALOG_IGLOO_TYPES[catalogType], itemId, false);
}

export function readPurchase(packet, type = "this item") {
    ClientPenguin.getClient().setCoins(packet.coins);
    refreshCoinTexts();

    if(!packet.success) {
        displayError({ key: packet.errorKey, replacements: { "%type%": type } });
        return false;
    }

    return true;
}

export function showBuyIglooItemResult(packet) {
    const igloo = IGLOO_ITEMS[packet.item?.type];
    if(!readPurchase(packet, igloo?.label)) {
        return;
    }

    const item = { ...packet.item, iconPath: igloo.icons, iconPrefix: "furniture_icons_large" };
    const prompt = igloo.icons == null ? SCENE_GAME_PROMPT : SCENE_BUY_ITEM_PROMPT;
    if(packet.bought) {
        getSceneManager().launch(prompt, { item: item, message: `${item.name}\nhas been added to your inventory.`, type: "ok" });
        return;
    }

    const onConfirm = () => sendBuyIglooItemPacket(item.type, item.id, true);
    getSceneManager().launch(prompt, { item: item, message: getBuyMessage(item, igloo.found), onConfirm: onConfirm });
}

export function buyPuffleItem(itemId) {
    sendPufflePacket("buy_info", { item_id: itemId });
}

export function showBuyPuffleItemPrompt(info) {
    if(info.errorKey != null) {
        displayError({ key: info.errorKey });
        return;
    }

    const item = { id: info.item_id, name: info.name, cost: info.cost, iconPath: PUFFLE_ICONS.path, iconPrefix: PUFFLE_ICONS.prefix };
    const onConfirm = () => sendPufflePacket("buy", { item_id: item.id });
    getSceneManager().launch(SCENE_BUY_ITEM_PROMPT, { item: item, message: getBuyMessage(item), onConfirm: onConfirm });
}

export function showPuffleItemBought(name) {
    getSceneManager().launch(SCENE_GAME_PROMPT, { message: `${name} has been added to your inventory.`, type: "ok" });
}

function getBuyMessage(item, found = "Would you like to pick it up?") {
    if(item.cost === 0) {
        return `You have found a ${item.name}.\n${found}`;
    }

    const coins = ClientPenguin.getClient().getCoins();
    return `Would you like to buy ${item.name} for ${item.cost} coins?\nYou currently have ${coins} coins.`;
}

export function refreshCoinTexts() {
    const coins = ClientPenguin.getClient().getCoins().toLocaleString("en-US");
    for(const scene of getSceneManager().getLaunchedScenes()) {
        updateCoinTexts(scene.children.list, coins);
    }
}

function updateCoinTexts(objects, coins) {
    for(const object of objects) {
        if(object.list) {
            updateCoinTexts(object.list, coins);
            continue;
        }

        if(object.isCoinText) {
            object.setText(coins);
            continue;
        }

        if(object.type === "Text" && COINS_TEXT.test(object.text)) {
            object.setText(object.text.replace(COINS_TEXT, `$1${coins}`));
        }
    }
}
