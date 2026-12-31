package org.awesome.websocket.packets.minigames;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.PenguinData;
import org.awesome.game.dance.DanceFloor;
import org.awesome.game.dance.DanceKeys;
import org.awesome.game.dance.DanceManager;
import org.awesome.game.minigames.MinigameManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.DANCE_CONTEST, old = true, inServer = true)
public class DanceContestPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        DanceFloor floor = DanceManager.getFloor(packet.server());
        switch(packet.getText("action")) {
            case "join" -> join(packet, floor);
            case "leave" -> floor.leave(packet.username());
            case "keys" -> playKeys(packet, floor);
        }
    }

    private void playKeys(Packet packet, DanceFloor floor) {
        DanceKeys keys = DanceKeys.read(packet);
        if(keys != null) {
            floor.playKeys(packet.username(), keys);
        }
    }

    private void join(Packet packet, DanceFloor floor) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null || !penguin.isMember() || MinigameManager.getGameId(packet.world(), packet.username()) != DanceManager.GAME_ID) {
            return;
        }

        floor.join(packet.username(), penguin.getDisplayName());
    }
}
