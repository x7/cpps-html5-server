package org.awesome.routes.admin;

import org.awesome.database.operations.AdminOperations;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

public class AdminHelper {
    public static ResponseEntity<?> send(Object body) {
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(body);
    }

    public static ResponseEntity<?> sendWithCookie(String cookie, Object body) {
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie).cacheControl(CacheControl.noStore()).body(body);
    }

    public static ResponseEntity<?> sendSuccess() {
        return send(Map.of("success", true));
    }

    public static Map<String, Object> findPlayer(String schema, int id) {
        Map<String, Object> player = AdminOperations.getPenguin(schema, id);
        if(player == null) {
            throw new AdminException("Player not found", HttpStatus.NOT_FOUND);
        }

        return player;
    }

    public static String findUsername(String schema, int id) {
        return findPlayer(schema, id).get("username").toString();
    }

    public static int countPages(int total, int perPage) {
        return Math.max(1, (total + perPage - 1) / perPage);
    }
}
