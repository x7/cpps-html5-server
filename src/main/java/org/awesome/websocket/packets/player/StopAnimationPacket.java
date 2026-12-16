package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.STOP_ANIMATION, old = true, inServer = true)
public class StopAnimationPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Player player = packet.server().getRoomManager().getPlayer(packet.username());
        if(player != null) {
            player.setAnimation(null);
        }

        Messenger.sendToServer(packet.server(), "stop_animation", Map.of("penguin", packet.playerInfo()));
    }
}
