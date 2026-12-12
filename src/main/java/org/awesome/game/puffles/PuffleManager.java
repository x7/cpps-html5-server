package org.awesome.game.puffles;

import jakarta.annotation.PostConstruct;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.dto.PuffleData;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.awesome.websocket.packets.player.PurchaseHelper;
import org.awesome.websocket.packets.player.UpdateClothingPacket;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

import static org.awesome.game.puffles.PuffleRoom.createMessage;
import static org.awesome.game.puffles.PuffleRoom.sendToRoom;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

@Component
public class PuffleManager {
    public static final int MAX_PUFFLES = 18;
    public static final int ADOPT_COST = 800;
    public static final int TYPES = 10;
    public static final int MAX_FREE_PUFFLES = 2;
    private static final Set<Integer> FREE_TYPES = Set.of(0, 5);

    private static final int HAND_ITEM = 750;
    private static final int ADOPT_POSTCARD = 111;
    private static final int HUNGRY_POSTCARD = 110;
    private static final Map<Integer, Integer> RUNAWAY_POSTCARDS = Map.of(0, 100, 1, 101, 2, 102, 3, 103, 4, 104, 5, 105, 6, 106, 7, 169, 8, 109);
    private static final int HUNGRY = 10;
    private static final int WALKING_FLOOR = 10;
    private static final long DECAY_SECONDS = 216;
    private static final int MAX_NAME = 12;
    private static final Set<Integer> NOTIFY_FRAMES = Set.of(26, 32, 33);
    private static final String UPDATE_QUEUE = "/queue/puffle_update";
    private static final String MOVE_QUEUE = "/queue/puffle_move";
    private static final String BUY_CARE_QUEUE = "/queue/buy_puffle_care_item";

    private static final Map<Integer, int[]> positions = new ConcurrentHashMap<>();
    private final ScheduledExecutorService decay = Executors.newSingleThreadScheduledExecutor();

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @PostConstruct
    private void init() {
        decay.scheduleAtFixedRate(() -> {
            try {
                decayWorld(GameWorld.OLD);
            } catch (Exception error) {
                System.out.println(error);
                System.out.println("Error running puffle decay");
            }
        }, DECAY_SECONDS, DECAY_SECONDS, TimeUnit.SECONDS);
    }

    public static List<Map<String, Object>> getIglooPuffles(GameWorld world, String owner) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), owner);
        if(penguin == null) {
            return List.of();
        }

        return PuffleOperations.getPuffles(world.getSchema(), penguin.getId()).stream().map(PuffleManager::toRoomMap).toList();
    }

    public static Map<String, Object> adopt(GameWorld world, PenguinData penguin, int type, String rawName, boolean confirm, SimpMessagingTemplate messagingTemplate) {
        String name = rawName.trim();
        ErrorKey error = checkAdopt(world, penguin, type);
        if(error == null && confirm) {
            error = checkName(world, name);
        }

        if(error != null || !confirm) {
            return createAdoptResponse(error, type, penguin.getCoins(), null);
        }

        String puffleName = name.substring(0, 1).toUpperCase() + name.substring(1).toLowerCase();
        int[] adopted = PuffleOperations.adoptPuffle(world.getSchema(), penguin.getId(), puffleName, type, ADOPT_COST, MAX_PUFFLES);
        if(adopted == null) {
            return createAdoptResponse(ErrorKey.NOT_ENOUGH_COINS, type, penguin.getCoins(), null);
        }

        MailManager.sendSystemPostcard(world, penguin.getId(), penguin.getUsername(), ADOPT_POSTCARD, puffleName, messagingTemplate);

        return createAdoptResponse(null, type, adopted[1], new PuffleData(adopted[0], penguin.getId(), puffleName, type, 100, 100, 100, false, false).toMap());
    }

    public static void care(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        String action = String.valueOf(data.get("action"));
        PuffleCare care = PuffleCare.ACTIONS.get(action);
        PuffleData puffle = getPuffle(world, userId, data);
        if(care == null || puffle == null || puffle.walking()) {
            return;
        }

        if(("play".equals(action) || PuffleCareItem.SUPER_PLAY.equals(action)) && !PuffleCare.canPlay(puffle)) {
            return;
        }

        care = withCareItem(world, userId, action, puffle, care, data);
        if(care == null) {
            return;
        }

        Map<String, Object> update = apply(world, userId, username, puffle, care, messagingTemplate);
        if(update == null) {
            return;
        }

        update.put("frame", PuffleCare.getFrame(action, puffle));
        sendToRoom(world, username, UPDATE_QUEUE, update, messagingTemplate);
    }

    public static void buyCareItem(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null || !(data.get("item_id") instanceof Number itemId)) {
            return;
        }

        PuffleCareItem item = PuffleCareItem.ITEMS.get(itemId.intValue());
        ErrorKey error = checkCareItem(world, penguin, item);
        boolean bought = error == null && Boolean.TRUE.equals(data.get("confirm"));
        int coins = bought ? PuffleOperations.buyCareItem(world.getSchema(), userId, item.rootId(), item.quantity(), item.maxQuantity(), item.cost()) : penguin.getCoins();
        if(coins < 0) {
            error = ErrorKey.NOT_ENOUGH_COINS;
            coins = penguin.getCoins();
            bought = false;
        }

        Map<String, Object> response = PurchaseHelper.createResponse(error, item == null ? null : item.toResponse(), coins);
        response.put("bought", bought);
        response.put("careItems", PuffleOperations.getCareItems(world.getSchema(), userId));
        PurchaseHelper.send(messagingTemplate, world.getUser(username), BUY_CARE_QUEUE, response);
    }

    private static ErrorKey checkCareItem(GameWorld world, PenguinData penguin, PuffleCareItem item) {
        if(item == null) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(item.member() && !penguin.isMember()) {
            return ErrorKey.NOT_MEMBER;
        }

        int owned = PuffleOperations.getCareItems(world.getSchema(), penguin.getId()).getOrDefault(item.rootId(), 0);
        if(owned + item.quantity() > item.maxQuantity()) {
            return item.maxQuantity() == 1 ? ErrorKey.ITEM_IN_HOUSE : ErrorKey.MAX_PUFFLE_CARE_ITEM;
        }

        if(penguin.getCoins() < item.cost()) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        return null;
    }

    private static PuffleCare withCareItem(GameWorld world, int userId, String action, PuffleData puffle, PuffleCare care, Map<String, Object> data) {
        boolean toy = PuffleCareItem.SUPER_PLAY.equals(action);
        PuffleCareItem item = data.get("item_id") instanceof Number id ? PuffleCareItem.byRoot(id.intValue()) : null;
        if(item == null || !item.worksOn(action, puffle.type())) {
            return toy ? null : care;
        }

        if(toy) {
            return PuffleOperations.getCareItems(world.getSchema(), userId).containsKey(item.rootId()) ? care : null;
        }

        return PuffleOperations.useCareItem(world.getSchema(), userId, item.rootId()) ? care.free() : care;
    }

    public static void interact(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        String kind = String.valueOf(data.get("kind"));
        PuffleCare care = PuffleCare.INTERACTIONS.get(kind);
        PuffleData puffle = getPuffle(world, userId, data);
        boolean self = Boolean.TRUE.equals(data.get("self"));
        if(care == null || puffle == null || puffle.walking() || !(data.get("furniture") instanceof Number furniture) || (self && care.cost() > 0)) {
            return;
        }

        Map<String, Object> update = self ? createPuffleMessage(username, puffle) : apply(world, userId, username, puffle, care, messagingTemplate);
        if(update == null) {
            return;
        }

        update.put("interact", kind);
        update.put("furniture", furniture.intValue());
        sendToRoom(world, username, UPDATE_QUEUE, update, messagingTemplate);
    }

    public static void move(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PuffleData puffle = getPuffle(world, userId, data);
        if(puffle == null || !(data.get("x") instanceof Number x) || !(data.get("y") instanceof Number y)) {
            return;
        }

        positions.put(puffle.id(), new int[] { x.intValue(), y.intValue() });

        Map<String, Object> ret = createMessage(username, puffle.id());
        ret.put("x", x.intValue());
        ret.put("y", y.intValue());
        sendToRoom(world, username, MOVE_QUEUE, ret, messagingTemplate);
    }

    public static void showFrame(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PuffleData puffle = getPuffle(world, userId, data);
        if(puffle == null || !(data.get("frame") instanceof Number frame) || !NOTIFY_FRAMES.contains(frame.intValue())) {
            return;
        }

        Map<String, Object> ret = createMessage(username, puffle.id());
        ret.put("frame", frame.intValue());
        sendToRoom(world, username, MOVE_QUEUE, ret, messagingTemplate);
    }

    public static void startWalking(GameWorld world, int userId, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        PuffleData puffle = getPuffle(world, userId, data);
        if(puffle == null || puffle.walking() || !PuffleCare.canWalk(puffle)) {
            return;
        }

        PuffleOperations.setWalking(world.getSchema(), userId, puffle.id(), true);
        UpdateClothingPacket.setItem(world, username, "hand", HAND_ITEM + puffle.type(), messagingTemplate);
        sendWalking(world, username, puffle, true, messagingTemplate);
    }

    public static void stopWalking(GameWorld world, int userId, String username, SimpMessagingTemplate messagingTemplate) {
        PuffleData puffle = getWalkingPuffle(world, userId);
        if(puffle == null) {
            return;
        }

        PuffleOperations.setWalking(world.getSchema(), userId, 0, false);
        sendWalking(world, username, puffle, false, messagingTemplate);
    }

    public static void onDisconnect(GameWorld world, String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null || getWalkingPuffle(world, penguin.getId()) == null) {
            return;
        }

        PuffleOperations.setWalking(world.getSchema(), penguin.getId(), 0, false);
        PenguinOperations.updateItem(world.getSchema(), username, "hand", 0);
    }

    private static ErrorKey checkAdopt(GameWorld world, PenguinData penguin, int type) {
        if(type < 0 || type >= TYPES) {
            return ErrorKey.ITEM_NOT_EXIST;
        }

        if(!penguin.isMember() && !FREE_TYPES.contains(type)) {
            return ErrorKey.NOT_MEMBER;
        }

        int count = PuffleOperations.getPuffles(world.getSchema(), penguin.getId()).size();
        if(!penguin.isMember() && count >= MAX_FREE_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_NM;
        }

        if(count >= MAX_PUFFLES) {
            return ErrorKey.PUFFLE_LIMIT_M;
        }

        if(penguin.getCoins() < ADOPT_COST) {
            return ErrorKey.NOT_ENOUGH_COINS;
        }

        return null;
    }

    public static ErrorKey checkName(GameWorld world, String name) {
        if(name.isEmpty() || name.length() > MAX_NAME || !name.chars().allMatch(Character::isLetter)) {
            return ErrorKey.NAME_NOT_ALLOWED;
        }

        ChatFilter filter = world.getChatFilter();
        if(filter.isBlocked(name) || filter.findBanWord(name) != null) {
            return ErrorKey.NAME_NOT_ALLOWED;
        }

        return null;
    }

    private static Map<String, Object> createAdoptResponse(ErrorKey error, int type, int coins, Map<String, Object> puffle) {
        Map<String, Object> ret = new HashMap<>();
        ret.put("success", error == null);
        ret.put("errorKey", error == null ? null : error.getKey());
        ret.put("type", type);
        ret.put("coins", coins);
        ret.put("puffle", puffle);
        ret.put("max", MAX_PUFFLES);
        ret.put("maxFree", MAX_FREE_PUFFLES);

        return ret;
    }

    private static Map<String, Object> apply(GameWorld world, int userId, String username, PuffleData puffle, PuffleCare care, SimpMessagingTemplate messagingTemplate) {
        Integer coins = null;
        if(care.cost() > 0) {
            coins = PuffleOperations.spendCoins(world.getSchema(), userId, care.cost());
        }

        if(coins != null && coins < 0) {
            Map<String, Object> error = createMessage(username, puffle.id());
            error.put("errorKey", ErrorKey.NOT_ENOUGH_COINS.getKey());
            messagingTemplate.convertAndSendToUser(world.getUser(username), UPDATE_QUEUE, error);
            return null;
        }

        PuffleData updated = care.effect().apply(puffle);
        PuffleOperations.setStats(world.getSchema(), updated);
        checkHungry(world, userId, username, updated, messagingTemplate);

        Map<String, Object> ret = createPuffleMessage(username, updated);
        ret.put("coins", coins);

        return ret;
    }

    private static Map<String, Object> createPuffleMessage(String owner, PuffleData puffle) {
        Map<String, Object> ret = createMessage(owner, puffle.id());
        ret.put("puffle", toRoomMap(puffle));

        return ret;
    }

    private static void sendWalking(GameWorld world, String username, PuffleData puffle, boolean walking, SimpMessagingTemplate messagingTemplate) {
        Map<String, Object> room = toRoomMap(puffle);
        room.put("walking", walking);

        Map<String, Object> ret = createMessage(username, puffle.id());
        ret.put("puffle", room);
        sendToRoom(world, username, UPDATE_QUEUE, ret, messagingTemplate);
    }

    private static PuffleData getPuffle(GameWorld world, int userId, Map<String, Object> data) {
        if(!(data.get("puffle_id") instanceof Number puffleId)) {
            return null;
        }

        return PuffleOperations.getPuffle(world.getSchema(), userId, puffleId.intValue());
    }

    private static PuffleData getWalkingPuffle(GameWorld world, int userId) {
        return PuffleOperations.getPuffles(world.getSchema(), userId).stream().filter(PuffleData::walking).findFirst().orElse(null);
    }

    private static Map<String, Object> toRoomMap(PuffleData puffle) {
        Map<String, Object> ret = puffle.toMap();
        int[] pos = positions.get(puffle.id());
        if(pos != null) {
            ret.put("x", pos[0]);
            ret.put("y", pos[1]);
        }

        return ret;
    }

    private void decayWorld(GameWorld world) {
        for(Room room : new ArrayList<>(world.getRoomManager().getAllRooms().values())) {
            decayRoom(world, room);
        }
    }

    private void decayRoom(GameWorld world, Room room) {
        for(Player player : new ArrayList<>(room.getPlayersInRoom())) {
            if(room.getRoomName().equals(RoomManager.IGLOO_PREFIX + player.getUsername())) {
                continue;
            }

            PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), player.getUsername());
            if(penguin == null) {
                continue;
            }

            for(PuffleData puffle : PuffleOperations.getPuffles(world.getSchema(), penguin.getId())) {
                decayPuffle(world, penguin, player.getUsername(), puffle);
            }
        }
    }

    private void decayPuffle(GameWorld world, PenguinData penguin, String username, PuffleData puffle) {
        boolean walking = puffle.walking();
        PuffleData updated = puffle.withStats(drop(puffle.health(), walking), drop(puffle.hunger(), walking), drop(puffle.rest(), walking));
        if(updated.isGone()) {
            runAway(world, penguin, username, updated);
            return;
        }

        PuffleOperations.setStats(world.getSchema(), updated);
        checkHungry(world, penguin.getId(), username, updated, messagingTemplate);
    }

    private void runAway(GameWorld world, PenguinData penguin, String username, PuffleData puffle) {
        PuffleOperations.deletePuffle(world.getSchema(), puffle.id());
        positions.remove(puffle.id());
        Integer postcard = RUNAWAY_POSTCARDS.get(puffle.type());
        if(postcard != null) {
            MailManager.sendSystemPostcard(world, penguin.getId(), username, postcard, puffle.name(), messagingTemplate);
        }
    }

    private static void checkHungry(GameWorld world, int userId, String username, PuffleData puffle, SimpMessagingTemplate messagingTemplate) {
        boolean hungry = puffle.hunger() < HUNGRY;
        if(hungry == puffle.hungryNotified()) {
            return;
        }

        PuffleOperations.setHungryNotified(world.getSchema(), puffle.id(), hungry);
        if(hungry) {
            MailManager.sendSystemPostcard(world, userId, username, HUNGRY_POSTCARD, puffle.name(), messagingTemplate);
        }
    }

    private static int drop(int value, boolean walking) {
        if(!walking) {
            return Math.max(0, value - 1);
        }

        if(value <= WALKING_FLOOR) {
            return value;
        }

        return Math.max(WALKING_FLOOR, value - 2);
    }
}
