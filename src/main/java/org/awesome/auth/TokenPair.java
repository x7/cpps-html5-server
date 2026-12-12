package org.awesome.auth;

import java.util.HashMap;
import java.util.Map;

public record TokenPair(String accessToken, String refreshToken, long expiresIn) {
    public Map<String, Object> toMap() {
        Map<String, Object> data = new HashMap<>();
        data.put("access_token", accessToken);
        data.put("refresh_token", refreshToken);
        data.put("expires_in", expiresIn);

        return data;
    }
}
