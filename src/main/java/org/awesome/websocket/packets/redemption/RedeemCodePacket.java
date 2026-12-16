package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionAttempts;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.REDEEM_CODE, old = true)
public class RedeemCodePacket implements PacketHandler {
    private static final int MIN_LENGTH = 8;
    private static final int MAX_LENGTH = 16;
    private static final RedemptionAttempts attempts = new RedemptionAttempts();

    @Override
    public void handle(Packet packet) {
        if(!(packet.data().get("code") instanceof String text)) {
            return;
        }

        String user = RedemptionHelper.getUser(packet);
        String code = text.trim().toUpperCase();
        ErrorKey error = checkAttempt(user, code);
        if(error != null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, error);
            return;
        }

        RedemptionCode redemption = code.matches("[A-Z0-9]+") ? RedemptionOperations.getCode(packet.schema(), code) : null;
        if(redemption == null) {
            boolean locked = attempts.addFailure(user);
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, locked ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_CODE_NOT_FOUND);
            return;
        }

        error = redeemCode(packet, redemption);
        if(error != null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, error);
            return;
        }

        attempts.clear(user);
        RedemptionHelper.sendAwards(packet, redemption.items(), redemption.coins());
    }

    private ErrorKey checkAttempt(String user, String code) {
        if(code.length() < MIN_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_SHORT;
        }

        if(code.length() > MAX_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_LONG;
        }

        return attempts.isLocked(user) ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : null;
    }

    private ErrorKey redeemCode(Packet packet, RedemptionCode code) {
        if(code.expired()) {
            return ErrorKey.REDEMPTION_CODE_EXPIRED;
        }

        if(code.usedUp() || RedemptionOperations.hasRedeemedCode(packet.schema(), code.id(), packet.userId())) {
            return ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
        }

        if(code.coins() <= 0 && RedemptionOperations.countMissingItems(packet.schema(), packet.userId(), code.items()) == 0) {
            return ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM;
        }

        return RedemptionOperations.redeemCode(packet.schema(), packet.userId(), code) ? null : ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
    }
}
