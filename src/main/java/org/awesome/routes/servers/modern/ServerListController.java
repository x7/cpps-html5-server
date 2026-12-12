package org.awesome.routes.servers.modern;

import org.awesome.game.world.GameWorld;
import org.awesome.routes.servers.ServerListHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

@Controller
public class ServerListController {
    @GetMapping("/api/servers")
    public ResponseEntity<?> getServers(@RequestHeader(value = "Authorization", required = false) String authorization) {
        return ServerListHelper.getServerList(GameWorld.MODERN, authorization);
    }
}
