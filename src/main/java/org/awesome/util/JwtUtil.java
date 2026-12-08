package org.awesome.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.database.operations.SessionOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.util.config.ConfigHelper;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

public class JwtUtil {
    private static SecretKey secretKey = null;

    public static boolean loadSecret() {
        JsonNode secret = ConfigHelper.getValue("jwt_secret");
        if(secret == null || !secret.isTextual() || secret.asText().isBlank()) {
            System.out.println("jwt_secret is missing from the config");
            return false;
        }

        try {
            secretKey = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret.asText()));
            return true;
        } catch (Exception error) {
            System.out.println("jwt_secret must be a base64 string of at least 32 bytes");
            return false;
        }
    }

    public static Map<String, String> createJwt(String username, int id) {
        return createJwt(username, id, GameWorld.MODERN);
    }

    public static Map<String, String> createJwt(String username, int id, GameWorld world) {
        SecretKey key = secretKey;
        Date issuedAt = new Date();

        Date accessExpiration = new Date(System.currentTimeMillis() + 2L * 60L * 60L * 1000L);
        String accessToken = Jwts.builder()
                .issuer("me")
                .subject(String.valueOf(id))
                .audience().add("websocket-server").and()
                .notBefore(issuedAt)
                .expiration(accessExpiration)
                .issuedAt(issuedAt)
                .claim("username", username)
                .claim("user_id", id)
                .claim("type", "access")
                .claim("game", world.name().toLowerCase())
                .id(UUID.randomUUID().toString())
                .signWith(key)
                .compact();

        Date refreshExpiration = new Date(System.currentTimeMillis() + 7L * 24L * 60L * 60L * 1000L);
        String refreshToken = Jwts.builder()
                .issuer("me")
                .subject(String.valueOf(id))
                .audience().add("websocket-server").and()
                .notBefore(issuedAt)
                .issuedAt(issuedAt)
                .expiration(refreshExpiration)
                .claim("type", "refresh")
                .id(UUID.randomUUID().toString())
                .signWith(key)
                .compact();

        boolean addSession = SessionOperations.addSession(world.getSchema(), username, id, refreshToken);
        if(!addSession) {
            // We will still pass the user the token so they can enjoy 15 minutes of waddling around club penguin before being forced offline
            System.out.println("Failed to add session to database this is bad.");
        }

        Map<String, String> tokens = new HashMap<>();
        tokens.put("accessToken", accessToken);
        tokens.put("refreshToken", refreshToken);
        tokens.put("expire_date", accessExpiration.toString());

        return tokens;
    }

    public static String createModeratorToken(String username, String role) {
        Date issuedAt = new Date();
        Date expiration = new Date(System.currentTimeMillis() + 8L * 60L * 60L * 1000L);

        return Jwts.builder()
                .issuer("me")
                .subject(username)
                .audience().add("moderation-panel").and()
                .notBefore(issuedAt)
                .issuedAt(issuedAt)
                .expiration(expiration)
                .claim("type", "moderator")
                .claim("role", role)
                .id(UUID.randomUUID().toString())
                .signWith(secretKey)
                .compact();
    }

    public static Claims getModeratorClaims(String token) {
        try {
            Claims claims = Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload();
            if(!"moderator".equals(claims.get("type", String.class)) || !claims.getAudience().contains("moderation-panel")) {
                return null;
            }

            return claims;
        } catch (Exception error) {
            return null;
        }
    }

    public static String refreshAccessToken(String refreshToken) {
        SecretKey key = secretKey;

        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(refreshToken)
                .getPayload();

        if (!"refresh".equals(claims.get("type", String.class))) {
            throw new SecurityException("Invalid token type");
        }

        int userId = Integer.parseInt(claims.getSubject());
        Date now = new Date();
        Date accessExpiration = new Date(System.currentTimeMillis() + 15L * 60L * 1000L);

        Map<String, Object> sessionData = SessionOperations.getSession(refreshToken);
        if(sessionData == null) {
            return null;
        }

        String username = sessionData.get("username").toString();
        int sessionUserId = (int) sessionData.get("user_id");

        if(sessionUserId != userId) {
            System.out.println("User ids do not match cannot refresh token");
            return null;
        }

        return Jwts.builder()
                .issuer("me")
                .subject(Integer.toString(userId))
                .audience().add("websocket-server").and()
                .expiration(accessExpiration)
                .issuedAt(now)
                .claim("username", username)
                .claim("user_id", Integer.toString(userId))
                .claim("type", "access")
                .id(UUID.randomUUID().toString())
                .signWith(key)
                .compact();
    }

    public static Claims parseJwt(String token) {
        SecretKey key = secretKey;

        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public static boolean isTokenValid(String token) {
        try {
            parseJwt(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}