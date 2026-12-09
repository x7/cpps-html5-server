package org.awesome.websocket.packets.mail;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.MailOperations;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.READ_MAIL, old = true)
public class ReadMailPacket extends MailUpdatePacket {
    public ReadMailPacket() {
        super("mail_id", MailOperations::readMail);
    }
}
