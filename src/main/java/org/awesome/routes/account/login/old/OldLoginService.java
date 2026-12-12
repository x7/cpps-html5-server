package org.awesome.routes.account.login.old;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.login.LoginHelper;

import java.util.Map;

public class OldLoginService {
    public static ApiResponse login(Map<String, Object> body, String ip) {
        return LoginHelper.login(Database.OLD, body, ip, OldLoginService::getLoginData);
    }

    public static ApiResponse tokenLogin(Map<String, Object> body, String ip) {
        return LoginHelper.tokenLogin(Database.OLD, body, ip, OldLoginService::getLoginData);
    }

    public static ApiResponse refresh(Map<String, Object> body) {
        return LoginHelper.refresh(GameWorld.OLD, body);
    }

    private static Map<String, Object> getLoginData(PenguinData penguin) {
        Map<String, Object> data = LoginHelper.getLoginData(GameWorld.OLD, penguin);
        if(data == null) {
            return null;
        }

        data.put("id", penguin.getId());
        data.put("color", penguin.getColor());

        return data;
    }
}
