package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.epf.FieldOps;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SET_FIELD_OP_STATUS, old = true, modern = false, inServer = true)
public class SetFieldOpStatusPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        switch(packet.getText("action")) {
            case "accept" -> FieldOps.accept(packet.world(), packet.username(), packet.userId());
            case "finish" -> FieldOps.finish(packet.world(), packet.username(), packet.userId());
            default -> FieldOps.start(packet.world(), packet.username());
        }

        FieldOps.sendFieldOp(packet);
    }
}
