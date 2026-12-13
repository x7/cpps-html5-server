package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.waddle.WaddlePacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.HashMap;
import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.GET_TABLES, old = true)
public class GetTablesPacket extends WaddlePacket {
    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        String room = data.get("room").toString();
        Map<String, Object> ret = new HashMap<>();
        ret.put("room", room);
        ret.put("tables", TableManager.getTables(world, room));

        messagingTemplate.convertAndSendToUser(world.getUser(username), "/queue/get_tables", ret);
    }
}
