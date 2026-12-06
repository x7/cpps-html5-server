package org.awesome.routes.account.login;

import org.awesome.database.operations.ModerationOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.util.PasswordHelper;
import org.springframework.http.HttpStatus;

import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

public class LoginHelper {
    public static ApiResponse getLoginError(String schema, PenguinData penguin, String password) {
        if(penguin == null) {
            return new ApiResponse(ErrorKey.LOGIN_USERNAME_NOT_FOUND, HttpStatus.BAD_REQUEST);
        }

        if(!PasswordHelper.checkPassword(password, penguin.getPassword())) {
            return new ApiResponse(ErrorKey.LOGIN_INFORMATION_DOESNT_MATCH, HttpStatus.BAD_REQUEST);
        }

        return getBanResponse(schema, penguin.getId());
    }

    private static ApiResponse getBanResponse(String schema, int penguinId) {
        Map<String, Object> ban = ModerationOperations.getActiveBan(schema, penguinId);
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
