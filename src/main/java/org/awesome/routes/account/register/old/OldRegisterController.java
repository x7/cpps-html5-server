package org.awesome.routes.account.register.old;

import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.register.RegisterHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@Controller
public class OldRegisterController {
    private static final int MIN_LENGTH = 4;
    private static final int MAX_NAME_LENGTH = 12;
    private static final int MAX_PASSWORD_LENGTH = 32;

    @PostMapping("/api/old/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body) {
        if(!RegisterHelper.hasAgreed(body)) {
            return RegisterHelper.sendError(ErrorKey.CREATE_TERMS, "terms");
        }

        ErrorKey nameError = checkName(RequestHelper.getString(body, "username").trim());
        if(nameError != null) {
            return RegisterHelper.sendError(nameError, "name");
        }

        ErrorKey passwordError = checkPassword(RequestHelper.getString(body, "password"), RequestHelper.getString(body, "password_confirm"));
        if(passwordError != null) {
            return RegisterHelper.sendError(passwordError, "password");
        }

        if(!RegisterHelper.isEmailValid(RequestHelper.getString(body, "email").trim())) {
            return RegisterHelper.sendError(ErrorKey.CREATE_EMAIL_INVALID, "email");
        }

        return RegisterHelper.createPenguin(GameWorld.OLD, body);
    }

    private ErrorKey checkName(String username) {
        if(username.isEmpty()) {
            return ErrorKey.CREATE_NAME_MISSING;
        }

        if(username.length() < MIN_LENGTH) {
            return ErrorKey.CREATE_NAME_SHORT;
        }

        if(username.length() > MAX_NAME_LENGTH || !username.matches("^[a-zA-Z0-9 ]+$") || RegisterHelper.isNameBlocked(GameWorld.OLD, username)) {
            return ErrorKey.CREATE_NAME_NOT_ALLOWED;
        }

        return null;
    }

    private ErrorKey checkPassword(String password, String passwordConfirm) {
        if(password.length() < MIN_LENGTH) {
            return ErrorKey.CREATE_PASSWORD_SHORT;
        }

        if(password.length() > MAX_PASSWORD_LENGTH) {
            return ErrorKey.DEFAULT_ERROR;
        }

        return password.equals(passwordConfirm) ? null : ErrorKey.CREATE_PASSWORDS_MATCH;
    }
}
