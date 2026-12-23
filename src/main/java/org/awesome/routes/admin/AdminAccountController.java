package org.awesome.routes.admin;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.Database;
import org.awesome.database.operations.LogOperations;
import org.awesome.database.operations.ModeratorOperations;
import org.awesome.dto.ModeratorData;
import org.awesome.util.RequestHelper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminAccountController {
    @PostMapping("/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        if(!AdminSecurity.isPanelRequest(request)) {
            throw new AdminException("Bad request", HttpStatus.BAD_REQUEST);
        }

        ModeratorData moderator = AdminSecurity.login(request, RequestHelper.getString(body, "username").trim(), RequestHelper.getString(body, "password"));
        LogOperations.addLog(Database.MODERN, moderator.username(), "login", moderator.username(), "");
        ModeratorOperations.setLastLogin(moderator.username());

        return AdminHelper.sendWithCookie(AdminSecurity.createLoginCookie(moderator), moderator.toMap());
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        AdminSecurity.logout(request);

        return AdminHelper.sendWithCookie(AdminSecurity.createEmptyCookie(), Map.of("success", true));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getAccount(HttpServletRequest request) {
        return AdminHelper.send(AdminSecurity.requireModerator(request).toMap());
    }

    @PostMapping("/password")
    public ResponseEntity<?> changePassword(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        ModeratorData moderator = AdminSecurity.requireModerator(request);
        ModeratorOperations.changePassword(moderator.username(), readPassword(body));
        LogOperations.addLog(Database.MODERN, moderator.username(), "change password", moderator.username(), "");

        return AdminHelper.sendSuccess();
    }

    @GetMapping("/moderators")
    public ResponseEntity<?> getModerators(HttpServletRequest request) {
        AdminSecurity.requireAdmin(request);

        return AdminHelper.send(ModeratorOperations.getModerators());
    }

    @PostMapping("/moderators")
    public ResponseEntity<?> addModerator(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        ModeratorData moderator = AdminSecurity.requireAdmin(request);
        String username = RequestHelper.getString(body, "username").trim();
        String role = readRole(body);
        if(!username.matches("[A-Za-z0-9_]{3,20}")) {
            throw new AdminException("Usernames are 3 to 20 letters, numbers or _", HttpStatus.BAD_REQUEST);
        }

        String password = readPassword(body);
        if(ModeratorOperations.getModerator(username) != null) {
            throw new AdminException("That moderator already exists", HttpStatus.BAD_REQUEST);
        }

        ModeratorOperations.createModerator(username, password, role);
        LogOperations.addLog(Database.MODERN, moderator.username(), "add moderator", username, role);

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/moderators/{id}/remove")
    public ResponseEntity<?> removeModerator(HttpServletRequest request, @PathVariable int id) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        ModeratorData moderator = findOther(admin, id);
        ModeratorOperations.removeModerator(id);
        LogOperations.addLog(Database.MODERN, admin.username(), "remove moderator", moderator.username(), "");

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/moderators/{id}/role")
    public ResponseEntity<?> changeRole(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        ModeratorData moderator = findOther(admin, id);
        String role = readRole(body);
        if(role.equals(moderator.role())) {
            throw new AdminException("They already have that role", HttpStatus.BAD_REQUEST);
        }

        ModeratorOperations.changeRole(id, role);
        LogOperations.addLog(Database.MODERN, admin.username(), "change role", moderator.username(), moderator.role() + " to " + role);

        return AdminHelper.sendSuccess();
    }

    @PostMapping("/moderators/{id}/password")
    public ResponseEntity<?> resetPassword(HttpServletRequest request, @PathVariable int id, @RequestBody Map<String, Object> body) {
        ModeratorData admin = AdminSecurity.requireAdmin(request);
        ModeratorData moderator = findOther(admin, id);
        ModeratorOperations.resetPassword(id, readPassword(body));
        LogOperations.addLog(Database.MODERN, admin.username(), "reset password", moderator.username(), "");

        return AdminHelper.sendSuccess();
    }

    private ModeratorData findOther(ModeratorData admin, int id) {
        if(admin.id() == id) {
            throw new AdminException("You can't do that to your own account", HttpStatus.BAD_REQUEST);
        }

        ModeratorData moderator = ModeratorOperations.getModerator(id);
        if(moderator == null) {
            throw new AdminException("They aren't on staff anymore", HttpStatus.NOT_FOUND);
        }

        return moderator;
    }

    private String readRole(Map<String, Object> body) {
        return "admin".equals(body.get("role")) ? "admin" : "moderator";
    }

    private String readPassword(Map<String, Object> body) {
        String password = RequestHelper.getString(body, "password");
        if(password.length() < 10 || password.length() > 128) {
            throw new AdminException("Passwords are between 10 and 128 characters", HttpStatus.BAD_REQUEST);
        }

        return password;
    }
}
