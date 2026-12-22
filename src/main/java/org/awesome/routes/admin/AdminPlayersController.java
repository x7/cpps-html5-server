package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.operations.AdminOperations;
import org.awesome.database.operations.BanOperations;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.MuteOperations;
import org.awesome.database.operations.OnlineOperations;
import org.awesome.database.operations.ReportOperations;
import org.awesome.database.operations.WarningOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.dto.OnlinePlayer;
import org.awesome.game.chat.ChatFilter;
import org.awesome.game.world.GameWorld;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.TreeMap;

@RestController
@RequestMapping("/api/admin")
public class AdminPlayersController {
    private static final int MAX_COINS = 1_000_000_000;
    private static final int NOT_A_MEMBER = 0;
    private static final List<String> MEMBERSHIP_BADGES = List.of("no stripes", "1 stripe", "2 stripes", "3 stripes", "3 stripes and star");

    @GetMapping("/players")
    public ResponseEntity<?> searchPlayers(HttpServletRequest request, @RequestParam(defaultValue = "") String search, @RequestParam(defaultValue = "") String filter, @RequestParam(defaultValue = "") String sort, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        int total = AdminOperations.countPenguins(gameWorld.getSchema(), search.trim(), filter);
        int pages = AdminHelper.countPages(total, AdminOperations.PLAYERS_PER_PAGE);
        int currentPage = Math.clamp(page, 1, pages);

        List<Map<String, Object>> players = AdminOperations.searchPenguins(gameWorld.getSchema(), search.trim(), filter, sort, currentPage);
        addStatuses(gameWorld, players);

        return AdminHelper.send(Map.of("players", players, "total", total, "page", currentPage, "pages", pages));
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(HttpServletRequest request, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        Map<String, Object> stats = AdminOperations.getStats(gameWorld.getSchema());
        stats.put("online", OnlineOperations.getPlayers(gameWorld.getSchema()).size());

        return AdminHelper.send(stats);
    }

    @GetMapping("/players/{id}")
    public ResponseEntity<?> getPlayer(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "false") boolean showPrivate, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        GameWorld gameWorld = GameWorld.fromName(world);
        String schema = gameWorld.getSchema();
        Map<String, Object> player = AdminHelper.findPlayer(schema, id);
        String username = player.get("username").toString();

        List<Map<String, Object>> logins = LogOperations.getLogins(schema, id, 1);
        List<Map<String, Object>> sameIp = LogOperations.getSameIpPenguins(schema, id);
        if(!showPrivate) {
            AdminHelper.hidePrivateInfo(player, sameIp);
            AdminHelper.hideIps(logins);
        }

        addStatuses(gameWorld, List.of(player));
        player.put("bans", BanOperations.getBans(schema, id));
        player.put("logins", logins);
        player.put("reports", ReportOperations.getReportsOn(schema, id));
        player.put("loginCounts", LogOperations.getLoginCounts(schema, id));
        player.put("sameIp", sameIp);
        player.put("actions", LogOperations.getLogForTarget(schema, username));
        player.put("chatCounts", LogOperations.getChatCounts(schema, username));
        player.put("warnings", WarningOperations.getWarnings(schema, username));
        player.put("maxWarnings", ChatFilter.MAX_WARNINGS);

        return AdminHelper.send(player);
    }

    @GetMapping("/players/{id}/logins")
    public ResponseEntity<?> getLogins(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "false") boolean showPrivate, @RequestParam(defaultValue = "modern") String world) {
        AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        int total = LogOperations.countLogins(schema, id);
        int pages = AdminHelper.countPages(total, LogOperations.LOGINS_PER_PAGE);
        int currentPage = Math.clamp(page, 1, pages);

        List<Map<String, Object>> logins = LogOperations.getLogins(schema, id, currentPage);
        if(!showPrivate) {
            AdminHelper.hideIps(logins);
        }

        return AdminHelper.send(Map.of("logins", logins, "total", total, "page", currentPage, "pages", pages));
    }

    @PostMapping("/players/{id}/coins")
    public ResponseEntity<?> setCoins(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        Map<String, Object> player = AdminHelper.findPlayer(schema, id);
        if(!(body.get("coins") instanceof Number number) || number.longValue() < 0 || number.longValue() > MAX_COINS) {
            throw new AdminException("Coins have to be between 0 and 1,000,000,000", HttpStatus.BAD_REQUEST);
        }

        int coins = number.intValue();
        AdminOperations.setCoins(schema, id, coins);
        LogOperations.addLog(schema, moderator.username(), "set coins", player.get("username").toString(), player.get("coins") + " to " + coins);

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/verify-email")
    public ResponseEntity<?> verifyEmail(HttpServletRequest request, @PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        AdminOperations.verifyEmail(schema, id);
        LogOperations.addLog(schema, moderator.username(), "verify email", username, "");

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/players/{id}/membership-badge")
    public ResponseEntity<?> setMembershipBadge(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body, @RequestParam(defaultValue = "modern") String world) {
        ModeratorData moderator = AdminSecurity.requireAdmin(request);
        String schema = GameWorld.fromName(world).getSchema();
        String username = AdminHelper.findUsername(schema, id);
        if(!(body.get("badge") instanceof Integer badge) || badge < NOT_A_MEMBER || badge > MEMBERSHIP_BADGES.size()) {
            throw new AdminException("Pick one of the stripes", HttpStatus.BAD_REQUEST);
        }

        if(badge == NOT_A_MEMBER) {
            AdminOperations.removeMembership(schema, id);
            LogOperations.addLog(schema, moderator.username(), "set stripes", username, "membership removed");

            return AdminHelper.sendSuccess();
        }

        AdminOperations.setMembershipBadge(schema, id, badge);
        LogOperations.addLog(schema, moderator.username(), "set stripes", username, MEMBERSHIP_BADGES.get(badge - 1));

        return AdminHelper.sendSuccess();
    }

    private void addStatuses(GameWorld world, List<Map<String, Object>> players) {
        Map<String, OnlinePlayer> onlinePlayers = new TreeMap<>(String.CASE_INSENSITIVE_ORDER);
        onlinePlayers.putAll(OnlineOperations.getPlayers(world.getSchema()));
        Integer[] ids = players.stream().map(player -> (Integer) player.get("id")).toArray(Integer[]::new);
        Map<Object, Map<String, Object>> bans = BanOperations.getActiveBans(world.getSchema(), ids);
        Map<Object, Map<String, Object>> mutes = MuteOperations.getActiveMutes(world.getSchema(), ids);

        for(Map<String, Object> player : players) {
            OnlinePlayer onlinePlayer = onlinePlayers.get(player.get("username").toString());
            player.put("online", onlinePlayer != null);
            player.put("activeBan", bans.get(player.get("id")));
            player.put("activeMute", mutes.get(player.get("id")));
            if(onlinePlayer != null) {
                AdminServerHelper.addLocation(world, onlinePlayer, player);
            }
        }
    }
}
