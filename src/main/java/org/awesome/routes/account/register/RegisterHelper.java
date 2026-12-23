package org.awesome.routes.account.register;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SignUpOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.email.EmailSettings;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.activate.ActivationHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.Set;

public class RegisterHelper {
    private static final Set<Integer> PENGUIN_COLORS = Set.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15);
    private static final int MIN_PASSWORD_LENGTH = 8;
    private static final int MAX_PASSWORD_LENGTH = 32;
    private static final int MAX_PASSWORD_BYTES = 72;

    public static boolean isEmailValid(String email) {
        return email.length() <= 254 && email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    }

    public static ErrorKey checkPassword(Map<String, Object> body) {
        String password = RequestHelper.getString(body, "password");
        if(!password.equals(RequestHelper.getString(body, "password_confirm"))) {
            return ErrorKey.CREATE_PASSWORDS_MATCH;
        }

        if(password.length() < MIN_PASSWORD_LENGTH) {
            return ErrorKey.CREATE_PASSWORD_SHORT;
        }

        if(password.length() > MAX_PASSWORD_LENGTH || password.getBytes(StandardCharsets.UTF_8).length > MAX_PASSWORD_BYTES) {
            return ErrorKey.DEFAULT_ERROR;
        }

        return password.matches("(?s)(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).+") ? null : ErrorKey.CREATE_PASSWORD_WEAK;
    }

    public static boolean isNameBlocked(GameWorld world, String username) {
        ChatFilter filter = world.getChatFilter();

        return filter.isBlocked(username) || filter.findBanWord(username) != null;
    }

    public static boolean hasAgreed(Map<String, Object> body) {
        return RequestHelper.getBoolean(body, "agreed_terms") && RequestHelper.getBoolean(body, "agreed_rules");
    }

    public static ResponseEntity<?> createPenguin(GameWorld world, HttpServletRequest request, Map<String, Object> body) {
        String username = RequestHelper.getString(body, "username").trim();
        String password = RequestHelper.getString(body, "password");
        String email = RequestHelper.getString(body, "email").trim();
        int color = RequestHelper.getInt(body, "color");
        if(!PENGUIN_COLORS.contains(color)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST).send();
        }

        if(PenguinOperations.getPenguinByUsername(world.getSchema(), username) != null) {
            return sendError(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        if(PenguinOperations.isEmailTaken(world.getSchema(), email)) {
            return sendError(ErrorKey.CREATE_EMAIL_TAKEN, "email");
        }

        if(!canSignUp(world, request)) {
            return new ApiResponse(ErrorKey.CREATE_LIMIT, HttpStatus.TOO_MANY_REQUESTS).send();
        }

        boolean needsActivation = EmailSettings.isEnabled();
        if(!PenguinOperations.createPenguin(world.getSchema(), username, password, email, color, !needsActivation)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST).send();
        }

        if(needsActivation) {
            ActivationHelper.sendActivationEmail(world, username, email);
        }

        return new ApiResponse(Map.of("username", username, "email", email, "color", color, "email_sent", needsActivation)).send();
    }

    private static boolean canSignUp(GameWorld world, HttpServletRequest request) {
        if(RequestHelper.isLocal(RequestHelper.getClientIp(request))) {
            return true;
        }

        return SignUpOperations.addSignUp(world.getSchema(), RequestHelper.getClientNetwork(request));
    }

    public static ResponseEntity<?> sendError(ErrorKey error, String field) {
        return new ApiResponse(error, Map.of("field", field), HttpStatus.BAD_REQUEST).send();
    }
}
