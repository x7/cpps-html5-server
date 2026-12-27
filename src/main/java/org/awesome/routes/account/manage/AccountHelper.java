package org.awesome.routes.account.manage;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.auth.PlayerPrincipal;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SavedLoginOperations;
import org.awesome.database.operations.SessionOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.email.EmailSettings;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.activate.ActivationHelper;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.routes.account.register.RegisterHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

public class AccountHelper {
    public static ResponseEntity<?> sendAccount(PlayerPrincipal player) {
        PenguinData penguin = findPenguin(player);
        if(penguin == null) {
            return sendSignedOut();
        }

        return new ApiResponse(Map.of(
            "username", penguin.getUsername(),
            "email", hideEmail(penguin.getEmail()),
            "member", penguin.isMember()
        )).send();
    }

    public static ResponseEntity<?> changePassword(PlayerPrincipal player, HttpServletRequest request, Map<String, Object> body) {
        PenguinData penguin = findPenguin(player);
        if(penguin == null) {
            return sendSignedOut();
        }

        ApiResponse loginError = LoginHelper.checkPassword(player.world(), request, penguin, body);
        if(loginError != null) {
            return loginError.send();
        }

        String newPassword = RequestHelper.getString(body, "new_password");
        ErrorKey passwordError = RegisterHelper.checkPassword(Map.of("password", newPassword, "password_confirm", RequestHelper.getString(body, "new_password_confirm")));
        if(passwordError != null) {
            return sendError(passwordError);
        }

        if(!PenguinOperations.setPassword(player.world().getSchema(), penguin.getId(), newPassword)) {
            return sendError(ErrorKey.DEFAULT_ERROR);
        }

        deleteOtherLogins(player, body);

        return new ApiResponse(Map.of()).send();
    }

    public static ResponseEntity<?> changeEmail(PlayerPrincipal player, HttpServletRequest request, Map<String, Object> body) {
        PenguinData penguin = findPenguin(player);
        if(penguin == null) {
            return sendSignedOut();
        }

        GameWorld world = player.world();
        ApiResponse loginError = LoginHelper.checkPassword(world, request, penguin, body);
        if(loginError != null) {
            return loginError.send();
        }

        String email = RequestHelper.getString(body, "email").trim();
        if(!RegisterHelper.isEmailValid(email)) {
            return sendError(ErrorKey.CREATE_EMAIL_INVALID);
        }

        if(PenguinOperations.isEmailTaken(world.getSchema(), email)) {
            return sendError(ErrorKey.CREATE_EMAIL_TAKEN);
        }

        boolean needsLink = EmailSettings.isEnabled();
        if(needsLink && !ActivationHelper.sendEmailChange(world, penguin.getUsername(), email)) {
            return new ApiResponse(ErrorKey.ACTIVATION_EMAIL_WAIT, HttpStatus.TOO_MANY_REQUESTS).send();
        }

        if(!needsLink && !PenguinOperations.setEmail(world.getSchema(), penguin.getId(), email)) {
            return sendError(ErrorKey.DEFAULT_ERROR);
        }

        return new ApiResponse(Map.of("email", hideEmail(email), "email_sent", needsLink)).send();
    }

    public static ResponseEntity<?> logOutOthers(PlayerPrincipal player, Map<String, Object> body) {
        if(player == null) {
            return sendSignedOut();
        }

        deleteOtherLogins(player, body);

        return new ApiResponse(Map.of()).send();
    }

    private static void deleteOtherLogins(PlayerPrincipal player, Map<String, Object> body) {
        String schema = player.world().getSchema();
        SessionOperations.deleteOtherSessions(schema, player.id(), RequestHelper.getString(body, "refresh_token"));
        SavedLoginOperations.deleteOtherSavedLogins(schema, player.id(), RequestHelper.getString(body, "saved_token"));
    }

    private static PenguinData findPenguin(PlayerPrincipal player) {
        return player == null ? null : PenguinOperations.getPenguinByUsername(player.world().getSchema(), player.username());
    }

    private static String hideEmail(String email) {
        return email.replaceAll("(?<=^.)[^@]*", "****");
    }

    private static ResponseEntity<?> sendSignedOut() {
        return new ApiResponse(ErrorKey.LOGIN_FAILED, HttpStatus.UNAUTHORIZED).send();
    }

    private static ResponseEntity<?> sendError(ErrorKey error) {
        return new ApiResponse(error, HttpStatus.BAD_REQUEST).send();
    }
}
