package org.awesome.dto;

import java.util.HashMap;
import java.util.Map;

public record MailItem(int id, int senderId, String sender, int postcardId, String details, long date, boolean read) {
    public Map<String, Object> toMap() {
        Map<String, Object> ret = new HashMap<>();
        ret.put("id", id);
        ret.put("sender_id", senderId);
        ret.put("sender", sender);
        ret.put("postcard_id", postcardId);
        ret.put("details", details);
        ret.put("date", date);
        ret.put("read", read);

        return ret;
    }
}
