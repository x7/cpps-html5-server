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
        if(packet.isTrue("done")) {
            FieldOps.complete(packet.world(), packet.username(), packet.userId());
            FieldOps.sendFieldOp(packet);
            return;
        }

        FieldOps.accept(packet.world(), packet.username(), packet.userId());
        FieldOps.sendFieldOp(packet);
    }
}
