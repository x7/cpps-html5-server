package org.awesome.routes.servers.old;

import org.awesome.game.world.ServerManager;
import org.awesome.routes.servers.ServerListHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class OldServerListController {
    @GetMapping("/api/old/servers")
    public ResponseEntity<?> getServers() {
        return ServerListHelper.getServerList(ServerManager.OLD);
    }
}
