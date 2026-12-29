package org.awesome.game.stamps;

import com.fasterxml.jackson.databind.JsonNode;
import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.RegisterStamp;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.Messenger;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class StampManager {
    public static final StampManager MODERN = new StampManager("", false);
    public static final StampManager OLD = new StampManager("old/", true);

    private final JsonNode stamps;
    private final JsonNode whitelist;
    private final Map<Integer, StampHandler> handlers = new HashMap<>();
    private final Map<String, Set<Integer>> earnedStamps = new ConcurrentHashMap<>();

    private StampManager(String dataFolder, boolean old) {
        stamps = JsonUtil.readGameData(dataFolder + "stamps.json");
        whitelist = JsonUtil.readGameData(dataFolder + "stamp_whitelist.json");
        loadHandlers(old);
    }

    private void loadHandlers(boolean old) {
        try(ScanResult scan = new ClassGraph().enableAnnotationInfo().acceptPackages("org.awesome.game.stamps.list").scan()) {
            for(Class<?> stampClass : scan.getClassesWithAnnotation(RegisterStamp.class.getName()).loadClasses()) {
                RegisterStamp stampInfo = stampClass.getAnnotation(RegisterStamp.class);
                if(old ? stampInfo.old() : stampInfo.modern()) {
                    handlers.put(stampInfo.id(), (StampHandler) stampClass.getDeclaredConstructor().newInstance());
                }
            }
        } catch(ReflectiveOperationException error) {
            throw new IllegalStateException("Failed to load the stamps", error);
        }
    }

    public JsonNode getStamp(int stampId) {
        return stamps.get(String.valueOf(stampId));
    }

    public boolean isWhitelisted(int stampId) {
        return whitelist.has(String.valueOf(stampId));
    }

    public boolean giveStamp(GameWorld world, String username, int stampId) {
        if(!isWhitelisted(stampId)) {
            return false;
        }

        Set<Integer> earned = earnedStamps.computeIfAbsent(username, key -> ConcurrentHashMap.newKeySet());
        if(earned.contains(stampId)) {
            return false;
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        JsonNode stamp = getStamp(stampId);
        if(penguin == null || stamp == null || (stamp.get("member").asBoolean() && !penguin.isMember())) {
            return false;
        }

        earned.add(stampId);
        if(!StampOperations.addStamp(world.getSchema(), penguin.getId(), stampId)) {
            return false;
        }

        Messenger.sendToPlayer(world, username, "stamp_earned", Map.of("stamp_id", stampId));

        return true;
    }

    public void onJoinServer(GameWorld world, String username, int age) {
        StampEvent event = new StampEvent(world, username, null, age);
        handlers.values().forEach(handler -> handler.onJoinServer(event));
    }

    public void onJoinRoom(GameWorld world, String username) {
        StampEvent event = createRoomEvent(world, username);
        handlers.values().forEach(handler -> handler.onJoinRoom(event));
        updateRoom(event);
    }

    public void onDance(GameWorld world, String username) {
        StampEvent event = createRoomEvent(world, username);
        handlers.values().forEach(handler -> handler.onDance(event));
        updateRoom(event);
    }

    public void onSnowball(GameWorld world, String username, double x, double y) {
        StampEvent event = createRoomEvent(world, username);
        Player player = event.getPlayer();
        if(player != null) {
            player.setThrownSnowball(true);
        }

        handlers.values().forEach(handler -> handler.onSnowball(event, x, y));
        updateRoom(event);
    }

    public void onEmote(GameWorld world, String username, String emote) {
        StampEvent event = createRoomEvent(world, username);
        Player player = event.getPlayer();
        if(player != null) {
            player.setEmote(emote);
        }

        handlers.values().forEach(handler -> handler.onEmote(event, emote));
        updateRoom(event);
    }

    public void onClothing(GameWorld world, String username) {
        updateRoom(createRoomEvent(world, username));
    }

    public void onIgloo(GameWorld world, String username) {
        StampEvent event = createRoomEvent(world, username);
        handlers.values().forEach(handler -> handler.onIglooUpdate(event));
    }

    public void onClaim(GameWorld world, String username, int stampId) {
        StampHandler handler = handlers.get(stampId);
        if(handler != null) {
            handler.onClaim(createRoomEvent(world, username));
        }
    }

    public void forget(String username) {
        earnedStamps.remove(username);
        handlers.values().forEach(handler -> handler.onLeave(username));
    }

    private void updateRoom(StampEvent event) {
        if(event.getPlayer() != null) {
            handlers.values().forEach(handler -> handler.onRoomUpdate(event));
        }
    }

    private StampEvent createRoomEvent(GameWorld world, String username) {
        return new StampEvent(world, username, world.getServerManager().getPlayerRoom(username), 0);
    }
}
