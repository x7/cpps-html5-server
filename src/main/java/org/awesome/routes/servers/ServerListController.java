package org.awesome.routes.servers;

import org.awesome.dto.ApiResponse;
import org.awesome.game.world.ServerManager;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.HashMap;
import java.util.Map;

@Controller
public class ServerListController {
    @GetMapping("/api/servers")
    public ResponseEntity<?> getServers() {
        Map<String, Object> apiData = new HashMap<>();
        apiData.put("servers", ServerManager.getServerList());

        ApiResponse apiResponse = new ApiResponse(apiData, HttpStatus.OK);

        return ResponseEntity.ok().body(apiResponse);
    }
}
