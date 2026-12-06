package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.*;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_ROOM)
public class JoinRoomPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        // Validate its a valid session + valid penguin online or whatever bs
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        String roomId = data.get("room_id").toString();
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");

        VerifyPacket.validateCredentials(data.get("token").toString());

        System.out.println("Received a join room packet to join room " + roomId);

        // Room
        Room room = RoomManager.getRoom(roomId);
        if(room == null) {
            RoomManager.addRoom(roomId);
            room = RoomManager.getRoom(roomId);
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(penguinData.get("username").toString());
        if(penguin == null) {
            return;
        }

        int[] spawn = room.getSpawn(toInt(data.get("x")), toInt(data.get("y")));
        Player player = new Player(penguinData.get("username").toString(), spawn[0], spawn[1], penguin.getColor(), penguin.isMember(), new HashMap<>(penguin.getItems()));

        if(!room.isAvailable()) {
            Map<String, Object> response = new HashMap<>();
            response.put("packet", "join_room");
            response.put("success", false);
            response.put("errorKey", ErrorKey.ROOM_NOT_AVAILABLE.getKey());
            messagingTemplate.convertAndSendToUser(penguinData.get("username").toString(),"/queue/join_room", response);
            return;
        }

        room.addPlayer(player);

        // send to every other client in the room but the person sending the join room packet
        Set<Player> players = room.getPlayersInRoom();
        if(players.size() > 1) {
            Map<String, Object> newUser = new HashMap<>();
            newUser.put("username", player.getUsername());
            newUser.put("x", player.getX());
            newUser.put("y", player.getY());
            newUser.put("color", player.getColor());
            newUser.put("member", player.isMember());
            newUser.put("items", player.getItems());
            messagingTemplate.convertAndSend("/client/add_player", Optional.of(newUser));
            System.out.println("Sent add player for " + penguinData.get("username"));
        }

        Map<String, Object> response = new HashMap<>();
        response.put("packet", "join_room");
        response.put("success", true);

        Map<String, Object> returnData = new HashMap<>();
        returnData.put("room", room.getRoomName());
        returnData.put("roomDisplayName", room.getDisplayName());
        returnData.put("x", spawn[0]);
        returnData.put("y", spawn[1]);
        returnData.put("penguin", data.get("penguin"));
        returnData.put("color", player.getColor());
        returnData.put("member", player.isMember());
        returnData.put("items", player.getItems());
        returnData.put("coins", penguin.getCoins());
        returnData.put("users", players.stream().filter(player1 -> !player1.getUsername().equals(penguinData.get("username"))));
        response.put("data", returnData);

        System.out.println("sent join room packet for " + penguinData.get("username"));
        messagingTemplate.convertAndSendToUser(penguinData.get("username").toString(),"/queue/join_room", response);
    }

    private Integer toInt(Object value) {
        if(!(value instanceof Number number)) {
            return null;
        }

        return number.intValue();
    }
}
