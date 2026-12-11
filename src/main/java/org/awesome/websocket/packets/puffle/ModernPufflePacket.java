package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.puffles.modern.PuffleDig;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;
import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUFFLE, old = false, modern = true)
public class ModernPufflePacket extends PufflePacket {
    private static final Set<String> PUFFLE_ACTIONS = Set.of("walk", "move", "frame", "care", "play", "rest", "hat", "swap", "return");

    @Override
    protected void handle(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        String action = String.valueOf(data.get("action"));
        if(penguin == null) {
            return;
        }

        if(PUFFLE_ACTIONS.contains(action)) {
            handlePuffle(penguin, action, data, messagingTemplate);
            return;
        }

        handlePlayer(penguin, action, data, messagingTemplate);
    }

    private void handlePlayer(PenguinData penguin, String action, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        switch(action) {
            case "list" -> ModernPuffleManager.sendPuffles(penguin, messagingTemplate);
            case "check_name" -> ModernPuffleManager.sendToUser(penguin.getUsername(), "/queue/puffle_name", ModernPuffleManager.checkName(getText(data, "name")), messagingTemplate);
            case "adopt" -> ModernPuffleManager.sendToUser(penguin.getUsername(), "/queue/adopt_puffle",
                ModernPuffleManager.adopt(penguin, getInt(data, "type"), getInt(data, "subtype"), getText(data, "name"), messagingTemplate), messagingTemplate);
            case "buy_info" -> ModernPuffleManager.sendToUser(penguin.getUsername(), "/queue/puffle_buy_info", ModernPuffleManager.buyInfo(penguin, getInt(data, "item_id")), messagingTemplate);
            case "buy" -> ModernPuffleManager.buyItem(penguin, getInt(data, "item_id"), messagingTemplate);
            case "trick" -> ModernPuffleManager.trick(penguin, getInt(data, "trick"), messagingTemplate);
            case "dig" -> PuffleDig.dig(penguin, Boolean.TRUE.equals(data.get("command")), messagingTemplate);
            default -> System.out.println("Unknown puffle action " + action);
        }
    }

    private void handlePuffle(PenguinData penguin, String action, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        ModernPuffleData puffle = ModernPuffleOperations.getPuffle(penguin.getId(), getInt(data, "puffle_id"));
        if(puffle == null) {
            return;
        }

        switch(action) {
            case "walk" -> ModernPuffleManager.walk(penguin, puffle, Boolean.TRUE.equals(data.get("walking")), messagingTemplate);
            case "move" -> ModernPuffleManager.move(penguin, puffle, getInt(data, "x"), getInt(data, "y"), messagingTemplate);
            case "frame" -> ModernPuffleManager.showFrame(penguin, puffle, getInt(data, "frame"), messagingTemplate);
            case "care" -> ModernPuffleManager.care(penguin, puffle, getInt(data, "item_id"), "care", messagingTemplate);
            case "play" -> ModernPuffleManager.play(penguin, puffle, messagingTemplate);
            case "rest" -> ModernPuffleManager.rest(penguin, puffle, messagingTemplate);
            case "hat" -> ModernPuffleManager.setHat(penguin, puffle, getInt(data, "hat"), messagingTemplate);
            case "swap" -> ModernPuffleManager.swapRoom(penguin, puffle, Boolean.TRUE.equals(data.get("backyard")), messagingTemplate);
            case "return" -> ModernPuffleManager.returnPuffle(penguin, puffle, messagingTemplate);
            default -> System.out.println("Unknown puffle action " + action);
        }
    }

    private int getInt(Map<String, Object> data, String key) {
        if(data.get(key) instanceof Number number) {
            return number.intValue();
        }

        return 0;
    }

    private String getText(Map<String, Object> data, String key) {
        if(data.get(key) instanceof String text) {
            return text;
        }

        return "";
    }
}
