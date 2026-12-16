package org.awesome.game.puffles.modern;

import jakarta.annotation.PostConstruct;
import org.awesome.database.operations.ModernPuffleOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModernPuffleData;
import org.awesome.dto.PenguinData;
import org.awesome.dto.Player;
import org.awesome.game.puffles.PuffleHelper;
import org.awesome.game.world.GameWorld;
import org.awesome.game.world.Room;
import org.awesome.game.world.RoomManager;
import org.springframework.stereotype.Component;

import static org.awesome.game.puffles.PuffleHelper.clamp;

@Component
public class ModernPuffleDecay {
    private static final GameWorld WORLD = GameWorld.MODERN;
    private static final long DECAY_SECONDS = 1800;

    @PostConstruct
    private void start() {
        PuffleHelper.startDecay(this::decayPuffles, DECAY_SECONDS);
    }

    private void decayPuffles() {
        for(Room room : WORLD.getServerManager().getRooms()) {
            String roomName = room.getRoomName();
            String owner = RoomManager.isPlayerRoom(roomName) ? RoomManager.getRoomOwner(roomName) : null;
            for(Player player : room.getPlayers()) {
                if(!player.getUsername().equals(owner)) {
                    decayPlayerPuffles(player.getUsername());
                }
            }
        }
    }

    private void decayPlayerPuffles(String username) {
        PenguinData penguin = PenguinOperations.getPenguinByUsername(WORLD.getSchema(), username);
        if(penguin == null) {
            return;
        }

        for(ModernPuffleData puffle : ModernPuffleOperations.getPuffles(penguin.getId())) {
            if(!puffle.backyard() || puffle.walking()) {
                ModernPuffleOperations.setStats(decayPuffle(puffle));
            }
        }
    }

    private ModernPuffleData decayPuffle(ModernPuffleData puffle) {
        if(puffle.walking()) {
            return puffle.withStats(clamp(puffle.food() - 8, 10), puffle.play(), clamp(puffle.rest() - 8, 10), clamp(puffle.clean() - 8, 10));
        }

        return puffle.withStats(clamp(puffle.food() - 4, 0), clamp(puffle.play() - 4, 0), clamp(puffle.rest() - 4, 0), clamp(puffle.clean() - 4, 0));
    }
}
