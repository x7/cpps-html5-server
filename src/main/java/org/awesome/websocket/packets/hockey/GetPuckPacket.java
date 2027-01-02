package org.awesome.websocket.packets.hockey;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.hockey.PuckGame;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_PUCK, old = true, inServer = true)
public class GetPuckPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getPlayerRoom(packet.username());
        PuckGame game = room == null ? null : room.getPuckGame(packet.world());
        if(game == null) {
            return;
        }

        packet.reply("get_puck", game.getPuck().toMap());
    }
}
