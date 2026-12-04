package org.awesome.routes.admin;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.util.JwtUtil;
import org.awesome.util.PasswordHelper;
import org.springframework.http.ResponseCookie;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class AdminSecurity {
    public static final String COOKIE_NAME = "cpps_admin";
    private static final int MAX_FAILED_LOGINS = 5;
    private static final long LOCK_MILLIS = 15L * 60L * 1000L;
    private static final long SESSION_SECONDS = 8L * 60L * 60L;
    private static final String DUMMY_HASH = PasswordHelper.hashPassword("not a real password");
    private static final Map<String, long[]> failedLogins = new ConcurrentHashMap<>();
    private static final Map<String, Long> loggedOutTokens = new ConcurrentHashMap<>();

    public static boolean isLocked(String username) {
        long[] attempts = failedLogins.get(username.toLowerCase());
        return attempts != null && attempts[1] > System.currentTimeMillis();
    }

    public static Map<String, Object> checkLogin(String username, String password) {
        Map<String, Object> moderator = ModerationOperations.getModerator(username);
        String hash = moderator == null ? DUMMY_HASH : moderator.get("password").toString();
        boolean correct = PasswordHelper.checkPassword(password, hash);
        if(moderator == null || !correct) {
            addFailedLogin(username);
            return null;
        }

        failedLogins.remove(username.toLowerCase());

        return moderator;
    }

    private static void addFailedLogin(String username) {
        long[] attempts = failedLogins.computeIfAbsent(username.toLowerCase(), name -> new long[2]);
        attempts[0] += 1;
        if(attempts[0] >= MAX_FAILED_LOGINS) {
            attempts[0] = 0;
            attempts[1] = System.currentTimeMillis() + LOCK_MILLIS;
        }
    }

    public static String createCookie(String token) {
        return cookie(token, SESSION_SECONDS);
    }

    public static String clearCookie() {
        return cookie("", 0);
    }

    private static String cookie(String value, long seconds) {
        return ResponseCookie.from(COOKIE_NAME, value)
                .httpOnly(true)
                .secure(true)
                .sameSite("Strict")
                .path("/api/admin")
                .maxAge(Duration.ofSeconds(seconds))
                .build()
                .toString();
    }

    public static Map<String, Object> getModerator(HttpServletRequest request) {
        Claims claims = JwtUtil.getModeratorClaims(readCookie(request));
        if(claims == null || loggedOutTokens.containsKey(claims.getId())) {
            return null;
        }

        Map<String, Object> moderator = ModerationOperations.getModerator(claims.getSubject());
        if(moderator == null) {
            return null;
        }

        moderator.remove("password");
        moderator.put("tokenId", claims.getId());
        moderator.put("tokenExpiry", claims.getExpiration().getTime());

        return moderator;
    }

    public static void logout(Map<String, Object> moderator) {
        long now = System.currentTimeMillis();
        loggedOutTokens.entrySet().removeIf(entry -> entry.getValue() < now);
        loggedOutTokens.put(moderator.get("tokenId").toString(), (long) moderator.get("tokenExpiry"));
    }

    private static String readCookie(HttpServletRequest request) {
        if(request.getCookies() == null) {
            return "";
        }

        for(Cookie cookie : request.getCookies()) {
            if(COOKIE_NAME.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }

        return "";
    }
}
