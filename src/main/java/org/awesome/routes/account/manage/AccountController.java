package org.awesome.routes.account.manage;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.auth.PlayerTokens;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/account")
public class AccountController {
    @GetMapping
    public ResponseEntity<?> getAccount(@RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization) {
        return AccountHelper.sendAccount(PlayerTokens.readAuthorization(authorization));
    }

    @PostMapping("/password")
    public ResponseEntity<?> changePassword(HttpServletRequest request, @RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization, @RequestBody Map<String, Object> body) {
        return AccountHelper.changePassword(PlayerTokens.readAuthorization(authorization), request, body);
    }

    @PostMapping("/email")
    public ResponseEntity<?> changeEmail(HttpServletRequest request, @RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization, @RequestBody Map<String, Object> body) {
        return AccountHelper.changeEmail(PlayerTokens.readAuthorization(authorization), request, body);
    }

    @PostMapping("/logout-others")
    public ResponseEntity<?> logOutOthers(@RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization, @RequestBody Map<String, Object> body) {
        return AccountHelper.logOutOthers(PlayerTokens.readAuthorization(authorization), body);
    }
}
