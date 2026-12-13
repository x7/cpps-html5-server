import { getSceneManager } from "../../../main";
import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { refreshCoinTexts } from "../../../game/scenes/prompt/buyItemHelper";
import { SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_GAME_PROMPT } from "../../../game/scenes/sceneNames";
import { setQuestState, setTaskJustCompleted } from "../../../game/quests/rainbowPuffleQuest";
import eventEmitter from "../../../util/eventEmitter";
import { PACKET_RAINBOW_PUFFLE_QUEST } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendRainbowPuffleQuestPacket(action, data) {
    sendGatewayPacket(PACKET_RAINBOW_PUFFLE_QUEST, { action, ...data });
}

function receiveRainbowPuffleQuestPacket(response) {
    const packet = parsePacket(response.body);
    setQuestState(packet);
    if(packet.reward != null) {
        handleReward(packet.reward);
    }

    eventEmitter.emit("rainbow-puffle-quest", packet);
}

function handleReward(reward) {
    if(reward.type === "task") {
        setTaskJustCompleted(true);
        setTimeout(() => getSceneManager().launch(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST), 1000);
        return;
    }

    if(reward.type === "coins") {
        const client = ClientPenguin.getClient();
        client.setCoins(reward.coins);
        refreshCoinTexts();
        showRewardPrompt(`You have earned ${reward.amount} coins.\nYou now have ${reward.coins} coins.`);
        return;
    }

    showRewardPrompt(`${reward.name}\nhas been added to your inventory.`);
}

function showRewardPrompt(message) {
    getSceneManager().launch(SCENE_GAME_PROMPT, { message: message, type: "ok" });
}

export const RAINBOW_PUFFLE_QUEST_QUEUES = {
    "rainbow_puffle_quest": receiveRainbowPuffleQuestPacket
};
