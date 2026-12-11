package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.List;
import java.util.Map;

import static org.awesome.websocket.packets.redemption.RedemptionHelper.BOOK_ATTEMPTS;
import static org.awesome.websocket.packets.redemption.RedemptionHelper.REDEMPTION_QUEUE;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.SEND_BOOK_ANSWER, old = true)
public class SendBookAnswerPacket implements PacketHandler {
    private static final int BOOK_COINS = 1500;
    private static final int BOOK_ITEM = 15007;

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PenguinData penguin = RedemptionHelper.getPenguin(packet, data);
        if(penguin == null || !(data.get("book_id") instanceof Number bookId) || !(data.get("question_id") instanceof Number questionId) || !(data.get("answer") instanceof String answer)) {
            return;
        }

        String schema = RedemptionHelper.getSchema(packet);
        String user = RedemptionHelper.getUser(packet, data);
        ErrorKey error = checkBook(schema, user, penguin.getId(), bookId.intValue(), questionId.intValue(), answer);
        if(error != null) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, error);
            return;
        }

        List<Integer> awards = RedemptionOperations.countMissingItems(schema, penguin.getId(), List.of(BOOK_ITEM)) > 0 ? List.of(BOOK_ITEM) : List.of();
        if(!RedemptionOperations.redeemBook(schema, penguin.getId(), bookId.intValue(), awards, BOOK_COINS)) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED);
            return;
        }

        BOOK_ATTEMPTS.clear(user);
        RedemptionHelper.send(messagingTemplate, user, REDEMPTION_QUEUE, RedemptionHelper.createResponse(null, awards, BOOK_COINS));
    }

    private ErrorKey checkBook(String schema, String user, int userId, int bookId, int questionId, String answer) {
        if(RedemptionOperations.hasRedeemedBook(schema, bookId, userId)) {
            return ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED;
        }

        if(BOOK_ATTEMPTS.isLocked(user)) {
            return ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS;
        }

        String correct = RedemptionOperations.getAnswer(schema, bookId, questionId);
        if(correct == null) {
            return ErrorKey.REDEMPTION_BOOK_ID_NOT_EXIST;
        }

        if(correct.equalsIgnoreCase(answer.trim())) {
            return null;
        }

        return BOOK_ATTEMPTS.addFailure(user) ? ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_WRONG_BOOK_ANSWER;
    }
}
