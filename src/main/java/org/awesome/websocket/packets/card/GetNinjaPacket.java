package org.awesome.websocket.packets.card;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.CardOperations;
import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.cardjitsu.CardData;
import org.awesome.game.cardjitsu.CardJitsuManager;
import org.awesome.game.cardjitsu.CardJitsuProgress;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.waddle.WaddlePacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_NINJA, old = true)
public class GetNinjaPacket extends WaddlePacket {
    private static final int STARTER_DECK_TYPE = 9;

    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        String schema = world.getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, username);
        if(penguin == null) {
            return;
        }

        int[] ninja = CardOperations.getNinja(schema, penguin.getId());
        boolean check = Boolean.TRUE.equals(data.get("check"));
        Map<String, Object> ret = new HashMap<>();
        ret.put("cards", check ? CardOperations.getCards(schema, penguin.getId()) : CardJitsuManager.giveStarterDeck(schema, penguin.getId()));
        ret.put("hasDeck", InventoryOperations.hasItem(schema, penguin.getId(), CardData.STARTER_DECK, STARTER_DECK_TYPE));
        ret.put("rank", ninja[0]);
        ret.put("progress", CardJitsuProgress.toPercent(ninja[0], ninja[1]));
        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/get_ninja", ret);
    }
}
