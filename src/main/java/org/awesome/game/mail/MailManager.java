package org.awesome.game.mail;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.MailOperations;
import org.awesome.dto.MailItem;
import org.awesome.dto.PenguinData;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.nio.file.Path;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public class MailManager {
    public static final int POSTCARD_COST = 10;
    public static final int MAX_MAIL = 100;

    private static final Path DATA = Path.of("").toAbsolutePath().resolve("src", "main", "java", "org", "awesome", "game", "data");
    private static final Map<GameWorld, Set<Integer>> catalogs = new ConcurrentHashMap<>();

    public static boolean inCatalog(GameWorld world, int postcardId) {
        return catalogs.computeIfAbsent(world, MailManager::loadCatalog).contains(postcardId);
    }

    // null when it went through, otherwise the reason the book shows
    public static String sendPostcard(GameWorld world, PenguinData sender, PenguinData recipient, int postcardId, SimpMessagingTemplate messagingTemplate) {
        if(recipient == null || recipient.getId() == sender.getId()) {
            return "not_found";
        }

        if(!inCatalog(world, postcardId)) {
            return "not_found";
        }

        if(world == GameWorld.OLD && MascotManager.isMascot(recipient.getUsername())) {
            return "full";
        }

        if(sender.getCoins() < POSTCARD_COST) {
            return "coins";
        }

        if(MailOperations.countMail(world.getSchema(), recipient.getId()) >= MAX_MAIL) {
            return "full";
        }

        MailItem mail = MailOperations.sendMail(world.getSchema(), sender.getId(), sender.getUsername(), recipient.getId(), postcardId, POSTCARD_COST, MAX_MAIL);
        if(mail == null) {
            return "full";
        }

        messagingTemplate.convertAndSendToUser(world.getUser(recipient.getUsername()), "/queue/receive_mail", mail.toMap());

        return null;
    }

    public static void sendSystemPostcard(GameWorld world, int recipientId, String recipient, int postcardId, String details, SimpMessagingTemplate messagingTemplate) {
        MailItem mail = MailOperations.sendSystemMail(world.getSchema(), recipientId, postcardId, details, MAX_MAIL);
        if(mail == null) {
            return;
        }

        messagingTemplate.convertAndSendToUser(world.getUser(recipient), "/queue/receive_mail", mail.toMap());
    }

    public static List<Map<String, Object>> getMail(GameWorld world, int userId) {
        return MailOperations.getMail(world.getSchema(), userId).stream().map(MailItem::toMap).toList();
    }

    private static Set<Integer> loadCatalog(GameWorld world) {
        Set<Integer> ret = new HashSet<>();
        Path file = world == GameWorld.OLD ? DATA.resolve("old").resolve("postcards.json") : DATA.resolve("postcards.json");
        JsonNode json = JsonUtil.readJsonFile(file);
        if(json == null) {
            return ret;
        }

        for(JsonNode category : json) {
            category.get("postcards").forEach(postcard -> ret.add(postcard.get("id").asInt()));
        }

        return ret;
    }
}
