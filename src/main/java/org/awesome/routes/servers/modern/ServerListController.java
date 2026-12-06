package org.awesome.routes.servers.modern;

import org.awesome.game.world.ServerManager;
import org.awesome.routes.servers.ServerListHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ServerListController {
    @GetMapping("/api/servers")
    public ResponseEntity<?> getServers() {
        return ServerListHelper.getServerList(ServerManager.MODERN);
    }
}
