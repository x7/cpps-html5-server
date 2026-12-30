package org.awesome.websocket.packets.quests;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.quests.IntroQuests;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.INTRO_QUESTS)
public class IntroQuestsPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        String action = packet.getText("action");
        switch(action) {
            case "get" -> IntroQuests.sendQuests(penguin);
            case "start" -> IntroQuests.start(penguin);
            case "claim" -> IntroQuests.claimReward(penguin, packet.getNumber("quest", 0));
            default -> Logger.log(LogType.WARN, "Unknown intro quest action " + action);
        }
    }
}
