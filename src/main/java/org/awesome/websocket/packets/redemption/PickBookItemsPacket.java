package org.awesome.websocket.packets.redemption;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.dto.RedemptionAwards;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.TreasureBook;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.PICK_BOOK_ITEMS, old = true)
public class PickBookItemsPacket extends CodePacket {
    @Override
    protected ErrorKey useCode(Packet packet, RedemptionCode code) {
        List<Integer> items = readIds(packet, "items");
        List<Integer> puffles = readIds(packet, "puffles");
        int coinBags = packet.getNumber("coin_bags", 0);
        ErrorKey error = checkUsable(packet, code);
        if(error == null) {
            error = TreasureBook.checkPicks(packet.world(), packet.userId(), code, items, puffles, coinBags);
        }

        if(error != null) {
            return error;
        }

        RedemptionAwards picked = new RedemptionAwards(items, List.of(), puffles, coinBags * TreasureBook.COINS);

        return giveAwards(packet, code.withAwards(code.awards().add(picked)));
    }

    private static List<Integer> readIds(Packet packet, String key) {
        if(!(packet.data().get(key) instanceof List<?> ids)) {
            return List.of();
        }

        return ids.stream().filter(Integer.class::isInstance).map(Integer.class::cast).toList();
    }
}
