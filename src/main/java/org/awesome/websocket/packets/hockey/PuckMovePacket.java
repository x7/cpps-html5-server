package org.awesome.websocket.packets.hockey;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.hockey.KickRules;
import org.awesome.game.hockey.Puck;
import org.awesome.game.hockey.PuckGame;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PUCK_MOVE, old = true, inServer = true)
public class PuckMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Room room = packet.server().getRoomManager().getPlayerRoom(packet.username());
        PuckGame game = room == null ? null : room.getPuckGame(packet.world());
        if(game == null) {
            return;
        }

        if(KickRules.findProblem(packet, room, game) != null) {
            packet.reply("get_puck", game.getPuck().toMap());
            return;
        }

        Puck puck = new Puck(room.getRoomName(), packet.getNumber("x"), packet.getNumber("y"), packet.getNumber("speedX"), packet.getNumber("speedY"), System.currentTimeMillis());
        game.hit(puck);
        room.getPlayer(packet.username()).useUpWalk();

        Map<String, Object> message = new HashMap<>(puck.toMap());
        message.put("penguin", packet.playerInfo());
        Messenger.sendToRoom(packet.world(), room, "puck_move", message);
    }
}
