package org.awesome.database.modals;

import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.sql.Connection;
import java.sql.SQLException;

@DatabaseModal
public class PinModal {
    @DatabaseInit(order = 5)
    public static void createPinTable(Connection connection) throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS hidden_pins (
                id SERIAL PRIMARY KEY,
                item_id INTEGER NOT NULL,
                room TEXT NOT NULL,
                x INTEGER NOT NULL,
                y INTEGER NOT NULL,
                starts_on DATE NOT NULL,
                ends_on DATE NOT NULL
            );
        """;

        TableSetup.run(connection, sql);
        Logger.log(LogType.DATABASE, "Table 'hidden_pins' is ready.");
    }
}
