package org.awesome.routes.servers;

import org.awesome.dto.ApiResponse;
import org.awesome.game.world.ServerManager;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

public class ServerListHelper {
    public static ResponseEntity<?> getServerList(ServerManager serverManager) {
        ApiResponse apiResponse = new ApiResponse(Map.of("servers", serverManager.getServerList()), HttpStatus.OK);

        return ResponseEntity.ok().body(apiResponse);
    }
}
