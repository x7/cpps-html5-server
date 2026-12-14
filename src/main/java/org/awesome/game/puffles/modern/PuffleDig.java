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
import org.awesome.game.world.GameWorld;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;

import static org.awesome.game.puffles.PuffleRoom.createMessage;
import static org.awesome.game.puffles.PuffleRoom.sendToRoom;

public class PuffleDig {
    private static final String SCHEMA = Database.MODERN;
    private static final long DIG_COOLDOWN = 60;
    private static final long COMMAND_COOLDOWN = 120;
    private static final int COINS = 0;
    private static final int FOOD = 1;
    private static final int FURNITURE = 2;
    private static final int CLOTHING = 3;
    private static final int[] MEMBER_TREASURE = { COINS, FOOD, FURNITURE, CLOTHING, -1 };

    private static final Map<String, Long> lastDig = new ConcurrentHashMap<>();

    public static void dig(PenguinData penguin, boolean onCommand, SimpMessagingTemplate messagingTemplate) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle == null || getCooldown(penguin.getUsername()) > (onCommand ? 0 : COMMAND_COOLDOWN - DIG_COOLDOWN)) {
            return;
        }

        lastDig.put(penguin.getUsername(), Instant.now().getEpochSecond());

        int treasure = pickTreasure(penguin, puffle);
        if(!onCommand && treasure < 0) {
            Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
            ret.put("found", false);
            sendToRoom(GameWorld.MODERN, penguin.getUsername(), "/queue/puffle_dig", ret, messagingTemplate);
            return;
        }

        int itemId = giveTreasure(penguin, puffle, treasure);
        int quantity = 1;
        Integer coins = null;
        if(itemId == 0) {
            treasure = COINS;
            quantity = ThreadLocalRandom.current().nextInt(10, 250);
            coins = PenguinOperations.addCoins(SCHEMA, penguin.getId(), quantity);
        }

        ModernPuffleOperations.setHasDug(puffle.id());

        // TODO: dig stamps (489-495) once the modern stamp handlers exist
        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("found", true);
        ret.put("treasure", treasure);
        ret.put("item", itemId);
        ret.put("quantity", quantity);
        ret.put("first", !puffle.hasDug());
        ret.put("coins", coins);
        ret.put("puffleName", puffle.name());
        ret.putAll(describeTreasure(treasure, itemId));
        ret.put("asset", treasure == FOOD ? PuffleCatalog.getItem(itemId).path("asset").asText() : null);
        sendToRoom(GameWorld.MODERN, penguin.getUsername(), "/queue/puffle_dig", ret, messagingTemplate);
    }

    public static long getCooldown(String username) {
        Long last = lastDig.get(username);
        if(last == null) {
            return 0;
        }

        return Math.max(0, COMMAND_COOLDOWN - (Instant.now().getEpochSecond() - last));
    }

    private static int pickTreasure(PenguinData penguin, ModernPuffleData puffle) {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        long age = ChronoUnit.DAYS.between(Instant.ofEpochSecond(puffle.adopted()), Instant.now());
        double overall = (age / 365.0 + puffle.getHealth() / 400.0 * 2) / 3;
        if(overall > random.nextDouble() && penguin.isMember()) {
            return MEMBER_TREASURE[random.nextInt(MEMBER_TREASURE.length)];
        }

        return random.nextBoolean() ? COINS : -1;
    }

    private static int giveTreasure(PenguinData penguin, ModernPuffleData puffle, int treasure) {
        if(treasure == FOOD) {
            return giveFood(penguin, puffle);
        }

        if(treasure == FURNITURE) {
            return giveFurniture(penguin, puffle);
        }

        if(treasure == CLOTHING) {
            return giveClothing(penguin, puffle);
        }

        return 0;
    }

    private static int giveFood(PenguinData penguin, ModernPuffleData puffle) {
        Map<Integer, Integer> owned = ModernPuffleOperations.getItems(penguin.getId());
        List<Integer> food = PuffleCatalog.getTreasure("food", puffle.getKind());
        food.removeIf(id -> owned.getOrDefault(id, 0) >= ModernPuffleManager.MAX_ITEMS);
        if(food.isEmpty()) {
            return 0;
        }

        int itemId = pick(food);
        ModernPuffleManager.giveItem(penguin.getId(), itemId, 1);

        return itemId;
    }

    private static int giveFurniture(PenguinData penguin, ModernPuffleData puffle) {
        List<Integer> furniture = PuffleCatalog.getTreasure("furniture", puffle.getKind());
        while(!furniture.isEmpty()) {
            int itemId = furniture.remove(ThreadLocalRandom.current().nextInt(furniture.size()));
            IglooItemData item = IglooInventoryOperations.getItem(SCHEMA, "furniture", itemId);
            if(item == null) {
                continue;
            }

            IglooItemData free = new IglooItemData(item.id(), item.type(), item.name(), 0, item.member(), item.maxQuantity());
            if(IglooInventoryOperations.buyItem(SCHEMA, penguin.getId(), free) >= 0) {
                return itemId;
            }
        }

        return 0;
    }

    private static int giveClothing(PenguinData penguin, ModernPuffleData puffle) {
        List<Integer> clothing = PuffleCatalog.getTreasure("clothing", puffle.getKind());
        while(!clothing.isEmpty()) {
            int itemId = clothing.remove(ThreadLocalRandom.current().nextInt(clothing.size()));
            ItemData item = InventoryOperations.getItem(SCHEMA, itemId);
            if(item == null) {
                continue;
            }

            ItemData free = new ItemData(item.id(), item.name(), item.type(), 0, item.member());
            if(InventoryOperations.buyItem(SCHEMA, penguin.getId(), free) >= 0) {
                return itemId;
            }
        }

        return 0;
    }

    private static Map<String, Object> describeTreasure(int treasure, int itemId) {
        if(treasure == FOOD) {
            JsonNode item = PuffleCatalog.getItem(itemId);

            return Map.of("name", item.path("name").asText(), "member", item.path("member").asBoolean());
        }

        if(treasure == FURNITURE) {
            IglooItemData item = IglooInventoryOperations.getItem(SCHEMA, "furniture", itemId);

            return Map.of("name", item.name(), "member", item.member());
        }

        if(treasure == CLOTHING) {
            ItemData item = InventoryOperations.getItem(SCHEMA, itemId);

            return Map.of("name", item.name(), "member", item.member());
        }

        return Map.of("member", false);
    }

    private static int pick(List<Integer> ids) {
        return ids.get(ThreadLocalRandom.current().nextInt(ids.size()));
    }
}
