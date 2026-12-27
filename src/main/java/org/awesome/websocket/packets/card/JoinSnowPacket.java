package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.snow.SnowElement;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_SNOW, inServer = true)
public class JoinSnowPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        SnowManager.join(packet.server(), packet.username(), SnowElement.find(packet.getText("element")), packet.isTrue("tusk"));
    }
}
