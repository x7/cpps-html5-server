package org.awesome.game.puffles.modern;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.annotation.PostConstruct;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mail.MailManager;
import org.awesome.game.puffles.PuffleManager;
import org.awesome.game.quests.RainbowPuffleQuest;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.player.UpdateClothingPacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import static org.awesome.game.puffles.PuffleRoom.clamp;
import static org.awesome.game.puffles.PuffleRoom.createMessage;
import static org.awesome.game.puffles.PuffleRoom.sendToRoom;

@Component
public class ModernPuffleManager {
    public static final int MAX_PUFFLES = 75;
    public static final int MAX_IGLOO_PUFFLES = 10;
    public static final int MAX_FREE_PUFFLES = 2;
    public static final int MAX_ITEMS = 100;
    public static final int MAX_HATS = 75;
    public static final List<Integer> BASIC_ITEMS = List.of(1, 8, 37);

    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final Set<Integer> PUFFLE_HAND_ITEMS = Set.of(750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 1235, 5060, 5230);
    private static final int ADOPT_POSTCARD = 111;
    private static final int SLEEP_ITEM = 37;
    private static final int STARTER_FOOD = 3;
    private static final int STARTER_FOOD_COUNT = 5;
    private static final int STARTER_SNACK = 79;
    private static final Set<Integer> QUEST_TYPES = Set.of(10, 11);
    private static final int RAINBOW_TYPE = 10;
    private static final long DECAY_SECONDS = 1800;
    private static final String UPDATE_QUEUE = "/queue/puffle_update";
    private static final String MOVE_QUEUE = "/queue/puffle_move";

    private static final Map<Integer, int[]> positions = new ConcurrentHashMap<>();
    private final ScheduledExecutorService decay = Executors.newSingleThreadScheduledExecutor();

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @PostConstruct
    private void init() {
        decay.scheduleAtFixedRate(() -> {
            try {
                decayWorld();
            } catch (Exception error) {
                System.out.println(error);
                System.out.println("Error running modern puffle decay");
            }
        }, DECAY_SECONDS, DECAY_SECONDS, TimeUnit.SECONDS);
    }

    public static void sendPuffles(PenguinData penguin, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("puffles", toMaps(ModernPuffleOperations.getPuffles(penguin.getId())));
        ret.put("items", getInventory(penguin.getId()));
        ret.put("digCooldown", PuffleDig.getCooldown(penguin.getUsername()));
        sendToUser(penguin.getUsername(), "/queue/puffles", ret, messagingTemplate);
    }

    public static Map<String, Object> checkName(String name) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("name", name);
        ret.put("valid", PuffleManager.checkName(WORLD, name.trim()) == null);

        return ret;
    }

    public static Map<String, Object> adopt(PenguinData penguin, int type, int subtype, String rawName, SimpMessagingTemplate messagingTemplate) {
        String name = rawName.trim();
        int kind = subtype > 0 ? subtype : type;
        JsonNode puffle = PuffleCatalog.getPuffle(kind);
        ErrorKey error = checkAdopt(penguin, type, puffle);
        if(error == null) {
            error = PuffleManager.checkName(WORLD, name);
        }

        if(error != null) {
            return createAdoptResponse(error, penguin.getCoins(), null);
        }

        String puffleName = name.substring(0, 1).toUpperCase() + name.substring(1).toLowerCase();
        int[] adopted = ModernPuffleOperations.adoptPuffle(penguin.getId(), puffleName, type, subtype, puffle.path("cost").asInt(), MAX_PUFFLES);
        if(adopted == null) {
            return createAdoptResponse(ErrorKey.NOT_ENOUGH_COINS, penguin.getCoins(), null);
        }

        if(subtype == 0) {
            giveItem(penguin.getId(), STARTER_FOOD, STARTER_FOOD_COUNT);
            giveItem(penguin.getId(), STARTER_SNACK, 1);
            giveItem(penguin.getId(), PuffleCatalog.getFavouriteToy(kind), 1);
        }

        if(type == RAINBOW_TYPE) {
            RainbowPuffleQuest.finishAdoption(penguin);
        }

        relocateIglooPuffles(penguin.getId());
        MailManager.sendSystemPostcard(WORLD, penguin.getId(), penguin.getUsername(), ADOPT_POSTCARD, puffleName, messagingTemplate);

        Map<String, Object> ret = createAdoptResponse(null, adopted[1], ModernPuffleOperations.getPuffle(penguin.getId(), adopted[0]).toMap());
        ret.put("items", getInventory(penguin.getId()));

        return ret;
    }

    public static void walk(PenguinData penguin, ModernPuffleData puffle, boolean walking, SimpMessagingTemplate messagingTemplate) {
        ModernPuffleData current = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(walking && current != null && current.id() == puffle.id()) {
            return;
        }

        if(!walking && (current == null || current.id() != puffle.id())) {
            return;
        }

        if(current != null && !returnHome(penguin, current, messagingTemplate)) {
            return;
        }

        ModernPuffleOperations.setWalking(penguin.getId(), puffle.id(), walking);
        positions.remove(puffle.id());

        ModernPuffleData updated = ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id());
        setPlayerPuffle(penguin.getUsername(), walking ? updated.toMap() : null);
        if(walking && isPuffleHandItem(penguin.getItem("hand"))) {
            UpdateClothingPacket.setItem(WORLD, penguin.getUsername(), "hand", 0, messagingTemplate);
        }

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", "walk");
        ret.put("puffle", updated.toMap());
        if(current != null && walking) {
            ret.put("previous", toRoomMap(ModernPuffleOperations.getPuffle(penguin.getId(), current.id())));
        }

        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
    }

    public static boolean isPuffleHandItem(int itemId) {
        return PUFFLE_HAND_ITEMS.contains(itemId);
    }

    public static void stopWalking(String username, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(username);
        ModernPuffleData current = penguin == null ? null : ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(current == null) {
            return;
        }

        walk(penguin, current, false, messagingTemplate);
    }

    public static void move(PenguinData penguin, ModernPuffleData puffle, int x, int y, SimpMessagingTemplate messagingTemplate) {
        positions.put(puffle.id(), new int[] { x, y });

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("x", x);
        ret.put("y", y);
        sendToRoom(WORLD, penguin.getUsername(), MOVE_QUEUE, ret, messagingTemplate);
    }

    public static void showFrame(PenguinData penguin, ModernPuffleData puffle, int frame, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", "frame");
        ret.put("frame", frame);
        ret.put("puffle", puffle.toMap());
        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
    }

    public static void sendToUser(String username, String queue, Map<String, Object> message, SimpMessagingTemplate messagingTemplate) {
        messagingTemplate.convertAndSendToUser(WORLD.getUser(username), queue, message);
    }

    public static void care(PenguinData penguin, ModernPuffleData puffle, int itemId, String action, SimpMessagingTemplate messagingTemplate) {
        JsonNode item = PuffleCatalog.getItem(itemId);
        if(item == null || item.path("effect").isMissingNode()) {
            return;
        }

        Map<Integer, Integer> owned = ModernPuffleOperations.getItems(penguin.getId());
        int cost = item.path("cost").asInt();
        Integer coins = null;
        if(cost > 0 && !owned.containsKey(itemId)) {
            coins = ModernPuffleOperations.buyItem(penguin.getId(), itemId, 1, cost, MAX_ITEMS);
            if(coins < 0) {
                sendError(penguin.getUsername(), ErrorKey.NOT_ENOUGH_COINS, messagingTemplate);
                return;
            }
        }

        if("food".equals(item.path("type").asText()) && cost > 0) {
            ModernPuffleOperations.useItem(penguin.getId(), itemId);
        }

        ModernPuffleData updated = applyItem(puffle, item, itemId);
        ModernPuffleOperations.setStats(updated);

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", action);
        ret.put("item", itemId);
        ret.put("type", item.path("type").asText());
        ret.put("play", item.path("play").asText());
        ret.put("puffle", updated.toMap());
        ret.put("celebration", updated.isFull());
        ret.put("coins", coins);
        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
        sendInventory(penguin, coins, null, messagingTemplate);
    }

    public static void play(PenguinData penguin, ModernPuffleData puffle, SimpMessagingTemplate messagingTemplate) {
        care(penguin, puffle, PuffleCatalog.getFavouriteToy(puffle.getKind()), "play", messagingTemplate);
    }

    public static void rest(PenguinData penguin, ModernPuffleData puffle, SimpMessagingTemplate messagingTemplate) {
        care(penguin, puffle, SLEEP_ITEM, "rest", messagingTemplate);
    }

    public static Map<String, Object> buyInfo(PenguinData penguin, int itemId) {
        JsonNode item = PuffleCatalog.getItem(itemId);
        if(item == null) {
            return Map.of("errorKey", ErrorKey.ITEM_NOT_EXIST.getKey());
        }

        Map<String, Object> ret = new HashMap<>();
        ret.put("item_id", itemId);
        ret.put("name", item.path("name").asText());
        ret.put("asset", item.path("asset").asText());
        ret.put("cost", item.path("cost").asInt());
        ret.put("errorKey", getBuyError(penguin, item));

        return ret;
    }

    public static void buyItem(PenguinData penguin, int itemId, SimpMessagingTemplate messagingTemplate) {
        JsonNode item = PuffleCatalog.getItem(itemId);
        if(item == null) {
            sendInventory(penguin, null, ErrorKey.ITEM_NOT_EXIST, messagingTemplate);
            return;
        }

        ErrorKey error = getBuyError(penguin, item);
        if(error != null) {
            sendInventory(penguin, null, error, messagingTemplate);
            return;
        }

        int coins = ModernPuffleOperations.buyItem(penguin.getId(), item.path("parent").asInt(), item.path("quantity").asInt(), item.path("cost").asInt(), getMaxItems(item));
        if(coins < 0) {
            sendInventory(penguin, null, ErrorKey.NOT_ENOUGH_COINS, messagingTemplate);
            return;
        }

        Map<String, Object> ret = new HashMap<>();
        ret.put("items", getInventory(penguin.getId()));
        ret.put("coins", coins);
        ret.put("bought", item.path("name").asText());
        sendToUser(penguin.getUsername(), "/queue/puffle_items", ret, messagingTemplate);
    }

    private static ErrorKey getBuyError(PenguinData penguin, JsonNode item) {
        if(item.path("member").asBoolean() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        if(penguin.getCoins() < item.path("cost").asInt()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        int max = getMaxItems(item);
        if(ModernPuffleOperations.getItems(penguin.getId()).getOrDefault(item.path("parent").asInt(), 0) < max) {
            return null;
        }

        if(max == 1) {
            return ErrorKey.ITEM_IN_HOUSE;
        }

        return "head".equals(item.path("type").asText()) ? ErrorKey.MAX_PUFFLE_HAT_ITEM : ErrorKey.MAX_PUFFLE_CARE_ITEM;
    }

    private static int getMaxItems(JsonNode item) {
        if("superplay".equals(item.path("play").asText())) {
            return 1;
        }

        return "head".equals(item.path("type").asText()) ? MAX_HATS : MAX_ITEMS;
    }

    public static void setHat(PenguinData penguin, ModernPuffleData puffle, int hatId, SimpMessagingTemplate messagingTemplate) {
        if(hatId != 0 && !ModernPuffleOperations.getItems(penguin.getId()).containsKey(hatId)) {
            return;
        }

        ModernPuffleOperations.setHat(puffle.id(), hatId);
        ModernPuffleData updated = ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id());
        if(updated.walking()) {
            setPlayerPuffle(penguin.getUsername(), updated.toMap());
        }

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", "hat");
        ret.put("puffle", updated.toMap());
        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
    }

    public static void swapRoom(PenguinData penguin, ModernPuffleData puffle, boolean backyard, SimpMessagingTemplate messagingTemplate) {
        if(!backyard && countIglooPuffles(penguin.getId(), puffle.id()) >= MAX_IGLOO_PUFFLES) {
            sendError(penguin.getUsername(), ErrorKey.PUFFLE_LIMIT_M, messagingTemplate);
            return;
        }

        ModernPuffleOperations.setBackyard(puffle.id(), backyard);
        positions.remove(puffle.id());

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", "swap");
        ret.put("puffle", ModernPuffleOperations.getPuffle(penguin.getId(), puffle.id()).toMap());
        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
    }

    public static void returnPuffle(PenguinData penguin, ModernPuffleData puffle, SimpMessagingTemplate messagingTemplate) {
        ModernPuffleOperations.deletePuffle(puffle.id());
        positions.remove(puffle.id());
        if(puffle.walking()) {
            setPlayerPuffle(penguin.getUsername(), null);
        }

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("action", "return");
        ret.put("puffle", puffle.toMap());
        sendToRoom(WORLD, penguin.getUsername(), UPDATE_QUEUE, ret, messagingTemplate);
    }

    public static void trick(PenguinData penguin, int trickId, SimpMessagingTemplate messagingTemplate) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle == null) {
            return;
        }

        Map<String, Object> ret = createMessage(penguin.getUsername(), puffle.id());
        ret.put("trick", trickId);
        sendToRoom(WORLD, penguin.getUsername(), "/queue/puffle_trick", ret, messagingTemplate);
    }

    public static List<Map<String, Object>> getRoomPuffles(String owner, boolean backyard) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(WORLD.getSchema(), owner);
        if(penguin == null) {
            return List.of();
        }

        List<Map<String, Object>> ret = new ArrayList<>();
        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(penguin.getId())) {
            if(puffle.walking() || puffle.backyard() != backyard) {
                continue;
            }

            ret.add(toRoomMap(puffle));
        }

        return ret;
    }

    public static Map<String, Object> getWalkingPuffle(PenguinData penguin) {
        ModernPuffleData puffle = ModernPuffleOperations.getWalkingPuffle(penguin.getId());
        if(puffle == null) {
            return null;
        }

        return puffle.toMap();
    }

    public static Map<Integer, Integer> getInventory(int ownerId) {
        Map<Integer, Integer> ret = new HashMap<>();
        for(int itemId : BASIC_ITEMS) {
            ret.put(itemId, 1);
        }

        ret.putAll(ModernPuffleOperations.getItems(ownerId));

        return ret;
    }

    public static void giveItem(int ownerId, int itemId, int quantity) {
        ModernPuffleOperations.buyItem(ownerId, itemId, quantity, 0, MAX_ITEMS);
    }

    public static void sendError(String username, ErrorKey error, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("errorKey", error.getKey());
        ret.put("max", MAX_PUFFLES);
        sendToUser(username, UPDATE_QUEUE, ret, messagingTemplate);
    }

    private static boolean returnHome(PenguinData penguin, ModernPuffleData puffle, SimpMessagingTemplate messagingTemplate) {
        Room room = WORLD.getRoomManager().getRoomByPlayerUsername(penguin.getUsername());
        String roomName = room == null ? "" : room.getRoomName();
        boolean toBackyard = RoomManager.isBackyard(roomName) || (!RoomManager.isIgloo(roomName) && puffle.backyard());
        if(!toBackyard && countIglooPuffles(penguin.getId(), puffle.id()) >= MAX_IGLOO_PUFFLES) {
            sendError(penguin.getUsername(), ErrorKey.PUFFLE_LIMIT_M, messagingTemplate);
            return false;
        }

        ModernPuffleOperations.setBackyard(puffle.id(), toBackyard);

        return true;
    }

    private static ModernPuffleData applyItem(ModernPuffleData puffle, JsonNode item, int itemId) {
        if(itemId == PuffleCatalog.getFavouriteFood(puffle.getKind())) {
            return puffle.withStats(100, 100, 100, 100);
        }

        JsonNode effect = item.path("effect");

        return puffle.withStats(clamp(puffle.food() + effect.path("food").asInt(), 0), clamp(puffle.play() + effect.path("play").asInt(), 0),
            clamp(puffle.rest() + effect.path("rest").asInt(), 0), clamp(puffle.clean() + effect.path("clean").asInt(), 0));
    }

    private static boolean canAdoptQuestPuffle(PenguinData penguin, int type) {
        return type == RAINBOW_TYPE && RainbowPuffleQuest.canAdopt(penguin);
    }

    private static ErrorKey checkAdopt(PenguinData penguin, int type, JsonNode puffle) {
        if(puffle == null || (QUEST_TYPES.contains(type) && !canAdoptQuestPuffle(penguin, type))) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(puffle.path("member").asBoolean() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        int count = ModernPuffleOperations.getPuffles(penguin.getId()).size();
        if(!penguin.isMember() && count >= MAX_FREE_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_NM;
        }

        if(count >= MAX_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_M;
        }

        if(penguin.getCoins() < puffle.path("cost").asInt()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        return null;
    }

    private static Map<String, Object> createAdoptResponse(ErrorKey error, int coins, Map<String, Object> puffle) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("success", error == null);
        ret.put("errorKey", error == null ? null : error.getKey());
        ret.put("coins", coins);
        ret.put("puffle", puffle);
        ret.put("max", error == ErrorKey.PUFFLE_LIMIT_NM ? MAX_FREE_PUFFLES : MAX_PUFFLES);

        return ret;
    }

    private static void relocateIglooPuffles(int ownerId) {
        List<ModernPuffleData> igloo = new ArrayList<>();
        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(ownerId)) {
            if(!puffle.backyard() && !puffle.walking()) {
                igloo.add(puffle);
            }
        }

        if(igloo.size() > MAX_IGLOO_PUFFLES) {
            ModernPuffleOperations.setBackyard(igloo.get(0).id(), true);
        }
    }

    private static int countIglooPuffles(int ownerId, int skipId) {
        int ret = 0;
        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(ownerId)) {
            if(!puffle.backyard() && !puffle.walking() && puffle.id() != skipId) {
                ret++;
            }
        }

        return ret;
    }

    private static void sendInventory(PenguinData penguin, Integer coins, ErrorKey error, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("items", getInventory(penguin.getId()));
        ret.put("coins", coins);
        ret.put("errorKey", error == null ? null : error.getKey());
        sendToUser(penguin.getUsername(), "/queue/puffle_items", ret, messagingTemplate);
    }

    private static void setPlayerPuffle(String username, Map<String, Object> puffle) {
        Room room = WORLD.getRoomManager().getRoomByPlayerUsername(username);
        if(room == null) {
            return;
        }

        for(Player player : room.getPlayersInRoom()) {
            if(player.getUsername().equals(username)) {
                player.setPuffle(puffle);
            }
        }
    }

    private static Map<String, Object> toRoomMap(ModernPuffleData puffle) {
        Map<String, Object> ret = puffle.toMap();
        int[] pos = positions.get(puffle.id());
        if(pos != null) {
            ret.put("x", pos[0]);
            ret.put("y", pos[1]);
        }

        return ret;
    }

    private static List<Map<String, Object>> toMaps(List<ModernPuffleData> puffles) {
        List<Map<String, Object>> ret = new ArrayList<>();
        for(ModernPuffleData puffle : puffles) {
            ret.add(puffle.toMap());
        }

        return ret;
    }

    private void decayWorld() {
        for(Room room : new ArrayList<>(WORLD.getRoomManager().getAllRooms().values())) {
            if(RoomManager.isIgloo(room.getRoomName()) || RoomManager.isBackyard(room.getRoomName())) {
                decayVisitors(room);
                continue;
            }

            for(Player player : new ArrayList<>(room.getPlayersInRoom())) {
                decayPlayer(player.getUsername());
            }
        }
    }

    private void decayVisitors(Room room) {
        String owner = RoomManager.getRoomOwner(room.getRoomName());
        for(Player player : new ArrayList<>(room.getPlayersInRoom())) {
            if(!player.getUsername().equals(owner)) {
                decayPlayer(player.getUsername());
            }
        }
    }

    private void decayPlayer(String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(WORLD.getSchema(), username);
        if(penguin == null) {
            return;
        }

        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(penguin.getId())) {
            if(puffle.backyard() && !puffle.walking()) {
                continue;
            }

            ModernPuffleOperations.setStats(decayPuffle(puffle));
        }
    }

    private static ModernPuffleData decayPuffle(ModernPuffleData puffle) {
        if(puffle.walking()) {
            return puffle.withStats(clamp(puffle.food() - 8, 10), puffle.play(), clamp(puffle.rest() - 8, 10), clamp(puffle.clean() - 8, 10));
        }

        return puffle.withStats(clamp(puffle.food() - 4, 0), clamp(puffle.play() - 4, 0), clamp(puffle.rest() - 4, 0), clamp(puffle.clean() - 4, 0));
    }
}
