package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.IglooOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.PinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.NinjaRooms;
import org.awesome.game.cardjitsu.SenseiVisits;
import org.awesome.game.dance.DanceManager;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.epf.FieldOps;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.mascots.MascotMeetings;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.quests.IntroQuests;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.IglooSpawns;
import org.awesome.game.world.PlayerLocation;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_ROOM, old = true, inServer = true)
public class JoinRoomPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        Server server = packet.server();
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            packet.replyError(ErrorKey.DEFAULT_ERROR);
            return;
        }

        String roomName = findRoomName(packet);
        Room room = roomName == null ? null : server.getRoomManager().getOrCreateRoom(roomName);
        ErrorKey error = checkRoom(world, room, penguin);
        if(error == null && !canJoinFullRoom(world, room, penguin)) {
            room = server.getRoomManager().findFreeRoom(room, packet.username());
            error = room == null ? ErrorKey.ROOM_FULL : null;
        }

        if(error != null) {
            packet.reply("join_room", Map.of("packet", "join_room", "success", false, "errorKey", error.getKey()));
            return;
        }

        leaveCurrentRoom(server, packet.username(), room);
        int[] spawn = findSpawn(packet, room);
        Player player = new Player(packet.username(), penguin.getDisplayName(), spawn[0], spawn[1], penguin.getColor(), penguin.isMember(), penguin.getMembershipBadge(), new HashMap<>(penguin.getItems()));
        if(world == GameWorld.MODERN) {
            player.setPuffle(ModernPuffleManager.getWalkingPuffle(penguin));
        }

        room = server.getRoomManager().addPlayer(room, player);
        MascotMeetings.onJoinRoom(world, room, packet.username());
        PlayerLocation.save(world, packet.username());
        if(!room.getVisiblePlayers(player).isEmpty()) {
            Messenger.sendToRoom(world, room, "add_player", createNewPlayer(room, player));
        }

        packet.reply("join_room", Map.of("packet", "join_room", "success", true, "data", createRoomData(packet, room, player, penguin)));
        if(world == GameWorld.MODERN) {
            FriendManager.notifyFriends(world, packet.username());
            IntroQuests.visitRoom(penguin, room.getRoomName());
        }

        world.getStampManager().onJoinRoom(world, packet.username());
    }

    private String findRoomName(Packet packet) {
        String roomName = packet.getText("room_id");
        if(!RoomManager.isPlayerRoom(roomName)) {
            return roomName;
        }

        PenguinData owner = PenguinOperations.getPenguinByUsername(packet.schema(), RoomManager.getRoomOwner(roomName));
        if(owner == null) {
            return null;
        }

        String prefix = RoomManager.isIgloo(roomName) ? RoomManager.IGLOO_PREFIX : RoomManager.BACKYARD_PREFIX;

        return prefix + owner.getUsername();
    }

    private boolean canJoinFullRoom(GameWorld world, Room room, PenguinData penguin) {
        String username = penguin.getUsername();
        boolean isOwner = RoomManager.isPlayerRoom(room.getRoomName()) && RoomManager.getRoomOwner(room.getRoomName()).equals(username);

        return isOwner || MascotManager.isMascot(world, username) || PenguinOperations.isModerator(world.getSchema(), username);
    }

    private ErrorKey checkRoom(GameWorld world, Room room, PenguinData penguin) {
        if(room == null || !room.isAvailable()) {
            return ErrorKey.ROOM_NOT_AVAILABLE;
        }

        if(room.isMemberOnly() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        String roomName = room.getRoomName();
        if(!NinjaRooms.canEnter(world, roomName, penguin)) {
            return ErrorKey.ROOM_NOT_AVAILABLE;
        }

        boolean ownRoom = !RoomManager.isPlayerRoom(roomName) || RoomManager.getRoomOwner(roomName).equals(penguin.getUsername());
        if(ownRoom) {
            return null;
        }

        if(RoomManager.isBackyard(roomName)) {
            return ErrorKey.ROOM_NOT_AVAILABLE;
        }

        return canVisitIgloo(world, RoomManager.getRoomOwner(roomName), penguin) ? null : ErrorKey.IGLOO_CLOSED;
    }

    private boolean canVisitIgloo(GameWorld world, String ownerName, PenguinData visitor) {
        String schema = world.getSchema();
        PenguinData owner = PenguinOperations.getPenguinByUsername(schema, ownerName);
        if(owner == null) {
            return false;
        }

        return !IglooOperations.isLocked(schema, owner.getId()) || FriendOperations.isFriend(schema, owner.getId(), visitor.getId());
    }

    private void leaveCurrentRoom(Server server, String username, Room newRoom) {
        WaddleManager.leaveGame(server.getWorld(), username);
        SenseiVisits.end(server.getWorld(), username);
        DanceManager.getFloor(server).leave(username);
        Room currentRoom = server.getRoomManager().getPlayerRoom(username);
        if(currentRoom != newRoom) {
            LeaveRoomPacket.leaveRoom(server, currentRoom, username);
        }
    }

    private int[] findSpawn(Packet packet, Room room) {
        GameWorld world = packet.world();
        int[] gameSpawn = MinigameManager.takeSpawn(world, packet.username(), room.getRoomName());
        if(gameSpawn != null) {
            return gameSpawn;
        }

        int[] spawn = room.getSpawn(packet.getNumber("x"), packet.getNumber("y"));
        if(!RoomManager.isIgloo(room.getRoomName()) || packet.data().get("x") != null) {
            return spawn;
        }

        Map<String, Object> igloo = IglooOperations.getIgloo(world.getSchema(), RoomManager.getRoomOwner(room.getRoomName()));

        return IglooSpawns.getSpawn(world, IglooOperations.getBuilding(igloo), spawn);
    }

    private Map<String, Object> createPlayerData(Room room, Player player) {
        Map<String, Object> playerData = new HashMap<>();
        playerData.put("room", room.getRoomName());
        playerData.put("x", player.getX());
        playerData.put("y", player.getY());
        playerData.put("color", player.getColor());
        playerData.put("member", player.isMember());
        playerData.put("membershipBadge", player.getMembershipBadge());
        playerData.put("items", player.getItems());
        playerData.put("puffle", player.getPuffle());

        return playerData;
    }

    private Map<String, Object> createNewPlayer(Room room, Player player) {
        Map<String, Object> newPlayer = createPlayerData(room, player);
        newPlayer.put("username", player.getUsername());
        newPlayer.put("displayName", player.getDisplayName());

        return newPlayer;
    }

    private Map<String, Object> createRoomData(Packet packet, Room room, Player player, PenguinData penguin) {
        Map<String, Object> roomData = createPlayerData(room, player);
        roomData.put("roomDisplayName", room.getDisplayName());
        roomData.put("penguin", createPenguinInfo(penguin));
        roomData.put("coins", penguin.getCoins());
        roomData.put("epfMedals", PenguinOperations.getEpfMedals(packet.schema(), penguin.getId()));
        roomData.put("epfCareerMedals", PenguinOperations.getEpfCareerMedals(packet.schema(), penguin.getId()));
        roomData.put("users", room.getVisiblePlayers(player));
        roomData.put("epfAgent", EpfAgents.isAgent(packet.schema(), penguin.getId()));
        roomData.put("elitePuffleWhistle", EpfAgents.hasElitePuffleWhistle(packet.schema(), penguin.getId()));

        roomData.put("pins", PinOperations.getRoomPins(packet.schema(), room.getRoomName()));

        if(packet.world() == GameWorld.OLD) {
            roomData.put("fieldOp", FieldOps.getFieldOp(packet.world(), penguin.getId()));
        }

        if(RoomManager.isPlayerRoom(room.getRoomName())) {
            addPlayerRoomData(packet.world(), room, roomData);
        }

        return roomData;
    }

    private Map<String, Object> createPenguinInfo(PenguinData penguin) {
        return Map.of(
            "id", penguin.getId(),
            "username", penguin.getUsername(),
            "displayName", penguin.getDisplayName(),
            "usernameVerified", penguin.isUsernameVerified()
        );
    }

    private void addPlayerRoomData(GameWorld world, Room room, Map<String, Object> roomData) {
        String roomName = room.getRoomName();
        String owner = RoomManager.getRoomOwner(roomName);
        if(RoomManager.isIgloo(roomName)) {
            Map<String, Object> igloo = IglooOperations.getIgloo(world.getSchema(), owner);
            room.addIglooWalls(IglooOperations.getBuilding(igloo));
            roomData.put("igloo", igloo);
        }

        boolean old = world == GameWorld.OLD;
        roomData.put("puffles", old ? PuffleManager.getIglooPuffles(owner) : ModernPuffleManager.getRoomPuffles(owner, RoomManager.isBackyard(roomName)));
    }
}
