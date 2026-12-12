package org.awesome.util;

import com.fasterxml.jackson.databind.JsonNode;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtBuilder;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.awesome.util.config.ConfigHelper;

import javax.crypto.SecretKey;
import java.time.Duration;
import java.util.Date;
import java.util.UUID;

public class JwtUtil {
    private static final String ISSUER = "cpps";
    private static final String MODERATOR_AUDIENCE = "moderation-panel";
    private static final Duration MODERATOR_LIFETIME = Duration.ofHours(8);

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
        } catch(Exception error) {
            System.out.println("jwt_secret must be a base64 string of at least 32 bytes");
            return false;
        }
    }

    public static JwtBuilder builder(String subject, String audience, String type, Duration lifetime) {
        Date now = new Date();

        return Jwts.builder()
                .issuer(ISSUER)
                .subject(subject)
                .audience().add(audience).and()
                .issuedAt(now)
                .notBefore(now)
                .expiration(new Date(now.getTime() + lifetime.toMillis()))
                .id(UUID.randomUUID().toString())
                .claim("type", type);
    }

    public static String sign(JwtBuilder builder) {
        return builder.signWith(secretKey).compact();
    }

    public static Claims read(String token, String audience, String type) {
        if(token == null || token.isBlank()) {
            return null;
        }

        try {
            return Jwts.parser()
                    .verifyWith(secretKey)
                    .requireIssuer(ISSUER)
                    .requireAudience(audience)
                    .require("type", type)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch(Exception error) {
            return null;
        }
    }

    public static String createModeratorToken(String username, String role) {
        return sign(builder(username, MODERATOR_AUDIENCE, "moderator", MODERATOR_LIFETIME).claim("role", role));
    }

    public static Claims getModeratorClaims(String token) {
        return read(token, MODERATOR_AUDIENCE, "moderator");
    }
}
