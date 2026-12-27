package org.awesome.routes.account.activate;

import org.awesome.database.operations.PenguinOperations;
import org.awesome.email.EmailSender;
import org.awesome.email.EmailSettings;
import org.awesome.email.EmailTemplate;
import org.awesome.game.world.GameWorld;
import org.awesome.util.PasswordHelper;

import java.io.IOException;
import java.nio.file.Files;
import java.util.Base64;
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

    private static String createPage(GameWorld world, String username, String title, String message) throws IOException {
        String page = EmailTemplate.fillIn(world, "page.html", Map.of(
            "penguin_name", username,
            "title", title,
            "message", message,
            "play_link", EmailSettings.getSiteUrl() + "/" + world.getSchema()
        ));

        for(String image : EmailTemplate.getImages(page)) {
            byte[] bytes = Files.readAllBytes(EmailTemplate.getImage(world, image));
            page = page.replace("cid:" + image, "data:image;base64," + Base64.getEncoder().encodeToString(bytes));
        }

        return page;
    }
}
