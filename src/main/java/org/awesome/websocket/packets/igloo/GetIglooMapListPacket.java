package org.awesome.websocket.packets.igloo;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.FriendOperations;
import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.FriendEntry;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.game.world.Server;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_IGLOO_LIST, inServer = true)
public class GetIglooMapListPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        List<FriendEntry> friends = FriendOperations.getFriends(packet.schema(), packet.userId());
        packet.reply("igloo_list", Map.of(
            "igloos", getOpenIgloos(packet.server(), friends),
            "friends", getFriendIgloos(packet.server(), packet.username(), friends),
            "likes", IglooLayoutOperations.getTotalLikes(packet.schema(), packet.userId()),
            "population", getPopulation(packet.server(), packet.username())
        ));
    }

    private List<Map<String, Object>> getOpenIgloos(Server server, List<FriendEntry> friends) {
        Set<String> friendNames = friends.stream().map(FriendEntry::username).collect(Collectors.toSet());
        List<Map<String, Object>> igloos = IglooLayoutOperations.getOpenIgloos(server.getWorld().getSchema());
        for(Map<String, Object> igloo : igloos) {
            String owner = igloo.get("username").toString();
            igloo.put("population", getPopulation(server, owner));
            igloo.put("friend", friendNames.contains(owner));
        }

        return igloos;
    }

    private List<Map<String, Object>> getFriendIgloos(Server server, String username, List<FriendEntry> friends) {
        String schema = server.getWorld().getSchema();
        Map<String, OnlinePlayer> onlinePlayers = OnlineOperations.getPlayers(schema);
        List<Map<String, Object>> igloos = new ArrayList<>();
        for(FriendEntry friend : friends) {
            if(MascotManager.isMascot(server.getWorld(), friend.username())) {
                continue;
            }

            if(FriendManager.findOnSameServer(onlinePlayers, username, friend.username()) != null) {
                igloos.add(createFriendIgloo(server, schema, friend));
            }
        }

        return igloos;
    }

    private Map<String, Object> createFriendIgloo(Server server, String schema, FriendEntry friend) {
        return Map.of(
            "username", friend.username(),
            "displayName", PenguinOperations.getPenguinByUsername(schema, friend.username()).getDisplayName(),
            "likes", IglooLayoutOperations.getTotalLikes(schema, friend.id()),
            "population", getPopulation(server, friend.username()),
            "friend", true,
            "best", friend.best()
        );
    }

    private int getPopulation(Server server, String owner) {
        Room room = server.getRoomManager().getRoom(RoomManager.IGLOO_PREFIX + owner);

        return room == null ? 0 : room.getPlayers().size();
    }
}
