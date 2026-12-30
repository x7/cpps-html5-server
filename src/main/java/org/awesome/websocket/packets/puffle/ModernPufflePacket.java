package org.awesome.websocket.packets.puffle;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.game.puffles.PuffleRoom;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleShop;
import org.awesome.game.puffles.modern.PuffleDig;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Set;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUFFLE)
public class ModernPufflePacket implements PacketHandler {
    private static final Set<String> PUFFLE_ACTIONS = Set.of("walk", "move", "frame", "care", "play", "rest", "hat", "swap", "return");

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        String action = packet.getText("action");
        if(PUFFLE_ACTIONS.contains(action)) {
            handlePuffleAction(packet, penguin, action);
            return;
        }

        switch(action) {
            case "list" -> ModernPuffleManager.sendPuffles(penguin);
            case "check_name" -> ModernPuffleShop.sendNameCheck(penguin, packet.getText("name"));
            case "adopt" -> ModernPuffleShop.adopt(penguin, packet.getNumber("type", 0), packet.getNumber("subtype", 0), packet.getText("name"));
            case "buy_info" -> ModernPuffleShop.sendItemInfo(penguin, packet.getNumber("item_id", 0));
            case "buy" -> ModernPuffleShop.buyItem(penguin, packet.getNumber("item_id", 0));
            case "order" -> ModernPuffleManager.orderFood(penguin, packet.getNumber("item_id", 0));
            case "station" -> ModernPuffleManager.useStation(penguin, packet.getText("stat"));
            case "trick" -> ModernPuffleManager.doTrick(penguin, packet.getNumber("trick", 0));
            case "dig" -> PuffleDig.dig(penguin, packet.isTrue("command"));
            default -> Logger.log(LogType.WARN, "Unknown puffle action " + action);
        }
    }

    private void handlePuffleAction(Packet packet, PenguinData penguin, String action) {
        ModernPuffleData puffle = ModernPuffleOperations.getPuffle(penguin.getId(), packet.getNumber("puffle_id", 0));
        if(puffle == null) {
            return;
        }

        switch(action) {
            case "walk" -> ModernPuffleManager.setWalking(penguin, puffle, packet.isTrue("walking"));
            case "move" -> PuffleRoom.MODERN.movePuffle(penguin.getUsername(), puffle.id(), packet.getNumber("x", 0), packet.getNumber("y", 0));
            case "frame" -> ModernPuffleManager.showFrame(penguin, puffle, packet.getNumber("frame", 0));
            case "care" -> ModernPuffleManager.care(penguin, puffle, packet.getNumber("item_id", 0), "care");
            case "play" -> ModernPuffleManager.play(penguin, puffle);
            case "rest" -> ModernPuffleManager.rest(penguin, puffle);
            case "hat" -> ModernPuffleManager.setHat(penguin, puffle, packet.getNumber("hat", 0));
            case "swap" -> ModernPuffleManager.swapRoom(penguin, puffle, packet.isTrue("backyard"));
            case "return" -> ModernPuffleManager.returnPuffle(penguin, puffle);
        }
    }
}
