package org.awesome.routes.account.register.old;

import org.awesome.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@Controller
public class OldRegisterController {
    @PostMapping("/api/old/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body) {
        ApiResponse response = OldRegisterService.register(body);

        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
