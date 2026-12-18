package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.dto.PenguinData;
import org.awesome.websocket.packets.Packet;

import java.util.Map;

public abstract class IglooLayoutPacket extends IglooUpdatePacket {
    @Override
    public void handle(Packet packet) {
        super.handle(packet);
        sendLayouts(packet);
    }

    protected static boolean isMember(Packet packet) {
        PenguinData penguin = packet.findPenguin();

        return penguin != null && penguin.isMember();
    }

    static void sendLayouts(Packet packet) {
        packet.reply("igloo_layouts", Map.of("layouts", IglooLayoutOperations.getLayouts(packet.schema(), packet.userId())));
    }
}
