package org.awesome.routes.account.login.old;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.util.RequestHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@Controller
public class OldLoginController {
    @PostMapping("/api/old/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return respond(OldLoginService.login(body, RequestHelper.getClientIp(request)));
    }

    @PostMapping("/api/old/login/token")
    public ResponseEntity<?> tokenLogin(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return respond(OldLoginService.tokenLogin(body, RequestHelper.getClientIp(request)));
    }

    @PostMapping("/api/old/login/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, Object> body) {
        return respond(OldLoginService.refresh(body));
    }

    @PostMapping("/api/old/login/forget")
    public ResponseEntity<?> forget(@RequestBody Map<String, Object> body) {
        return respond(LoginHelper.forgetSavedLogin(Database.OLD, body));
    }

    private ResponseEntity<?> respond(ApiResponse response) {
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
