package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.cardjitsu.fire.FireManager;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.FIRE_MOVE, old = true)
public class FireMovePacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        String choice = packet.getText("choice");
        if(choice.equals("element")) {
            FireManager.chooseElement(packet.world(), packet.username(), packet.getText("value"));
            return;
        }

        FireManager.choose(packet.world(), packet.username(), choice, packet.getNumber("value", -1));
    }
}
