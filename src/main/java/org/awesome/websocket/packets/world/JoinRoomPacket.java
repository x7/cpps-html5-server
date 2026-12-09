package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.*;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_ROOM, old = true)
public class JoinRoomPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        // Validate its a valid session + valid penguin online or whatever bs
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        Map<String, Object> penguinData = (Map<String, Object>) data.get("penguin");
        GameWorld world = GameWorld.fromPacket(packet);
        String roomId = getRoomId(world, data.get("room_id").toString());
        String user = world.getUser(penguinData.get("username").toString());

        VerifyPacket.validateCredentials(data.get("token").toString());

        System.out.println("Received a join room packet to join room " + roomId);

        // Room
        Room room = roomId == null ? null : world.getRoomManager().getRoom(roomId);
        if(roomId != null && room == null) {
            world.getRoomManager().addRoom(roomId);
            room = world.getRoomManager().getRoom(roomId);
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), penguinData.get("username").toString());
        if(penguin == null) {
            return;
        }

        if(room == null || !room.isAvailable()) {
            Map<String, Object> response = new HashMap<>();
            response.put("packet", "join_room");
            response.put("success", false);
            response.put("errorKey", ErrorKey.ROOM_NOT_AVAILABLE.getKey());
            messagingTemplate.convertAndSendToUser(user, "/queue/join_room", response);
            return;
        }

        String username = penguinData.get("username").toString();
        Room previous = world.getRoomManager().getRoomByPlayerUsername(username);
        if(previous != null && previous != room) {
            LeaveRoomPacket.leaveRoom(world, previous, username, messagingTemplate);
        }

        int[] spawn = room.getSpawn(toInt(data.get("x")), toInt(data.get("y")));
        Player player = new Player(username, spawn[0], spawn[1], penguin.getColor(), penguin.isMember(), new HashMap<>(penguin.getItems()));
        room = world.getRoomManager().addPlayer(room, player);

        // send to every other client in the room but the person sending the join room packet
        Set<Player> players = room.getPlayersInRoom();
        if(players.size() > 1) {
            Map<String, Object> newUser = new HashMap<>();
            newUser.put("room", roomId);
            newUser.put("username", player.getUsername());
            newUser.put("x", player.getX());
            newUser.put("y", player.getY());
            newUser.put("color", player.getColor());
            newUser.put("member", player.isMember());
            newUser.put("items", player.getItems());
            messagingTemplate.convertAndSend(world.getTopic("add_player"), Optional.of(newUser));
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
        returnData.put("users", players.stream().filter(other -> !other.getUsername().equals(username)).toList());
        response.put("data", returnData);

        System.out.println("sent join room packet for " + penguinData.get("username"));
        messagingTemplate.convertAndSendToUser(user, "/queue/join_room", response);
        FriendManager.notifyRoomChange(world, username, messagingTemplate);
        world.getStampManager().onJoinRoom(world, username, room, messagingTemplate);
    }

    private String getRoomId(GameWorld world, String roomId) {
        if(!RoomManager.isIgloo(roomId)) {
            return roomId;
        }

        PenguinData owner = PenguinOperations.getPenguinByUsername(world.getSchema(), RoomManager.getIglooOwner(roomId));
        if(owner == null) {
            return null;
        }

        return RoomManager.IGLOO_PREFIX + owner.getUsername();
    }

    private Integer toInt(Object value) {
        if(!(value instanceof Number number)) {
            return null;
        }

        return number.intValue();
    }
}
