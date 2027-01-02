package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.game.cardjitsu.snow.SnowProgress;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.Server;
import org.awesome.websocket.packets.world.LeaveRoomPacket;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class SenseiVisits {
    private static final Map<String, String> GAMES_BY_ROOM = Map.of(
        WaddleManager.DOJO_ROOM, WaddleManager.CARD,
        WaddleManager.FIRE_DOJO_ROOM, WaddleManager.FIRE,
        WaddleManager.WATER_DOJO_ROOM, WaddleManager.WATER,
        SnowManager.SNOW_DOJO_ROOM, SnowProgress.SUIT
    );

    private static final Map<String, Visit> visits = new ConcurrentHashMap<>();

    private record Visit(String game, Player player) {}

    public static void start(Server server, String username) {
        Room room = server.getRoomManager().getPlayerRoom(username);
        String game = room == null ? null : GAMES_BY_ROOM.get(room.getRoomName());
        if(game == null) {
            return;
        }

        visits.put(server.getWorld().getUser(username), new Visit(game, room.getPlayer(username)));
        LeaveRoomPacket.leaveForGame(server, room, username);
    }

    public static void end(GameWorld world, String username) {
        visits.remove(world.getUser(username));
    }

    public static String getGame(GameWorld world, String username) {
        Visit visit = visits.get(world.getUser(username));

        return visit == null ? null : visit.game();
    }

    public static Player getPlayer(GameWorld world, String username) {
        Visit visit = visits.get(world.getUser(username));

        return visit == null ? null : visit.player();
    }
}
