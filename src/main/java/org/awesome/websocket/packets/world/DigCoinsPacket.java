package org.awesome.websocket.packets.world;

import org.awesome.annotations.PacketInfo;
import org.awesome.annotations.RegisterPacket;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.Player;
import org.awesome.game.world.Room;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketHandler;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@RegisterPacket
@PacketInfo(packetType = PacketTypes.DIG_COINS, old = true, inServer = true)
public class DigCoinsPacket implements PacketHandler {
    private static final String CAVE_MINE = "CaveMineScene";
    private static final int SNOW_SHOVEL = 342;
    private static final List<Integer> HARD_HATS = List.of(403, 429, 674, 10403);
    private static final long DIG_COOLDOWN = 1500;
    private static final double FIND_CHANCE = 0.6;
    private static final int[] AMOUNTS = { 1, 2, 5, 10, 20, 50, 100 };

    @Override
    public void handle(Packet packet) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        Player player = room == null ? null : room.getPlayer(packet.username());
        if(player == null || !room.getRoomName().equals(CAVE_MINE) || !canDig(player)) {
            return;
        }

        player.setLastDig(System.currentTimeMillis());
        ThreadLocalRandom random = ThreadLocalRandom.current();
        if(random.nextDouble() >= FIND_CHANCE) {
            return;
        }

        int amount = AMOUNTS[random.nextInt(AMOUNTS.length)];
        int coins = PenguinOperations.addCoins(packet.schema(), packet.userId(), amount);
        packet.reply("dig_coins", Map.of("amount", amount, "coins", coins));
    }

    private boolean canDig(Player player) {
        if(!player.isDancing() || System.currentTimeMillis() - player.getLastDig() < DIG_COOLDOWN) {
            return false;
        }

        Map<String, Integer> items = player.getItems();

        return items.getOrDefault("hand", 0) == SNOW_SHOVEL || HARD_HATS.contains(items.getOrDefault("head", 0));
    }
}
