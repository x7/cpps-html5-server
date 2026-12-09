package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.ModerationOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.dto.PenguinData;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.moderation.ModerationManager;
import org.awesome.util.JwtUtil;
import org.awesome.websocket.events.Connect;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private static final String PANEL_HEADER = "X-Cpps-Admin";

    @PostMapping("/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        if(!isPanelRequest(request)) {
            return error("Bad request", HttpStatus.BAD_REQUEST);
        }

        String username = String.valueOf(body.get("username")).trim();
        String password = String.valueOf(body.get("password"));
        if(AdminSecurity.isLocked(username)) {
            return error("Too many wrong passwords, try again in 15 minutes", HttpStatus.TOO_MANY_REQUESTS);
        }

        Map<String, Object> moderator = AdminSecurity.checkLogin(username, password);
        if(moderator == null) {
            return error("Wrong username or password", HttpStatus.UNAUTHORIZED);
        }

        String name = moderator.get("username").toString();
        String token = JwtUtil.createModeratorToken(name, moderator.get("role").toString());
        ModerationOperations.addLog(name, "login", name, "");
        ModerationOperations.setLastLogin(name);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, AdminSecurity.createCookie(token))
                .cacheControl(CacheControl.noStore())
                .body(publicModerator(moderator));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        Map<String, Object> moderator = AdminSecurity.getModerator(request);
        if(moderator != null && isPanelRequest(request)) {
            AdminSecurity.logout(moderator);
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, AdminSecurity.clearCookie())
                .cacheControl(CacheControl.noStore())
                .body(Map.of("success", true));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request) {
        Map<String, Object> moderator = AdminSecurity.getModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        return ok(publicModerator(moderator));
    }

    @GetMapping("/players")
    public ResponseEntity<?> searchPlayers(HttpServletRequest request, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "1") int page) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        String name = search.trim();
        int total = ModerationOperations.countPenguins(name);
        int pages = Math.max(1, (total + ModerationOperations.PLAYERS_PER_PAGE - 1) / ModerationOperations.PLAYERS_PER_PAGE);
        int current = Math.clamp(page, 1, pages);

        List<Map<String, Object>> players = ModerationOperations.searchPenguins(name, current);
        for(Map<String, Object> player : players) {
            addStatus(player);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("players", players);
        result.put("total", total);
        result.put("page", current);
        result.put("pages", pages);

        return ok(result);
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(HttpServletRequest request) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        Map<String, Object> stats = ModerationOperations.getStats();
        stats.put("online", Connect.getConnections().size());

        return ok(stats);
    }

    @GetMapping("/online")
    public ResponseEntity<?> onlinePlayers(HttpServletRequest request) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        List<Map<String, Object>> players = new ArrayList<>();
        for(String username : Connect.getConnections().keySet()) {
            PenguinData penguin = PenguinOperations.getPenguinByUsername(username);
            if(penguin == null) {
                continue;
            }

            Map<String, Object> player = new HashMap<>();
            player.put("id", penguin.getId());
            player.put("username", penguin.getUsername());
            player.put("color", penguin.getColor());
            player.putAll(penguin.getItems());
            player.put("room", ModerationManager.get().getRoomName(username));
            players.add(player);
        }

        return ok(players);
    }

    @GetMapping("/players/{id}")
    public ResponseEntity<?> getPlayer(HttpServletRequest request, @PathVariable int id) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        Map<String, Object> player = ModerationOperations.getPenguin(id);
        if(player == null) {
            return error("Player not found", HttpStatus.NOT_FOUND);
        }

        String username = player.get("username").toString();
        addStatus(player);
        player.put("bans", ModerationOperations.getBans(id));
        player.put("logins", ModerationOperations.getLogins(id));
        player.put("loginCounts", ModerationOperations.getLoginCounts(id));
        player.put("sameIp", ModerationOperations.getSameIpPenguins(id));
        player.put("actions", ModerationOperations.getLogForTarget(username));
        player.put("chat", ModerationOperations.getChat(username, "", "", Integer.MAX_VALUE, 150));
        player.put("chatCounts", ModerationOperations.getChatCounts(username));
        player.put("warnings", ChatFilter.getWarnings(username));
        player.put("maxWarnings", ChatFilter.MAX_WARNINGS);

        return ok(player);
    }

    @PostMapping("/players/{id}/warnings/reset")
    public ResponseEntity<?> resetWarnings(HttpServletRequest request, @PathVariable int id) {
        Map<String, Object> moderator = getActingModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        Map<String, Object> player = ModerationOperations.getPenguin(id);
        if(player == null) {
            return error("Player not found", HttpStatus.NOT_FOUND);
        }

        String username = player.get("username").toString();
        ChatFilter.clearWarnings(username);
        ModerationOperations.addLog(name(moderator), "reset warnings", username, "");

        return done();
    }

    @GetMapping("/chat")
    public ResponseEntity<?> getChat(HttpServletRequest request, @RequestParam(defaultValue = "") String status, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "0") int before) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        return ok(ModerationOperations.getChat("", status, search.trim(), before > 0 ? before : Integer.MAX_VALUE, 100));
    }

    @PostMapping("/players/{id}/ban")
    public ResponseEntity<?> banPlayer(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body) {
        Map<String, Object> moderator = getActingModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        Map<String, Object> player = ModerationOperations.getPenguin(id);
        if(player == null) {
            return error("Player not found", HttpStatus.NOT_FOUND);
        }

        String reason = String.valueOf(body.get("reason"));
        if(!ModerationManager.BAN_REASONS.contains(reason)) {
            return error("Pick a ban reason", HttpStatus.BAD_REQUEST);
        }

        Integer hours = readHours(body.get("hours"));
        if(body.get("hours") != null && hours == null) {
            return error("Ban length has to be between 1 and 8760 hours", HttpStatus.BAD_REQUEST);
        }

        String note = body.get("note") == null ? "" : body.get("note").toString().trim();
        if(note.length() > 300) {
            return error("Keep the note under 300 characters", HttpStatus.BAD_REQUEST);
        }

        ModerationManager.get().banPlayer(name(moderator), id, player.get("username").toString(), hours, reason, note);

        return done();
    }

    @PostMapping("/players/{id}/unban")
    public ResponseEntity<?> unbanPlayer(HttpServletRequest request, @PathVariable int id) {
        Map<String, Object> moderator = getActingModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        Map<String, Object> player = ModerationOperations.getPenguin(id);
        if(player == null) {
            return error("Player not found", HttpStatus.NOT_FOUND);
        }

        ModerationManager.get().unbanPlayer(name(moderator), id, player.get("username").toString());

        return done();
    }

    @PostMapping("/players/{id}/kick")
    public ResponseEntity<?> kickPlayer(HttpServletRequest request, @PathVariable int id) {
        Map<String, Object> moderator = getActingModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        Map<String, Object> player = ModerationOperations.getPenguin(id);
        if(player == null) {
            return error("Player not found", HttpStatus.NOT_FOUND);
        }

        if(!ModerationManager.get().kickPlayer(name(moderator), player.get("username").toString())) {
            return error("That player isnt online", HttpStatus.BAD_REQUEST);
        }

        return done();
    }

    @GetMapping("/log")
    public ResponseEntity<?> getLog(HttpServletRequest request, @RequestParam(defaultValue = "") String action, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "0") int before) {
        if(AdminSecurity.getModerator(request) == null) {
            return notSignedIn();
        }

        return ok(ModerationOperations.getLog(action, search.trim(), before > 0 ? before : Integer.MAX_VALUE, 60));
    }

    @PostMapping("/password")
    public ResponseEntity<?> changePassword(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        Map<String, Object> moderator = getActingModerator(request);
        if(moderator == null) {
            return notSignedIn();
        }

        String password = String.valueOf(body.get("password"));
        if(password.length() < 10 || password.length() > 128) {
            return error("Use between 10 and 128 characters", HttpStatus.BAD_REQUEST);
        }

        ModerationOperations.changeModeratorPassword(name(moderator), password);
        ModerationOperations.addLog(name(moderator), "change password", name(moderator), "");

        return done();
    }

    @GetMapping("/moderators")
    public ResponseEntity<?> getModerators(HttpServletRequest request) {
        if(!isAdmin(AdminSecurity.getModerator(request))) {
            return error("Only admins can do this", HttpStatus.FORBIDDEN);
        }

        return ok(ModerationOperations.getModerators());
    }

    @PostMapping("/moderators")
    public ResponseEntity<?> addModerator(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        Map<String, Object> moderator = getActingModerator(request);
        if(!isAdmin(moderator)) {
            return error("Only admins can do this", HttpStatus.FORBIDDEN);
        }

        String username = String.valueOf(body.get("username")).trim();
        String password = String.valueOf(body.get("password"));
        String role = "admin".equals(body.get("role")) ? "admin" : "moderator";
        if(!username.matches("[A-Za-z0-9_]{3,20}")) {
            return error("Usernames are 3 to 20 letters, numbers or _", HttpStatus.BAD_REQUEST);
        }

        if(password.length() < 10 || password.length() > 128) {
            return error("Passwords are between 10 and 128 characters", HttpStatus.BAD_REQUEST);
        }

        if(ModerationOperations.getModerator(username) != null) {
            return error("That moderator already exists", HttpStatus.BAD_REQUEST);
        }

        ModerationOperations.createModerator(username, password, role);
        ModerationOperations.addLog(name(moderator), "add moderator", username, role);

        return done();
    }

    private Map<String, Object> getActingModerator(HttpServletRequest request) {
        if(!isPanelRequest(request)) {
            return null;
        }

        return AdminSecurity.getModerator(request);
    }

    private boolean isPanelRequest(HttpServletRequest request) {
        return "1".equals(request.getHeader(PANEL_HEADER));
    }

    private boolean isAdmin(Map<String, Object> moderator) {
        return moderator != null && "admin".equals(moderator.get("role"));
    }

    private String name(Map<String, Object> moderator) {
        return moderator.get("username").toString();
    }

    private Integer readHours(Object value) {
        if(!(value instanceof Number number)) {
            return null;
        }

        int hours = number.intValue();
        if(hours < 1 || hours > 8760) {
            return null;
        }

        return hours;
    }

    private Map<String, Object> publicModerator(Map<String, Object> moderator) {
        Map<String, Object> data = new HashMap<>();
        data.put("username", moderator.get("username"));
        data.put("role", moderator.get("role"));

        return data;
    }

    private void addStatus(Map<String, Object> player) {
        String username = player.get("username").toString();
        player.put("online", ModerationManager.get().getOnlineName(username) != null);
        player.put("room", ModerationManager.get().getRoomName(username));
        player.put("activeBan", ModerationOperations.getActiveBan((int) player.get("id")));
    }

    private ResponseEntity<?> ok(Object body) {
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(body);
    }

    private ResponseEntity<?> done() {
        return ok(Map.of("success", true));
    }

    private ResponseEntity<?> notSignedIn() {
        return error("Please log in again", HttpStatus.UNAUTHORIZED);
    }

    private ResponseEntity<?> error(String message, HttpStatus status) {
        return ResponseEntity.status(status).cacheControl(CacheControl.noStore()).body(Map.of("error", message));
    }
}
