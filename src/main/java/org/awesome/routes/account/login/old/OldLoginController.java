package org.awesome.routes.account.login.old;

import jakarta.servlet.http.HttpServletRequest;
import org.awesome.game.world.GameWorld;
import org.awesome.routes.account.login.LoginHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Map;

@Controller
@RequestMapping("/api/old/login")
public class OldLoginController {
    private static final GameWorld WORLD = GameWorld.OLD;

    @PostMapping
    public ResponseEntity<?> login(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return LoginHelper.login(WORLD, request, body);
    }

    @PostMapping("/token")
    public ResponseEntity<?> tokenLogin(HttpServletRequest request, @RequestBody Map<String, Object> body) {
        return LoginHelper.tokenLogin(WORLD, request, body);
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, Object> body) {
        return LoginHelper.refresh(WORLD, body);
    }

    @PostMapping("/forget")
    public ResponseEntity<?> forget(@RequestBody Map<String, Object> body) {
        return LoginHelper.forgetSavedLogin(WORLD, body);
    }
}
