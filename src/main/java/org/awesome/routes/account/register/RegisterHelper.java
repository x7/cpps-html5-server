package org.awesome.routes.account.register;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;

import java.util.Map;
import java.util.Set;

public class RegisterHelper {
    public static final Set<Integer> PENGUIN_COLORS = Set.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15);

    public static boolean isEmailValid(String email) {
        return email.length() <= 254 && email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    }

    public static boolean isNameBlocked(ChatFilter filter, String username) {
        return filter.isBlocked(username) || filter.findBanWord(username) != null;
    }

    public static boolean hasAgreed(Map<String, Object> body) {
        return Boolean.TRUE.equals(body.get("agreed_terms")) && Boolean.TRUE.equals(body.get("agreed_rules"));
    }

    public static ApiResponse createPenguin(String schema, String username, String password, String email, int color) {
        if(PenguinOperations.getPenguinByUsername(schema, username) != null) {
            return fieldError(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        if(!PenguinOperations.createPenguin(schema, username, password, email, color)) {
            return fieldError(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        return new ApiResponse(Map.of("username", username, "email", email, "color", color), HttpStatus.OK);
    }

    public static ApiResponse fieldError(ErrorKey key, String field) {
        return new ApiResponse(key, Map.of("field", field), HttpStatus.BAD_REQUEST);
    }
}
