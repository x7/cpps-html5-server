package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.Database;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.dto.ItemData;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.puffles.PuffleRoom;
import org.awesome.game.quests.GoldPuffleQuest;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;

public class PuffleDig {
    private static final String SCHEMA = Database.MODERN;
    private static final long DIG_COOLDOWN = 60;
    private static final long GOLDEN_DIG_COOLDOWN = 50;
    private static final long COMMAND_COOLDOWN = 120;

    private static final int NOTHING = -1;
    static final int COINS = 0;
    static final int FOOD = 1;
    private static final int FURNITURE = 2;
    private static final int CLOTHING = 3;
    static final int GOLD_NUGGETS = 4;
    private static final int[] MEMBER_TREASURES = { COINS, FOOD, FURNITURE, CLOTHING, NOTHING };

    private static final Map<String, Long> lastDigs = new ConcurrentHashMap<>();
    private static final Map<String, String> TREASURE_TYPES = Map.of("food", ItemWhitelist.PUFFLE_ITEMS, "furniture", ItemWhitelist.FURNITURE, "clothing", ItemWhitelist.ITEMS);

    public static void dig(PenguinData penguin, boolean onCommand) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle == null || getCooldown(penguin.getUsername()) > getAllowedCooldown(penguin, puffle, onCommand)) {
            return;
        }

        lastDigs.put(penguin.getUsername(), Instant.now().getEpochSecond());
        int treasureType = pickTreasure(penguin, puffle);
        if(!onCommand && treasureType == NOTHING) {
            PuffleRoom.MODERN.send(penguin.getUsername(), puffle.id(), "puffle_dig", Map.of("found", false));
            return;
        }

        Map<String, Object> treasure = giveTreasure(penguin, puffle, treasureType);
        ModernPuffleOperations.setHasDug(puffle.id());
        treasure.put("found", true);
        treasure.put("first", !puffle.hasDug());
        treasure.put("puffleName", puffle.name());
        PuffleRoom.MODERN.send(penguin.getUsername(), puffle.id(), "puffle_dig", treasure);
        PuffleDigStamps.onTreasure(penguin, puffle, treasure);
    }

    public static long getCooldown(String username) {
        long lastDig = lastDigs.getOrDefault(username, 0L);

        return Math.max(0, COMMAND_COOLDOWN - (Instant.now().getEpochSecond() - lastDig));
    }

    private static long getAllowedCooldown(PenguinData penguin, ModernPuffleData puffle, boolean onCommand) {
        if(onCommand) {
            return 0;
        }

        boolean golden = GoldPuffleQuest.isGolden(penguin.getUsername(), puffle.id());

        return COMMAND_COOLDOWN - (golden ? GOLDEN_DIG_COOLDOWN : DIG_COOLDOWN);
    }

    private static int pickTreasure(PenguinData penguin, ModernPuffleData puffle) {
        if(GoldPuffleQuest.canDigNuggets(penguin, puffle)) {
            return GOLD_NUGGETS;
        }

        ThreadLocalRandom random = ThreadLocalRandom.current();
        long age = ChronoUnit.DAYS.between(Instant.ofEpochSecond(puffle.adopted()), Instant.now());
        double treasureChance = (age / 365.0 + puffle.getHealth() / 400.0 * 2) / 3;
        if(treasureChance > random.nextDouble() && penguin.isMember()) {
            return MEMBER_TREASURES[random.nextInt(MEMBER_TREASURES.length)];
        }

        return random.nextBoolean() ? COINS : NOTHING;
    }

    private static Map<String, Object> giveTreasure(PenguinData penguin, ModernPuffleData puffle, int treasureType) {
        Map<String, Object> treasure = switch(treasureType) {
            case FOOD -> giveFood(penguin, puffle);
            case FURNITURE -> giveFurniture(penguin, puffle);
            case CLOTHING -> giveClothing(penguin, puffle);
            case GOLD_NUGGETS -> giveNuggets(penguin);
            default -> null;
        };

        return treasure == null ? giveCoins(penguin) : treasure;
    }

    private static Map<String, Object> giveCoins(PenguinData penguin) {
        int amount = ThreadLocalRandom.current().nextInt(10, 250);
        Map<String, Object> treasure = createTreasure(COINS, 0, amount, false);
        treasure.put("coins", PenguinOperations.addCoins(SCHEMA, penguin.getId(), amount));

        return treasure;
    }

    private static Map<String, Object> giveNuggets(PenguinData penguin) {
        int amount = GoldPuffleQuest.digNuggets(penguin);
        Map<String, Object> treasure = createTreasure(GOLD_NUGGETS, 0, amount, true);
        treasure.put("asset", amount + "_gold_nuggets.swf");

        return treasure;
    }

    private static Map<String, Object> giveFood(PenguinData penguin, ModernPuffleData puffle) {
        Map<Integer, Integer> ownedItems = ModernPuffleOperations.getItems(penguin.getId());
        for(int itemId : getShuffledTreasure("food", puffle)) {
            if(ownedItems.getOrDefault(itemId, 0) < ModernPuffleShop.MAX_ITEMS) {
                ModernPuffleShop.giveItem(penguin.getId(), itemId, 1);
                JsonNode item = PuffleCatalog.getItem(itemId);
                Map<String, Object> treasure = createTreasure(FOOD, itemId, 1, item.path("member").asBoolean());
                treasure.put("name", item.path("name").asText());
                treasure.put("asset", item.path("asset").asText());
                return treasure;
            }
        }

        return null;
    }

    private static Map<String, Object> giveFurniture(PenguinData penguin, ModernPuffleData puffle) {
        for(int itemId : getShuffledTreasure("furniture", puffle)) {
            IglooItemData item = IglooInventoryOperations.getItem(SCHEMA, "furniture", itemId);
            if(item != null && IglooInventoryOperations.buyItem(SCHEMA, penguin.getId(), item.asFree()) >= 0) {
                Map<String, Object> treasure = createTreasure(FURNITURE, itemId, 1, item.member());
                treasure.put("name", item.name());
                return treasure;
            }
        }

        return null;
    }

    private static Map<String, Object> giveClothing(PenguinData penguin, ModernPuffleData puffle) {
        for(int itemId : getShuffledTreasure("clothing", puffle)) {
            ItemData item = InventoryOperations.getItem(SCHEMA, itemId);
            if(item != null && InventoryOperations.buyItem(SCHEMA, penguin.getId(), item.asFree()) >= 0) {
                Map<String, Object> treasure = createTreasure(CLOTHING, itemId, 1, item.member());
                treasure.put("name", item.name());
                return treasure;
            }
        }

        return null;
    }

    private static List<Integer> getShuffledTreasure(String treasureName, ModernPuffleData puffle) {
        String type = TREASURE_TYPES.get(treasureName);
        List<Integer> itemIds = PuffleCatalog.getTreasure(treasureName, puffle.getKind());
        itemIds.removeIf(itemId -> !ItemWhitelist.canEarn(SCHEMA, type, itemId));
        Collections.shuffle(itemIds);

        return itemIds;
    }

    private static Map<String, Object> createTreasure(int treasureType, int itemId, int quantity, boolean member) {
        Map<String, Object> treasure = new HashMap<>();
        treasure.put("treasure", treasureType);
        treasure.put("item", itemId);
        treasure.put("quantity", quantity);
        treasure.put("member", member);
        treasure.put("asset", null);

        return treasure;
    }
}
