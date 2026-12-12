package org.awesome.auth;

import org.awesome.game.world.GameWorld;

import java.security.Principal;

public record PlayerPrincipal(GameWorld world, int id, String username) implements Principal {
    @Override
    public String getName() {
        return world.getUser(username);
    }
}
