package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.ReportOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.REPORT_PLAYER, old = true, inServer = true)
public class ReportPlayerPacket implements PacketHandler {
    private static final int LAST_REASON = 7;

    @Override
    public void handle(Packet packet) {
        int reason = packet.getNumber("reason", -1);
        if(reason < 0 || reason > LAST_REASON) {
            return;
        }

        FriendPacket friend = FriendPacket.fromPacket(packet);
        if(friend == null || friend.isSelf()) {
            return;
        }

        ReportOperations.addReport(packet.schema(), packet.username(), friend.targetId(), reason, packet.server().getDisplayName(), packet.roomName());
    }
}
