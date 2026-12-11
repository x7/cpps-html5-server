package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionAttempts;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

import static org.awesome.websocket.packets.redemption.RedemptionHelper.REDEMPTION_QUEUE;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.REDEEM_CODE, old = true)
public class RedeemCodePacket implements PacketHandler {
    private static final int MIN_LENGTH = 8;
    private static final int MAX_LENGTH = 16;
    private static final RedemptionAttempts attempts = new RedemptionAttempts();

    @Override
    public void handle(Map<String, Object> packet, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> data = (Map<String, Object>) packet.get("data");
        PenguinData penguin = RedemptionHelper.getPenguin(packet, data);
        if(penguin == null || !(data.get("code") instanceof String text)) {
            return;
        }

        String schema = RedemptionHelper.getSchema(packet);
        String user = RedemptionHelper.getUser(packet, data);
        String code = text.trim().toUpperCase();
        ErrorKey error = checkLength(code);
        if(error != null) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, error);
            return;
        }

        if(attempts.isLocked(user)) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS);
            return;
        }

        RedemptionCode redemption = code.matches("[A-Z0-9]+") ? RedemptionOperations.getCode(schema, code) : null;
        if(redemption == null) {
            boolean locked = attempts.addFailure(user);
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, locked ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_CODE_NOT_FOUND);
            return;
        }

        error = checkCode(schema, penguin.getId(), redemption);
        if(error != null) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, error);
            return;
        }

        if(!RedemptionOperations.redeemCode(schema, penguin.getId(), redemption)) {
            RedemptionHelper.sendError(messagingTemplate, user, REDEMPTION_QUEUE, ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED);
            return;
        }

        attempts.clear(user);
        RedemptionHelper.send(messagingTemplate, user, REDEMPTION_QUEUE, RedemptionHelper.createResponse(null, redemption.items(), redemption.coins()));
    }

    private ErrorKey checkLength(String code) {
        if(code.length() < MIN_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_SHORT;
        }

        if(code.length() > MAX_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_LONG;
        }

        return null;
    }

    private ErrorKey checkCode(String schema, int userId, RedemptionCode code) {
        if(code.expired()) {
            return ErrorKey.REDEMPTION_CODE_EXPIRED;
        }

        if(code.usedUp() || RedemptionOperations.hasRedeemedCode(schema, code.id(), userId)) {
            return ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
        }

        if(code.coins() <= 0 && RedemptionOperations.countMissingItems(schema, userId, code.items()) == 0) {
            return ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM;
        }

        return null;
    }
}
