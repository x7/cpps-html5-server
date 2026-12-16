package org.awesome.websocket.packets.player;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PLAY_ANIMATION, old = true, inServer = true)
public class PlayAnimationPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        Map<String, Object> animation = Map.of(
            "animationKey", packet.getText("animationKey"),
            "body", packet.getText("body"),
            "overlay", packet.getText("overlay")
        );

        Player player = packet.server().getRoomManager().getPlayer(packet.username());
        if(player != null && !packet.getText("animationKey").startsWith("penguin_waddle_")) {
            player.setAnimation(animation);
        }

        Map<String, Object> message = new HashMap<>(animation);
        message.put("penguin", packet.playerInfo());
        Messenger.sendToServer(packet.server(), "play_animation", message);
        if(player != null) {
            world.getStampManager().onDance(world, packet.username());
        }
    }
}
