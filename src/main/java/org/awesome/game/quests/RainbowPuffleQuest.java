package org.awesome.game.quests;

import org.awesome.database.Database;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.RainbowPuffleQuestOperations;
import org.awesome.dto.ItemData;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.RainbowPuffleQuestData;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.Messenger;

import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.awesome.game.puffles.PuffleHelper.clamp;

public class RainbowPuffleQuest {
    private static final String SCHEMA = Database.MODERN;
    private static final int[] TASK_ITEMS = { 6158, 4809, 1560, 3159 };
    private static final int TASK_COUNT = TASK_ITEMS.length;
    private static final int BONUS_ITEM = 5220;
    private static final int TASK_COINS = 150;
    private static final int BONUS_COINS = 500;
    private static final Duration MEMBER_WAIT = Duration.ofMinutes(20);
    private static final Duration NON_MEMBER_WAIT = Duration.ofMinutes(60);
    private static final int CARE_POINTS = 5;
    private static final int RAINBOW_TYPE = 10;

    private static final int NOT_COLLECTABLE = 0;
    private static final int COLLECTABLE = 1;
    private static final int COLLECTED = 2;

    public static void sendQuest(PenguinData penguin) {
        sendQuest(penguin, loadQuest(penguin), null);
    }

    public static void completeTask(PenguinData penguin, int task) {
        RainbowPuffleQuestData quest = loadQuest(penguin);
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(task != quest.currentTask() || task >= TASK_COUNT || getWaitTime(penguin, quest) > 0 || puffle == null) {
            sendQuest(penguin, quest, null);
            return;
        }

        boolean finished = task == TASK_COUNT - 1;
        boolean adoptable = quest.adoptable() || (finished && !ownsRainbowPuffle(penguin));
        RainbowPuffleQuestData updatedQuest = quest.withNextTask(adoptable, finished ? quest.questsDone() + 1 : quest.questsDone());
        RainbowPuffleQuestOperations.saveQuest(updatedQuest);
        addCarePoints(puffle, task);
        sendQuest(penguin, updatedQuest, Map.of("type", "task", "task", task));
    }

    public static void collectCoins(PenguinData penguin, int task) {
        RainbowPuffleQuestData quest = loadQuest(penguin);
        if(task < 0 || task >= quest.currentTask() || quest.coinsCollected().contains(task)) {
            sendQuest(penguin, quest, null);
            return;
        }

        RainbowPuffleQuestData updatedQuest = quest.withCoinsCollected(task);
        RainbowPuffleQuestOperations.saveQuest(updatedQuest);
        sendQuest(penguin, updatedQuest, giveCoins(penguin, TASK_COINS));
    }

    public static void collectItem(PenguinData penguin, int task) {
        RainbowPuffleQuestData quest = loadQuest(penguin);
        boolean collectable = task >= 0 && task < quest.currentTask() && penguin.isMember();
        sendQuest(penguin, quest, collectable ? giveItem(penguin, TASK_ITEMS[task]) : null);
    }

    public static void collectBonus(PenguinData penguin) {
        RainbowPuffleQuestData quest = loadQuest(penguin);
        if(quest.currentTask() < TASK_COUNT || quest.bonusCollected()) {
            sendQuest(penguin, quest, null);
            return;
        }

        RainbowPuffleQuestData updatedQuest = quest.withBonusCollected();
        RainbowPuffleQuestOperations.saveQuest(updatedQuest);
        sendQuest(penguin, updatedQuest, ownsItem(penguin, BONUS_ITEM) ? giveCoins(penguin, BONUS_COINS) : giveItem(penguin, BONUS_ITEM));
    }

    public static boolean canAdopt(PenguinData penguin) {
        return loadQuest(penguin).adoptable() && !ownsRainbowPuffle(penguin);
    }

    private static RainbowPuffleQuestData loadQuest(PenguinData penguin) {
        RainbowPuffleQuestData quest = RainbowPuffleQuestOperations.getQuest(penguin.getId());
        boolean finished = quest.currentTask() >= TASK_COUNT && quest.bonusCollected();
        if(!finished || (quest.adoptable() && !ownsRainbowPuffle(penguin))) {
            return quest;
        }

        RainbowPuffleQuestData freshQuest = RainbowPuffleQuestData.fresh(penguin.getId(), quest.questsDone());
        RainbowPuffleQuestOperations.saveQuest(freshQuest);

        return freshQuest;
    }

    private static boolean ownsRainbowPuffle(PenguinData penguin) {
        return ModernPuffleOperations.getPuffles(penguin.getId()).stream().anyMatch(puffle -> puffle.type() == RAINBOW_TYPE);
    }

    private static long getWaitTime(PenguinData penguin, RainbowPuffleQuestData quest) {
        if(quest.currentTask() == 0 || quest.taskCompletedAt() <= 0) {
            return 0;
        }

        Duration wait = penguin.isMember() ? MEMBER_WAIT : NON_MEMBER_WAIT;

        return Math.max(0, quest.taskCompletedAt() + wait.toMillis() - System.currentTimeMillis());
    }

    private static void addCarePoints(ModernPuffleData puffle, int task) {
        int play = task == 0 ? puffle.play() + CARE_POINTS : puffle.play();
        int clean = task == 1 ? puffle.clean() + CARE_POINTS : puffle.clean();
        int food = task == 2 ? puffle.food() + CARE_POINTS : puffle.food();
        int rest = task == 3 ? puffle.rest() + CARE_POINTS : puffle.rest();
        ModernPuffleOperations.setStats(puffle.withStats(clamp(food, 0), clamp(play, 0), clamp(rest, 0), clamp(clean, 0)));
    }

    private static Map<String, Object> giveCoins(PenguinData penguin, int amount) {
        return Map.of("type", "coins", "amount", amount, "coins", PenguinOperations.addCoins(SCHEMA, penguin.getId(), amount));
    }

    private static Map<String, Object> giveItem(PenguinData penguin, int itemId) {
        ItemData item = InventoryOperations.getItem(SCHEMA, itemId);
        if(item == null || !ItemWhitelist.canEarn(SCHEMA, ItemWhitelist.ITEMS, itemId) || ownsItem(penguin, itemId)) {
            return null;
        }

        InventoryOperations.buyItem(SCHEMA, penguin.getId(), item.asFree());

        return Map.of("type", "item", "id", item.id(), "name", item.name());
    }

    private static boolean ownsItem(PenguinData penguin, int itemId) {
        ItemData item = InventoryOperations.getItem(SCHEMA, itemId);

        return item != null && InventoryOperations.hasItem(SCHEMA, penguin.getId(), itemId, item.type());
    }

    private static void sendQuest(PenguinData penguin, RainbowPuffleQuestData quest, Map<String, Object> reward) {
        List<Map<String, Object>> tasks = new ArrayList<>();
        for(int task = 0; task < TASK_COUNT; task++) {
            boolean completed = task < quest.currentTask();
            tasks.add(Map.of(
                "completed", completed,
                "coin", getCollectState(quest.coinsCollected().contains(task), completed),
                "item", getCollectState(ownsItem(penguin, TASK_ITEMS[task]), completed && penguin.isMember())
            ));
        }

        Map<String, Object> message = new HashMap<>();
        message.put("currTask", Math.min(quest.currentTask(), TASK_COUNT - 1));
        message.put("tasks", tasks);
        message.put("bonus", getCollectState(quest.bonusCollected(), quest.currentTask() >= TASK_COUNT));
        message.put("bonusItemOwned", ownsItem(penguin, BONUS_ITEM));
        message.put("cannon", quest.adoptable() || quest.questsDone() > 0);
        message.put("adoptable", quest.adoptable() && !ownsRainbowPuffle(penguin));
        message.put("questsDone", quest.questsDone());
        message.put("remaining", getWaitTime(penguin, quest));
        message.put("member", penguin.isMember());
        message.put("reward", reward);
        Messenger.sendToPlayer(GameWorld.MODERN, penguin.getUsername(), "rainbow_puffle_quest", message);
    }

    private static int getCollectState(boolean collected, boolean collectable) {
        if(collected) {
            return COLLECTED;
        }

        return collectable ? COLLECTABLE : NOT_COLLECTABLE;
    }
}
