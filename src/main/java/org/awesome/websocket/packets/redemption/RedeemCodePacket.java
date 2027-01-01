package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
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
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;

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

        RedemptionCode redemption = findCode(packet, code);
        if(redemption == null) {
            boolean locked = attempts.addFailure(user);
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, locked ? ErrorKey.REDEMPTION_TOO_MANY_ATTEMPTS : ErrorKey.REDEMPTION_CODE_NOT_FOUND);
            return;
        }

        List<Integer> unnamedPuffles = RedemptionOperations.getUnnamedPuffles(packet.schema(), redemption.id(), packet.userId());
        if(!unnamedPuffles.isEmpty()) {
            attempts.clear(user);
            RedemptionHelper.sendAwards(packet, new RedemptionAwards(List.of(), List.of(), unnamedPuffles, 0));
            return;
        }

        error = redeemCode(packet, redemption);
        if(error != null) {
            RedemptionHelper.sendError(packet, RedemptionHelper.REDEMPTION, error);
            return;
        }

        attempts.clear(user);
        RedemptionHelper.sendAwards(packet, redemption.awards());
    }

    private RedemptionCode findCode(Packet packet, String text) {
        RedemptionCode code = text.matches("[A-Z0-9]+") ? RedemptionOperations.getCode(packet.schema(), text) : null;
        if(code == null) {
            return null;
        }

        List<Integer> cards = code.awards().cards().stream().filter(cardId -> CardData.getCard(cardId) != null).toList();
        List<Integer> puffles = code.awards().puffles().stream().filter(kind -> RedemptionPuffles.isKind(packet.world(), kind)).toList();

        return new RedemptionCode(code.id(), new RedemptionAwards(code.awards().items(), cards, puffles, code.awards().coins()), code.expired(), code.usedUp());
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

        RedemptionAwards awards = code.awards();
        boolean onlyItems = awards.coins() <= 0 && awards.cards().isEmpty() && awards.puffles().isEmpty();
        if(onlyItems && RedemptionOperations.countMissingItems(packet.schema(), packet.userId(), awards.items()) == 0) {
            return ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM;
        }

        if(!awards.cards().isEmpty()) {
            CardJitsuManager.getOrGiveCards(packet.schema(), packet.userId());
        }

        return RedemptionOperations.redeemCode(packet.schema(), packet.userId(), code) ? null : ErrorKey.REDEMPTION_CODE_ALREADY_REDEEMED;
    }
}
