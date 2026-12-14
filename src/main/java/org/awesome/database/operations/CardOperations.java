package org.awesome.database.operations;

import org.awesome.database.Database;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class CardOperations {
    public static Map<Integer, Integer> getCards(String schema, int userId) {
        String sql = "SELECT card_id, quantity FROM cards WHERE user_id = ? ORDER BY card_id";
        Map<Integer, Integer> cards = new LinkedHashMap<>();

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    cards.put(resultSet.getInt(1), resultSet.getInt(2));
                }
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling cards for user " + userId);
        }

        return cards;
    }

    public static void addCards(String schema, int userId, List<int[]> cards) {
        String sql = "INSERT INTO cards (user_id, card_id, quantity) VALUES (?, ?, ?) ON CONFLICT (user_id, card_id) DO UPDATE SET quantity = cards.quantity + EXCLUDED.quantity";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            for(int[] card : cards) {
                statement.setInt(1, userId);
                statement.setInt(2, card[0]);
                statement.setInt(3, card[1]);
                statement.addBatch();
            }

            statement.executeBatch();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding cards for user " + userId);
        }
    }

    public static boolean addItem(String schema, int userId, int itemId, int type) {
        String sql = "INSERT INTO inventory (user_id, type, item_id) VALUES (?, ?, ?) ON CONFLICT DO NOTHING";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, type);
            statement.setInt(3, itemId);

            return statement.executeUpdate() > 0;
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error adding item " + itemId + " for user " + userId);
            return false;
        }
    }

    public static int[] getNinja(String schema, int userId) {
        String sql = "SELECT rank, progress FROM ninja WHERE user_id = ?";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return new int[] { 0, 0 };
                }

                return new int[] { resultSet.getInt(1), resultSet.getInt(2) };
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling ninja rank for user " + userId);
            return new int[] { 0, 0 };
        }
    }

    public static void setNinja(String schema, int userId, int rank, int progress) {
        String sql = "INSERT INTO ninja (user_id, rank, progress) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET rank = EXCLUDED.rank, progress = EXCLUDED.progress";

        Connection connection = Database.getDatabase(schema);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);
            statement.setInt(2, rank);
            statement.setInt(3, progress);
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error saving ninja rank for user " + userId);
        }
    }
}
