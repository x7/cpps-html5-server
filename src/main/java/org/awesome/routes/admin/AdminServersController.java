package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.game.world.GameWorld;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminServersController {
    @GetMapping("/online")
    public ResponseEntity<?> getOnlinePlayers(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(AdminServerHelper.getOnlinePlayers(GameWorld.fromName(world)));
    }

    @GetMapping("/servers")
    public ResponseEntity<?> getServers(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        List<Map<String, Object>> servers = AdminServerHelper.getServers(gameWorld);

        return AdminHelper.send(Map.of("servers", servers, "players", AdminServerHelper.getOnlinePlayers(gameWorld)));
    }
}
