package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MailOperations;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.DELETE_MAIL_FROM, old = true)
public class DeleteMailFromPacket extends MailUpdatePacket {
    public DeleteMailFromPacket() {
        super("sender_id", MailOperations::deleteMailFrom);
    }
}
