package org.awesome.routes.account.reset;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.LoginAttemptOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SavedLoginOperations;
import org.awesome.database.operations.SessionOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.dto.PenguinData;
import org.awesome.email.EmailSender;
import org.awesome.email.EmailSettings;
import org.awesome.email.EmailTemplate;
import org.awesome.game.errors.ErrorKey;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.activate.ActivationHelper;
import org.awesome.routes.account.register.RegisterHelper;
import org.awesome.util.PasswordHelper;
import org.awesome.util.RequestHelper;
import org.awesome.websocket.events.Connect;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public class ResetHelper {
    private static final int CODE_LENGTH = 40;
    private static final MediaType HTML = new MediaType(MediaType.TEXT_HTML, StandardCharsets.UTF_8);
    private static final Map<ErrorKey, String> PASSWORD_ERRORS = Map.of(
        ErrorKey.CREATE_PASSWORDS_MATCH, "Passwords do not match.",
        ErrorKey.CREATE_PASSWORD_SHORT, "Password must be at least 8 characters.",
        ErrorKey.CREATE_PASSWORD_WEAK, "Password needs a capital letter, a number and a symbol."
    );

    public static ResponseEntity<?> sendResetEmail(GameWorld world, HttpServletRequest request, Map<String, Object> body) {
        if(!EmailSettings.isEnabled()) {
            return sendError(ErrorKey.EMAIL_UNAVAILABLE, HttpStatus.SERVICE_UNAVAILABLE);
        }

        String schema = world.getSchema();
        PenguinData penguin = PenguinOperations.getPenguinByUsername(schema, RequestHelper.getString(body, "username").trim());
        if(penguin == null) {
            return sendError(ErrorKey.LOGIN_USERNAME_NOT_FOUND, HttpStatus.BAD_REQUEST);
        }

        String email = RequestHelper.getString(body, "email").trim();
        if(!RegisterHelper.isEmailValid(email)) {
            return sendError(ErrorKey.CREATE_EMAIL_INVALID, HttpStatus.BAD_REQUEST);
        }

        String ip = RequestHelper.getClientNetwork(request);
        if(LoginAttemptOperations.isLocked(schema, penguin.getId(), ip)) {
            return sendError(ErrorKey.LOGIN_FLOODING, HttpStatus.TOO_MANY_REQUESTS);
        }

        if(!email.equalsIgnoreCase(penguin.getEmail())) {
            LoginAttemptOperations.addFailure(schema, penguin.getId(), ip);
            return sendError(ErrorKey.ACTIVATION_EMAIL_MATCH, HttpStatus.BAD_REQUEST);
        }

        String code = PasswordHelper.randomPassword(CODE_LENGTH);
        if(!PenguinOperations.setResetCode(schema, penguin.getId(), PasswordHelper.hashToken(code))) {
            return sendError(ErrorKey.ACTIVATION_EMAIL_WAIT, HttpStatus.TOO_MANY_REQUESTS);
        }

        EmailSender.send(world, penguin.getEmail(), "password_reset", Map.of(
            "penguin_name", penguin.getUsername(),
            "email", penguin.getEmail(),
            "reset_link", EmailSettings.getSiteUrl() + getFormPath(world) + "?code=" + code
        ));

        return new ApiResponse(Map.of("email", penguin.getEmail())).send();
    }

    public static ResponseEntity<String> showForm(GameWorld world, String code) throws IOException {
        return sendPage(createForm(world, code, ""));
    }

    public static ResponseEntity<String> resetPassword(GameWorld world, Map<String, Object> form) throws IOException {
        String code = RequestHelper.getString(form, "code");
        ErrorKey passwordError = RegisterHelper.checkPassword(form);
        if(passwordError != null) {
            return sendPage(createForm(world, code, PASSWORD_ERRORS.getOrDefault(passwordError, "Please try another password.")));
        }

        String hashedCode = PasswordHelper.hashToken(code);
        String username = PenguinOperations.getResetUsername(world.getSchema(), hashedCode);
        if(username == null) {
            return sendPage(createExpiredPage(world));
        }

        int penguinId = PenguinOperations.resetPassword(world.getSchema(), hashedCode, RequestHelper.getString(form, "password"));
        if(penguinId == 0) {
            return sendPage(createExpiredPage(world));
        }

        SessionOperations.deleteOtherSessions(world.getSchema(), penguinId, "");
        SavedLoginOperations.deleteOtherSavedLogins(world.getSchema(), penguinId, "");
        LoginAttemptOperations.clearAll(world.getSchema(), penguinId);
        Connect.disconnectEverywhere(world.getUser(username));

        return sendPage(ActivationHelper.createPage(world, username, "Your password is changed!", "You can log in with your new password now."));
    }

    private static String createForm(GameWorld world, String code, String error) throws IOException {
        String username = PenguinOperations.getResetUsername(world.getSchema(), PasswordHelper.hashToken(code));
        if(username == null) {
            return createExpiredPage(world);
        }

        return EmailTemplate.createPage(world, "reset_form.html", Map.of(
            "penguin_name", username,
            "error", error,
            "form_path", getFormPath(world),
            "code", code
        ));
    }

    private static String createExpiredPage(GameWorld world) throws IOException {
        return ActivationHelper.createPage(world, "", "This link doesn't work", "Links to change a password work once and only for an hour. Ask for a new email on the login screen.");
    }

    private static String getFormPath(GameWorld world) {
        return world == GameWorld.OLD ? "/api/old/reset-password" : "/api/reset-password";
    }

    private static ResponseEntity<String> sendPage(String page) {
        return ResponseEntity.ok().contentType(HTML).cacheControl(CacheControl.noStore()).header("Referrer-Policy", "no-referrer").body(page);
    }

    private static ResponseEntity<?> sendError(ErrorKey error, HttpStatus status) {
        return new ApiResponse(error, status).send();
    }
}
