package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LOCK_IGLOO_LAYOUT)
public class LockIglooLayoutPacket extends IglooLayoutPacket {
    @Override
    protected boolean update(Packet packet) {
        if(!(packet.data().get("locked") instanceof Boolean locked) || (!locked && !packet.isMember())) {
            return false;
        }

        return IglooLayoutOperations.setLocked(packet.schema(), packet.userId(), packet.getNumber("layout_id", 0), locked);
    }
}
