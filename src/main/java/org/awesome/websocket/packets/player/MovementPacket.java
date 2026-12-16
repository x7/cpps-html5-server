package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.MOVEMENT, old = true, inServer = true)
public class MovementPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getRoom(packet.getText("currentRoom"));
        Player player = room == null ? null : room.getPlayer(packet.username());
        if(player == null) {
            return;
        }

        player.setX(Double.parseDouble(packet.data().get("x").toString()));
        player.setY(Double.parseDouble(packet.data().get("y").toString()));
        player.setPose(packet.data().get("pose").toString());
        player.setAnimation(null);

        Messenger.sendToServer(packet.server(), "player_movement", Map.of(
            "x", player.getX(),
            "y", player.getY(),
            "pose", player.getPose(),
            "penguin", packet.playerInfo()
        ));
    }
}
