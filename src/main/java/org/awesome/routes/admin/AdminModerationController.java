package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.ReportOperations;
import org.awesome.database.operations.WarningOperations;
import org.awesome.dto.ChatSearch;
import org.awesome.dto.LogSearch;
import org.awesome.dto.ModeratorData;
import org.awesome.game.chat.ChatFilter;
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
    private static final int MAX_HOURS = 8760;
    private static final int MAX_NOTE_LENGTH = 300;
    private static final int CHAT_LIMIT = 100;
    private static final int AROUND_LIMIT = 6;
    private static final int LOG_LIMIT = 60;
    private static final int REPORT_CHAT_LIMIT = 40;

    @PostMapping("/players/{id}/ban")
    public ResponseEntity<?> banPlayer(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String username = AdminHelper.findUsername(gameWorld.getSchema(), id);
        String reason = RequestHelper.getString(body, "reason");
        if(!ModerationManager.BAN_REASONS.contains(reason)) {
            throw new AdminException("Pick a ban reason", HttpStatus.BAD_REQUEST);
        }

        ModerationManager.banPlayer(gameWorld, moderator.username(), id, username, readHours(body), reason, readNote(body));

        return AdminHelper.sendSuccess();
    }

    private Integer readHours(Map<String, Object> body) {
        Integer hours = body.get("hours") == null ? null : RequestHelper.getInt(body, "hours");
        if(hours != null && (hours < 1 || hours > MAX_HOURS)) {
            throw new AdminException("The length has to be between 1 and 8760 hours", HttpStatus.BAD_REQUEST);
        }

        return hours;
    }

    private String readNote(Map<String, Object> body) {
        String note = RequestHelper.getString(body, "note").trim();
        if(note.length() > MAX_NOTE_LENGTH) {
            throw new AdminException("Keep the note under 300 characters", HttpStatus.BAD_REQUEST);
        }

        return note;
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

    @PostMapping("/players/{id}/warn")
    public ResponseEntity<?> warnPlayer(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String username = AdminHelper.findUsername(gameWorld.getSchema(), id);
        if(OnlineOperations.getPlayer(gameWorld.getSchema(), username) == null) {
            throw new AdminException("That player isnt online", HttpStatus.BAD_REQUEST);
        }

        if(WarningOperations.getWarnings(gameWorld.getSchema(), username) >= ChatFilter.MAX_WARNINGS) {
            throw new AdminException("They already have " + ChatFilter.MAX_WARNINGS + " warnings", HttpStatus.BAD_REQUEST);
        }

        ModerationManager.warnPlayer(gameWorld, moderator.username(), username, readNote(body));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/mute")
    public ResponseEntity<?> mutePlayer(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String username = AdminHelper.findUsername(gameWorld.getSchema(), id);
        ModerationManager.mutePlayer(gameWorld, moderator.username(), id, username, readHours(body), readNote(body));

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/unmute")
    public ResponseEntity<?> unmutePlayer(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        ModerationManager.unmutePlayer(gameWorld, moderator.username(), id, AdminHelper.findUsername(gameWorld.getSchema(), id));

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
    public ResponseEntity<?> getChat(HttpServletRequest request, ChatSearch search, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getChat(GameWorld.fromName(world).getSchema(), search, CHAT_LIMIT));
    }

    @GetMapping("/chat/rooms")
    public ResponseEntity<?> getChatRooms(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getChatRooms(GameWorld.fromName(world).getSchema()));
    }

    @GetMapping("/chat/{id}/around")
    public ResponseEntity<?> getChatAround(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getChatAround(GameWorld.fromName(world).getSchema(), id, AROUND_LIMIT));
    }

    @GetMapping("/log")
    public ResponseEntity<?> getLog(HttpServletRequest request, LogSearch search, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getLog(GameWorld.fromName(world).getSchema(), search, LOG_LIMIT));
    }

    @GetMapping("/reports")
    public ResponseEntity<?> getReports(HttpServletRequest request, @RequestParam(defaultValue = "false") boolean handled,
                                        @RequestParam(defaultValue = "2147483647") int before, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(ReportOperations.getReports(GameWorld.fromName(world).getSchema(), handled, before, LOG_LIMIT));
    }

    @GetMapping("/reports/count")
    public ResponseEntity<?> countReports(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(Map.of("total", ReportOperations.countOpen(GameWorld.fromName(world).getSchema())));
    }

    @GetMapping("/reports/{id}/chat")
    public ResponseEntity<?> getReportChat(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(ReportOperations.getChatBefore(GameWorld.fromName(world).getSchema(), id, REPORT_CHAT_LIMIT));
    }

    @PostMapping("/reports/{id}/handle")
    public ResponseEntity<?> handleReport(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        Map<String, Object> report = ReportOperations.getReport(schema, id);
        if(report == null) {
            throw new AdminException("Report not found", HttpStatus.NOT_FOUND);
        }

        if(!ReportOperations.handleReport(schema, id, moderator.username())) {
            throw new AdminException("Someone already handled that report", HttpStatus.BAD_REQUEST);
        }

        LogOperations.addLog(schema, moderator.username(), "handle report", report.get("username").toString(), "");

        return AdminHelper.sendSuccess();
    }

    @GetMapping("/log/staff")
    public ResponseEntity<?> getStaffInLog(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);

        return AdminHelper.send(LogOperations.getStaffInLog(GameWorld.fromName(world).getSchema()));
    }
}
