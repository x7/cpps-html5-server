package org.awesome.routes.account.login.modern;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.util.JwtUtil;
import org.awesome.util.RequestHelper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.HashMap;
import java.util.Map;

@Controller
public class LoginController {
    @PostMapping("/api/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        String username = (String) body.get("username");
        String password = (String) body.get("password");

        PenguinData penguinData = PenguinOperations.getPenguinByUsername(username);
        ApiResponse loginError = LoginHelper.getLoginError(Database.MODERN, penguinData, password);
        if(loginError != null) {
            return ResponseEntity.status(loginError.getStatusCode()).body(loginError);
        }

        ModerationOperations.addLogin(penguinData.getId(), penguinData.getUsername(), RequestHelper.getClientIp(request));

        // Generate JWT
        int userId = penguinData.getId();
        Map<String, String> jwtToken = JwtUtil.createJwt(penguinData.getUsername(), userId);

        Map<String, Object> apiData = new HashMap<>();
        apiData.put("access_token", jwtToken.get("accessToken"));
        apiData.put("refresh_token", jwtToken.get("refreshToken"));
        apiData.put("expire_date", jwtToken.get("expire_date"));

        ApiResponse apiResponse = new ApiResponse(apiData, HttpStatus.OK);
        return ResponseEntity.ok().body(apiResponse);
    }
}
