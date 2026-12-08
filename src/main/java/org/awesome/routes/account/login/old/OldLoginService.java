package org.awesome.routes.account.login.old;

import org.awesome.database.Database;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JwtUtil;
import org.springframework.http.HttpStatus;

import java.util.Map;

import static org.awesome.routes.account.login.LoginHelper.getLoginError;
import static org.awesome.util.RequestHelper.getString;

public class OldLoginService {
    public static ApiResponse login(Map<String, Object> body, String ip) {
        String username = getString(body, "username").trim();
        String password = getString(body, "password");

        PenguinData penguin = PenguinOperations.getPenguinByUsername(Database.OLD, username);
        ApiResponse loginError = getLoginError(Database.OLD, penguin, password);
        if(loginError != null) {
            return loginError;
        }

        ModerationOperations.addLogin(Database.OLD, penguin.getId(), penguin.getUsername(), ip);

        Map<String, String> tokens = JwtUtil.createJwt(penguin.getUsername(), penguin.getId(), GameWorld.OLD);

        return new ApiResponse(Map.of("username", penguin.getUsername(), "id", penguin.getId(), "color", penguin.getColor(), "access_token", tokens.get("accessToken")), HttpStatus.OK);
    }
}
