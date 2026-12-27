package org.awesome.routes.account.login;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.auth.PlayerTokens;
import org.awesome.auth.TokenPair;
import org.awesome.database.operations.BanOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.LoginAttemptOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SavedLoginOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.activate.ActivationHelper;
import org.awesome.routes.account.register.RegisterHelper;
import org.awesome.util.PasswordHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;
import java.util.function.Predicate;

public class LoginHelper {
    private static final int MIN_MASK_LENGTH = 4;

    public static ResponseEntity<?> login(GameWorld world, HttpServletRequest request, Map<String, Object> body) {
        return login(world, request, body, createPasswordCheck(body)).send();
    }

    public static ResponseEntity<?> tokenLogin(GameWorld world, HttpServletRequest request, Map<String, Object> body) {
        String token = RequestHelper.getString(body, "token");

        return login(world, request, body, penguin -> SavedLoginOperations.consumeSavedLogin(world.getSchema(), penguin.getId(), token)).send();
    }

    public static ResponseEntity<?> refresh(GameWorld world, Map<String, Object> body) {
        TokenPair tokens = PlayerTokens.refresh(world, RequestHelper.getString(body, "refresh_token"));
        if(tokens == null) {
            return new ApiResponse(ErrorKey.LOGIN_FAILED, HttpStatus.UNAUTHORIZED).send();
        }

        return new ApiResponse(tokens.toMap()).send();
    }

    public static ResponseEntity<?> forgetSavedLogin(GameWorld world, Map<String, Object> body) {
        SavedLoginOperations.deleteSavedLogin(world.getSchema(), RequestHelper.getString(body, "token"));

        return new ApiResponse(Map.of()).send();
    }

    public static ResponseEntity<?> resendActivation(GameWorld world, HttpServletRequest request, Map<String, Object> body) {
        PenguinData penguin = findPenguin(world, body);
        ApiResponse loginError = checkPassword(world, request, penguin, body);
        if(loginError != null) {
            return loginError.send();
        }

        if(penguin.isEmailVerified()) {
            return new ApiResponse(ErrorKey.ACCOUNT_ALREADY_ACTIVATED, HttpStatus.BAD_REQUEST).send();
        }

        String email = penguin.getEmail();
        String typedEmail = RequestHelper.getString(body, "email").trim();
        if(!RegisterHelper.isEmailValid(typedEmail)) {
            return new ApiResponse(ErrorKey.CREATE_EMAIL_INVALID, HttpStatus.BAD_REQUEST).send();
        }

        if(!typedEmail.equalsIgnoreCase(email)) {
            return new ApiResponse(ErrorKey.ACTIVATION_EMAIL_MATCH, HttpStatus.BAD_REQUEST).send();
        }

        if(!ActivationHelper.sendActivationEmail(world, penguin.getUsername(), email)) {
            return new ApiResponse(ErrorKey.ACTIVATION_EMAIL_WAIT, HttpStatus.TOO_MANY_REQUESTS).send();
        }

        return new ApiResponse(Map.of("email", email)).send();
    }

    public static ApiResponse checkPassword(GameWorld world, HttpServletRequest request, PenguinData penguin, Map<String, Object> body) {
        return checkCredentials(world, request, penguin, createPasswordCheck(body));
    }

    private static Predicate<PenguinData> createPasswordCheck(Map<String, Object> body) {
        String password = RequestHelper.getString(body, "password");

        return penguin -> PasswordHelper.checkPassword(password, penguin.getPassword());
    }

    private static PenguinData findPenguin(GameWorld world, Map<String, Object> body) {
        return PenguinOperations.getPenguinByUsername(world.getSchema(), RequestHelper.getString(body, "username").trim());
    }

    private static ApiResponse checkCredentials(GameWorld world, HttpServletRequest request, PenguinData penguin, Predicate<PenguinData> credentialCheck) {
        if(penguin == null) {
            return new ApiResponse(ErrorKey.LOGIN_USERNAME_NOT_FOUND, HttpStatus.BAD_REQUEST);
        }

        String ip = RequestHelper.getClientNetwork(request);
        if(LoginAttemptOperations.isLocked(world.getSchema(), penguin.getId(), ip)) {
            return new ApiResponse(ErrorKey.LOGIN_FLOODING, HttpStatus.TOO_MANY_REQUESTS);
        }

        if(!credentialCheck.test(penguin)) {
            return addFailedLogin(world, penguin, ip);
        }

        LoginAttemptOperations.clear(world.getSchema(), penguin.getId(), ip);

        return null;
    }

    private static ApiResponse login(GameWorld world, HttpServletRequest request, Map<String, Object> body, Predicate<PenguinData> credentialCheck) {
        PenguinData penguin = findPenguin(world, body);
        ApiResponse loginError = checkCredentials(world, request, penguin, credentialCheck);
        if(loginError != null) {
            return loginError;
        }

        if(!penguin.isEmailVerified()) {
            return new ApiResponse(ErrorKey.ACCOUNT_NOT_ACTIVATE, HttpStatus.FORBIDDEN);
        }

        Map<String, Object> ban = BanOperations.getActiveBan(world.getSchema(), penguin.getId());
        if(ban != null) {
            return createBanResponse(ban);
        }

        if(world == GameWorld.MODERN && PenguinOperations.isUsernameDenied(world.getSchema(), penguin.getId())) {
            return createRenameResponse(world, penguin);
        }

        TokenPair tokens = PlayerTokens.create(world, penguin);
        if(tokens == null) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
        }

        LogOperations.addLogin(world.getSchema(), penguin.getId(), penguin.getUsername(), RequestHelper.getClientIp(request));

        Map<String, Object> loginData = createLoginData(world, penguin, tokens);
        if(RequestHelper.getBoolean(body, "remember_password")) {
            addSavedLogin(world, loginData, penguin.getId(), RequestHelper.getString(body, "password"));
        }

        return new ApiResponse(loginData);
    }

    private static ApiResponse addFailedLogin(GameWorld world, PenguinData penguin, String ip) {
        LoginAttemptOperations.addFailure(world.getSchema(), penguin.getId(), ip);
        if(LoginAttemptOperations.isLocked(world.getSchema(), penguin.getId(), ip)) {
            return new ApiResponse(ErrorKey.LOGIN_FLOODING, HttpStatus.TOO_MANY_REQUESTS);
        }

        return new ApiResponse(ErrorKey.LOGIN_INFORMATION_DOESNT_MATCH, HttpStatus.BAD_REQUEST);
    }

    private static ApiResponse createRenameResponse(GameWorld world, PenguinData penguin) {
        String token = SavedLoginOperations.createSavedLogin(world.getSchema(), penguin.getId());
        if(token == null) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
        }

        return new ApiResponse(ErrorKey.USERNAME_DENIED, Map.of("username", penguin.getUsername(), "token", token), HttpStatus.FORBIDDEN);
    }

    private static Map<String, Object> createLoginData(GameWorld world, PenguinData penguin, TokenPair tokens) {
        Map<String, Object> loginData = new HashMap<>(tokens.toMap());
        loginData.put("username", penguin.getUsername());
        loginData.put("displayName", penguin.getDisplayName());
        if(world == GameWorld.OLD) {
            loginData.put("id", penguin.getId());
            loginData.put("color", penguin.getColor());
        }

        return loginData;
    }

    private static void addSavedLogin(GameWorld world, Map<String, Object> loginData, int userId, String password) {
        String token = SavedLoginOperations.createSavedLogin(world.getSchema(), userId);
        if(token == null) {
            return;
        }

        loginData.put("saved_token", token);
        if(!password.isEmpty()) {
            loginData.put("saved_mask", createMask(password.length()));
        }
    }

    private static String createMask(int length) {
        ThreadLocalRandom random = ThreadLocalRandom.current();
        int offset = random.nextInt(1, 6);

        return "*".repeat(Math.max(MIN_MASK_LENGTH, random.nextBoolean() ? length - offset : length + offset));
    }

    private static ApiResponse createBanResponse(Map<String, Object> ban) {
        if(ban.get("expires_at") == null) {
            return new ApiResponse(ErrorKey.BAN_FOREVER, HttpStatus.FORBIDDEN);
        }

        long minutes = Duration.between(Instant.now(), Instant.parse(ban.get("expires_at").toString())).toMinutes();
        if(minutes < 60) {
            return new ApiResponse(ErrorKey.BAN_AN_HOUR, HttpStatus.FORBIDDEN);
        }

        long hours = (minutes + 59) / 60;

        return new ApiResponse(ErrorKey.BAN_DURATION, Map.of("%0", hours, "%1", hours == 1 ? "hour" : "hours"), HttpStatus.FORBIDDEN);
    }
}
