package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.IglooOperations;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.game.world.Server;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;

import java.util.Map;

public abstract class IglooUpdatePacket implements PacketHandler {
    protected abstract boolean update(Packet packet);

    @Override
    public void handle(Packet packet) {
        if(!update(packet)) {
            packet.replyError(ErrorKey.IGLOO_NOT_SAVED);
        }

        sendIgloo(packet);
    }

    public static void sendIgloo(Packet packet) {
        GameWorld world = packet.world();
        String owner = packet.username();
        Server server = packet.server();
        Room room = server == null ? null : server.getRoomManager().getRoom(RoomManager.IGLOO_PREFIX + owner);
        if(room == null) {
            return;
        }

        Map<String, Object> igloo = IglooOperations.getIgloo(world.getSchema(), owner);
        room.addIglooWalls(IglooOperations.getBuilding(igloo));
        Map<String, Object> message = Map.of("owner", owner, "igloo", igloo);
        for(Player player : room.getPlayers()) {
            Messenger.sendToPlayer(world, player.getUsername(), "igloo_update", message);
        }

        world.getStampManager().onIgloo(world, owner);
    }
}
