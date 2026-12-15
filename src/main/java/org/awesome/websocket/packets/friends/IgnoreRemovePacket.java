package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.IGNORE_REMOVE, old = true)
public class IgnoreRemovePacket extends IgnorePacket {
    @Override
    protected boolean isAdding() {
        return false;
    }
}
