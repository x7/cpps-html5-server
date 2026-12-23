package org.awesome.routes.admin;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.ModeratorOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.util.JwtUtil;
import org.awesome.util.PasswordHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.web.util.WebUtils;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class AdminSecurity {
    private static final String COOKIE_NAME = "cpps_admin";
    private static final String PANEL_HEADER = "X-Cpps-Admin";
    private static final int MAX_FAILED_LOGINS = 5;
    private static final Duration LOCK_TIME = Duration.ofMinutes(15);
    private static final Duration SESSION_TIME = Duration.ofHours(8);
    private static final String DUMMY_HASH = PasswordHelper.hashPassword("not a real password");
    private static final Map<String, long[]> failedLogins = new ConcurrentHashMap<>();
    private static final Map<String, Long> loggedOutTokens = new ConcurrentHashMap<>();

    public static ModeratorData requireModerator(HttpServletRequest request) {
        ModeratorData moderator = findModerator(request);
        if(moderator == null) {
            throw new AdminException("Please log in again", HttpStatus.UNAUTHORIZED);
        }

        return moderator;
    }

    public static ModeratorData requireAdmin(HttpServletRequest request) {
        ModeratorData moderator = requireModerator(request);
        if(!moderator.isAdmin()) {
            throw new AdminException("Only admins can do this", HttpStatus.FORBIDDEN);
        }

        return moderator;
    }

    public static boolean isPanelRequest(HttpServletRequest request) {
        return "1".equals(request.getHeader(PANEL_HEADER));
    }

    private static ModeratorData findModerator(HttpServletRequest request) {
        if("POST".equals(request.getMethod()) && !isPanelRequest(request)) {
            return null;
        }

        Claims token = JwtUtil.readModeratorToken(readCookie(request));
        if(token == null || loggedOutTokens.containsKey(token.getId())) {
            return null;
        }

        ModeratorData moderator = ModeratorOperations.getModerator(token.getSubject());
        if(moderator == null || !moderator.allowsSession(token.getIssuedAt().toInstant())) {
            return null;
        }

        return moderator;
    }

    public static ModeratorData login(HttpServletRequest request, String username, String password) {
        String attemptKey = username.toLowerCase() + " " + RequestHelper.getClientNetwork(request);
        long[] failedLogin = failedLogins.get(attemptKey);
        if(failedLogin != null && failedLogin[0] >= MAX_FAILED_LOGINS && failedLogin[1] > System.currentTimeMillis()) {
            throw new AdminException("Too many wrong passwords, try again in 15 minutes", HttpStatus.TOO_MANY_REQUESTS);
        }

        ModeratorData moderator = ModeratorOperations.getModerator(username);
        boolean correct = PasswordHelper.checkPassword(password, moderator == null ? DUMMY_HASH : moderator.password());
        if(moderator == null || !correct) {
            addFailedLogin(attemptKey);
            throw new AdminException("Wrong username or password", HttpStatus.UNAUTHORIZED);
        }

        failedLogins.remove(attemptKey);

        return moderator;
    }

    private static void addFailedLogin(String attemptKey) {
        long now = System.currentTimeMillis();
        failedLogins.values().removeIf(failedLogin -> failedLogin[1] < now);
        failedLogins.merge(attemptKey, new long[] { 1, now + LOCK_TIME.toMillis() }, (last, next) -> new long[] { last[0] + 1, next[1] });
    }

    public static void logout(HttpServletRequest request) {
        Claims token = JwtUtil.readModeratorToken(readCookie(request));
        if(token == null || !isPanelRequest(request)) {
            return;
        }

        long now = System.currentTimeMillis();
        loggedOutTokens.values().removeIf(expiresAt -> expiresAt < now);
        loggedOutTokens.put(token.getId(), token.getExpiration().getTime());
    }

    public static String createLoginCookie(ModeratorData moderator) {
        return createCookie(JwtUtil.createModeratorToken(moderator.username(), moderator.role()), SESSION_TIME);
    }

    public static String createEmptyCookie() {
        return createCookie("", Duration.ZERO);
    }

    private static String createCookie(String value, Duration lifetime) {
        return ResponseCookie.from(COOKIE_NAME, value)
            .httpOnly(true)
            .secure(true)
            .sameSite("Strict")
            .path("/api/admin")
            .maxAge(lifetime)
            .build()
            .toString();
    }

    private static String readCookie(HttpServletRequest request) {
        Cookie cookie = WebUtils.getCookie(request, COOKIE_NAME);

        return cookie == null ? "" : cookie.getValue();
    }
}
