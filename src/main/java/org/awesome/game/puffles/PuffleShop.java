package org.awesome.game.puffles;

import org.awesome.database.Database;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.PuffleData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.player.PurchaseHelper;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class PuffleShop {
    private static final GameWorld WORLD = GameWorld.OLD;
    private static final String SCHEMA = Database.OLD;
    public static final int MAX_PUFFLES = 18;
    private static final int MAX_FREE_PUFFLES = 2;
    private static final int ADOPT_COST = 800;
    private static final int LAST_TYPE = 9;
    private static final Set<Integer> FREE_TYPES = Set.of(0, 5);
    private static final int ADOPT_POSTCARD = 111;

    public static void adopt(Packet packet, PenguinData penguin, int type) {
        String name = packet.getText("name").trim();
        boolean confirmed = packet.isTrue("confirm");
        ErrorKey error = checkAdopt(penguin, type);
        if(error == null && confirmed) {
            error = PuffleHelper.checkName(WORLD, name);
        }

        if(error != null || !confirmed) {
            sendAdoptResponse(packet, error, type, penguin.getCoins(), null);
            return;
        }

        String puffleName = PuffleHelper.formatName(name);
        int[] adopted = addPuffle(penguin, type, puffleName, ADOPT_COST);
        if(adopted == null) {
            sendAdoptResponse(packet, ErrorKey.NOT_ENOUGH_COINS, type, penguin.getCoins(), null);
            return;
        }

        PuffleData puffle = new PuffleData(adopted[0], penguin.getId(), puffleName, type, 100, 100, 100, false, false);
        sendAdoptResponse(packet, null, type, adopted[1], puffle.toMap());
    }

    public static boolean isType(int type) {
        return type >= 0 && type <= LAST_TYPE;
    }

    public static int[] addPuffle(PenguinData penguin, int type, String name, int cost) {
        int[] adopted = PuffleOperations.adoptPuffle(SCHEMA, penguin.getId(), name, type, cost, MAX_PUFFLES);
        if(adopted != null) {
            MailManager.sendSystemPostcard(WORLD, penguin.getId(), penguin.getUsername(), ADOPT_POSTCARD, name);
        }

        return adopted;
    }

    private static ErrorKey checkAdopt(PenguinData penguin, int type) {
        if(!ItemWhitelist.canBuy(SCHEMA, ItemWhitelist.PUFFLES, type)) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(!penguin.isMember() && !FREE_TYPES.contains(type)) {
            return ErrorKey.NOT_MEMBER;
        }

        int puffleCount = PuffleOperations.getPuffles(SCHEMA, penguin.getId()).size();
        if(!penguin.isMember() && puffleCount >= MAX_FREE_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_NM;
        }

        if(puffleCount >= MAX_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_M;
        }

        return penguin.getCoins() < ADOPT_COST ? ErrorKey.NOT_ENOUGH_COINS : null;
    }

    private static void sendAdoptResponse(Packet packet, ErrorKey error, int type, int coins, Map<String, Object> puffle) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("errorKey", error == null ? null : error.getKey());
        response.put("type", type);
        response.put("coins", coins);
        response.put("puffle", puffle);
        response.put("max", MAX_PUFFLES);
        response.put("maxFree", MAX_FREE_PUFFLES);
        packet.reply("adopt_puffle", response);
    }

    public static void buyCareItem(Packet packet) {
        PenguinData penguin = packet.findPenguin();
        Integer itemId = packet.getNumber("item_id");
        if(penguin == null || itemId == null) {
            return;
        }

        PuffleCareItem item = PuffleCareItem.ITEMS.get(itemId);
        Map<String, Object> response = PurchaseHelper.buy(packet, penguin, checkCareItem(penguin, item), item == null ? null : item.toMap(),
            () -> PuffleOperations.buyCareItem(SCHEMA, packet.userId(), item.rootId(), item.quantity(), item.maxQuantity(), item.cost()));
        response.put("careItems", PuffleOperations.getCareItems(SCHEMA, packet.userId()));
        packet.reply("buy_puffle_care_item", response);
    }

    private static ErrorKey checkCareItem(PenguinData penguin, PuffleCareItem item) {
        if(item == null || !ItemWhitelist.canBuy(SCHEMA, ItemWhitelist.PUFFLE_ITEMS, item.id())) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        int owned = PuffleOperations.getCareItems(SCHEMA, penguin.getId()).getOrDefault(item.rootId(), 0);
        if(owned + item.quantity() > item.maxQuantity()) {
            return item.maxQuantity() == 1 ? ErrorKey.ITEM_IN_HOUSE : ErrorKey.MAX_PUFFLE_CARE_ITEM;
        }

        return penguin.getCoins() < item.cost() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }
}
