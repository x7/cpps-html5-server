package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.AdminOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.game.world.GameWorld;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/usernames")
public class AdminUsernamesController {
    @GetMapping
    public ResponseEntity<?> getUsernames(HttpServletRequest request, @RequestParam(defaultValue = "false") boolean denied, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();

        return AdminHelper.send(Map.of(
            "penguins", AdminOperations.getUnverifiedUsernames(schema, denied),
            "total", AdminOperations.countUnverifiedUsernames(schema, denied)
        ));
    }

    @GetMapping("/count")
    public ResponseEntity<?> countUsernames(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(Map.of("total", AdminOperations.countUnverifiedUsernames(GameWorld.fromName(world).getSchema(), false)));
    }

    @PostMapping("/{id}/accept")
    public ResponseEntity<?> acceptUsername(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        return reviewUsername(request, id, world, true);
    }

    @PostMapping("/{id}/deny")
    public ResponseEntity<?> denyUsername(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        return reviewUsername(request, id, world, false);
    }

    private ResponseEntity<?> reviewUsername(HttpServletRequest request, int id, String world, boolean accepted) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        AdminOperations.setUsernameVerified(schema, id, accepted);
        LogOperations.addLog(schema, moderator.username(), accepted ? "accept username" : "deny username", username, "");

        return AdminHelper.sendSuccess();
    }
}
