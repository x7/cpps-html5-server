package org.awesome.email;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.awesome.game.world.GameWorld;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.springframework.core.io.FileSystemResource;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.mail.javamail.MimeMessageHelper;

import java.util.Map;
import java.util.Properties;
import java.util.concurrent.CompletableFuture;

public class EmailSender {
    private static final int SSL_PORT = 465;
    private static final String TIMEOUT_MS = "10000";

    public static void send(GameWorld world, String address, String template, Map<String, String> values) {
        CompletableFuture.runAsync(() -> {
            try {
                JavaMailSenderImpl mailSender = createMailSender();
                mailSender.send(createMessage(mailSender, world, address, template, values));
                Logger.log(LogType.INFO, "Sent the " + world.getSchema() + " " + template + " email");
            } catch(Exception error) {
                Logger.error("Failed to send the " + world.getSchema() + " " + template + " email", error);
            }
        });
    }

    public static void testConnection() throws MessagingException {
        createMailSender().testConnection();
    }

    private static MimeMessage createMessage(JavaMailSenderImpl mailSender, GameWorld world, String address, String template, Map<String, String> values) throws Exception {
        String html = EmailTemplate.fillIn(world, template + ".html", values);
        MimeMessage message = mailSender.createMimeMessage();

        MimeMessageHelper email = new MimeMessageHelper(message, true, "UTF-8");
        email.setFrom(EmailSettings.getText("from_address"), EmailSettings.getText("from_name"));
        email.setTo(address);
        email.setSubject(EmailTemplate.getTitle(html));
        email.setText(EmailTemplate.fillIn(world, template + ".txt", values), html);
        for(String image : EmailTemplate.getImages(html)) {
            email.addInline(image, new FileSystemResource(EmailTemplate.getImage(world, image)));
        }

        return message;
    }

    private static JavaMailSenderImpl createMailSender() {
        String username = EmailSettings.getText("username");
        boolean hasLogin = !username.isEmpty();
        boolean useSsl = EmailSettings.getPort() == SSL_PORT;

        JavaMailSenderImpl mailSender = new JavaMailSenderImpl();
        mailSender.setHost(EmailSettings.getText("host"));
        mailSender.setPort(EmailSettings.getPort());
        if(hasLogin) {
            mailSender.setUsername(username);
            mailSender.setPassword(EmailSettings.getText("password"));
        }

        Properties settings = mailSender.getJavaMailProperties();
        settings.put("mail.smtp.auth", String.valueOf(hasLogin));
        settings.put("mail.smtp.ssl.enable", String.valueOf(useSsl));
        settings.put("mail.smtp.starttls.enable", "true");
        settings.put("mail.smtp.starttls.required", String.valueOf(hasLogin && !useSsl));
        settings.put("mail.smtp.connectiontimeout", TIMEOUT_MS);
        settings.put("mail.smtp.timeout", TIMEOUT_MS);
        settings.put("mail.smtp.writetimeout", TIMEOUT_MS);

        return mailSender;
    }
}
