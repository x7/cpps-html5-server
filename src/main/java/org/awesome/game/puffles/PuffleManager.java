package org.awesome.game.puffles;

import org.awesome.database.Database;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.PuffleData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.player.UpdateClothingPacket;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class PuffleManager {
    private static final GameWorld WORLD = GameWorld.OLD;
    private static final String SCHEMA = Database.OLD;
    private static final int HAND_ITEM = 750;
    private static final int HUNGRY_POSTCARD = 110;
    private static final int HUNGRY = 10;
    private static final Set<Integer> NOTIFY_FRAMES = Set.of(26, 32, 33);

    public static List<Map<String, Object>> getIglooPuffles(String owner) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(SCHEMA, owner);
        if(penguin == null) {
            return List.of();
        }

        return PuffleOperations.getPuffles(SCHEMA, penguin.getId()).stream().map(PuffleManager::createRoomPuffle).toList();
    }

    public static void care(Packet packet) {
        String action = packet.getText("action");
        PuffleCare care = PuffleCare.ACTIONS.get(action);
        PuffleData puffle = getPuffle(packet);
        if(care == null || puffle == null || puffle.walking()) {
            return;
        }

        boolean playing = "play".equals(action) || PuffleCareItem.SUPER_PLAY.equals(action);
        if(playing && !PuffleCare.canPlay(puffle)) {
            return;
        }

        PuffleCare paidCare = useCareItem(packet, care, action, puffle);
        if(paidCare != null) {
            applyCare(packet, puffle, paidCare, Map.of("frame", PuffleCare.getFrame(action, puffle)));
        }
    }

    private static PuffleCare useCareItem(Packet packet, PuffleCare care, String action, PuffleData puffle) {
        boolean superPlay = PuffleCareItem.SUPER_PLAY.equals(action);
        PuffleCareItem item = PuffleCareItem.findByRoot(packet.getNumber("item_id", 0));
        if(item == null || !item.worksOn(action, puffle.type())) {
            return superPlay ? null : care;
        }

        if(superPlay) {
            return PuffleOperations.getCareItems(SCHEMA, packet.userId()).containsKey(item.rootId()) ? care : null;
        }

        return PuffleOperations.useCareItem(SCHEMA, packet.userId(), item.rootId()) ? care.asFree() : care;
    }

    public static void interact(Packet packet) {
        String kind = packet.getText("kind");
        PuffleCare care = PuffleCare.INTERACTIONS.get(kind);
        PuffleData puffle = getPuffle(packet);
        Integer furnitureId = packet.getNumber("furniture");
        if(care == null || puffle == null || puffle.walking() || furnitureId == null) {
            return;
        }

        if(!packet.isTrue("self")) {
            applyCare(packet, puffle, care, Map.of("interact", kind, "furniture", furnitureId));
            return;
        }

        if(care.cost() == 0) {
            sendUpdate(packet, puffle, Map.of("interact", kind, "furniture", furnitureId, "puffle", createRoomPuffle(puffle)));
        }
    }

    private static void applyCare(Packet packet, PuffleData puffle, PuffleCare care, Map<String, Object> details) {
        Map<String, Object> update = new HashMap<>(details);
        if(care.cost() > 0) {
            int coins = PenguinOperations.spendCoins(SCHEMA, packet.userId(), care.cost());
            if(coins < 0) {
                packet.reply("puffle_update", Map.of("owner", packet.username(), "puffle_id", puffle.id(), "errorKey", ErrorKey.NOT_ENOUGH_COINS.getKey()));
                return;
            }

            update.put("coins", coins);
        }

        PuffleData updatedPuffle = care.effect().apply(puffle);
        PuffleOperations.setStats(SCHEMA, updatedPuffle);
        checkHungry(packet.userId(), packet.username(), updatedPuffle);
        update.put("puffle", createRoomPuffle(updatedPuffle));
        sendUpdate(packet, puffle, update);
    }

    public static void checkHungry(int userId, String username, PuffleData puffle) {
        boolean hungry = puffle.hunger() < HUNGRY;
        if(hungry == puffle.hungryNotified()) {
            return;
        }

        PuffleOperations.setHungryNotified(SCHEMA, puffle.id(), hungry);
        if(hungry) {
            MailManager.sendSystemPostcard(WORLD, userId, username, HUNGRY_POSTCARD, puffle.name());
        }
    }

    public static void move(Packet packet) {
        PuffleData puffle = getPuffle(packet);
        Integer x = packet.getNumber("x");
        Integer y = packet.getNumber("y");
        if(puffle != null && x != null && y != null) {
            PuffleRoom.OLD.movePuffle(packet.username(), puffle.id(), x, y);
        }
    }

    public static void showFrame(Packet packet) {
        PuffleData puffle = getPuffle(packet);
        int frame = packet.getNumber("frame", 0);
        if(puffle != null && NOTIFY_FRAMES.contains(frame)) {
            PuffleRoom.OLD.send(packet.username(), puffle.id(), "puffle_move", Map.of("frame", frame));
        }
    }

    public static void startWalking(Packet packet) {
        PuffleData puffle = getPuffle(packet);
        if(puffle == null || puffle.walking() || !PuffleCare.canWalk(puffle)) {
            return;
        }

        PuffleOperations.setWalking(SCHEMA, packet.userId(), puffle.id(), true);
        UpdateClothingPacket.setItem(WORLD, packet.username(), "hand", HAND_ITEM + puffle.type());
        sendWalking(packet, puffle, true);
    }

    public static void stopWalking(Packet packet) {
        PuffleData puffle = getWalkingPuffle(packet.userId());
        if(puffle != null) {
            PuffleOperations.setWalking(SCHEMA, packet.userId(), 0, false);
            sendWalking(packet, puffle, false);
        }
    }

    public static void onDisconnect(String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(SCHEMA, username);
        if(penguin != null && getWalkingPuffle(penguin.getId()) != null) {
            PuffleOperations.setWalking(SCHEMA, penguin.getId(), 0, false);
            PenguinOperations.updateItem(SCHEMA, username, "hand", 0);
        }
    }

    private static void sendWalking(Packet packet, PuffleData puffle, boolean walking) {
        Map<String, Object> roomPuffle = createRoomPuffle(puffle);
        roomPuffle.put("walking", walking);
        sendUpdate(packet, puffle, Map.of("puffle", roomPuffle));
    }

    private static void sendUpdate(Packet packet, PuffleData puffle, Map<String, Object> update) {
        PuffleRoom.OLD.send(packet.username(), puffle.id(), "puffle_update", update);
    }

    private static PuffleData getPuffle(Packet packet) {
        return PuffleOperations.getPuffle(SCHEMA, packet.userId(), packet.getNumber("puffle_id", 0));
    }

    private static PuffleData getWalkingPuffle(int userId) {
        return PuffleOperations.getPuffles(SCHEMA, userId).stream().filter(PuffleData::walking).findFirst().orElse(null);
    }

    private static Map<String, Object> createRoomPuffle(PuffleData puffle) {
        return PuffleRoom.OLD.addPosition(puffle.toMap());
    }
}
