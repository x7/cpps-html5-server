package org.awesome.routes.account.login.modern;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.util.JwtUtil;

import java.util.HashMap;
import java.util.Map;

public class LoginService {
    public static ApiResponse login(Map<String, Object> body, String ip) {
        return LoginHelper.login(Database.MODERN, body, ip, LoginService::getLoginData);
    }

    public static ApiResponse tokenLogin(Map<String, Object> body, String ip) {
        return LoginHelper.tokenLogin(Database.MODERN, body, ip, LoginService::getLoginData);
    }

    private static Map<String, Object> getLoginData(PenguinData penguin) {
        Map<String, String> jwtToken = JwtUtil.createJwt(penguin.getUsername(), penguin.getId());

        Map<String, Object> data = new HashMap<>();
        data.put("username", penguin.getUsername());
        data.put("access_token", jwtToken.get("accessToken"));
        data.put("refresh_token", jwtToken.get("refreshToken"));
        data.put("expire_date", jwtToken.get("expire_date"));

        return data;
    }
}
