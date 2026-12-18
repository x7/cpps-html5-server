package org.awesome.game.cardjitsu;

import org.awesome.dto.Player;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.game.cardjitsu.water.WaterManager;
import org.awesome.game.waddles.WaddleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class CardMatchmaking {
    private static final Map<Server, List<MatchQueue>> queues = new HashMap<>();
    private static final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();

    public static synchronized void join(Server server, String username) {
        MatchQueue queue = findQueue(server, username);
        if(queue != null) {
            queue.join(queue.getPlayer(username));
        }
    }

    public static synchronized void joinSensei(Server server, String username) {
        MatchQueue queue = findQueue(server, username);
        if(queue == null) {
            return;
        }

        Player player = queue.getPlayer(username);
        queue.leave(username);
        queue.send(username, Map.of("type", "start"));
        WaddleManager.startSenseiMatch(server, queue.game(), player);
    }

    public static synchronized void leave(Server server, String username) {
        getQueues(server).forEach(queue -> queue.leave(username));
    }

    static void startCountdown(MatchQueue queue, CardMatch match) {
        match.setCountdown(timer.scheduleAtFixedRate(() -> countDown(queue, match), 0, 1, TimeUnit.SECONDS));
    }

    private static synchronized void countDown(MatchQueue queue, CardMatch match) {
        queue.countDown(match);
    }

    private static List<MatchQueue> getQueues(Server server) {
        return queues.computeIfAbsent(server, newServer -> List.of(
            new MatchQueue(server, WaddleManager.CARD, 2),
            new MatchQueue(server, WaddleManager.FIRE, 4),
            new MatchQueue(server, WaddleManager.WATER, 4)
        ));
    }

    private static MatchQueue findQueue(Server server, String username) {
        GameWorld world = server.getWorld();
        if(CardJitsuManager.isPlaying(world, username) || FireManager.isPlaying(world, username) || WaterManager.isPlaying(world, username)) {
            return null;
        }

        return getQueues(server).stream().filter(queue -> queue.getPlayer(username) != null).findFirst().orElse(null);
    }
}
