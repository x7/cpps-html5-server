package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.Database;
import org.awesome.database.operations.IglooOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.friends.FriendManager;
import org.awesome.game.mail.TourGuidePay;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Server;
import org.awesome.game.world.ServerExit;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PortHelper;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.Map;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.JOIN_SERVER, old = true)
public class JoinServerPacket implements PacketHandler {
    @Override
    public void handle(Packet packet) {
        GameWorld world = packet.world();
        String username = packet.username();
        Server server = world.getServerManager().getServer(String.valueOf(packet.data().get("server_id")));
        boolean hosted = server != null && server.isHostedOn(PortHelper.getPort());
        if(!hosted || world.getServerManager().isFull(server)) {
            ErrorKey error = hosted ? ErrorKey.SERVER_FULL : ErrorKey.SERVER_CONNECTION_FAILED;
            packet.reply("join_server", Map.of("success", false, "errorKey", error.getKey()));
            return;
        }

        ServerExit.leaveServer(world, username);
        world.getServerManager().addPlayer(server, username);
        world.getStampManager().forget(username);
        Logger.log(LogType.INFO, username + " joined " + server.getDisplayName());

        TourGuidePay.payMissedMonths(packet);

        int age = PenguinOperations.getPenguinAge(packet.schema(), username);
        boolean iglooLocked = openSavedIgloo(packet, server);
        packet.reply("join_server", Map.of(
            "success", true,
            "server_name", server.getDisplayName(),
            "safe_chat", server.isSafeChatOnly(),
            "age", age,
            "moderator", PenguinOperations.isModerator(packet.schema(), username),
            "igloo_locked", iglooLocked
        ));
        FriendManager.notifyFriends(world, username);
        world.getStampManager().onJoinServer(world, username, age);
    }

    private boolean openSavedIgloo(Packet packet, Server server) {
        if(!Database.OLD.equals(packet.schema())) {
            return true;
        }

        boolean locked = IglooOperations.isLocked(packet.schema(), packet.userId());
        server.getRoomManager().setIglooOpen(packet.username(), !locked);

        return locked;
    }
}
