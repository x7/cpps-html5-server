package org.awesome.game.redemption;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.RedemptionOperations;
import org.awesome.dto.RedemptionCode;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Stream;

public class TreasureBook {
    private static final int CODES_FOR_EXCLUSIVES = 4;
    private static final int BONUS_PICKS = 2;

    private static final JsonNode book = JsonUtil.readGameData("treasure_book.json");
    private static final Set<Integer> items = readIds("items");
    private static final Set<Integer> superExclusives = readIds("super_exclusives");
    private static final Set<Integer> puffles = readIds("puffles");
    public static final int COINS = book.path("coins").asInt();

    private static Set<Integer> readIds(String key) {
        Set<Integer> ids = new HashSet<>();
        book.path(key).forEach(id -> ids.add(id.asInt()));

        return ids;
    }

    public static Map<String, Object> open(GameWorld world, int userId, RedemptionCode code) {
        int codesUsed = RedemptionOperations.countBookCodes(world.getSchema(), userId);
        Integer[] allItems = Stream.concat(items.stream(), superExclusives.stream()).toArray(Integer[]::new);

        return Map.of(
            "picks", countPicks(code, codesUsed),
            "codesLeft", Math.max(0, CODES_FOR_EXCLUSIVES - codesUsed),
            "unlockedExclusives", codesUsed == CODES_FOR_EXCLUSIVES,
            "owned", RedemptionOperations.getOwnedItems(world.getSchema(), userId, allItems),
            "puffleRoom", RedemptionPuffles.hasRoom(world, userId)
        );
    }

    private static int countPicks(RedemptionCode code, int codesUsed) {
        return codesUsed == CODES_FOR_EXCLUSIVES ? code.picks() + BONUS_PICKS : code.picks();
    }

    public static ErrorKey checkPicks(GameWorld world, int userId, RedemptionCode code, List<Integer> pickedItems, List<Integer> pickedPuffles, int coinBags) {
        int codesUsed = RedemptionOperations.countBookCodes(world.getSchema(), userId);
        int picked = pickedItems.size() + pickedPuffles.size() + coinBags;
        if(code.picks() <= 0 || coinBags < 0 || picked != countPicks(code, codesUsed)) {
            return ErrorKey.REDEMPTION_CATALOG_NOT_AVAILABLE;
        }

        boolean unlocked = codesUsed >= CODES_FOR_EXCLUSIVES;
        boolean inBook = pickedItems.stream().allMatch(item -> items.contains(item) || unlocked && superExclusives.contains(item));
        if(!inBook || !puffles.containsAll(pickedPuffles)) {
            return ErrorKey.REDEMPTION_CATALOG_NOT_AVAILABLE;
        }

        if(pickedPuffles.size() > 1) {
            return ErrorKey.REDEMPTION_PUFFLE_CODE_MAX;
        }

        boolean allNew = RedemptionOperations.countMissingItems(world.getSchema(), userId, pickedItems) == pickedItems.size();

        return allNew ? null : ErrorKey.REDEMPTION_ALREADY_HAVE_ITEM;
    }
}
