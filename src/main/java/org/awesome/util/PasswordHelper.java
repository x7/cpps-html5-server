package org.awesome.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.HexFormat;

public class PasswordHelper {
    private static final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private static final SecureRandom random = new SecureRandom();
    private static final String CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

    public static String hashPassword(String password) {
        return encoder.encode(password);
    }

    public static boolean checkPassword(String password, String hash) {
        if(password == null || hash == null) {
            return false;
        }

        return encoder.matches(password, hash);
    }

    public static String randomPassword(int len) {
        StringBuilder buf = new StringBuilder(len);
        for(int i = 0; i < len; i++) {
            buf.append(CHARS.charAt(random.nextInt(CHARS.length())));
        }

        return buf.toString();
    }

    public static boolean isHashed(String password) {
        return password != null && password.matches("^\\$2[aby]\\$\\d{2}\\$.{53}$");
    }

    public static String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(token.getBytes(StandardCharsets.UTF_8));

            return HexFormat.of().formatHex(hash);
        } catch (Exception error) {
            throw new IllegalStateException("SHA-256 is not available", error);
        }
    }
}
