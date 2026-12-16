package org.awesome.game.mail;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.MailOperations;
import org.awesome.dto.MailItem;
import org.awesome.dto.PenguinData;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.Messenger;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class MailManager {
    private static final int POSTCARD_COST = 10;
    private static final int MAX_MAIL = 100;

    private static final Set<Integer> modernPostcards = loadPostcards("postcards.json");
    private static final Set<Integer> oldPostcards = loadPostcards("old/postcards.json");

    private static Set<Integer> loadPostcards(String postcardsFile) {
        Set<Integer> postcardIds = new HashSet<>();
        for(JsonNode category : JsonUtil.readGameData(postcardsFile)) {
            category.get("postcards").forEach(postcard -> postcardIds.add(postcard.get("id").asInt()));
        }

        return postcardIds;
    }

    public static String sendPostcard(GameWorld world, PenguinData sender, PenguinData recipient, int postcardId) {
        Set<Integer> postcards = world == GameWorld.OLD ? oldPostcards : modernPostcards;
        if(recipient == null || recipient.getId() == sender.getId() || !postcards.contains(postcardId)) {
            return "not_found";
        }

        if(MascotManager.isMascot(world, recipient.getUsername())) {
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

        Messenger.sendToPlayer(world, recipient.getUsername(), "receive_mail", mail.toMap());

        return null;
    }

    public static void sendSystemPostcard(GameWorld world, int recipientId, String recipient, int postcardId, String details) {
        MailItem mail = MailOperations.sendSystemMail(world.getSchema(), recipientId, postcardId, details, MAX_MAIL);
        if(mail != null) {
            Messenger.sendToPlayer(world, recipient, "receive_mail", mail.toMap());
        }
    }

    public static List<Map<String, Object>> getMail(GameWorld world, int userId) {
        return MailOperations.getMail(world.getSchema(), userId).stream().map(MailItem::toMap).toList();
    }
}
