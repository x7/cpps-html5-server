package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.BookQuestion;
import org.awesome.game.errors.ErrorKey;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_BOOK_QUESTION, old = true)
public class GetBookQuestionPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        Integer bookId = packet.getNumber("book_id");
        if(bookId == null) {
            return;
        }

        if(RedemptionOperations.hasRedeemedBook(packet.schema(), bookId, packet.userId())) {
            RedemptionHelper.sendError(packet, RedemptionHelper.BOOK_QUESTION, ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED);
            return;
        }

        if(RedemptionHelper.BOOK_ATTEMPTS.isLocked(RedemptionHelper.getUser(packet))) {
            RedemptionHelper.sendError(packet, RedemptionHelper.BOOK_QUESTION, ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS);
            return;
        }

        BookQuestion question = RedemptionOperations.getRandomQuestion(packet.schema(), bookId);
        if(question == null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.BOOK_QUESTION, ErrorKey.REDEMPTION_BOOK_ID_NOT_EXIST);
            return;
        }

        packet.reply(RedemptionHelper.BOOK_QUESTION, Map.of("success", true, "question", question));
    }
}
