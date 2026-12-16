package org.awesome.routes.account.register;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.email.EmailSettings;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.activate.ActivationHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;
import java.util.Set;

public class RegisterHelper {
    private static final Set<Integer> PENGUIN_COLORS = Set.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15);

    public static boolean isEmailValid(String email) {
        return email.length() <= 254 && email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    }

    public static boolean isNameBlocked(GameWorld world, String username) {
        ChatFilter filter = world.getChatFilter();

        return filter.isBlocked(username) || filter.findBanWord(username) != null;
    }

    public static boolean hasAgreed(Map<String, Object> body) {
        return RequestHelper.getBoolean(body, "agreed_terms") && RequestHelper.getBoolean(body, "agreed_rules");
    }

    public static ResponseEntity<?> createPenguin(GameWorld world, Map<String, Object> body) {
        String username = RequestHelper.getString(body, "username").trim();
        String password = RequestHelper.getString(body, "password");
        String email = RequestHelper.getString(body, "email").trim();
        int color = RequestHelper.getInt(body, "color");
        if(!PENGUIN_COLORS.contains(color)) {
            return new ApiResponse(ErrorKey.DEFAULT_ERROR, HttpStatus.BAD_REQUEST).send();
        }

        boolean needsActivation = EmailSettings.isEnabled();
        boolean nameTaken = PenguinOperations.getPenguinByUsername(world.getSchema(), username) != null;
        if(nameTaken || !PenguinOperations.createPenguin(world.getSchema(), username, password, email, color, !needsActivation)) {
            return sendError(ErrorKey.CREATE_NAME_TAKEN, "name");
        }

        if(needsActivation) {
            ActivationHelper.sendActivationEmail(world, username, email);
        }

        return new ApiResponse(Map.of("username", username, "email", email, "color", color, "email_sent", needsActivation)).send();
    }

    public static ResponseEntity<?> sendError(ErrorKey error, String field) {
        return new ApiResponse(error, Map.of("field", field), HttpStatus.BAD_REQUEST).send();
    }
}
