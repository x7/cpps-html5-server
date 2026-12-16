package org.awesome.routes.account.activate;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.login.LoginHelper;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.util.Map;

@RestController
public class ActivateController {
    @GetMapping(path = "/api/activate/{code}", produces = MediaType.TEXT_HTML_VALUE + ";charset=UTF-8")
    public String activate(@PathVariable String code) throws IOException {
        return ActivationHelper.activate(GameWorld.MODERN, code);
    }

    @GetMapping(path = "/api/old/activate/{code}", produces = MediaType.TEXT_HTML_VALUE + ";charset=UTF-8")
    public String activateOld(@PathVariable String code) throws IOException {
        return ActivationHelper.activate(GameWorld.OLD, code);
    }

    @PostMapping("/api/activate/resend")
    public ResponseEntity<?> resend(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return LoginHelper.resendActivation(GameWorld.MODERN, request, body);
    }

    @PostMapping("/api/old/activate/resend")
    public ResponseEntity<?> resendOld(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return LoginHelper.resendActivation(GameWorld.OLD, request, body);
    }
}
