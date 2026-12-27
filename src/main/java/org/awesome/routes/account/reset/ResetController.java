package org.awesome.routes.account.reset;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.game.world.GameWorld;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.util.Map;

@RestController
public class ResetController {
    @PostMapping("/api/forgot-password")
    public ResponseEntity<?> forgotPassword(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return ResetHelper.sendResetEmail(GameWorld.MODERN, request, body);
    }

    @PostMapping("/api/old/forgot-password")
    public ResponseEntity<?> forgotPasswordOld(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return ResetHelper.sendResetEmail(GameWorld.OLD, request, body);
    }

    @GetMapping("/api/reset-password")
    public ResponseEntity<String> showForm(@RequestParam(defaultValue = "") String code) throws IOException {
        return ResetHelper.showForm(GameWorld.MODERN, code);
    }

    @GetMapping("/api/old/reset-password")
    public ResponseEntity<String> showFormOld(@RequestParam(defaultValue = "") String code) throws IOException {
        return ResetHelper.showForm(GameWorld.OLD, code);
    }

    @PostMapping("/api/reset-password")
    public ResponseEntity<String> resetPassword(@RequestParam Map<String, Object> form) throws IOException {
        return ResetHelper.resetPassword(GameWorld.MODERN, form);
    }

    @PostMapping("/api/old/reset-password")
    public ResponseEntity<String> resetPasswordOld(@RequestParam Map<String, Object> form) throws IOException {
        return ResetHelper.resetPassword(GameWorld.OLD, form);
    }
}
