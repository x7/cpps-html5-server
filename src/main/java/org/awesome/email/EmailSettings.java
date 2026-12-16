package org.awesome.email;

import org.awesome.util.ConfigHelper;

import java.net.URI;
import java.util.Set;

public class EmailSettings {
    private static final Set<String> LOCAL_HOSTS = Set.of("localhost", "127.0.0.1");

    public static boolean isEnabled() {
        return !isLocalhost() && isSet("host") && isSet("from_address") && isSet("site_url");
    }

    public static boolean isLocalhost() {
        return isSet("site_url") && LOCAL_HOSTS.contains(String.valueOf(URI.create(getText("site_url")).getHost()));
    }

    public static String getText(String key) {
        return ConfigHelper.getValue("email." + key).asText().trim();
    }

    public static int getPort() {
        return ConfigHelper.getValue("email.port").asInt();
    }

    public static String getSiteUrl() {
        return getText("site_url").replaceAll("/+$", "");
    }

    private static boolean isSet(String key) {
        return !getText(key).isEmpty() && !getText(key).equals(ConfigHelper.DEFAULT_VALUE);
    }
}
