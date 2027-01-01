package org.awesome.websocket.events;

import org.awesome.game.friends.FriendManager;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.player.PlayAnimationPacket;
import org.awesome.websocket.packets.player.ThrowSnowballPacket;
import org.awesome.websocket.packets.world.PlayerChatPacket;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
public class Disconnect {
    @EventListener
    public void onWebsocketDisconnect(SessionDisconnectEvent event) {
        String user = Connect.getUserBySession(event.getSessionId());
        if(user == null) {
            Logger.log(LogType.WEBSOCKET, "No connection found to remove");
            return;
        }

        Connect.deleteSession(user);
        PlayerChatPacket.forget(user);
        PlayAnimationPacket.forget(user);
        ThrowSnowballPacket.forget(user);
        Logger.log(LogType.WEBSOCKET, user + " has disconnected from the server");

        GameWorld world = GameWorld.fromUser(user);
        String username = GameWorld.getUsername(user);
        if(world == GameWorld.OLD) {
            PuffleManager.onDisconnect(username);
        }

        FriendManager.clearRequests(world, username);
        world.getStampManager().forget(username);
        FriendManager.notifyOffline(world, username);
    }
}
