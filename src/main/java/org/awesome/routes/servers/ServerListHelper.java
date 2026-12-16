package org.awesome.routes.servers;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.awesome.database.operations.FriendOperations;
import org.awesome.dto.ApiResponse;
import org.awesome.game.world.GameWorld;
import org.springframework.http.ResponseEntity;

import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

public class ServerListHelper {
    private static final String BEARER = "Bearer ";

    public static ResponseEntity<?> sendServers(GameWorld world, String authorization) {
        return new ApiResponse(Map.of("servers", world.getServerManager().getServerList(getBuddies(world, authorization)))).send();
    }

    private static Set<String> getBuddies(GameWorld world, String authorization) {
        if(authorization == null || !authorization.startsWith(BEARER)) {
            return Set.of();
        }

        PlayerPrincipal player = PlayerTokens.readAccessToken(authorization.substring(BEARER.length()));
        if(player == null || player.world() != world) {
            return Set.of();
        }

        return FriendOperations.getFriends(world.getSchema(), player.id()).stream()
            .map(friend -> friend.username().toLowerCase())
            .collect(Collectors.toSet());
    }
}
