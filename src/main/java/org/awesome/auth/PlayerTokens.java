package org.awesome.auth;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtBuilder;
import org.awesome.database.modals.SessionModal;
import org.awesome.database.operations.BanOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.database.operations.SessionOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.world.GameWorld;
import org.awesome.util.JwtUtil;

import java.time.Duration;

public class PlayerTokens {
    private static final String AUDIENCE = "game";
    private static final String BEARER = "Bearer ";
    private static final Duration ACCESS_LIFETIME = Duration.ofMinutes(15);
    private static final Duration REFRESH_LIFETIME = Duration.ofDays(SessionModal.SESSION_DAYS);

    public static TokenPair create(GameWorld world, PenguinData penguin) {
        String accessToken = createToken(world, penguin, "access", ACCESS_LIFETIME).claim("username", penguin.getUsername()).compact();
        String refreshToken = createToken(world, penguin, "refresh", REFRESH_LIFETIME).compact();
        if(!SessionOperations.addSession(world.getSchema(), penguin.getId(), penguin.getUsername(), refreshToken)) {
            return null;
        }

        return new TokenPair(accessToken, refreshToken, ACCESS_LIFETIME.toSeconds());
    }

    public static PlayerPrincipal readAccessToken(String token) {
        Claims claims = JwtUtil.readToken(token, AUDIENCE, "access");
        if(claims == null || !(claims.get("username") instanceof String username)) {
            return null;
        }

        GameWorld world = getWorld(claims);
        if(world == null) {
            return null;
        }

        return new PlayerPrincipal(world, Integer.parseInt(claims.getSubject()), username);
    }

    public static PlayerPrincipal readAuthorization(String authorization) {
        if(authorization == null || !authorization.startsWith(BEARER)) {
            return null;
        }

        return readAccessToken(authorization.substring(BEARER.length()));
    }

    public static TokenPair refresh(GameWorld world, String refreshToken) {
        Claims claims = JwtUtil.readToken(refreshToken, AUDIENCE, "refresh");
        if(claims == null || getWorld(claims) != world) {
            return null;
        }

        String username = SessionOperations.consumeSession(world.getSchema(), refreshToken);
        PenguinData penguin = username == null ? null : PenguinOperations.getPenguinByUsername(world.getSchema(), username);
        if(penguin == null || !String.valueOf(penguin.getId()).equals(claims.getSubject())) {
            return null;
        }

        if(BanOperations.getActiveBan(world.getSchema(), penguin.getId()) != null) {
            return null;
        }

        return create(world, penguin);
    }

    private static JwtBuilder createToken(GameWorld world, PenguinData penguin, String type, Duration lifetime) {
        return JwtUtil.createToken(String.valueOf(penguin.getId()), AUDIENCE, type, lifetime).claim("game", world.name().toLowerCase());
    }

    private static GameWorld getWorld(Claims claims) {
        for(GameWorld world : GameWorld.values()) {
            if(world.name().equalsIgnoreCase(claims.get("game", String.class))) {
                return world;
            }
        }

        return null;
    }
}
