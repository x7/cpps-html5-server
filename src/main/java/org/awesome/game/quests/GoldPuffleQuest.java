package org.awesome.game.quests;

import org.awesome.database.Database;
import org.awesome.database.operations.GoldPuffleQuestOperations;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.game.puffles.PuffleRoom;
import org.awesome.game.puffles.modern.ModernPuffleManager;
import org.awesome.game.puffles.modern.PuffleCatalog;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.websocket.Messenger;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;

public class GoldPuffleQuest {
    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final String BERRY_ROOM = "PetShopScene";
    private static final String JACKHAMMER_ROOM = "CaveMineScene";
    private static final int GOLD_BERRY = 126;
    private static final int NUGGETS_NEEDED = 15;
    private static final int MAX_NUGGETS_PER_DIG = 3;

    private static final Map<String, Integer> goldenPuffles = new ConcurrentHashMap<>();

    public static void sendQuest(PenguinData penguin) {
        sendNuggets(penguin, GoldPuffleQuestOperations.getNuggets(penguin.getId()));
    }

    public static void feedBerry(PenguinData penguin) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle == null || !penguin.isMember() || !isInRoom(penguin, BERRY_ROOM)) {
            return;
        }

        int coins = PenguinOperations.spendCoins(Database.MODERN, penguin.getId(), PuffleCatalog.getItem(GOLD_BERRY).path("cost").asInt());
        if(coins < 0) {
            ModernPuffleManager.sendNotEnoughCoins(penguin);
            return;
        }

        goldenPuffles.put(penguin.getUsername(), puffle.id());
        ModernPuffleManager.refreshWalkingPuffle(penguin, puffle, "gold_berry", Map.of("coins", coins));
    }

    public static void reveal(PenguinData penguin) {
        boolean hasRoom = ModernPuffleOperations.getPuffles(penguin.getId()).size() < ModernPuffleManager.MAX_PUFFLES;
        if(!hasRoom || !penguin.isMember() || !canAdopt(penguin) || !isInRoom(penguin, JACKHAMMER_ROOM)) {
            sendQuest(penguin);
            return;
        }

        PuffleRoom.MODERN.send(penguin.getUsername(), 0, "gold_puffle_reveal", Map.of());
    }

    public static boolean canAdopt(PenguinData penguin) {
        return GoldPuffleQuestOperations.getNuggets(penguin.getId()) >= NUGGETS_NEEDED;
    }

    public static boolean payAdoption(PenguinData penguin) {
        return GoldPuffleQuestOperations.spendNuggets(penguin.getId(), NUGGETS_NEEDED);
    }

    public static void refundAdoption(PenguinData penguin) {
        GoldPuffleQuestOperations.addNuggets(penguin.getId(), NUGGETS_NEEDED, NUGGETS_NEEDED);
    }

    public static boolean isGolden(String username, int puffleId) {
        return goldenPuffles.getOrDefault(username, 0) == puffleId;
    }

    public static void stopGoldenState(String username) {
        goldenPuffles.remove(username);
    }

    public static boolean canDigNuggets(PenguinData penguin, ModernPuffleData puffle) {
        return isGolden(penguin.getUsername(), puffle.id()) && !canAdopt(penguin);
    }

    public static int digNuggets(PenguinData penguin) {
        int found = ThreadLocalRandom.current().nextInt(1, MAX_NUGGETS_PER_DIG + 1);
        int amount = Math.min(found, NUGGETS_NEEDED - GoldPuffleQuestOperations.getNuggets(penguin.getId()));
        sendNuggets(penguin, GoldPuffleQuestOperations.addNuggets(penguin.getId(), amount, NUGGETS_NEEDED));

        return amount;
    }

    private static boolean isInRoom(PenguinData penguin, String roomName) {
        Room room = WORLD.getServerManager().getPlayerRoom(penguin.getUsername());

        return room != null && roomName.equals(room.getRoomName());
    }

    private static void sendNuggets(PenguinData penguin, int nuggets) {
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "gold_puffle_quest", Map.of("nuggets", nuggets));
    }
}
