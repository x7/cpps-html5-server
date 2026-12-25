package org.awesome.game.world;

import org.awesome.database.operations.OnlineOperations;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.SenseiVisits;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.waddles.WaddleManager;

public class PlayerLocation {
    public static void save(GameWorld world, String username) {
        Room room = world.getServerManager().getPlayerRoom(username);
        if(room == null) {
            OnlineOperations.setLocation(world.getSchema(), username, getGame(world, username), "");
            return;
        }

        OnlineOperations.setLocation(world.getSchema(), username, room.getRoomName(), room.getDisplayName());
    }

    private static String getGame(GameWorld world, String username) {
        if(CardJitsuManager.isPlaying(world, username)) {
            return "card";
        }

        if(FireManager.isPlaying(world, username)) {
            return "fire";
        }

        if(WaterManager.isPlaying(world, username)) {
            return "water";
        }

        if(SnowManager.isPlaying(world, username)) {
            return "snow";
        }

        if(WaddleManager.isSledding(world, username)) {
            return "sled";
        }

        String senseiGame = SenseiVisits.getGame(world, username);
        if(senseiGame != null) {
            return senseiGame;
        }

        int gameId = MinigameManager.getGameId(world, username);

        return gameId == 0 ? "" : String.valueOf(gameId);
    }
}
