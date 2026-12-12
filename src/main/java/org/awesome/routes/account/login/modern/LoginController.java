package org.awesome.routes.account.login.modern;

import org.awesome.database.Database;
import org.awesome.dto.ApiResponse;
import org.awesome.routes.account.login.LoginHelper;
import org.awesome.util.RequestHelper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@Controller
public class LoginController {
    @PostMapping("/api/login")
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return respond(LoginService.login(body, RequestHelper.getClientIp(request)));
    }

    @PostMapping("/api/login/token")
    public ResponseEntity<?> tokenLogin(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return respond(LoginService.tokenLogin(body, RequestHelper.getClientIp(request)));
    }

    @PostMapping("/api/login/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, Object> body) {
        return respond(LoginService.refresh(body));
    }

    @PostMapping("/api/login/forget")
    public ResponseEntity<?> forget(@RequestBody Map<String, Object> body) {
        return respond(LoginHelper.forgetSavedLogin(Database.MODERN, body));
    }

    private ResponseEntity<?> respond(ApiResponse response) {
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
