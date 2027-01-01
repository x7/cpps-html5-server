package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.PenguinAnimations;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAY_ANIMATION, old = true, inServer = true)
public class PlayAnimationPacket implements PacketHandler {
    private static final RateLimit actionLimit = new RateLimit(16, Duration.ofSeconds(2));

    public static void forget(String user) {
        actionLimit.forget(user);
    }

    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        String key = packet.getText("animationKey");
        Map<String, Object> animation = PenguinAnimations.find(world, key);
        if(animation == null) {
            return;
        }

        Player player = packet.server().getRoomManager().getPlayer(packet.username());
        if(player != null && !PenguinAnimations.isWaddle(key)) {
            player.setAnimation(animation);
        }

        if(!PenguinAnimations.isAction(key) || actionLimit.tryUse(packet.player().getName())) {
            sendAnimation(packet, animation);
        }

        if(player != null) {
            world.getStampManager().onDance(world, packet.username());
        }
    }

    private void sendAnimation(Packet packet, Map<String, Object> animation) {
        Map<String, Object> message = new HashMap<>(animation);
        message.put("penguin", packet.playerInfo());
        packet.sendToRoom("play_animation", message);
    }
}
