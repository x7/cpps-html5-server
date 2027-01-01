package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.RedemptionAwards;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SEND_BOOK_ANSWER, old = true)
public class SendBookAnswerPacket implements PacketHandler {
    private static final int BOOK_COINS = 1500;
    private static final int BOOK_ITEM = 15007;

    @Override
    public void handle(Packet packet) {
        Integer bookId = packet.getNumber("book_id");
        Integer questionId = packet.getNumber("question_id");
        if(bookId == null || questionId == null || !(packet.data().get("answer") instanceof String answer)) {
            return;
        }

        ErrorKey error = checkAnswer(packet, bookId, questionId, answer);
        if(error != null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, error);
            return;
        }

        List<Integer> bookItems = List.of(BOOK_ITEM);
        boolean available = ItemWhitelist.canEarn(packet.schema(), ItemWhitelist.ITEMS, BOOK_ITEM);
        boolean missing = RedemptionOperations.countMissingItems(packet.schema(), packet.userId(), bookItems) > 0;
        RedemptionAwards awards = new RedemptionAwards(available && missing ? bookItems : List.of(), List.of(), List.of(), BOOK_COINS);
        if(!RedemptionOperations.redeemBook(packet.schema(), packet.userId(), bookId, awards)) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED);
            return;
        }

        RedemptionHelper.BOOK_ATTEMPTS.clear(RedemptionHelper.getUser(packet));
        RedemptionHelper.sendAwards(packet, awards);
    }

    private ErrorKey checkAnswer(Packet packet, int bookId, int questionId, String answer) {
        String user = RedemptionHelper.getUser(packet);
        if(RedemptionOperations.hasRedeemedBook(packet.schema(), bookId, packet.userId())) {
            return ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED;
        }

        if(RedemptionHelper.BOOK_ATTEMPTS.isLocked(user)) {
            return ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS;
        }

        String correctAnswer = RedemptionOperations.getAnswer(packet.schema(), bookId, questionId);
        if(correctAnswer == null) {
            return ErrorKey.REDEMPTION_BOOK_ID_NOT_EXIST;
        }

        if(correctAnswer.equalsIgnoreCase(answer.trim())) {
            return null;
        }

        return RedemptionHelper.BOOK_ATTEMPTS.addFailure(user) ? ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_WRONG_BOOK_ANSWER;
    }
}
