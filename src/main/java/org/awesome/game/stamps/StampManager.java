package org.awesome.game.stamps;

import com.fasterxml.jackson.databind.JsonNode;
import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.RegisterStamp;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.StampOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.util.JsonUtil;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.nio.file.Path;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.function.BiConsumer;

public class StampManager {
    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");

    public static final StampManager MODERN = new StampManager(DATA, false);
    public static final StampManager OLD = new StampManager(DATA.resolve("old"), true);


    private final Path dataFolder;
    private JsonNode stamps = null;
    private final Map<Integer, StampHandler> handlers;
    private final Set<Integer> whitelist;

    private StampManager(Path dataFolder, boolean old) {
        this.dataFolder = dataFolder;
        this.handlers = loadHandlers(old);
        this.whitelist = loadWhitelist(dataFolder.resolve("stamp_whitelist.json"));
    }

    public synchronized JsonNode getStamp(int stampId) {
        if(stamps == null) {
            stamps = JsonUtil.readJsonFile(dataFolder.resolve("stamps.json"));
        }

        if(stamps == null) {
            return null;
        }

        return stamps.get(String.valueOf(stampId));
    }

    public void awardStamp(GameWorld world, String username, int stampId, SimpMessagingTemplate messagingTemplate) {
        if(!handlers.containsKey(stampId) || !whitelist.contains(stampId)) {
            System.out.println("Blocked stamp " + stampId + " for " + username + ", not whitelisted");
            return;
        }

        PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        JsonNode stamp = getStamp(stampId);
        if(penguin == null || stamp == null) {
            return;
        }

        if(stamp.get("member").asBoolean() && !penguin.isMember()) {
            return;
        }

        if(!StampOperations.addStamp(world.getSchema(), penguin.getId(), stampId)) {
            return;
        }

        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/stamp_earned", Map.of("stamp_id", stampId));
    }

    public void onJoinServer(GameWorld world, String username, int age, SimpMessagingTemplate messagingTemplate) {
        fire(StampHandler::onJoinServer, new StampEvent(world, username, null, age, messagingTemplate));
    }

    public void onJoinRoom(GameWorld world, String username, Room room, SimpMessagingTemplate messagingTemplate) {
        fire(StampHandler::onJoinRoom, new StampEvent(world, username, room, 0, messagingTemplate));
    }

    public void onDance(GameWorld world, String username, Room room, SimpMessagingTemplate messagingTemplate) {
        fire(StampHandler::onDance, new StampEvent(world, username, room, 0, messagingTemplate));
    }

    public void forget(String username) {
        for(StampHandler handler : handlers.values()) {
            handler.onLeave(username);
        }
    }

    public void onSnowball(GameWorld world, String username, double x, double y, SimpMessagingTemplate messagingTemplate) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        fire((handler, event) -> handler.onSnowball(event, x, y), new StampEvent(world, username, room, 0, messagingTemplate));
    }

    public void onEmote(GameWorld world, String username, String emote, SimpMessagingTemplate messagingTemplate) {
        Room room = world.getRoomManager().getRoomByPlayerUsername(username);
        fire((handler, event) -> handler.onEmote(event, emote), new StampEvent(world, username, room, 0, messagingTemplate));
    }

    private void fire(BiConsumer<StampHandler, StampEvent> hook, StampEvent event) {
        for(StampHandler handler : handlers.values()) {
            hook.accept(handler, event);
        }
    }

    // TODO: open the rest up as their stamp classes get finished
    private static Set<Integer> loadWhitelist(Path file) {
        Set<Integer> ret = new HashSet<>();
        JsonNode json = JsonUtil.readJsonFile(file);
        if(json == null) {
            return ret;
        }

        json.fieldNames().forEachRemaining(id -> ret.add(Integer.parseInt(id)));

        return ret;
    }

    private static Map<Integer, StampHandler> loadHandlers(boolean old) {
        Map<Integer, StampHandler> ret = new HashMap<>();
        try(ScanResult scan = new ClassGraph().enableAnnotationInfo().acceptPackages("org.awesome.game.stamps.list").scan()) {
            for(Class<?> clazz : scan.getClassesWithAnnotation(RegisterStamp.class.getName()).loadClasses()) {
                RegisterStamp info = clazz.getAnnotation(RegisterStamp.class);
                if(old ? info.old() : info.modern()) {
                    ret.put(info.id(), (StampHandler) clazz.getDeclaredConstructor().newInstance());
                }
            }
        } catch(ReflectiveOperationException e) {
            throw new RuntimeException(e);
        }

        return ret;
    }
}
