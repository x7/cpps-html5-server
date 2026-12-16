package org.awesome.preflight;

import org.awesome.Main;
import org.awesome.database.operations.ModeratorOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.util.ConfigHelper;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PasswordHelper;

public class ProductionCheck {
    private static final String DEFAULT_LOGIN = "admin";

    public static void showWarnings() {
        if(!Main.environment.equals("production")) {
            return;
        }

        if(ConfigHelper.getValue("database.password").asText().equals(ConfigHelper.DEFAULT_VALUE)) {
            Logger.log(LogType.WARN, "The database password in config.json is still the default one, change it");
        }

        ModeratorData moderator = ModeratorOperations.getModerator(DEFAULT_LOGIN);
        if(moderator != null && PasswordHelper.checkPassword(DEFAULT_LOGIN, moderator.password())) {
            Logger.log(LogType.WARN, "The moderation panel account 'admin' still has the default password, change it in the panel");
        }

        for(GameWorld world : GameWorld.values()) {
            PenguinData penguin = PenguinOperations.getPenguinByUsername(world.getSchema(), DEFAULT_LOGIN);
            if(penguin != null && PasswordHelper.checkPassword(DEFAULT_LOGIN, penguin.getPassword())) {
                Logger.log(LogType.WARN, "The " + world.getSchema() + " penguin 'admin' still has the default password, change it");
            }
        }
    }
}
