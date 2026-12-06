package org.awesome.routes.account.login.old;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.dto.ApiResponse;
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
        ApiResponse response = OldLoginService.login(body, RequestHelper.getClientIp(request));

        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
