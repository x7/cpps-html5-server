package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.MailItem;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class MailOperations {
    public static final String SYSTEM_SENDER = "sys";
    private static final String COLUMNS = "id, COALESCE(sender_id, 0), COALESCE((SELECT COALESCE(p.display_name, p.username) FROM penguins p WHERE p.id = mail.sender_id), sender_name), postcard_id, details, (EXTRACT(EPOCH FROM sent_at) * 1000)::BIGINT, read";

    public static List<MailItem> getMail(String schema, int userId) {
        List<MailItem> mail = new ArrayList<>();
        String sql = "SELECT " + COLUMNS + " FROM mail WHERE recipient_id = ? ORDER BY sent_at DESC, id DESC";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    mail.add(readItem(resultSet));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling mail for user " + userId);
        }

        return mail;
    }

    public static int countMail(String schema, int userId) {
        String sql = "SELECT COUNT(*) FROM mail WHERE recipient_id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? resultSet.getInt(1) : 0;
            }
        } catch (Exception error) {
            System.out.println(error);
            return 0;
        }
    }

    // takes the coins and adds the postcard in one go, null if the sender ran out of coins or the inbox filled up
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

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, cost);
            statement.setInt(2, senderId);
            statement.setInt(3, cost);
            statement.setInt(4, recipientId);
            statement.setInt(5, maxMail);
            statement.setInt(6, recipientId);
            statement.setString(7, senderName);
            statement.setInt(8, postcardId);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? readItem(resultSet) : null;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error sending postcard " + postcardId + " from " + senderId + " to " + recipientId);
            return null;
        }
    }

    public static MailItem sendSystemMail(String schema, int recipientId, int postcardId, String details, int maxMail) {
        String sql = """
            INSERT INTO mail (recipient_id, sender_name, postcard_id, details)
            SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM mail WHERE recipient_id = ?) < ?
            RETURNING\s""" + COLUMNS;

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, recipientId);
            statement.setString(2, SYSTEM_SENDER);
            statement.setInt(3, postcardId);
            statement.setString(4, details);
            statement.setInt(5, recipientId);
            statement.setInt(6, maxMail);

            try(ResultSet resultSet = statement.executeQuery()) {
                return resultSet.next() ? readItem(resultSet) : null;
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error sending system postcard " + postcardId + " to " + recipientId);
            return null;
        }
    }

    public static void deleteMail(String schema, int userId, int mailId) {
        update(schema, "DELETE FROM mail WHERE recipient_id = ? AND id = ?", userId, mailId);
    }

    public static void deleteMailFrom(String schema, int userId, int senderId) {
        update(schema, "DELETE FROM mail WHERE recipient_id = ? AND sender_id = ?", userId, senderId);
    }

    public static void readMail(String schema, int userId, int mailId) {
        update(schema, "UPDATE mail SET read = TRUE WHERE recipient_id = ? AND id = ?", userId, mailId);
    }

    private static void update(String schema, String sql, int userId, int id) {
        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, id);
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error updating mail " + id + " for user " + userId);
        }
    }

    private static MailItem readItem(ResultSet resultSet) throws Exception {
        return new MailItem(resultSet.getInt(1), resultSet.getInt(2), resultSet.getString(3), resultSet.getInt(4), resultSet.getString(5), resultSet.getLong(6), resultSet.getBoolean(7));
    }
}
