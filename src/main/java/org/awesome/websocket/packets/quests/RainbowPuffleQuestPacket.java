package org.awesome.websocket.packets.quests;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.quests.RainbowPuffleQuest;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.RAINBOW_PUFFLE_QUEST)
public class RainbowPuffleQuestPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        int task = packet.getNumber("task", -1);
        String action = packet.getText("action");
        switch(action) {
            case "get" -> RainbowPuffleQuest.sendQuest(penguin);
            case "task_complete" -> RainbowPuffleQuest.completeTask(penguin, task);
            case "collect_coins" -> RainbowPuffleQuest.collectCoins(penguin, task);
            case "collect_item" -> RainbowPuffleQuest.collectItem(penguin, task);
            case "collect_bonus" -> RainbowPuffleQuest.collectBonus(penguin);
            default -> Logger.log(LogType.WARN, "Unknown rainbow puffle quest action " + action);
        }
    }
}
