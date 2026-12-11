package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.BookQuestion;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

import static org.awesome.websocket.packets.redemption.RedemptionHelper.BOOK_ATTEMPTS;
import static org.awesome.websocket.packets.redemption.RedemptionHelper.BOOK_QUESTION_QUEUE;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_BOOK_QUESTION, old = true)
public class GetBookQuestionPacket implements PacketHandler {
    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PenguinData penguin = RedemptionHelper.getPenguin(packet, data);
        if(penguin == null || !(data.get("book_id") instanceof Number bookId)) {
            return;
        }

        String schema = RedemptionHelper.getSchema(packet);
        String user = RedemptionHelper.getUser(packet, data);
        if(RedemptionOperations.hasRedeemedBook(schema, bookId.intValue(), penguin.getId())) {
            RedemptionHelper.sendError(messagingTemplate, user, BOOK_QUESTION_QUEUE, ErrorKey.REDEMPTION_BOOK_ALREADY_REDEEMED);
            return;
        }

        if(BOOK_ATTEMPTS.isLocked(user)) {
            RedemptionHelper.sendError(messagingTemplate, user, BOOK_QUESTION_QUEUE, ErrorKey.REDEMPTION_BOOK_TOO_MANY_ATTEMPTS);
            return;
        }

        BookQuestion question = RedemptionOperations.getRandomQuestion(schema, bookId.intValue());
        if(question == null) {
            RedemptionHelper.sendError(messagingTemplate, user, BOOK_QUESTION_QUEUE, ErrorKey.REDEMPTION_BOOK_ID_NOT_EXIST);
            return;
        }

        Map<String, Object> response = Map.of(
            "success", true,
            "question", Map.of("id", question.id(), "page", question.page(), "line", question.line(), "word", question.word())
        );
        RedemptionHelper.send(messagingTemplate, user, BOOK_QUESTION_QUEUE, response);
    }
}
