package org.awesome.websocket.packets.redemption;

import org.awesome.dto.RedemptionAwards;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.redemption.RedemptionAttempts;
import org.awesome.game.redemption.RedemptionPuffles;
import org.awesome.websocket.packets.Packet;

import java.util.Map;

public class RedemptionHelper {
    public static final String REDEMPTION = "redemption";
    public static final String BOOK_QUESTION = "book_question";
    public static final RedemptionAttempts BOOK_ATTEMPTS = new RedemptionAttempts();

    public static String getUser(Packet packet) {
        return packet.world().getUser(packet.username());
    }

    public static void sendError(Packet packet, String queue, ErrorKey error) {
        packet.reply(queue, Map.of("success", false, "errorKey", error.getKey()));
    }

    public static void sendAwards(Packet packet, RedemptionAwards awards) {
        boolean hasRoom = awards.puffles().isEmpty() || RedemptionPuffles.hasRoom(packet.world(), packet.userId());
        packet.reply(REDEMPTION, Map.of("success", true, "awards", awards.toMap(), "puffleRoom", hasRoom));
    }
}
