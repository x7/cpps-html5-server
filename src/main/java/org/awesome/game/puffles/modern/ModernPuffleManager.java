package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.puffles.PuffleRoom;
import org.awesome.game.quests.GoldPuffleQuest;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.Messenger;
import org.awesome.websocket.packets.player.UpdateClothingPacket;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static org.awesome.game.puffles.PuffleHelper.clamp;

public class ModernPuffleManager {
    public static final int MAX_PUFFLES = 75;
    private static final int MAX_IGLOO_PUFFLES = 10;
    private static final int SLEEP_ITEM = 37;
    private static final String FOOD_STATION_ROOM = "PizzaParlorScene";
    private static final Set<Integer> FOOD_STATION_ITEMS = Set.of(7, 117, 119);
    private static final Map<String, Integer> STATION_ITEMS = Map.of("food", 129, "play", 130, "clean", 131, "rest", 132);
    private static final Map<String, Set<String>> HOTEL_STATIONS = Map.of(
        "PuffleHotelLobbyScene", Set.of("food", "rest"),
        "PuffleHotelSpaScene", Set.of("play", "clean"),
        "PuffleHotelRoofScene", Set.of("food", "rest", "play", "clean")
    );
    private static final Set<Integer> PUFFLE_HAND_ITEMS = Set.of(750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 1235, 5060, 5230);
    private static final GameWorld WORLD = GameWorld.MODERN;

    public static void sendPuffles(PenguinData penguin) {
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffles", Map.of(
            "puffles", ModernPuffleOperations.getPuffles(penguin.getId()).stream().map(puffle -> toMap(penguin, puffle)).toList(),
            "items", ModernPuffleShop.getInventory(penguin.getId()),
            "digCooldown", PuffleDig.getCooldown(penguin.getUsername())
        ));
    }

    public static void setWalking(PenguinData penguin, ModernPuffleData puffle, boolean walking) {
        ModernPuffleData walkingPuffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        boolean alreadyWalking = walkingPuffle != null && walkingPuffle.id() == puffle.id();
        if(walking == alreadyWalking || (walkingPuffle != null && !returnHome(penguin, walkingPuffle, puffle))) {
            return;
        }

        ModernPuffleOperations.setWalking(penguin.getId(), puffle.id(), walking);
        PuffleRoom.MODERN.forgetPosition(puffle.id());
        GoldPuffleQuest.stopGoldenState(penguin.getUsername());
        ModernPuffleData updatedPuffle = ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id());
        setPlayerPuffle(penguin.getUsername(), walking ? toMap(penguin, updatedPuffle) : null);
        if(walking && isPuffleHandItem(penguin.getItem("hand"))) {
            UpdateClothingPacket.setItem(WORLD, penguin.getUsername(), "hand", 0);
        }

        Map<String, Object> details = new HashMap<>();
        if(walking && walkingPuffle != null) {
            details.put("previous", createRoomPuffle(ModernPuffleOperations.getPuffle(penguin.getId(), walkingPuffle.id())));
        }

        sendUpdate(penguin, updatedPuffle, "walk", details);
    }

    public static void stopWalking(PenguinData penguin) {
        ModernPuffleData walkingPuffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(walkingPuffle != null) {
            setWalking(penguin, walkingPuffle, false);
        }
    }

    public static boolean isPuffleHandItem(int itemId) {
        return PUFFLE_HAND_ITEMS.contains(itemId);
    }

    private static boolean returnHome(PenguinData penguin, ModernPuffleData puffle, ModernPuffleData nextPuffle) {
        String roomName = getRoomName(penguin);
        boolean inIgloo = RoomManager.isIgloo(roomName);
        boolean iglooFull = isIglooFull(penguin, nextPuffle);
        if(inIgloo && iglooFull) {
            sendIglooFull(penguin);
            return false;
        }

        boolean toBackyard = RoomManager.isBackyard(roomName) || (!inIgloo && (puffle.backyard() || iglooFull));
        ModernPuffleOperations.setBackyard(puffle.id(), toBackyard);

        return true;
    }

    public static void showFrame(PenguinData penguin, ModernPuffleData puffle, int frame) {
        sendUpdate(penguin, puffle, "frame", Map.of("frame", frame));
    }

    public static void care(PenguinData penguin, ModernPuffleData puffle, int itemId, String action) {
        JsonNode item = PuffleCatalog.getItem(itemId);
        if(item == null || !item.has("effect") || STATION_ITEMS.containsValue(itemId)) {
            return;
        }

        int cost = item.path("cost").asInt();
        Integer coins = null;
        if(cost > 0 && !ModernPuffleOperations.getItems(penguin.getId()).containsKey(itemId)) {
            if(ModernPuffleShop.isMembersOnly(penguin, item)) {
                sendError(penguin, ErrorKey.NOT_MEMBER);
                return;
            }

            coins = ModernPuffleOperations.buyItem(penguin.getId(), itemId, 1, cost, ModernPuffleShop.MAX_ITEMS);
            if(coins < 0) {
                sendNotEnoughCoins(penguin);
                return;
            }
        }

        if("food".equals(item.path("type").asText()) && cost > 0) {
            ModernPuffleOperations.useItem(penguin.getId(), itemId);
        }

        ModernPuffleData updatedPuffle = applyItem(puffle, item, itemId);
        ModernPuffleOperations.setStats(updatedPuffle);

        Map<String, Object> details = new HashMap<>();
        details.put("item", itemId);
        details.put("type", item.path("type").asText());
        details.put("play", item.path("play").asText());
        details.put("celebration", updatedPuffle.isFull());
        if(coins != null) {
            details.put("coins", coins);
        }

        sendUpdate(penguin, updatedPuffle, action, details);
        ModernPuffleShop.sendInventory(penguin, coins, null);
    }

    public static void play(PenguinData penguin, ModernPuffleData puffle) {
        care(penguin, puffle, PuffleCatalog.getFavouriteToy(puffle.getKind()), "play");
    }

    public static void rest(PenguinData penguin, ModernPuffleData puffle) {
        care(penguin, puffle, SLEEP_ITEM, "rest");
    }

    public static void orderFood(PenguinData penguin, int itemId) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(!FOOD_STATION_ROOM.equals(getRoomName(penguin)) || puffle == null || !FOOD_STATION_ITEMS.contains(itemId)) {
            return;
        }

        JsonNode item = PuffleCatalog.getItem(itemId);
        if(ModernPuffleShop.isMembersOnly(penguin, item)) {
            sendError(penguin, ErrorKey.NOT_MEMBER);
            return;
        }

        int coins = PenguinOperations.spendCoins(WORLD.getSchema(), penguin.getId(), item.path("cost").asInt());
        if(coins < 0) {
            sendNotEnoughCoins(penguin);
            return;
        }

        ModernPuffleData updatedPuffle = applyItem(puffle, item, itemId);
        ModernPuffleOperations.setStats(updatedPuffle);
        sendUpdate(penguin, updatedPuffle, "eat", Map.of("item", itemId, "coins", coins));
    }

    public static void useStation(PenguinData penguin, String stat) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        Set<String> stations = HOTEL_STATIONS.getOrDefault(getRoomName(penguin), Set.of());
        if(puffle == null || !stations.contains(stat)) {
            return;
        }

        int itemId = STATION_ITEMS.get(stat);
        ModernPuffleData updatedPuffle = applyItem(puffle, PuffleCatalog.getItem(itemId), itemId);
        ModernPuffleOperations.setStats(updatedPuffle);
        sendUpdate(penguin, updatedPuffle, "station", Map.of("stat", stat));
    }

    private static String getRoomName(PenguinData penguin) {
        Room room = WORLD.getServerManager().getPlayerRoom(penguin.getUsername());

        return room == null ? "" : room.getRoomName();
    }

    private static ModernPuffleData applyItem(ModernPuffleData puffle, JsonNode item, int itemId) {
        if(itemId == PuffleCatalog.getFavouriteFood(puffle.getKind())) {
            return puffle.withStats(100, 100, 100, 100);
        }

        JsonNode effect = item.path("effect");

        return puffle.withStats(
            clamp(puffle.food() + effect.path("food").asInt(), 0),
            clamp(puffle.play() + effect.path("play").asInt(), 0),
            clamp(puffle.rest() + effect.path("rest").asInt(), 0),
            clamp(puffle.clean() + effect.path("clean").asInt(), 0)
        );
    }

    public static void setHat(PenguinData penguin, ModernPuffleData puffle, int hatId) {
        if(hatId != 0 && !ModernPuffleOperations.getItems(penguin.getId()).containsKey(hatId)) {
            return;
        }

        ModernPuffleOperations.setHat(puffle.id(), hatId);
        ModernPuffleData updatedPuffle = ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id());
        if(updatedPuffle.walking()) {
            setPlayerPuffle(penguin.getUsername(), toMap(penguin, updatedPuffle));
        }

        sendUpdate(penguin, updatedPuffle, "hat", Map.of());
    }

    public static void refreshWalkingPuffle(PenguinData penguin, ModernPuffleData puffle, String action, Map<String, Object> details) {
        setPlayerPuffle(penguin.getUsername(), toMap(penguin, puffle));
        sendUpdate(penguin, puffle, action, details);
    }

    public static void swapRoom(PenguinData penguin, ModernPuffleData puffle, boolean backyard) {
        if(!backyard && isIglooFull(penguin, puffle)) {
            sendIglooFull(penguin);
            return;
        }

        ModernPuffleOperations.setBackyard(puffle.id(), backyard);
        PuffleRoom.MODERN.forgetPosition(puffle.id());
        sendUpdate(penguin, ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id()), "swap", Map.of());
    }

    public static void returnPuffle(PenguinData penguin, ModernPuffleData puffle) {
        ModernPuffleOperations.deletePuffle(puffle.id());
        PuffleRoom.MODERN.forgetPosition(puffle.id());
        if(puffle.walking()) {
            setPlayerPuffle(penguin.getUsername(), null);
        }

        sendUpdate(penguin, puffle, "return", Map.of());
    }

    public static void doTrick(PenguinData penguin, int trickId) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle != null) {
            PuffleRoom.MODERN.send(penguin.getUsername(), puffle.id(), "puffle_trick", Map.of("trick", trickId));
        }
    }

    public static List<Map<String, Object>> getRoomPuffles(String owner, boolean backyard) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(WORLD.getSchema(), owner);
        if(penguin == null) {
            return List.of();
        }

        return ModernPuffleOperations.getPuffles(penguin.getId()).stream()
            .filter(puffle -> !puffle.walking() && puffle.backyard() == backyard)
            .map(ModernPuffleManager::createRoomPuffle)
            .toList();
    }

    public static Map<String, Object> getWalkingPuffle(PenguinData penguin) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());

        return puffle == null ? null : toMap(penguin, puffle);
    }

    public static void moveExtraPuffleToBackyard(PenguinData penguin) {
        List<ModernPuffleData> iglooPuffles = getIglooPuffles(penguin);
        if(iglooPuffles.size() > MAX_IGLOO_PUFFLES) {
            ModernPuffleOperations.setBackyard(iglooPuffles.get(0).id(), true);
        }
    }

    private static boolean isIglooFull(PenguinData penguin, ModernPuffleData movingPuffle) {
        return getIglooPuffles(penguin).stream().filter(puffle -> puffle.id() != movingPuffle.id()).count() >= MAX_IGLOO_PUFFLES;
    }

    private static List<ModernPuffleData> getIglooPuffles(PenguinData penguin) {
        return ModernPuffleOperations.getPuffles(penguin.getId()).stream().filter(ModernPuffleData::isInIgloo).toList();
    }

    private static void setPlayerPuffle(String username, Map<String, Object> puffle) {
        Player player = WORLD.getServerManager().getPlayer(username);
        if(player != null) {
            player.setPuffle(puffle);
        }
    }

    private static Map<String, Object> createRoomPuffle(ModernPuffleData puffle) {
        return PuffleRoom.MODERN.addPosition(puffle.toMap());
    }

    private static Map<String, Object> toMap(PenguinData penguin, ModernPuffleData puffle) {
        Map<String, Object> details = puffle.toMap();
        details.put("golden", GoldPuffleQuest.isGolden(penguin.getUsername(), puffle.id()));

        return details;
    }

    private static void sendIglooFull(PenguinData penguin) {
        sendError(penguin, ErrorKey.IGLOO_PUFFLE_LIMIT);
    }

    public static void sendNotEnoughCoins(PenguinData penguin) {
        sendError(penguin, ErrorKey.NOT_ENOUGH_COINS);
    }

    private static void sendError(PenguinData penguin, ErrorKey error) {
        Messenger.sendToPlayer(WORLD, penguin.getUsername(), "puffle_update", Map.of("errorKey", error.getKey(), "max", MAX_IGLOO_PUFFLES));
    }

    private static void sendUpdate(PenguinData penguin, ModernPuffleData puffle, String action, Map<String, Object> details) {
        Map<String, Object> update = new HashMap<>(details);
        update.put("action", action);
        update.put("puffle", toMap(penguin, puffle));
        PuffleRoom.MODERN.send(penguin.getUsername(), puffle.id(), "puffle_update", update);
    }
}
