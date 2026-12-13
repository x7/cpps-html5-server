package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.tables.TableManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.Room;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_ROOM, old = true)
public class LeaveRoomPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");

        GameWorld world = GameWorld.fromPacket(packet);
        Room room = world.getRoomManager().getRoom(data.get("room_id").toString());
        leaveRoom(world, room, penguinData.get("username").toString(), messagingTemplate);
    }

    public static void leaveRoom(GameWorld world, Room room, String username, SimpMessagingTemplate messagingTemplate) {
        Player player = room == null ? null : room.getPlayerByUsername(username);
        if(player == null) {
            return;
        }

        world.getRoomManager().removePlayer(room, player);
        WaddleManager.leaveWaddle(world, username, messagingTemplate);
        TableManager.leaveTable(world, username, messagingTemplate);

        Map<String, Object> penguin = new HashMap<>();
        penguin.put("username", username);

        Map<String, Object> response = new HashMap<>();
        response.put("penguin", penguin);
        response.put("room", room.getRoomName());
        messagingTemplate.convertAndSend(world.getTopic("leave_room"), Optional.of(response));
    }
}
