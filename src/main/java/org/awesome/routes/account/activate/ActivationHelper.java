package org.awesome.routes.account.activate;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.email.EmailSender;
import org.awesome.email.EmailSettings;
import org.awesome.email.EmailTemplate;
import org.awesome.game.world.GameWorld;
import org.awesome.util.PasswordHelper;

import java.io.IOException;
import java.util.Map;

public class ActivationHelper {
    private static final int CODE_LENGTH = 40;

    public static boolean sendActivationEmail(GameWorld world, String username, String email) {
        return sendLink(world, username, email, "activation", null);
    }

    public static boolean sendEmailChange(GameWorld world, String username, String email) {
        return sendLink(world, username, email, "email_change", email);
    }

    private static boolean sendLink(GameWorld world, String username, String email, String template, String pendingEmail) {
        String code = PasswordHelper.randomPassword(CODE_LENGTH);
        if(!PenguinOperations.setActivationCode(world.getSchema(), username, PasswordHelper.hashToken(code), pendingEmail)) {
            return false;
        }

        String path = world == GameWorld.OLD ? "/api/old/activate/" : "/api/activate/";
        EmailSender.send(world, email, template, Map.of(
            "penguin_name", username,
            "email", email,
            "activation_link", EmailSettings.getSiteUrl() + path + code
        ));

        return true;
    }

    public static String activate(GameWorld world, String code) throws IOException {
        String hashedCode = PasswordHelper.hashToken(code);
        boolean isEmailChange = PenguinOperations.isEmailChange(world.getSchema(), hashedCode);
        String username = PenguinOperations.activatePenguin(world.getSchema(), hashedCode);
        if(username == null) {
            return createPage(world, "", "Penguin not found", "This activation link doesn't work. Check that you copied all of it, and that it's from the newest email.");
        }

        if(isEmailChange) {
            return createPage(world, username, "Your email is changed!", "Emails about " + username + " will be sent to this address from now on.");
        }

        return createPage(world, username, "Your penguin is activated!", username + " is ready to play. Have fun and waddle on!");
    }

    public static String createPage(GameWorld world, String username, String title, String message) throws IOException {
        return EmailTemplate.createPage(world, "page.html", Map.of(
            "penguin_name", username,
            "title", title,
            "message", message,
            "play_link", EmailSettings.getSiteUrl() + "/" + world.getSchema()
        ));
    }
}
