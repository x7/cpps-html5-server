package org.awesome.game.world;

import org.awesome.dto.Player;
import org.awesome.websocket.packets.Packet;

import java.util.Set;
import java.util.stream.Stream;

public class CoinDigging {
    private static final String CAVE_MINE = "CaveMineScene";
    private static final int NOTHING = 0;
    private static final int SNOW_SHOVEL = 342;
    private static final Set<Integer> HARD_HATS = Set.of(403, 429, 674, 10403);
    private static final Set<Integer> SAFETY_VESTS = Set.of(NOTHING, 770, 10770);
    private static final Set<Integer> BLACK_PUFFLES = Set.of(NOTHING, 752, 10752);

    public static String findProblem(Packet packet, int leeway) {
        Room room = packet.world().getServerManager().getPlayerRoom(packet.username());
        Player player = room == null ? null : room.getPlayer(packet.username());
        if(player == null || !room.getRoomName().equals(CAVE_MINE)) {
            return "not in the mine";
        }

        if(!player.isDancing()) {
            return "not dancing";
        }

        if(!isWearingDigOutfit(player)) {
            return "not wearing the dig outfit";
        }

        return isInDigArea(packet.world(), player, leeway) ? null : "outside the dig area";
    }

    // cavemineDigArea in both rooms
    private static boolean isInDigArea(GameWorld world, Player player, int leeway) {
        if(world == GameWorld.OLD) {
            return player.isStandingIn(253.1 - leeway, 548.8 - leeway, 1273.1 + leeway, 964.8 + leeway);
        }

        return player.isStandingIn(199.5 - leeway, 478 - leeway, 977.5 + leeway, 1000 + leeway);
    }

    // the shovel and drill dances in specialMoves.json
    private static boolean isWearingDigOutfit(Player player) {
        int head = getItem(player, "head");
        int body = getItem(player, "body");
        int hand = getItem(player, "hand");
        if(Stream.of("face", "neck", "feet").anyMatch(slot -> getItem(player, slot) != NOTHING)) {
            return false;
        }

        if(hand == SNOW_SHOVEL) {
            return head == NOTHING && body == NOTHING;
        }

        return HARD_HATS.contains(head) && SAFETY_VESTS.contains(body) && BLACK_PUFFLES.contains(hand);
    }

    private static int getItem(Player player, String slot) {
        return player.getItems().getOrDefault(slot, NOTHING);
    }
}
