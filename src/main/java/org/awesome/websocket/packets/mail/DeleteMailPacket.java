package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MailOperations;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.DELETE_MAIL, old = true)
public class DeleteMailPacket extends MailUpdatePacket {
    public DeleteMailPacket() {
        super("mail_id", MailOperations::deleteMail);
    }
}
