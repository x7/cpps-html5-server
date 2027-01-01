package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.RedemptionAwards;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.GoldenCode;
import org.awesome.game.redemption.TreasureBook;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.REDEEM_CODE, old = true)
public class RedeemCodePacket extends CodePacket {
    @Override
    protected ErrorKey useCode(Packet packet, RedemptionCode code) {
        List<Integer> unnamedPuffles = RedemptionOperations.getUnnamedPuffles(packet.schema(), code.id(), packet.userId());
        if(!unnamedPuffles.isEmpty()) {
            RedemptionHelper.sendAwards(packet, new RedemptionAwards(List.of(), List.of(), unnamedPuffles, 0));
            return null;
        }

        ErrorKey error = checkUsable(packet, code);
        if(error != null) {
            return error;
        }

        // the code is only used up once they picked everything
        if(code.golden()) {
            packet.reply(RedemptionHelper.REDEMPTION, Map.of("success", true, "golden", GoldenCode.open(packet.world(), packet.userId())));
            return null;
        }

        if(code.picks() > 0) {
            packet.reply(RedemptionHelper.REDEMPTION, Map.of("success", true, "book", TreasureBook.open(packet.world(), packet.userId(), code)));
            return null;
        }

        return ownsEverything(packet, code.awards()) ? ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM : giveAwards(packet, code);
    }

    private static boolean ownsEverything(Packet packet, RedemptionAwards awards) {
        boolean onlyItems = awards.coins() <= 0 && awards.cards().isEmpty() && awards.puffles().isEmpty();

        return onlyItems && RedemptionOperations.countMissingItems(packet.schema(), packet.userId(), awards.items()) == 0;
    }
}
