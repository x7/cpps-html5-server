package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.JsonUtil;

import java.util.List;

public class HotelStations {
    private static final JsonNode stations = JsonUtil.readGameData("hotel_stations.json");
    // the rainbow puffle quest tasks, in order
    private static final List<String> TASK_STATS = List.of("play", "clean", "food", "rest");
    private static final int LEEWAY = 10;

    public static boolean isAtTask(String username, int task) {
        return task >= 0 && task < TASK_STATS.size() && isAtStation(username, TASK_STATS.get(task));
    }

    public static boolean isAtStation(String username, String stat) {
        Room room = GameWorld.MODERN.getServerManager().getPlayerRoom(username);
        Player player = room == null ? null : room.getPlayer(username);
        if(player == null) {
            return false;
        }

        for(JsonNode area : stations.path(room.getRoomName()).path(stat)) {
            if(isInArea(player, area)) {
                return true;
            }
        }

        return false;
    }

    private static boolean isInArea(Player player, JsonNode area) {
        return player.isStandingIn(
            area.get(0).asDouble() - LEEWAY, area.get(1).asDouble() - LEEWAY,
            area.get(2).asDouble() + LEEWAY, area.get(3).asDouble() + LEEWAY
        );
    }
}
