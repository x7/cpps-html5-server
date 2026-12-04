package org.awesome.routes.account.login;

import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.errors.ErrorKey;
import org.awesome.util.JwtUtil;
import org.awesome.util.PasswordHelper;
import org.awesome.util.RequestHelper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class LoginController {
    @PostMapping("/api/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        String username = (String) body.get("username");
        String password = (String) body.get("password");

        PenguinData penguinData = PenguinOperations.getPenguinByUsername(username);
        if(penguinData == null) {
            ApiResponse apiResponse = new ApiResponse(ErrorKey.LOGIN_USERNAME_NOT_FOUND, HttpStatus.BAD_REQUEST);
            return ResponseEntity.badRequest().body(apiResponse);
        }

        if(!PasswordHelper.checkPassword(password, penguinData.getPassword())) {
            ApiResponse apiResponse = new ApiResponse(ErrorKey.LOGIN_INFORMATION_DOESNT_MATCH, HttpStatus.BAD_REQUEST);
            return ResponseEntity.badRequest().body(apiResponse);
        }

        ApiResponse banResponse = getBanResponse(penguinData.getId());
        if(banResponse != null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(banResponse);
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

    private ApiResponse getBanResponse(int penguinId) {
        Map<String, Object> ban = ModerationOperations.getActiveBan(penguinId);
        if(ban == null) {
            return null;
        }

        if(ban.get("expires_at") == null) {
            return new ApiResponse(ErrorKey.BAN_FOREVER, HttpStatus.FORBIDDEN);
        }

        long minutes = Duration.between(Instant.now(), Instant.parse(ban.get("expires_at").toString())).toMinutes();
        if(minutes < 60) {
            return new ApiResponse(ErrorKey.BAN_AN_HOUR, HttpStatus.FORBIDDEN);
        }

        long hours = (minutes + 59) / 60;
        Map<String, Object> replacements = new HashMap<>();
        replacements.put("%0", hours);
        replacements.put("%1", hours == 1 ? "hour" : "hours");

        return new ApiResponse(ErrorKey.BAN_DURATION, replacements, HttpStatus.FORBIDDEN);
    }
}
