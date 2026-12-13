package org.awesome.websocket.packets.quests;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.quests.RainbowPuffleQuest;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.RAINBOW_PUFFLE_QUEST, old = false, modern = true)
public class RainbowPuffleQuestPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        if(VerifyPacket.getPlayer(data) == null) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), VerifyPacket.getPacketUsername(data));
        if(penguin == null) {
            return;
        }

        int task = getTask(data);
        switch(String.valueOf(data.get("action"))) {
            case "get" -> RainbowPuffleQuest.sendState(penguin, messagingTemplate);
            case "task_complete" -> RainbowPuffleQuest.completeTask(penguin, task, messagingTemplate);
            case "collect_coins" -> RainbowPuffleQuest.collectCoins(penguin, task, messagingTemplate);
            case "collect_item" -> RainbowPuffleQuest.collectItem(penguin, task, messagingTemplate);
            case "collect_bonus" -> RainbowPuffleQuest.collectBonus(penguin, messagingTemplate);
            default -> System.out.println("Unknown rainbow puffle quest action " + data.get("action"));
        }
    }

    private int getTask(Map<String, Object> data) {
        if(data.get("task") instanceof Number number) {
            return number.intValue();
        }

        return -1;
    }
}
