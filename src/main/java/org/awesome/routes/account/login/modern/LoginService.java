package org.awesome.routes.account.login.modern;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.login.LoginHelper;

import java.util.Map;

public class LoginService {
    public static ApiResponse login(Map<String, Object> body, String ip) {
        return LoginHelper.login(Database.MODERN, body, ip, LoginService::getLoginData);
    }

    public static ApiResponse tokenLogin(Map<String, Object> body, String ip) {
        return LoginHelper.tokenLogin(Database.MODERN, body, ip, LoginService::getLoginData);
    }

    public static ApiResponse refresh(Map<String, Object> body) {
        return LoginHelper.refresh(GameWorld.MODERN, body);
    }

    private static Map<String, Object> getLoginData(PenguinData penguin) {
        return LoginHelper.getLoginData(GameWorld.MODERN, penguin);
    }
}
