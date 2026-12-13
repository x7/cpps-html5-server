package org.awesome.websocket.packets.table;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.game.tables.TableManager;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.PacketTypes;
import org.awesome.websocket.packets.waddle.WaddlePacket;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.LEAVE_TABLE, old = true)
public class LeaveTablePacket extends WaddlePacket {
    @Override
    protected void handle(GameWorld world, String username, Map<String, Object> data, SimpMessagingTemplate messagingTemplate) {
        TableManager.leaveTable(world, username, messagingTemplate);
    }
}
