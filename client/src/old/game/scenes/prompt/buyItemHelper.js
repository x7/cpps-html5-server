import { getSceneManager } from '../../../main.js';
import { sendBuyItemPacket } from '../../../network/packets/penguin/buyItemPacket.js';
import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { getErrorText } from '../error/errorHelper.js';
import { showPrompt } from './promptHelper.js';

const COINS_TEXT = /^(your coins:\s*)\d+$/i;

export function buyItem(itemId) {
    sendBuyItemPacket(itemId, false);
}

function confirmBuyItem(itemId) {
    showPrompt("wait");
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
    showPrompt("warn", getErrorText(errorKey, { "%type%": "this item" }));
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
