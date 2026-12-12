import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { sendAdoptPufflePacket, sendBuyPuffleCareItemPacket } from '../../../network/packets/penguin/pufflePacket.js';
import { getErrorText } from '../error/errorHelper.js';
import { NOT_ENOUGH_COINS, PUFFLE_LIMIT_M, PUFFLE_LIMIT_NM } from '../error/errorTypes.js';
import { closePrompt, showPrompt } from './promptHelper.js';

const PUFFLE_CARE = {
    food: { cost: 10, message: "Would you like to buy some Pet Food for 10 coins?" },
    bath: { cost: 5, message: "Would you like to bathe your puffle for 5 coins?" },
    gum: { cost: 5, message: "Would you like to buy some Gum for 5 coins?" },
    cookie: { cost: 5, message: "Would you like to buy a Cookie for 5 coins?" }
};

const PUFFLE_ICONS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function adoptPuffle(type) {
    sendAdoptPufflePacket(type, "", false);
}

export function showAdoptResult(packet) {
    if(!packet.success) {
        const limits = { [PUFFLE_LIMIT_M]: packet.max, [PUFFLE_LIMIT_NM]: packet.maxFree };
        showPrompt("warn", getErrorText(packet.errorKey, { "%type%": "this puffle", "%number%": limits[packet.errorKey] }));
        return;
    }

    if(packet.puffle != null) {
        showPrompt("ok", "Your new puffle is now in your igloo. Enjoy!");
        return;
    }

    const icon = PUFFLE_ICONS.includes(packet.type) ? packet.type : null;
    const message = `Would you like to adopt this puffle for 800 coins? ${getCoinsMessage()}`;
    showPrompt("shop", message, icon, () => showNamePrompt(packet.type, icon), "puffle");
}

function showNamePrompt(type, icon) {
    showPrompt("input", "Your puffle needs a name.", icon, (name) => {
        showPrompt("wait");
        sendAdoptPufflePacket(type, name, true);
    }, "puffle");
}

export function buyPuffleCare(action, onBuy) {
    const care = PUFFLE_CARE[action];
    if(ClientPenguin.getClient().getCoins() < care.cost) {
        showPrompt("warn", getErrorText(NOT_ENOUGH_COINS));
        return;
    }

    showPrompt("shop", `${care.message} ${getCoinsMessage()}`, action, () => {
        closePrompt();
        onBuy();
    }, "puffle");
}

export function buyPuffleCareItem(itemId) {
    sendBuyPuffleCareItemPacket(itemId, false);
}

export function showCareItemPrompt(item, bought) {
    if(bought) {
        showPrompt("ok", `${item.name}\nhas been added to your inventory.`);
        return;
    }

    showPrompt("shop", `Would you like to buy ${item.name} for ${item.cost} coins. ${getCoinsMessage()}`, item.id, () => {
        showPrompt("wait");
        sendBuyPuffleCareItemPacket(item.id, true);
    }, "care");
}

export function showCareError(errorKey) {
    showPrompt("warn", getErrorText(errorKey));
}

function getCoinsMessage() {
    return `You currently have ${ClientPenguin.getClient().getCoins()} coins.`;
}
