package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.WarningOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.game.world.GameWorld;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminModerationController {
    private static final int MAX_BAN_HOURS = 8760;
    private static final int MAX_NOTE_LENGTH = 300;
    private static final int CHAT_LIMIT = 100;
    private static final int LOG_LIMIT = 60;

    @PostMapping("/players/{id}/ban")
    public ResponseEntity<?> banPlayer(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String username = AdminHelper.findUsername(gameWorld.getSchema(), id);
        String reason = RequestHelper.getString(body, "reason");
        if(!ModerationManager.BAN_REASONS.contains(reason)) {
            throw new AdminException("Pick a ban reason", HttpStatus.BAD_REQUEST);
        }

        Integer hours = body.get("hours") == null ? null : RequestHelper.getInt(body, "hours");
        if(hours != null && (hours < 1 || hours > MAX_BAN_HOURS)) {
            throw new AdminException("Ban length has to be between 1 and 8760 hours", HttpStatus.BAD_REQUEST);
        }

        String note = RequestHelper.getString(body, "note").trim();
        if(note.length() > MAX_NOTE_LENGTH) {
            throw new AdminException("Keep the note under 300 characters", HttpStatus.BAD_REQUEST);
        }

        ModerationManager.banPlayer(gameWorld, moderator.username(), id, username, hours, reason, note);

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/unban")
    public ResponseEntity<?> unbanPlayer(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        ModerationManager.unbanPlayer(gameWorld, moderator.username(), id, AdminHelper.findUsername(gameWorld.getSchema(), id));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/kick")
    public ResponseEntity<?> kickPlayer(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        if(!ModerationManager.kickPlayer(gameWorld, moderator.username(), AdminHelper.findUsername(gameWorld.getSchema(), id))) {
            throw new AdminException("That player isnt online", HttpStatus.BAD_REQUEST);
        }

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/warnings/reset")
    public ResponseEntity<?> resetWarnings(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        WarningOperations.clearWarnings(schema, username);
        LogOperations.addLog(schema, moderator.username(), "reset warnings", username, "");

        return AdminHelper.sendSuccess();
    }

    @GetMapping("/chat")
    public ResponseEntity<?> getChat(HttpServletRequest request, @RequestParam(defaultValue = "") String status, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "0") int before, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getChat(GameWorld.fromName(world).getSchema(), "", status, search.trim(), getBeforeId(before), CHAT_LIMIT));
    }

    @GetMapping("/log")
    public ResponseEntity<?> getLog(HttpServletRequest request, @RequestParam(defaultValue = "") String action, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "0") int before, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getLog(GameWorld.fromName(world).getSchema(), action, search.trim(), getBeforeId(before), LOG_LIMIT));
    }

    private int getBeforeId(int before) {
        return before > 0 ? before : Integer.MAX_VALUE;
    }
}
