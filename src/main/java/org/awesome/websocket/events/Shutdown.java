package org.awesome.websocket.events;

import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.Messenger;
import org.springframework.context.event.ContextClosedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class Shutdown {
    private static final int MESSAGE_DELAY_MS = 500;

    @EventListener(ContextClosedEvent.class)
    public void onShutdown() throws InterruptedException {
        Logger.log(LogType.INFO, "Server is stopping, " + Connect.getUsers().size() + " players online");
        if(Connect.getUsers().isEmpty()) {
            return;
        }

        for(String user : Connect.getUsers()) {
            Messenger.sendToPlayer(GameWorld.fromUser(user), GameWorld.getUsername(user), "server_shutdown", Map.of());
        }

        Thread.sleep(MESSAGE_DELAY_MS);
    }
}
