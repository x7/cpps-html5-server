package org.awesome.routes.account.register.old;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;

import java.util.Map;

import static org.awesome.routes.account.register.RegisterHelper.*;
import static org.awesome.util.RequestHelper.getInt;
import static org.awesome.util.RequestHelper.getString;

public class OldRegisterService {
    private static final int MIN_LENGTH = 4;
    private static final int MAX_NAME_LENGTH = 12;
    private static final int MAX_PASSWORD_LENGTH = 32;

    public static ApiResponse register(Map<String, Object> body) {
        String username = getString(body, "username").trim();
        String password = getString(body, "password");
        String passwordConfirm = getString(body, "password_confirm");
        String email = getString(body, "email").trim();
        int color = getInt(body, "color");

        if(!hasAgreed(body)) {
            return fieldError(ErrorKey.CREATE_TERMS, "terms");
        }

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

        if(!PENGUIN_COLORS.contains(color)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST);
        }

        return createPenguin(Database.OLD, username, password, email, color);
    }

    private static ErrorKey getNameError(String username) {
        if(username.isEmpty()) {
            return ErrorKey.CREATE_NAME_MISSING;
        }

        if(username.length() < MIN_LENGTH) {
            return ErrorKey.CREATE_NAME_SHORT;
        }

        if(username.length() > MAX_NAME_LENGTH || !username.matches("^[a-zA-Z0-9 ]+$") || isNameBlocked(ChatFilter.OLD, username)) {
            return ErrorKey.CREATE_NAME_NOT_ALLOWED;
        }

        return null;
    }

    private static ErrorKey getPasswordError(String password, String passwordConfirm) {
        if(password.length() < MIN_LENGTH) {
            return ErrorKey.CREATE_PASSWORD_SHORT;
        }

        if(password.length() > MAX_PASSWORD_LENGTH) {
            return ErrorKey.DEFAULT_ERROR;
        }

        if(!password.equals(passwordConfirm)) {
            return ErrorKey.CREATE_PASSWORDS_MATCH;
        }

        return null;
    }
}