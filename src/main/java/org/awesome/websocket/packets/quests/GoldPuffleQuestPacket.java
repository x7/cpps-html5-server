package org.awesome.websocket.packets.quests;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.quests.GoldPuffleQuest;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GOLD_PUFFLE_QUEST)
public class GoldPuffleQuestPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        String action = packet.getText("action");
        switch(action) {
            case "get" -> GoldPuffleQuest.sendQuest(penguin);
            case "feed" -> GoldPuffleQuest.feedBerry(penguin);
            case "reveal" -> GoldPuffleQuest.reveal(penguin);
            default -> Logger.log(LogType.WARN, "Unknown gold puffle quest action " + action);
        }
    }
}
