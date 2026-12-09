package org.awesome.routes.account.register.modern;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;

import java.util.Map;

import static org.awesome.routes.account.register.RegisterHelper.*;
import static org.awesome.util.RequestHelper.getInt;
import static org.awesome.util.RequestHelper.getString;

public class RegisterService {
    public static ApiResponse register(Map<String, Object> body) {
        String username = getString(body, "username").trim();
        String password = getString(body, "password");
        String passwordConfirm = getString(body, "password_confirm");
        String email = getString(body, "email").trim();
        int color = getInt(body, "color");

        ErrorKey nameError = getNameError(username);
        if(nameError != null) {
            return fieldError(nameError, "name");
        }

        ErrorKey passwordError = getPasswordError(password, passwordConfirm);
        if(passwordError != null) {
            return fieldError(passwordError, "password");
        }

        if(!isEmailValid(email)) {
            return fieldError(ErrorKey.CREATE_EMAIL_INVALID, "email");
        }

        if(!hasAgreed(body)) {
            return fieldError(ErrorKey.CREATE_TERMS, "terms");
        }

        if(!PENGUIN_COLORS.contains(color)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST);
        }

        return createPenguin(Database.MODERN, username, password, email, color);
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

        if(!username.matches("^[a-zA-Z0-9]{4,16}$") || isNameBlocked(ChatFilter.MODERN, username)) {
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
}
