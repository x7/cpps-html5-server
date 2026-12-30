package org.awesome.game.quests;

import org.awesome.database.Database;
import org.awesome.database.operations.IglooInventoryOperations;
import org.awesome.database.operations.IntroQuestOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.dto.IglooItemData;
import org.awesome.dto.ItemData;
import org.awesome.dto.PenguinData;
import org.awesome.game.items.ItemWhitelist;
import org.awesome.game.puffles.modern.ModernPuffleShop;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.Messenger;

import java.util.Map;

public class IntroQuests {
    private static final String SCHEMA = Database.MODERN;

    private static final int SHOPPING = 1;
    private static final int PUFFLE = 2;
    private static final int IGLOO = 3;

    private static final int AVAILABLE = 1;
    private static final int COMPLETE = 2;
    private static final int CLAIMED = 3;

    private static final int INSTA_HERO = 24023;
    private static final int POLKA_PUFFLE_HAT = 142;
    private static final int TABLE_FOR_TWO = 2166;

    public static void sendQuests(PenguinData penguin) {
        send(penguin, 0);
    }

    public static void start(PenguinData penguin) {
        if(IntroQuestOperations.completeIntro(penguin.getId())) {
            IntroQuestOperations.addQuest(penguin.getId(), SHOPPING, AVAILABLE);
            IntroQuestOperations.addQuest(penguin.getId(), PUFFLE, AVAILABLE);
            IntroQuestOperations.addQuest(penguin.getId(), IGLOO, AVAILABLE);
        }

        sendQuests(penguin);
    }

    public static void visitRoom(PenguinData penguin, String roomName) {
        int questId = findQuest(penguin, roomName);
        if(questId == 0 || !IntroQuestOperations.moveQuest(penguin.getId(), questId, AVAILABLE, COMPLETE)) {
            return;
        }

        send(penguin, questId);
    }

    public static void claimReward(PenguinData penguin, int questId) {
        if(IntroQuestOperations.moveQuest(penguin.getId(), questId, COMPLETE, CLAIMED)) {
            giveReward(penguin, questId);
        }

        sendQuests(penguin);
    }

    private static int findQuest(PenguinData penguin, String roomName) {
        return switch(roomName) {
            case "ClothesShopScene" -> SHOPPING;
            case "PetShopScene" -> PUFFLE;
            default -> isOwnIgloo(penguin, roomName) ? IGLOO : 0;
        };
    }

    private static boolean isOwnIgloo(PenguinData penguin, String roomName) {
        return RoomManager.isIgloo(roomName) && RoomManager.getRoomOwner(roomName).equals(penguin.getUsername());
    }

    private static void giveReward(PenguinData penguin, int questId) {
        switch(questId) {
            case SHOPPING -> giveShirt(penguin);
            case PUFFLE -> {
                ModernPuffleShop.giveItem(penguin.getId(), POLKA_PUFFLE_HAT, 1);
                ModernPuffleShop.sendInventory(penguin, null, null);
            }
            case IGLOO -> giveTable(penguin);
        }
    }

    private static void giveShirt(PenguinData penguin) {
        ItemData shirt = InventoryOperations.getItem(SCHEMA, INSTA_HERO);
        if(shirt != null && ItemWhitelist.canEarn(SCHEMA, ItemWhitelist.ITEMS, INSTA_HERO)) {
            InventoryOperations.addItem(SCHEMA, penguin.getId(), INSTA_HERO, shirt.type());
        }
    }

    private static void giveTable(PenguinData penguin) {
        IglooItemData table = IglooInventoryOperations.getItem(SCHEMA, ItemWhitelist.FURNITURE, TABLE_FOR_TWO);
        if(table != null && ItemWhitelist.canEarn(SCHEMA, ItemWhitelist.FURNITURE, TABLE_FOR_TWO)) {
            IglooInventoryOperations.buyItem(SCHEMA, penguin.getId(), table);
        }
    }

    private static void send(PenguinData penguin, int justCompleted) {
        Messenger.sendToPlayer(GameWorld.MODERN, penguin.getUsername(), "intro_quests", Map.of(
            "completedIntro", IntroQuestOperations.hasCompletedIntro(penguin.getId()),
            "quests", IntroQuestOperations.getQuests(penguin.getId()),
            "justCompleted", justCompleted
        ));
    }
}
