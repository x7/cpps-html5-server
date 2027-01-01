package org.awesome.game.anticheat.checks;

import org.awesome.game.anticheat.FlagOnlyCheck;
import org.awesome.game.world.PenguinAnimations;
import org.awesome.util.RateLimit;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.time.Duration;
import java.util.Map;

public class AnimationCheck extends FlagOnlyCheck {
    private static final int MAX_NAME_LENGTH = 60;

    // nobody can mash the keys this fast for this long
    private final RateLimit actionLimit = new RateLimit(160, Duration.ofSeconds(20));

    public AnimationCheck() {
        super("Animations", PacketTypes.PLAY_ANIMATION, 1);
    }

    @Override
    protected String findProblem(Packet packet) {
        String key = packet.getText("animationKey");
        Map<String, Object> animation = PenguinAnimations.find(packet.world(), key);
        if(animation == null || !animation.get("body").equals(packet.getText("body")) || !animation.get("overlay").equals(packet.getText("overlay"))) {
            return "played a fake animation " + key.substring(0, Math.min(key.length(), MAX_NAME_LENGTH));
        }

        if(PenguinAnimations.isAction(key) && !actionLimit.tryUse(packet.username())) {
            return "played over 160 animations in 20 seconds";
        }

        return null;
    }
}
