package org.awesome.game.puffles;

import jakarta.annotation.PostConstruct;
import org.awesome.database.Database;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.PuffleOperations;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.dto.PuffleData;
import org.awesome.game.mail.MailManager;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class PuffleDecay {
    private static final GameWorld WORLD = GameWorld.OLD;
    private static final String SCHEMA = Database.OLD;
    private static final long DECAY_SECONDS = 216;
    private static final int LOWEST_WALKING_STAT = 10;
    private static final Map<Integer, Integer> RUNAWAY_POSTCARDS = Map.of(0, 100, 1, 101, 2, 102, 3, 103, 4, 104, 5, 105, 6, 106, 7, 169, 8, 109);

    @PostConstruct
    private void start() {
        PuffleHelper.startDecay(this::decayPuffles, DECAY_SECONDS);
    }

    private void decayPuffles() {
        for(Room room : WORLD.getServerManager().getRooms()) {
            for(Player player : room.getPlayers()) {
                if(!room.getRoomName().equals(RoomManager.IGLOO_PREFIX + player.getUsername())) {
                    decayPlayerPuffles(player.getUsername());
                }
            }
        }
    }

    private void decayPlayerPuffles(String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(SCHEMA, username);
        if(penguin == null) {
            return;
        }

        for(PuffleData puffle : PuffleOperations.getPuffles(SCHEMA, penguin.getId())) {
            boolean walking = puffle.walking();
            PuffleData decayedPuffle = puffle.withStats(lowerStat(puffle.health(), walking), lowerStat(puffle.hunger(), walking), lowerStat(puffle.rest(), walking));
            if(decayedPuffle.isGone()) {
                runAway(penguin, puffle);
                continue;
            }

            PuffleOperations.setStats(SCHEMA, decayedPuffle);
            PuffleManager.checkHungry(penguin.getId(), username, decayedPuffle);
        }
    }

    private int lowerStat(int stat, boolean walking) {
        if(!walking) {
            return Math.max(0, stat - 1);
        }

        return stat <= LOWEST_WALKING_STAT ? stat : Math.max(LOWEST_WALKING_STAT, stat - 2);
    }

    private void runAway(PenguinData penguin, PuffleData puffle) {
        PuffleOperations.deletePuffle(SCHEMA, puffle.id());
        PuffleRoom.OLD.forgetPosition(puffle.id());
        Integer postcardId = RUNAWAY_POSTCARDS.get(puffle.type());
        if(postcardId != null) {
            MailManager.sendSystemPostcard(WORLD, penguin.getId(), penguin.getUsername(), postcardId, puffle.name());
        }
    }
}
