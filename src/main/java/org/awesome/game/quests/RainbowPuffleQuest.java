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
import org.awesome.game.world.GameWorld;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class RainbowPuffleQuest {
    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final String SCHEMA = Database.MODERN;
    private static final String QUEUE = "/queue/rainbow_puffle_quest";
    private static final int[] TASK_ITEMS = {6158, 4809, 1560, 3159};
    private static final int TASK_COUNT = TASK_ITEMS.length;
    private static final int BONUS_ITEM = 5220;
    private static final int TASK_COINS = 150;
    private static final int BONUS_COINS = 500;
    private static final long MEMBER_WAIT = 20 * 60 * 1000;
    private static final long NON_MEMBER_WAIT = 60 * 60 * 1000;
    private static final int CARE_POINTS = 5;
    private static final int MAX_STAT = 100;
    private static final int RAINBOW_TYPE = 10;

    public static void sendState(PenguinData penguin, SimpMessagingTemplate messagingTemplate) {
        send(penguin, load(penguin), null, messagingTemplate);
    }

    public static void completeTask(PenguinData penguin, int task, SimpMessagingTemplate messagingTemplate) {
        RainbowPuffleQuestData quest = load(penguin);
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(task != quest.currentTask() || task >= TASK_COUNT || getRemaining(penguin, quest) > 0 || puffle == null) {
            send(penguin, quest, null, messagingTemplate);
            return;
        }

        boolean finished = task == TASK_COUNT - 1;
        boolean adoptable = quest.adoptable() || (finished && !ownsRainbowPuffle(penguin));
        int questsDone = finished ? quest.questsDone() + 1 : quest.questsDone();
        RainbowPuffleQuestData updated = new RainbowPuffleQuestData(penguin.getId(), task + 1, System.currentTimeMillis(), quest.coinsCollected(),
            quest.bonusCollected(), adoptable, questsDone);
        RainbowPuffleQuestOperations.saveQuest(updated);
        addCarePoints(puffle, task);

        Map<String, Object> reward = new HashMap<>();
        reward.put("type", "task");
        reward.put("task", task);
        send(penguin, updated, reward, messagingTemplate);
    }

    public static void collectCoins(PenguinData penguin, int task, SimpMessagingTemplate messagingTemplate) {
        RainbowPuffleQuestData quest = load(penguin);
        if(task < 0 || task >= quest.currentTask() || quest.coinsCollected().contains(task)) {
            send(penguin, quest, null, messagingTemplate);
            return;
        }

        List<Integer> coins = new ArrayList<>(quest.coinsCollected());
        coins.add(task);
        RainbowPuffleQuestData updated = new RainbowPuffleQuestData(penguin.getId(), quest.currentTask(), quest.taskCompletedAt(), coins,
            quest.bonusCollected(), quest.adoptable(), quest.questsDone());
        RainbowPuffleQuestOperations.saveQuest(updated);
        send(penguin, updated, giveCoins(penguin, TASK_COINS), messagingTemplate);
    }

    public static void collectItem(PenguinData penguin, int task, SimpMessagingTemplate messagingTemplate) {
        RainbowPuffleQuestData quest = load(penguin);
        if(task < 0 || task >= quest.currentTask() || !penguin.isMember()) {
            send(penguin, quest, null, messagingTemplate);
            return;
        }

        send(penguin, quest, giveItem(penguin, TASK_ITEMS[task]), messagingTemplate);
    }

    public static void collectBonus(PenguinData penguin, SimpMessagingTemplate messagingTemplate) {
        RainbowPuffleQuestData quest = load(penguin);
        if(quest.currentTask() < TASK_COUNT || quest.bonusCollected()) {
            send(penguin, quest, null, messagingTemplate);
            return;
        }

        RainbowPuffleQuestData updated = new RainbowPuffleQuestData(penguin.getId(), quest.currentTask(), quest.taskCompletedAt(), quest.coinsCollected(),
            true, quest.adoptable(), quest.questsDone());
        RainbowPuffleQuestOperations.saveQuest(updated);
        if(ownsItem(penguin, BONUS_ITEM)) {
            send(penguin, updated, giveCoins(penguin, BONUS_COINS), messagingTemplate);
            return;
        }

        send(penguin, updated, giveItem(penguin, BONUS_ITEM), messagingTemplate);
    }

    public static boolean canAdopt(PenguinData penguin) {
        return load(penguin).adoptable() && !ownsRainbowPuffle(penguin);
    }

    public static void finishAdoption(PenguinData penguin) {
        RainbowPuffleQuestOperations.finishAdoption(penguin.getId());
    }

    private static RainbowPuffleQuestData load(PenguinData penguin) {
        RainbowPuffleQuestData quest = RainbowPuffleQuestOperations.getQuest(penguin.getId());
        if(quest.currentTask() < TASK_COUNT || !quest.bonusCollected() || (quest.adoptable() && !ownsRainbowPuffle(penguin))) {
            return quest;
        }

        RainbowPuffleQuestData fresh = RainbowPuffleQuestData.fresh(penguin.getId(), quest.questsDone());
        RainbowPuffleQuestOperations.saveQuest(fresh);

        return fresh;
    }

    private static boolean ownsRainbowPuffle(PenguinData penguin) {
        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(penguin.getId())) {
            if(puffle.type() == RAINBOW_TYPE) {
                return true;
            }
        }

        return false;
    }

    private static long getRemaining(PenguinData penguin, RainbowPuffleQuestData quest) {
        if(quest.currentTask() == 0 || quest.taskCompletedAt() <= 0) {
            return 0;
        }

        long wait = penguin.isMember() ? MEMBER_WAIT : NON_MEMBER_WAIT;

        return Math.max(0, quest.taskCompletedAt() + wait - System.currentTimeMillis());
    }

    private static void addCarePoints(ModernPuffleData puffle, int task) {
        int play = puffle.play();
        int clean = puffle.clean();
        int food = puffle.food();
        int rest = puffle.rest();
        switch(task) {
            case 0 -> play = Math.min(MAX_STAT, play + CARE_POINTS);
            case 1 -> clean = Math.min(MAX_STAT, clean + CARE_POINTS);
            case 2 -> food = Math.min(MAX_STAT, food + CARE_POINTS);
            case 3 -> rest = Math.min(MAX_STAT, rest + CARE_POINTS);
            default -> {
                return;
            }
        }

        ModernPuffleOperations.setStats(puffle.withStats(food, play, rest, clean));
    }

    private static Map<String, Object> giveCoins(PenguinData penguin, int amount) {
        Map<String, Object> reward = new HashMap<>();
        reward.put("type", "coins");
        reward.put("amount", amount);
        reward.put("coins", PenguinOperations.addCoins(SCHEMA, penguin.getId(), amount));

        return reward;
    }

    private static Map<String, Object> giveItem(PenguinData penguin, int itemId) {
        ItemData item = InventoryOperations.getItem(SCHEMA, itemId);
        if(item == null || ownsItem(penguin, itemId)) {
            return null;
        }

        InventoryOperations.buyItem(SCHEMA, penguin.getId(), new ItemData(item.id(), item.name(), item.type(), 0, item.member()));

        Map<String, Object> reward = new HashMap<>();
        reward.put("type", "item");
        reward.put("id", item.id());
        reward.put("name", item.name());

        return reward;
    }

    private static boolean ownsItem(PenguinData penguin, int itemId) {
        ItemData item = InventoryOperations.getItem(SCHEMA, itemId);
        if(item == null) {
            return false;
        }

        return InventoryOperations.hasItem(SCHEMA, penguin.getId(), itemId, item.type());
    }

    private static void send(PenguinData penguin, RainbowPuffleQuestData quest, Map<String, Object> reward, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> message = buildState(penguin, quest);
        message.put("reward", reward);
        messagingTemplate.convertAndSendToUser(WORLD.getUser(penguin.getUsername()), QUEUE, message);
    }

    private static Map<String, Object> buildState(PenguinData penguin, RainbowPuffleQuestData quest) {
        List<Map<String, Object>> tasks = new ArrayList<>();
        for(int i = 0; i < TASK_COUNT; i++) {
            boolean completed = i < quest.currentTask();
            Map<String, Object> task = new HashMap<>();
            task.put("completed", completed);
            task.put("coin", getCollectState(quest.coinsCollected().contains(i), completed));
            task.put("item", getCollectState(ownsItem(penguin, TASK_ITEMS[i]), completed && penguin.isMember()));
            tasks.add(task);
        }

        Map<String, Object> state = new HashMap<>();
        state.put("currTask", Math.min(quest.currentTask(), TASK_COUNT - 1));
        state.put("tasks", tasks);
        state.put("bonus", getCollectState(quest.bonusCollected(), quest.currentTask() >= TASK_COUNT));
        state.put("bonusItemOwned", ownsItem(penguin, BONUS_ITEM));
        state.put("cannon", quest.adoptable() || quest.questsDone() > 0);
        state.put("adoptable", quest.adoptable() && !ownsRainbowPuffle(penguin));
        state.put("questsDone", quest.questsDone());
        state.put("remaining", getRemaining(penguin, quest));
        state.put("member", penguin.isMember());

        return state;
    }

    private static int getCollectState(boolean collected, boolean available) {
        if(collected) {
            return 2;
        }

        if(available) {
            return 1;
        }

        return 0;
    }
}
