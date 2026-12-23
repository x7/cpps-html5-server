package org.awesome.routes.account.register.modern;

import jakarta.servlet.http.HttpServletRequest;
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
    public ResponseEntity<?> register(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        ErrorKey nameError = checkName(RequestHelper.getString(body, "username").trim());
        if(nameError != null) {
            return RegisterHelper.sendError(nameError, "name");
        }

        ErrorKey passwordError = RegisterHelper.checkPassword(body);
        if(passwordError != null) {
            return RegisterHelper.sendError(passwordError, "password");
        }

        if(!RegisterHelper.isEmailValid(RequestHelper.getString(body, "email").trim())) {
            return RegisterHelper.sendError(ErrorKey.CREATE_EMAIL_INVALID, "email");
        }

        if(!RegisterHelper.hasAgreed(body)) {
            return RegisterHelper.sendError(ErrorKey.CREATE_TERMS, "terms");
        }

        return RegisterHelper.createPenguin(GameWorld.MODERN, request, body);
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
}
