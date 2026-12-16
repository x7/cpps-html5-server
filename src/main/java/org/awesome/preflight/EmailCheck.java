package org.awesome.preflight;

import org.awesome.email.EmailSender;
import org.awesome.email.EmailSettings;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

public class EmailCheck {
    public static void showWarnings() {
        if(EmailSettings.isLocalhost()) {
            Logger.log(LogType.INFO, "Running on localhost, new penguins are verified without an email");
            return;
        }

        if(!EmailSettings.isEnabled()) {
            Logger.log(LogType.WARN, "Email is not set up in config.json, new penguins are verified without an email");
            return;
        }

        try {
            EmailSender.testConnection();
            Logger.log(LogType.SUCCESS, "Connected to the email provider " + EmailSettings.getText("host"));
        } catch(Exception error) {
            Logger.error("Couldn't log in to the email provider, new players can't activate their penguins", error);
        }
    }
}
