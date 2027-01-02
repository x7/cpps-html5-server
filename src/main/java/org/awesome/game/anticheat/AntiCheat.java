package org.awesome.game.anticheat;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.LogOperations;
import org.awesome.game.anticheat.checks.AnimationCheck;
import org.awesome.game.anticheat.checks.CardJitsuCheck;
import org.awesome.game.anticheat.checks.CheckpointCheck;
import org.awesome.game.anticheat.checks.DanceCheck;
import org.awesome.game.anticheat.checks.DigCheck;
import org.awesome.game.anticheat.checks.DrillCheck;
import org.awesome.game.anticheat.checks.FieldOpCheck;
import org.awesome.game.anticheat.checks.FireCheck;
import org.awesome.game.anticheat.checks.GameStampCheck;
import org.awesome.game.anticheat.checks.HotelTaskCheck;
import org.awesome.game.anticheat.checks.KickCheck;
import org.awesome.game.anticheat.checks.MascotCheck;
import org.awesome.game.anticheat.checks.MissionCheck;
import org.awesome.game.anticheat.checks.MissionItemCheck;
import org.awesome.game.anticheat.checks.MovementCheck;
import org.awesome.game.anticheat.checks.ReplayCheck;
import org.awesome.game.anticheat.checks.SaveCheck;
import org.awesome.game.anticheat.checks.ScoreCheck;
import org.awesome.game.anticheat.checks.SledCheck;
import org.awesome.game.anticheat.checks.SnowCheck;
import org.awesome.game.anticheat.checks.SnowballCheck;
import org.awesome.game.anticheat.checks.StageCrewCheck;
import org.awesome.game.anticheat.checks.StampCheck;
import org.awesome.game.anticheat.checks.TableCheck;
import org.awesome.game.anticheat.checks.WallCheck;
import org.awesome.game.anticheat.checks.WaterCheck;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.websocket.packets.Packet;
import org.awesome.websocket.packets.PacketTypes;

import java.util.List;

public class AntiCheat {
    private final List<Check> checks = List.of(
        new CheckpointCheck(), new ScoreCheck(), new StampCheck(), new SaveCheck(), new MovementCheck(),
        new DigCheck(), new HotelTaskCheck(), new StageCrewCheck(), new SledCheck(), new DanceCheck(),
        new TableCheck(), new FireCheck(), new WaterCheck(), new SnowCheck(), new MascotCheck(),
        new MissionCheck(), new MissionItemCheck(), new DrillCheck(), new CardJitsuCheck(), new FieldOpCheck(),
        new WallCheck(), new SnowballCheck(), new AnimationCheck(), new ReplayCheck(),
        new GameStampCheck(), new KickCheck()
    );
    private boolean banned;

    public synchronized boolean allows(PacketTypes type, Packet packet) {
        // the ban prompt shows for a few seconds before they get disconnected
        if(banned) {
            return false;
        }

        for(Check check : checks) {
            String reason = check.watches(type) ? check.inspect(packet) : null;
            if(reason == null) {
                continue;
            }

            flag(packet.player(), check, reason);
            if(check.blocks()) {
                return false;
            }
        }

        return true;
    }

    private void flag(PlayerPrincipal player, Check check, String reason) {
        check.addFlag();
        String details = check.describe(reason);
        Logger.log(LogType.WARN, player.getName() + " was flagged for " + details);
        LogOperations.addLog(player.world().getSchema(), "server", "flag", player.username(), details);

        if(check.isOverLimit()) {
            banned = true;
            ModerationManager.autoBanCheater(player, details);
        }
    }
}
