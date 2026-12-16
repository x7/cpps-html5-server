package org.awesome.websocket.packets.mail;

import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;

public abstract class MailUpdatePacket implements PacketHandler {
    protected interface MailUpdate {
        void apply(String schema, int userId, int id);
    }

    private final String idKey;
    private final MailUpdate update;

    protected MailUpdatePacket(String idKey, MailUpdate update) {
        this.idKey = idKey;
        this.update = update;
    }

    @Override
    public void handle(Packet packet) {
        Integer id = packet.getNumber(idKey);
        if(id != null) {
            update.apply(packet.schema(), packet.userId(), id);
        }
    }
}
