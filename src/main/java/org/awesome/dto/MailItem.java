package org.awesome.dto;

import java.util.HashMap;
import java.util.Map;

public record MailItem(int id, int senderId, String senderUsername, String sender, int postcardId, String details, long date, boolean read) {
    public Map<String, Object> toMap() {
        Map<String, Object> mail = new HashMap<>();
        mail.put("id", id);
        mail.put("sender_id", senderId);
        mail.put("sender_username", senderUsername);
        mail.put("sender", sender);
        mail.put("postcard_id", postcardId);
        mail.put("details", details);
        mail.put("date", date);
        mail.put("read", read);

        return mail;
    }
}
