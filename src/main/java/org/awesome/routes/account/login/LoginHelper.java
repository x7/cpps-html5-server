package org.awesome.routes.account.login;

import org.awesome.auth.PlayerTokens;
import org.awesome.auth.TokenPair;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SavedLoginOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.util.PasswordHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;

import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import java.util.function.Function;
import java.util.function.Predicate;

public class LoginHelper {
    private static final int MIN_MASK_LENGTH = 4;

    public static ApiResponse login(String schema, Map<String, Object> body, String ip, Function<PenguinData, Map<String, Object>> loginData) {
        String password = RequestHelper.getString(body, "password");

        return login(schema, body, ip, loginData, (player) -> PasswordHelper.checkPassword(password, player.getPassword()));
    }

    public static ApiResponse tokenLogin(String schema, Map<String, Object> body, String ip, Function<PenguinData, Map<String, Object>> loginData) {
        String token = RequestHelper.getString(body, "token");

        return login(schema, body, ip, loginData, (player) -> SavedLoginOperations.consumeSavedLogin(schema, player.getId(), token));
    }

    public static Map<String, Object> getLoginData(GameWorld world, PenguinData penguin) {
        TokenPair tokens = PlayerTokens.create(world, penguin);
        if(tokens == null) {
            return null;
        }

        Map<String, Object> data = tokens.toMap();
        data.put("username", penguin.getUsername());
        data.put("displayName", penguin.getDisplayName());

        return data;
    }

    public static ApiResponse refresh(GameWorld world, Map<String, Object> body) {
        TokenPair tokens = PlayerTokens.refresh(world, RequestHelper.getString(body, "refresh_token"));
        if(tokens == null) {
            return new ApiResponse(ErrorKey.LOGIN_FAILED, HttpStatus.UNAUTHORIZED);
        }

        return new ApiResponse(tokens.toMap(), HttpStatus.OK);
    }

    private static ApiResponse login(String schema, Map<String, Object> body, String ip, Function<PenguinData, Map<String, Object>> loginData, Predicate<PenguinData> credentialCheck) {
        String username = RequestHelper.getString(body, "username").trim();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, username);
        ApiResponse loginError = getLoginError(schema, penguin, credentialCheck);
        if(loginError != null) {
            return loginError;
        }

        Map<String, Object> tokenData = loginData.apply(penguin);
        if(tokenData == null) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
        }

        ModerationOperations.addLogin(schema, penguin.getId(), penguin.getUsername(), ip);

        Map<String, Object> data = new HashMap<>(tokenData);
        if(RequestHelper.getBoolean(body, "remember_password")) {
            addSavedToken(schema, data, penguin.getId(), RequestHelper.getString(body, "password"));
        }

        return new ApiResponse(data, HttpStatus.OK);
    }

    private static void addSavedToken(String schema, Map<String, Object> data, int userId, String password) {
        String token = SavedLoginOperations.createSavedLogin(schema, userId);
        if(token == null) {
            return;
        }

        data.put("saved_token", token);
        if(!password.isEmpty()) {
            data.put("saved_mask", createMask(password.length()));
        }
    }

    private static String createMask(int length) {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        int offset = random.nextInt(1, 6);
        if(random.nextBoolean()) {
            offset = -offset;
        }

        return "*".repeat(Math.max(MIN_MASK_LENGTH, length + offset));
    }

    public static ApiResponse forgetSavedLogin(String schema, Map<String, Object> body) {
        SavedLoginOperations.deleteSavedLogin(schema, RequestHelper.getString(body, "token"));

        return new ApiResponse(new HashMap<>(), HttpStatus.OK);
    }

    private static ApiResponse getLoginError(String schema, PenguinData penguin, Predicate<PenguinData> credentialCheck) {
        if(penguin == null) {
            return new ApiResponse(ErrorKey.LOGIN_USERNAME_NOT_FOUND, HttpStatus.BAD_REQUEST);
        }

        if(!credentialCheck.test(penguin)) {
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
