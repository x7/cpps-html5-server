package org.awesome.routes.account.register.old;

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
public class OldRegisterController {
    private static final int MIN_LENGTH = 4;
    private static final int MAX_NAME_LENGTH = 12;

    @PostMapping("/api/old/register")
    public ResponseEntity<?> register(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        if(!RegisterHelper.hasAgreed(body)) {
            return RegisterHelper.sendError(ErrorKey.CREATE_TERMS, "terms");
        }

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

        return RegisterHelper.createPenguin(GameWorld.OLD, request, body);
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
}
