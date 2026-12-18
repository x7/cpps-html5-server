import { getSceneManager } from '../../../main.js';
import { sendBuyItemPacket, sendMascotItemPacket } from '../../../network/packets/penguin/buyItemPacket.js';
import { sendBuyIglooItemPacket } from '../../../network/packets/world/iglooPacket.js';
import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { getErrorText } from '../error/errorHelper.js';
import { showPrompt } from './promptHelper.js';
import { showMembersOnly } from '../../../../shared/game/membership/membership.js';
import { NOT_MEMBER } from '../error/errorTypes.js';

const COINS_TEXT = /^(your coins:\s*)\d+$/i;

const CATALOG_IGLOO_TYPES = {
    Furniture: "furniture",
    IglooUpgrade: "igloo",
    IglooFloor: "floor"
};

const IGLOO_ITEMS = {
    furniture: { style: "shop", icon: "furniture", label: "furniture", found: "Would you like to pick it up?", popup: "furniture" },
    igloo: { style: "question", icon: null, label: "igloos", found: "Would you like to upgrade your igloo?", popup: "igloo" },
    floor: { style: "question", icon: null, label: "flooring", found: "Would you like to pick it up?", popup: "igloo" }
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

function confirmBuyItem(itemId) {
    showPrompt("wait");
    if(mascotItem != null) {
        sendMascotItemPacket(mascotItem, true);
        return;
    }

    sendBuyItemPacket(itemId, true);
}

export function showBuyItemPrompt(item, bought) {
    if(bought) {
        ClientPenguin.getClient().getInventory().push({ id: item.id, type: item.type });
        showPrompt("ok", `${item.name} has been added to your inventory.`);
        return;
    }

    showPrompt("shop", getBuyMessage(item), item.id, confirmBuyItem);
}

export function showBuyItemError(errorKey) {
    if(errorKey === NOT_MEMBER) {
        showMembersOnly(getSceneManager().getCurrentScene(), "inventory");
        return;
    }

    showPrompt("warn", getErrorText(errorKey, { "%type%": "this item" }));
}

export function buyIglooItem(catalogType, itemId) {
    sendBuyIglooItemPacket(CATALOG_IGLOO_TYPES[catalogType], itemId, false);
}

function confirmBuyIglooItem(item) {
    showPrompt("wait");
    sendBuyIglooItemPacket(item.type, item.id, true);
}

export function showBuyIglooItemPrompt(item, bought) {
    if(bought) {
        showPrompt("ok", `${item.name}\nhas been added to your inventory.`);
        return;
    }

    const igloo = IGLOO_ITEMS[item.type];
    showPrompt(igloo.style, getIglooBuyMessage(item, igloo), item.id, () => confirmBuyIglooItem(item), igloo.icon);
}

export function showBuyIglooItemError(errorKey, item) {
    if(errorKey === NOT_MEMBER) {
        showMembersOnly(getSceneManager().getCurrentScene(), IGLOO_ITEMS[item?.type]?.popup ?? "furniture");
        return;
    }

    showPrompt("warn", getErrorText(errorKey, { "%type%": IGLOO_ITEMS[item?.type]?.label ?? "this item" }));
}

export function handleBuyResponse(packet, showError, showResult) {
    ClientPenguin.getClient().setCoins(packet.coins);
    refreshCoinTexts();

    if(!packet.success) {
        showError(packet.errorKey, packet.item);
        return;
    }

    showResult(packet.item, packet.bought);
}

function getIglooBuyMessage(item, igloo) {
    if(item.cost === 0) {
        return `You have found a ${item.name}.\n${igloo.found}`;
    }

    const coins = ClientPenguin.getClient().getCoins();

    return `Would you like to buy ${item.name} for ${item.cost} coins. You currently have ${coins} coins.`;
}

function getBuyMessage(item) {
    if(item.cost === 0) {
        return `You have found a ${item.name}.\nWould you like to pick it up?`;
    }

    const coins = ClientPenguin.getClient().getCoins();

    return `Would you like to buy ${item.name} for ${item.cost} coins?\nYou currently have ${coins} coins.`;
}

export function refreshCoinTexts() {
    const coins = ClientPenguin.getClient().getCoins();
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

        if(object.type === "Text" && COINS_TEXT.test(object.text)) {
            object.setText(object.text.replace(COINS_TEXT, `$1${coins}`));
        }
    }
}
