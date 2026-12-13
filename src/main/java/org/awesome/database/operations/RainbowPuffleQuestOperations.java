package org.awesome.database.operations;

import org.awesome.database.Database;
import org.awesome.dto.RainbowPuffleQuestData;

import java.sql.Array;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

import static org.awesome.database.operations.PuffleOperations.update;

public class RainbowPuffleQuestOperations {
    private static final String SCHEMA = Database.MODERN;

    public static RainbowPuffleQuestData getQuest(int userId) {
        String sql = """
            SELECT current_task, EXTRACT(EPOCH FROM task_completed_at) * 1000, coins_collected, bonus_collected, adoptable, quests_done
            FROM rainbow_puffle_quest WHERE user_id = ?
        """;

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, userId);

            try(ResultSet resultSet = statement.executeQuery()) {
                if(!resultSet.next()) {
                    return RainbowPuffleQuestData.fresh(userId, 0);
                }

                return new RainbowPuffleQuestData(userId, resultSet.getInt(1), resultSet.getLong(2), readCoins(resultSet.getArray(3)),
                    resultSet.getBoolean(4), resultSet.getBoolean(5), resultSet.getInt(6));
            }
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error pulling rainbow puffle quest for user " + userId);
            return RainbowPuffleQuestData.fresh(userId, 0);
        }
    }

    public static void saveQuest(RainbowPuffleQuestData quest) {
        String sql = """
            INSERT INTO rainbow_puffle_quest (user_id, current_task, task_completed_at, coins_collected, bonus_collected, adoptable, quests_done)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT (user_id) DO UPDATE SET current_task = EXCLUDED.current_task, task_completed_at = EXCLUDED.task_completed_at,
                coins_collected = EXCLUDED.coins_collected, bonus_collected = EXCLUDED.bonus_collected,
                adoptable = EXCLUDED.adoptable, quests_done = EXCLUDED.quests_done
        """;

        Connection connection = Database.getDatabase(SCHEMA);
        try(PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, quest.userId());
            statement.setInt(2, quest.currentTask());
            statement.setTimestamp(3, quest.taskCompletedAt() > 0 ? new Timestamp(quest.taskCompletedAt()) : null);
            statement.setArray(4, connection.createArrayOf("integer", quest.coinsCollected().toArray()));
            statement.setBoolean(5, quest.bonusCollected());
            statement.setBoolean(6, quest.adoptable());
            statement.setInt(7, quest.questsDone());
            statement.executeUpdate();
        } catch (Exception error) {
            System.out.println(error);
            System.out.println("Error saving rainbow puffle quest for user " + quest.userId());
        }
    }

    public static void finishAdoption(int userId) {
        update(SCHEMA, "UPDATE rainbow_puffle_quest SET adoptable = FALSE WHERE user_id = ?", userId);
    }

    private static List<Integer> readCoins(Array array) throws Exception {
        List<Integer> coins = new ArrayList<>();
        if(array == null) {
            return coins;
        }

        for(Object value : (Object[]) array.getArray()) {
            coins.add(((Number) value).intValue());
        }

        return coins;
    }
}
