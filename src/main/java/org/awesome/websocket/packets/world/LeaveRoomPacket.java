package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.tables.TableManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.PlayerLocation;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_ROOM, old = true, inServer = true)
public class LeaveRoomPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        leaveRoom(packet.server(), packet.server().getRoomManager().getRoom(packet.getText("room_id")), packet.username());
    }

    // they have to be able to come back, even if the room fills up
    public static void leaveForGame(Server server, Room room, String username) {
        leaveRoom(server, room, username);
        server.getRoomManager().keepSpot(username);
    }

    public static void leaveRoom(Server server, Room room, String username) {
        Player player = room == null ? null : room.getPlayer(username);
        if(player == null) {
            return;
        }

        GameWorld world = server.getWorld();
        server.getRoomManager().removePlayer(room, player);
        WaddleManager.leaveWaddle(world, username);
        TableManager.leaveTable(world, username);
        Messenger.sendToRoom(world, room, "leave_room", Map.of("penguin", Map.of("username", username), "room", room.getRoomName()));
        PlayerLocation.save(world, username);
    }
}
