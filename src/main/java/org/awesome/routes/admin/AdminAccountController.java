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

        ModeratorData moderator = AdminSecurity.login(RequestHelper.getString(body, "username").trim(), RequestHelper.getString(body, "password"));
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
        String password = RequestHelper.getString(body, "password");
        if(!isPasswordAllowed(password)) {
            throw new AdminException("Use between 10 and 128 characters", HttpStatus.BAD_REQUEST);
        }

        ModeratorOperations.changePassword(moderator.username(), password);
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
        String password = RequestHelper.getString(body, "password");
        String role = "admin".equals(body.get("role")) ? "admin" : "moderator";
        if(!username.matches("[A-Za-z0-9_]{3,20}")) {
            throw new AdminException("Usernames are 3 to 20 letters, numbers or _", HttpStatus.BAD_REQUEST);
        }

        if(!isPasswordAllowed(password)) {
            throw new AdminException("Passwords are between 10 and 128 characters", HttpStatus.BAD_REQUEST);
        }

        if(ModeratorOperations.getModerator(username) != null) {
            throw new AdminException("That moderator already exists", HttpStatus.BAD_REQUEST);
        }

        ModeratorOperations.createModerator(username, password, role);
        LogOperations.addLog(Database.MODERN, moderator.username(), "add moderator", username, role);

        return AdminHelper.sendSuccess();
    }

    private boolean isPasswordAllowed(String password) {
        return password.length() >= 10 && password.length() <= 128;
    }
}
