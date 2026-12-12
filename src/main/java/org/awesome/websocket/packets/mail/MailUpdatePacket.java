package org.awesome.websocket.packets.mail;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.VerifyPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

public abstract class MailUpdatePacket implements PacketHandler {
    protected interface MailUpdate {
        void apply(String schema, int userId, int id);
    }

    private final String key;
    private final MailUpdate update;

    protected MailUpdatePacket(String key, MailUpdate update) {
        this.key = key;
        this.update = update;
    }

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PlayerPrincipal player = VerifyPacket.getPlayer(data);
        if(player == null || !(data.get(key) instanceof Number id)) {
            return;
        }

        GameWorld world = GameWorld.fromPacket(packet);
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), player.username());
        if(penguin == null) {
            return;
        }

        update.apply(world.getSchema(), penguin.getId(), id.intValue());
    }
}
