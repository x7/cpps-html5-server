package org.awesome.game.mail;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.MailOperations;
import org.awesome.dto.MailItem;
import org.awesome.dto.PenguinData;
import org.awesome.game.mascots.MascotManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.awesome.websocket.Messenger;

import java.util.List;
import java.util.Map;

public class MailManager {
    private static final int POSTCARD_COST = 10;
    private static final int MAX_MAIL = 100;

    private static final Map<GameWorld, JsonNode> whitelists = Map.of(
        GameWorld.MODERN, JsonUtil.readGameData("postcard_whitelist.json"),
        GameWorld.OLD, JsonUtil.readGameData("old/postcard_whitelist.json")
    );

    private static boolean isWhitelisted(GameWorld world, String group, int postcardId) {
        return whitelists.get(world).path(group).has(String.valueOf(postcardId));
    }

    public static String sendPostcard(GameWorld world, PenguinData sender, PenguinData recipient, int postcardId) {
        if(!isWhitelisted(world, "catalogs", postcardId)) {
            return "unavailable";
        }

        if(recipient == null || recipient.getId() == sender.getId()) {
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
        if(!isWhitelisted(world, "system", postcardId)) {
            return;
        }

        MailItem mail = MailOperations.sendSystemMail(world.getSchema(), recipientId, postcardId, details, MAX_MAIL);
        if(mail != null) {
            Messenger.sendToPlayer(world, recipient, "receive_mail", mail.toMap());
        }
    }

    public static List<Map<String, Object>> getMail(GameWorld world, int userId) {
        return MailOperations.getMail(world.getSchema(), userId).stream().map(MailItem::toMap).toList();
    }
}
