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
        String action = packet.getText("action");
        if(action.equals("start")) {
            FieldOps.start(packet);
            return;
        }

        if(action.equals("accept")) {
            FieldOps.accept(packet.world(), packet.username(), packet.userId());
        }

        if(action.equals("finish")) {
            FieldOps.finish(packet);
        }

        FieldOps.sendFieldOp(packet);
    }
}
