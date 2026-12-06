package org.awesome.routes.account.login.old;

import org.awesome.database.Database;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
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

        // TODO: hand out a token once the old world servers exist
        return new ApiResponse(Map.of("username", penguin.getUsername(), "color", penguin.getColor()), HttpStatus.OK);
    }
}
