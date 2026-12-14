package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.database.operations.IglooOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.IglooSpawns;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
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
            sendJoinError(messagingTemplate, user, ErrorKey.ROOM_NOT_AVAILABLE);
            return;
        }

        if(world == GameWorld.MODERN && RoomManager.isIgloo(roomId) && !canVisitIgloo(world, RoomManager.getRoomOwner(roomId), penguin)) {
            sendJoinError(messagingTemplate, user, ErrorKey.IGLOO_CLOSED);
            return;
        }

        if(RoomManager.isBackyard(roomId) && !RoomManager.getRoomOwner(roomId).equals(penguin.getUsername())) {
            sendJoinError(messagingTemplate, user, ErrorKey.ROOM_NOT_AVAILABLE);
            return;
        }

        String username = penguinData.get("username").toString();
        WaddleManager.leaveGame(world, username, messagingTemplate);

        Room previous = world.getRoomManager().getRoomByPlayerUsername(username);
        if(previous != null && previous != room) {
            LeaveRoomPacket.leaveRoom(world, previous, username, messagingTemplate);
        }

        int[] spawn = room.getSpawn(toInt(data.get("x")), toInt(data.get("y")));
        if(world == GameWorld.OLD && RoomManager.isIgloo(roomId) && data.get("x") == null) {
            Object type = IglooOperations.getIgloo(world.getSchema(), RoomManager.getRoomOwner(roomId)).get(IglooOperations.TYPE);
            spawn = IglooSpawns.get(((Number) type).intValue(), spawn);
        }

        int[] gameSpawn = MinigameManager.takeSpawn(world, username, roomId);
        if(gameSpawn != null) {
            spawn = gameSpawn;
        }

        Player player = new Player(username, penguin.getDisplayName(), spawn[0], spawn[1], penguin.getColor(), penguin.isMember(), penguin.getMembershipBadge(), new HashMap<>(penguin.getItems()));
        if(world == GameWorld.MODERN) {
            player.setPuffle(ModernPuffleManager.getWalkingPuffle(penguin));
        }

        room = world.getRoomManager().addPlayer(room, player);

        // send to every other client in the room but the person sending the join room packet
        Set<Player> players = room.getPlayersInRoom();
        if(players.size() > 1) {
            Map<String, Object> newUser = new HashMap<>();
            newUser.put("room", roomId);
            newUser.put("username", player.getUsername());
            newUser.put("displayName", player.getDisplayName());
            newUser.put("x", player.getX());
            newUser.put("y", player.getY());
            newUser.put("color", player.getColor());
            newUser.put("member", player.isMember());
            newUser.put("membershipBadge", player.getMembershipBadge());
            newUser.put("items", player.getItems());
            newUser.put("puffle", player.getPuffle());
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
        returnData.put("membershipBadge", player.getMembershipBadge());
        returnData.put("items", player.getItems());
        returnData.put("puffle", player.getPuffle());
        returnData.put("coins", penguin.getCoins());
        returnData.put("users", players.stream().filter(other -> !other.getUsername().equals(username)).toList());
        if(RoomManager.isIgloo(roomId)) {
            returnData.put("igloo", IglooOperations.getIgloo(world.getSchema(), RoomManager.getRoomOwner(roomId)));
        }

        if(world == GameWorld.OLD && RoomManager.isIgloo(roomId)) {
            returnData.put("puffles", PuffleManager.getIglooPuffles(world, RoomManager.getRoomOwner(roomId)));
        }

        if(world == GameWorld.MODERN && (RoomManager.isIgloo(roomId) || RoomManager.isBackyard(roomId))) {
            returnData.put("puffles", ModernPuffleManager.getRoomPuffles(RoomManager.getRoomOwner(roomId), RoomManager.isBackyard(roomId)));
        }

        response.put("data", returnData);

        System.out.println("sent join room packet for " + penguinData.get("username"));
        messagingTemplate.convertAndSendToUser(user, "/queue/join_room", response);
        FriendManager.notifyRoomChange(world, username, messagingTemplate);
        world.getStampManager().onJoinRoom(world, username, room, messagingTemplate);
    }

    private void sendJoinError(SimpMessagingTemplate messagingTemplate, String user, ErrorKey errorKey) {
        Map<String, Object> response = new HashMap<>();
        response.put("packet", "join_room");
        response.put("success", false);
        response.put("errorKey", errorKey.getKey());
        messagingTemplate.convertAndSendToUser(user, "/queue/join_room", response);
    }

    private boolean canVisitIgloo(GameWorld world, String owner, PenguinData visitor) {
        if(owner.equals(visitor.getUsername())) {
            return true;
        }

        boolean locked = (boolean) IglooLayoutOperations.getActiveLayout(world.getSchema(), owner).get("locked");
        if(!locked) {
            return true;
        }

        PenguinData ownerPenguin = PenguinOperations.getPenguinByUsername(world.getSchema(), owner);

        return ownerPenguin != null && FriendOperations.isFriend(world.getSchema(), ownerPenguin.getId(), visitor.getId());
    }

    private String getRoomId(GameWorld world, String roomId) {
        String prefix = RoomManager.getRoomPrefix(roomId);
        if(prefix == null) {
            return roomId;
        }

        PenguinData owner = PenguinOperations.getPenguinByUsername(world.getSchema(), RoomManager.getRoomOwner(roomId));
        if(owner == null) {
            return null;
        }

        return prefix + owner.getUsername();
    }

    private Integer toInt(Object value) {
        if(!(value instanceof Number number)) {
            return null;
        }

        return number.intValue();
    }
}
