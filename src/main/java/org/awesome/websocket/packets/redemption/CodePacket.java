package org.awesome.websocket.packets.redemption;

import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.RedemptionAwards;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionAttempts;
import org.awesome.game.redemption.RedemptionPuffles;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;

import java.util.List;

public abstract class CodePacket implements PacketHandler {
    private static final RedemptionAttempts attempts = new RedemptionAttempts();

    protected abstract ErrorKey useCode(Packet packet, RedemptionCode code);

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

        RedemptionCode redemption = findCode(packet, code);
        if(redemption == null) {
            boolean locked = attempts.addFailure(user);
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, locked ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_CODE_NOT_FOUND);
            return;
        }

        error = useCode(packet, redemption);
        if(error != null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, error);
            return;
        }

        attempts.clear(user);
    }

    private static RedemptionCode findCode(Packet packet, String text) {
        RedemptionCode code = text.matches("[A-Z0-9]+") ? RedemptionOperations.getCode(packet.schema(), text) : null;
        if(code == null) {
            return null;
        }

        RedemptionAwards awards = code.awards();
        List<Integer> cards = awards.cards().stream().filter(cardId -> CardData.getCard(cardId) != null).toList();
        List<Integer> puffles = awards.puffles().stream().filter(kind -> RedemptionPuffles.isKind(packet.world(), kind)).toList();

        return code.withAwards(new RedemptionAwards(awards.items(), cards, puffles, awards.coins()));
    }

    private static ErrorKey checkAttempt(String user, String code) {
        if(code.length() < RedemptionCode.MIN_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_SHORT;
        }

        if(code.length() > RedemptionCode.MAX_LENGTH) {
            return ErrorKey.REDEMPTION_CODE_TOO_LONG;
        }

        return attempts.isLocked(user) ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : null;
    }

    protected static ErrorKey checkUsable(Packet packet, RedemptionCode code) {
        if(code.expired()) {
            return ErrorKey.REDEMPTION_CODE_EXPIRED;
        }

        boolean used = code.usedUp() || RedemptionOperations.hasRedeemedCode(packet.schema(), code.id(), packet.userId());

        return used ? ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED : null;
    }

    protected static ErrorKey giveAwards(Packet packet, RedemptionCode code) {
        ErrorKey error = claimAwards(packet, code);
        if(error == null) {
            RedemptionHelper.sendAwards(packet, code.awards());
        }

        return error;
    }

    protected static ErrorKey claimAwards(Packet packet, RedemptionCode code) {
        if(!code.awards().cards().isEmpty()) {
            CardJitsuManager.getOrGiveCards(packet.schema(), packet.userId());
        }

        boolean claimed = RedemptionOperations.redeemCode(packet.schema(), packet.userId(), code);

        return claimed ? null : ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
    }
}
