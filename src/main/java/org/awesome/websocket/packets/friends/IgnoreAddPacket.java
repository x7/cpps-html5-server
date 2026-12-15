package org.awesome.websocket.packets.friends;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.IGNORE_ADD, old = true)
public class IgnoreAddPacket extends IgnorePacket {
    @Override
    protected boolean isAdding() {
        return true;
    }
}
