package org.awesome.routes.account.register;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;

import java.util.Map;
import java.util.Set;

public class RegisterService {
    private static final Set<Integer> PENGUIN_COLORS = Set.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15);

    public static ApiResponse register(Map<String, Object> body) {
        String username = getString(body, "username").trim();
        String password = getString(body, "password");
        String passwordConfirm = getString(body, "password_confirm");
        String email = getString(body, "email").trim();
        int color = getInt(body, "color");

        ErrorKey nameError = getNameError(username);
        if(nameError != null) {
            return error(nameError, "name");
        }

        ErrorKey passwordError = getPasswordError(password, passwordConfirm);
        if(passwordError != null) {
            return error(passwordError, "password");
        }

        if(email.length() > 254 || !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            return error(ErrorKey.CREATE_EMAIL_INVALID, "email");
        }

        if(!Boolean.TRUE.equals(body.get("agreed_terms")) || !Boolean.TRUE.equals(body.get("agreed_rules"))) {
            return error(ErrorKey.CREATE_TERMS, "terms");
        }

        if(!PENGUIN_COLORS.contains(color)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST);
        }

        if(PenguinOperations.getPenguinByUsername(username) != null) {
            return error(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        // TODO: send the activation email once we have mail set up
        if(!PenguinOperations.createPenguin(username, password, email, color)) {
            return error(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        return new ApiResponse(Map.of("username", username, "email", email, "color", color), HttpStatus.OK);
    }

    private static ErrorKey getNameError(String username) {
        if(username.isEmpty()) {
            return ErrorKey.CREATE_NAME_MISSING;
        }

        if(username.length() < 4) {
            return ErrorKey.CREATE_NAME_SHORT;
        }

        if(username.replaceAll("[^0-9]", "").length() > 5) {
            return ErrorKey.CREATE_NAME_NUMBER;
        }

        if(!username.matches(".*[a-zA-Z].*")) {
            return ErrorKey.CREATE_NAME_LETTER;
        }

        if(!username.matches("^[a-zA-Z0-9]{4,16}$") || ChatFilter.isBlocked(username) || ChatFilter.findBanWord(username) != null) {
            return ErrorKey.CREATE_NAME_NOT_ALLOWED;
        }

        return null;
    }

    private static ErrorKey getPasswordError(String password, String passwordConfirm) {
        if(!password.equals(passwordConfirm)) {
            return ErrorKey.CREATE_PASSWORDS_MATCH;
        }

        if(password.length() < 8) {
            return ErrorKey.CREATE_PASSWORD_SHORT;
        }

        if(password.length() > 72 || !password.matches("^(?=.*[A-Z])(?=.*\\d)(?=.*[^a-zA-Z0-9]).+$")) {
            return ErrorKey.CREATE_PASSWORD_WEAK;
        }

        return null;
    }

    private static ApiResponse error(ErrorKey key, String field) {
        return new ApiResponse(key, Map.of("field", field), HttpStatus.BAD_REQUEST);
    }

    private static String getString(Map<String, Object> body, String key) {
        Object value = body.get(key);

        return value instanceof String text ? text : "";
    }

    private static int getInt(Map<String, Object> body, String key) {
        Object value = body.get(key);

        return value instanceof Number number ? number.intValue() : -1;
    }
}
