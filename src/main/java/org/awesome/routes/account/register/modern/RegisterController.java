package org.awesome.routes.account.register.modern;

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
public class RegisterController {
    @PostMapping("/api/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body) {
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

        if(!RegisterHelper.hasAgreed(body)) {
            return RegisterHelper.sendError(ErrorKey.CREATE_TERMS, "terms");
        }

        return RegisterHelper.createPenguin(GameWorld.MODERN, body);
    }

    public static ErrorKey checkName(String username) {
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

        if(!username.matches("^[a-zA-Z0-9]{4,16}$") || RegisterHelper.isNameBlocked(GameWorld.MODERN, username)) {
            return ErrorKey.CREATE_NAME_NOT_ALLOWED;
        }

        return null;
    }

    private ErrorKey checkPassword(String password, String passwordConfirm) {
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
