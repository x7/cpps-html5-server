package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.RainbowPuffleQuestOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.mail.MailManager;
import org.awesome.game.puffles.PuffleHelper;
import org.awesome.game.quests.GoldPuffleQuest;
import org.awesome.game.quests.RainbowPuffleQuest;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ModernPuffleShop {
    public static final int MAX_ITEMS = 100;
    private static final int MAX_HATS = 75;
    private static final int MAX_FREE_PUFFLES = 2;
    private static final int RAINBOW_TYPE = 10;
    private static final int GOLD_TYPE = 11;
    private static final int ADOPT_POSTCARD = 111;
    private static final int STARTER_FOOD = 3;
    private static final int STARTER_FOOD_COUNT = 5;
    private static final int STARTER_SNACK = 79;
    private static final List<Integer> BASIC_ITEMS = List.of(1, 8, 37);
    private static final GameWorld WORLD = GameWorld.MODERN;

    public static void sendNameCheck(PenguinData penguin, String name) {
        boolean valid = PuffleHelper.checkName(WORLD, name.trim()) == null;
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_name", Map.of("name", name, "valid", valid));
    }

    public static void adopt(PenguinData penguin, int type, int subtype, String name) {
        int kind = subtype > 0 ? subtype : type;
        JsonNode puffle = PuffleCatalog.getPuffle(kind);
        ErrorKey error = checkAdopt(penguin, type, subtype, puffle);
        if(error == null) {
            error = PuffleHelper.checkName(WORLD, name.trim());
        }

        if(error != null) {
            sendAdoptResponse(penguin, error, penguin.getCoins(), null);
            return;
        }

        if(type == GOLD_TYPE && !GoldPuffleQuest.payAdoption(penguin)) {
            sendAdoptResponse(penguin, ErrorKey.ITEM_NOT_EXIST, penguin.getCoins(), null);
            return;
        }

        String puffleName = PuffleHelper.formatName(name.trim());
        int[] adopted = addPuffle(penguin, type, subtype, puffleName, puffle.path("cost").asInt());
        if(adopted == null) {
            if(type == GOLD_TYPE) {
                GoldPuffleQuest.refundAdoption(penguin);
            }

            sendAdoptResponse(penguin, ErrorKey.NOT_ENOUGH_COINS, penguin.getCoins(), null);
            return;
        }

        if(type == RAINBOW_TYPE) {
            RainbowPuffleQuestOperations.finishAdoption(penguin.getId());
        }

        if(type == GOLD_TYPE) {
            GoldPuffleQuest.sendQuest(penguin);
        }

        sendAdoptResponse(penguin, null, adopted[1], ModernPuffleOperations.getPuffle(penguin.getId(), adopted[0]));
    }

    public static int[] addPuffle(PenguinData penguin, int type, int subtype, String name, int cost) {
        int[] adopted = ModernPuffleOperations.adoptPuffle(penguin.getId(), name, type, subtype, cost, ModernPuffleManager.MAX_PUFFLES);
        if(adopted == null) {
            return null;
        }

        if(subtype == 0) {
            giveItem(penguin.getId(), STARTER_FOOD, STARTER_FOOD_COUNT);
            giveItem(penguin.getId(), STARTER_SNACK, 1);
            giveItem(penguin.getId(), PuffleCatalog.getFavouriteToy(type), 1);
        }

        ModernPuffleManager.moveExtraPuffleToBackyard(penguin);
        MailManager.sendSystemPostcard(WORLD, penguin.getId(), penguin.getUsername(), ADOPT_POSTCARD, name);

        return adopted;
    }

    private static ErrorKey checkAdopt(PenguinData penguin, int type, int subtype, JsonNode puffle) {
        boolean locked = (type == GOLD_TYPE && !GoldPuffleQuest.canAdopt(penguin)) || (type == RAINBOW_TYPE && !RainbowPuffleQuest.canAdopt(penguin));
        boolean wrongParent = subtype > 0 && puffle != null && puffle.path("parent").asInt(-1) != type;
        boolean available = ItemWhitelist.canBuy(WORLD.getSchema(), ItemWhitelist.PUFFLES, subtype > 0 ? subtype : type);
        if(puffle == null || !available || locked || wrongParent) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(isMembersOnly(penguin, puffle)) {
            return ErrorKey.NOT_MEMBER;
        }

        int puffleCount = ModernPuffleOperations.getPuffles(penguin.getId()).size();
        if(!penguin.isMember() && puffleCount >= MAX_FREE_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_NM;
        }

        if(puffleCount >= ModernPuffleManager.MAX_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_M;
        }

        return penguin.getCoins() < puffle.path("cost").asInt() ? ErrorKey.NOT_ENOUGH_COINS : null;
    }

    private static void sendAdoptResponse(PenguinData penguin, ErrorKey error, int coins, ModernPuffleData puffle) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", error == null);
        response.put("errorKey", error == null ? null : error.getKey());
        response.put("coins", coins);
        response.put("puffle", puffle == null ? null : puffle.toMap());
        response.put("max", error == ErrorKey.PUFFLE_LIMIT_NM ? MAX_FREE_PUFFLES : ModernPuffleManager.MAX_PUFFLES);
        if(puffle != null) {
            response.put("items", getInventory(penguin.getId()));
        }

        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "adopt_puffle", response);
    }

    private static JsonNode getShopItem(int itemId) {
        return ItemWhitelist.canBuy(WORLD.getSchema(), ItemWhitelist.PUFFLE_ITEMS, itemId) ? PuffleCatalog.getItem(itemId) : null;
    }

    public static void sendItemInfo(PenguinData penguin, int itemId) {
        JsonNode item = getShopItem(itemId);
        if(item == null) {
            Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_buy_info", Map.of("errorKey", ErrorKey.ITEM_NOT_EXIST.getKey()));
            return;
        }

        ErrorKey error = checkItem(penguin, item);
        Map<String, Object> itemInfo = new HashMap<>();
        itemInfo.put("item_id", itemId);
        itemInfo.put("name", item.path("name").asText());
        itemInfo.put("asset", item.path("asset").asText());
        itemInfo.put("cost", item.path("cost").asInt());
        itemInfo.put("errorKey", error == null ? null : error.getKey());
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_buy_info", itemInfo);
    }

    public static void buyItem(PenguinData penguin, int itemId) {
        JsonNode item = getShopItem(itemId);
        ErrorKey error = checkItem(penguin, item);
        if(error != null) {
            sendInventory(penguin, null, error);
            return;
        }

        int coins = ModernPuffleOperations.buyItem(penguin.getId(), item.path("parent").asInt(), item.path("quantity").asInt(), item.path("cost").asInt(), getMaxItems(item));
        if(coins < 0) {
            sendInventory(penguin, null, ErrorKey.NOT_ENOUGH_COINS);
            return;
        }

        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_items", Map.of("items", getInventory(penguin.getId()), "coins", coins, "bought", item.path("name").asText()));
    }

    private static ErrorKey checkItem(PenguinData penguin, JsonNode item) {
        if(item == null) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(isMembersOnly(penguin, item)) {
            return ErrorKey.NOT_MEMBER;
        }

        if(penguin.getCoins() < item.path("cost").asInt()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        int maxItems = getMaxItems(item);
        if(ModernPuffleOperations.getItems(penguin.getId()).getOrDefault(item.path("parent").asInt(), 0) < maxItems) {
            return null;
        }

        if(maxItems == 1) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        return isHat(item) ? ErrorKey.MAX_PUFFLE_HAT_ITEM : ErrorKey.MAX_PUFFLE_CARE_ITEM;
    }

    static boolean isMembersOnly(PenguinData penguin, JsonNode item) {
        return item.path("member").asBoolean() && !penguin.isMember();
    }

    private static int getMaxItems(JsonNode item) {
        if("superplay".equals(item.path("play").asText())) {
            return 1;
        }

        return isHat(item) ? MAX_HATS : MAX_ITEMS;
    }

    private static boolean isHat(JsonNode item) {
        return "head".equals(item.path("type").asText());
    }

    public static Map<Integer, Integer> getInventory(int ownerId) {
        Map<Integer, Integer> inventory = new HashMap<>();
        BASIC_ITEMS.forEach(itemId -> inventory.put(itemId, 1));
        inventory.putAll(ModernPuffleOperations.getItems(ownerId));

        return inventory;
    }

    public static void giveItem(int ownerId, int itemId, int quantity) {
        if(ItemWhitelist.canEarn(WORLD.getSchema(), ItemWhitelist.PUFFLE_ITEMS, itemId)) {
            ModernPuffleOperations.buyItem(ownerId, itemId, quantity, 0, MAX_ITEMS);
        }
    }

    public static void sendInventory(PenguinData penguin, Integer coins, ErrorKey error) {
        Map<String, Object> response = new HashMap<>();
        response.put("items", getInventory(penguin.getId()));
        response.put("coins", coins);
        response.put("errorKey", error == null ? null : error.getKey());
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_items", response);
    }
}
