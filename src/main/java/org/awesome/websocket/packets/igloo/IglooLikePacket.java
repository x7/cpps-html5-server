package org.awesome.websocket.packets.igloo;

import org.awesome.database.operations.IglooLayoutOperations;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;

public abstract class IglooLikePacket implements PacketHandler {
    protected abstract void handle(Packet packet, Room igloo, int layoutId);

    @Override
    public void handle(Packet packet) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        if(room == null || !RoomManager.isIgloo(room.getRoomName())) {
            return;
        }

        String owner = RoomManager.getRoomOwner(room.getRoomName());
        handle(packet, room, (int) IglooLayoutOperations.getActiveLayout(packet.schema(), owner).get("id"));
    }
}
