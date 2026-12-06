import { getSceneManager } from "../../../main";
import { sendBuyItemPacket } from "../../../network/packets/penguin/buyItemPacket";
import { ClientPenguin } from "../../penguin/clientPenguin";
import { SCENE_BUY_ITEM_PROMPT } from "../sceneNames";

const COINS_TEXT = /^(Your [Cc]oins:\s*)[\d,]+$/;

export function buyItem(itemId) {
    sendBuyItemPacket(itemId, false);
}

export function confirmBuyItem(itemId) {
    sendBuyItemPacket(itemId, true);
}

export function showBuyItemPrompt(item, bought) {
    if(bought) {
        getSceneManager().launch(SCENE_BUY_ITEM_PROMPT, { item: item, message: `${item.name} has been added to your inventory.` });
        return;
    }

    getSceneManager().launch(SCENE_BUY_ITEM_PROMPT, { item: item, message: getBuyMessage(item), onConfirm: confirmBuyItem });
}

function getBuyMessage(item) {
    if(item.cost === 0) {
        return `You have found a ${item.name}.\nWould you like to pick it up?`;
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

        if(object.type === "Text" && COINS_TEXT.test(object.text)) {
            object.setText(object.text.replace(COINS_TEXT, `$1${coins}`));
        }
    }
}
