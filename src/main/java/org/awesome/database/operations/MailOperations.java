package org.awesome.database.operations;

import org.awesome.database.Query;
import org.awesome.dto.MailItem;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

public class MailOperations {
    public static final String SYSTEM_SENDER = "sys";
    private static final String COLUMNS = "id, COALESCE(sender_id, 0), COALESCE((SELECT p.username FROM penguins p WHERE p.id = mail.sender_id), sender_name), COALESCE((SELECT " + PenguinOperations.DISPLAY_NAME + " FROM penguins p WHERE p.id = mail.sender_id), sender_name), postcard_id, details, (EXTRACT(EPOCH FROM sent_at) * 1000)::BIGINT, read";

    public static List<MailItem> getMail(String schema, int userId) {
        String sql = "SELECT " + COLUMNS + " FROM mail WHERE recipient_id = ? ORDER BY sent_at DESC, id DESC";

        return Query.getAll(schema, sql, MailOperations::readMailItem, userId);
    }

    public static int countMail(String schema, int userId) {
        return Query.getInt(schema, "SELECT COUNT(*) FROM mail WHERE recipient_id = ?", 0, userId);
    }

    public static MailItem sendMail(String schema, int senderId, String senderName, int recipientId, int postcardId, int cost, int maxMail) {
        String sql = """
            WITH paid AS (
                UPDATE penguins SET coins = coins - ?
                WHERE id = ? AND coins >= ? AND (SELECT COUNT(*) FROM mail WHERE recipient_id = ?) < ?
                RETURNING id
            )
            INSERT INTO mail (recipient_id, sender_id, sender_name, postcard_id)
            SELECT ?, paid.id, ?, ? FROM paid
            RETURNING\s""" + COLUMNS;

        return Query.getFirst(schema, sql, MailOperations::readMailItem, cost, senderId, cost, recipientId, maxMail, recipientId, senderName, postcardId);
    }

    public static MailItem sendSystemMail(String schema, int recipientId, int postcardId, String details, int maxMail) {
        String sql = """
            INSERT INTO mail (recipient_id, sender_name, postcard_id, details)
            SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM mail WHERE recipient_id = ?) < ?
            RETURNING\s""" + COLUMNS;

        return Query.getFirst(schema, sql, MailOperations::readMailItem, recipientId, SYSTEM_SENDER, postcardId, details, recipientId, maxMail);
    }

    public static void deleteMail(String schema, int userId, int mailId) {
        Query.update(schema, "DELETE FROM mail WHERE recipient_id = ? AND id = ?", userId, mailId);
    }

    public static void deleteMailFrom(String schema, int userId, int senderId) {
        Query.update(schema, "DELETE FROM mail WHERE recipient_id = ? AND sender_id = ?", userId, senderId);
    }

    public static void readMail(String schema, int userId, int mailId) {
        Query.update(schema, "UPDATE mail SET read = TRUE WHERE recipient_id = ? AND id = ?", userId, mailId);
    }

    private static MailItem readMailItem(ResultSet row) throws SQLException {
        return new MailItem(row.getInt(1), row.getInt(2), row.getString(3), row.getString(4), row.getInt(5), row.getString(6), row.getLong(7), row.getBoolean(8));
    }
}
