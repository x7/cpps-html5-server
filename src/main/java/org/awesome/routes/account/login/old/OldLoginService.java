package org.awesome.routes.account.login.old;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.util.JwtUtil;

import java.util.Map;

public class OldLoginService {
    public static ApiResponse login(Map<String, Object> body, String ip) {
        return LoginHelper.login(Database.OLD, body, ip, OldLoginService::getLoginData);
    }

    public static ApiResponse tokenLogin(Map<String, Object> body, String ip) {
        return LoginHelper.tokenLogin(Database.OLD, body, ip, OldLoginService::getLoginData);
    }

    private static Map<String, Object> getLoginData(PenguinData penguin) {
        Map<String, String> tokens = JwtUtil.createJwt(penguin.getUsername(), penguin.getId(), GameWorld.OLD);

        return Map.of("username", penguin.getUsername(), "id", penguin.getId(), "color", penguin.getColor(), "access_token", tokens.get("accessToken"));
    }
}
