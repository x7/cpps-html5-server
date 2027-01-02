package org.awesome.game.world;

import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardMatchmaking;
import org.awesome.game.cardjitsu.SenseiVisits;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.game.cardjitsu.snow.SnowManager;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.game.dance.DanceManager;
import org.awesome.game.epf.FieldOps;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.game.missions.PsaMissions;
import org.awesome.game.quests.GoldPuffleQuest;
import org.awesome.game.spydrills.SpyDrills;
import org.awesome.game.tables.TableManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.websocket.Messenger;

import java.util.Map;

public class ServerExit {
    public static void leaveServer(GameWorld world, String username) {
        Server server = world.getServerManager().getPlayerServer(username);
        if(server == null) {
            return;
        }

        RoomManager roomManager = server.getRoomManager();
        Room room = roomManager.getPlayerRoom(username);
        if(room != null) {
            roomManager.removePlayer(room, room.getPlayer(username));
        }

        roomManager.setIglooOpen(username, false);
        roomManager.forgetSpot(username);
        WaddleManager.leaveWaddle(world, username);
        WaddleManager.leaveGame(world, username);
        TableManager.leaveTable(world, username);
        CardJitsuManager.leave(world, username);
        FireManager.leave(world, username);
        WaterManager.leave(world, username);
        SnowManager.leave(world, username);
        MinigameManager.forget(world, username);
        DanceManager.getFloor(server).leave(username);
        SpyDrills.forget(world, username);
        PsaMissions.forget(world, username);
        FieldOps.forget(world, username);
        CardMatchmaking.leave(server, username);
        SenseiVisits.end(world, username);

        world.getServerManager().removePlayer(username);
        if(world == GameWorld.MODERN) {
            GoldPuffleQuest.stopGoldenState(username);
        }

        Messenger.sendToRoom(world, room, "disconnect", Map.of("username", username));
    }
}
