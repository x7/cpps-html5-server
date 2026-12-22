package org.awesome.database.cache;

import org.awesome.database.Query;
import org.awesome.dto.ChatMessage;
import org.awesome.dto.ChatSearch;
import org.awesome.dto.ChatTotals;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ChatCache extends LogCache<ChatMessage> {
    private static final int MAX_MESSAGES = 100_000;
    private static final String SELECT = "SELECT id, username, server, room, message, status, created_at FROM chat_log";
    private static final String TOTALS = "COUNT(*) AS messages, COUNT(*) FILTER (WHERE status NOT IN ('sent', 'muted')) AS flagged";

    private final Map<String, ChatTotals> players = new HashMap<>();
    private final Map<RoomKey, Instant> rooms = new HashMap<>();

    private record RoomKey(String server, String room) {
    }

    ChatCache(String schema) {
        super(schema, SELECT, ChatMessage::read, MAX_MESSAGES);
    }

    public static ChatCache of(String schema) {
        return LogCaches.CHAT.get(schema);
    }

    @Override
    protected void onLoaded(int oldestId) {
        players.clear();
        rooms.clear();

        Query.getAll(schema, "SELECT LOWER(username) AS name, " + TOTALS + " FROM chat_log WHERE id < ? GROUP BY name", row -> {
            return players.put(row.getString("name"), new ChatTotals(row.getLong("messages"), row.getLong("flagged")));
        }, oldestId);
        Query.getAll(schema, "SELECT server, room, MAX(created_at) AS last_message FROM chat_log WHERE id < ? GROUP BY server, room", row -> {
            return rooms.put(new RoomKey(row.getString("server"), row.getString("room")), row.getTimestamp("last_message").toInstant());
        }, oldestId);
    }

    @Override
    protected void onAdded(ChatMessage message) {
        players.merge(message.username().toLowerCase(), new ChatTotals(1, message.isFlagged() ? 1 : 0), ChatTotals::plus);
        rooms.merge(new RoomKey(message.server(), message.room()), message.createdAt(), (first, second) -> first.isAfter(second) ? first : second);
    }

    public synchronized ChatTotals getTotals(String username) {
        refresh();

        return players.getOrDefault(username.toLowerCase(), ChatTotals.NONE);
    }

    public synchronized Map<String, Long> getFlaggedPlayers() {
        refresh();
        Map<String, Long> flagged = new HashMap<>();
        for(Map.Entry<String, ChatTotals> player : players.entrySet()) {
            if(player.getValue().flagged() > 0) {
                flagged.put(player.getKey(), player.getValue().flagged());
            }
        }

        return flagged;
    }

    public synchronized List<Map<String, Object>> getRoomsSince(Instant time) {
        refresh();

        return rooms.entrySet().stream().filter(room -> room.getValue().isAfter(time))
            .map(room -> Map.<String, Object>of("server", room.getKey().server(), "room", room.getKey().room())).toList();
    }

    public synchronized ChatTotals getTotalsSince(Instant time) {
        if(!reachesBack(time)) {
            String sql = "SELECT " + TOTALS + " FROM chat_log WHERE created_at > ?";

            return Query.getFirst(schema, sql, row -> new ChatTotals(row.getLong("messages"), row.getLong("flagged")), Timestamp.from(time));
        }

        return new ChatTotals(count(message -> message.createdAt().isAfter(time)), count(message -> message.isFlagged() && message.createdAt().isAfter(time)));
    }

    public synchronized ChatMessage getMessage(int id) {
        ChatMessage message = get(id);
        if(message != null) {
            return message;
        }

        return Query.getFirst(schema, SELECT + " WHERE id = ?", ChatMessage::read, id);
    }

    public synchronized List<ChatMessage> getBetween(Instant start, Instant end) {
        if(!reachesBack(start)) {
            return Query.getAll(schema, SELECT + " WHERE created_at BETWEEN ? AND ? ORDER BY id", ChatMessage::read, Timestamp.from(start), Timestamp.from(end));
        }

        return find(message -> !message.createdAt().isBefore(start) && !message.createdAt().isAfter(end), Integer.MAX_VALUE, MAX_MESSAGES).reversed();
    }

    public synchronized List<ChatMessage> search(ChatSearch search, int limit) {
        List<ChatMessage> messages = new ArrayList<>(find(search::matches, search.before(), limit));
        if(messages.size() < limit && hasOlder()) {
            messages.addAll(searchOlder(search, Math.min(search.before(), getOldestId()), limit - messages.size()));
        }

        return messages;
    }

    private List<ChatMessage> searchOlder(ChatSearch search, int before, int limit) {
        StringBuilder sql = new StringBuilder(SELECT + " WHERE id < ?");
        List<Object> values = new ArrayList<>(List.of(before));
        addFilter(sql, values, " AND LOWER(username) = LOWER(?)", search.username());
        addFilter(sql, values, " AND server = ?", search.server());
        addFilter(sql, values, " AND room = ?", search.room());
        addFilter(sql, values, " AND POSITION(LOWER(?) IN LOWER(CONCAT_WS(CHR(10), message, username, room, server))) > 0", search.search());
        if(search.status().equals("flagged")) {
            sql.append(" AND status NOT IN ('sent', 'muted')");
        }

        if(!search.status().equals("flagged")) {
            addFilter(sql, values, " AND status = ?", search.status());
        }

        values.add(limit);

        return Query.getAll(schema, sql + " ORDER BY id DESC LIMIT ?", ChatMessage::read, values.toArray());
    }

    private static void addFilter(StringBuilder sql, List<Object> values, String filter, String value) {
        if(!value.isEmpty()) {
            sql.append(filter);
            values.add(value);
        }
    }
}
