package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.cardjitsu.Card;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.player.PurchaseHelper;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.BUY_CARDS)
public class BuyCardsPacket implements PacketHandler {
    private static final int CARDS_COST = 1500;
    private static final int CARDS_AMOUNT = 3;

    @Override
    public void handle(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        if(penguin == null) {
            return;
        }

        String schema = packet.schema();
        List<Integer> unowned = pickCards(schema, CardOperations.getCards(schema, penguin.getId()));
        List<Integer> boughtCards = new ArrayList<>();
        ErrorKey error = checkPurchase(penguin, unowned);

        Map<String, Object> reply = PurchaseHelper.buy(packet, penguin, error, null, () -> buyCards(schema, penguin.getId(), boughtCards));
        reply.put("cost", CARDS_COST);
        reply.put("cards", boughtCards);
        packet.reply("buy_cards", reply);
    }

    private ErrorKey checkPurchase(PenguinData penguin, List<Integer> unowned) {
        if(!penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        if(unowned.isEmpty()) {
            return ErrorKey.ALL_POWER_CARDS;
        }

        return penguin.getCoins() < CARDS_COST ? ErrorKey.NOT_ENOUGH_COINS : null;
    }

    private int buyCards(String schema, int userId, List<Integer> boughtCards) {
        int coins = PenguinOperations.spendCoins(schema, userId, CARDS_COST);
        if(coins < 0) {
            return coins;
        }

        boughtCards.addAll(pickCards(schema, CardJitsuManager.getOrGiveCards(schema, userId)));
        CardOperations.addCards(schema, userId, boughtCards.stream().map(cardId -> new int[] { cardId, 1 }).toList());

        return coins;
    }

    private List<Integer> pickCards(String schema, Map<Integer, Integer> ownedCards) {
        List<Integer> unowned = new ArrayList<>(CardData.getAllCards().stream()
            .filter(card -> card.power() > 0 && !ownedCards.containsKey(card.id()))
            .filter(card -> ItemWhitelist.canEarn(schema, ItemWhitelist.CARDS, card.id()))
            .map(Card::id)
            .toList());
        Collections.shuffle(unowned);

        return List.copyOf(unowned.subList(0, Math.min(CARDS_AMOUNT, unowned.size())));
    }
}
