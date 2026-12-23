package org.awesome.database;

import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Database {
    public static final String MODERN = "modern";
    public static final String OLD = "old";
    private static final List<String> SCHEMAS = List.of(MODERN, OLD);
    private static final Map<String, Connection> connections = new HashMap<>();
    private static final int SETUP_LOCK = 1;

    private static String connectionUrl;
    private static String connectionUser;
    private static String connectionPassword;

    public static boolean connectToDatabase(String host, int port, String username, String password, String databaseName) {
        connectionUrl = "jdbc:postgresql://" + host + ":" + port + "/" + databaseName + "?currentSchema=";
        connectionUser = username;
        connectionPassword = password;

        try {
            for(String schema : SCHEMAS) {
                connections.put(schema, openConnection(schema));
            }

            Logger.log(LogType.SUCCESS, "Successfully connected to database");

            return true;
        } catch(Exception error) {
            Logger.error("Failed to connect to the database", error);
            return false;
        }
    }

    public static Connection openConnection(String schema) throws SQLException {
        return DriverManager.getConnection(connectionUrl + schema, connectionUser, connectionPassword);
    }

    public static void disconnect() {
        try {
            for(Connection connection : connections.values()) {
                connection.close();
            }

            System.out.println("Disconnected from the database");
        } catch(SQLException error) {
            System.out.println("Failed to close the database: " + error);
        }
    }

    public static synchronized Connection getDatabase(String schema) throws SQLException {
        Connection connection = connections.get(schema);
        if(!connection.isClosed()) {
            return connection;
        }

        Connection newConnection = openConnection(schema);
        connections.put(schema, newConnection);
        Logger.log(LogType.SUCCESS, "Reconnected to the '" + schema + "' database");

        return newConnection;
    }

    public static void initAll(String basePackage) throws SQLException {
        List<Method> initMethods = new ArrayList<>();

        try(ScanResult scan = new ClassGraph().enableAnnotationInfo().enableMethodInfo().acceptPackages(basePackage).scan()) {
            var modalClasses = scan.getClassesWithAnnotation(DatabaseModal.class.getName());
            if(modalClasses.isEmpty()) {
                Logger.log(LogType.WARN, "No modals found database will not init any modals");
                return;
            }

            for(var classInfo : modalClasses) {
                collectInitMethods(classInfo.loadClass(), initMethods);
            }
        }

        initMethods.sort(Comparator.comparingInt(method -> method.getAnnotation(DatabaseInit.class).order()));
        setUpTables(initMethods);
    }

    private static void setUpTables(List<Method> initMethods) throws SQLException {
        // servers starting at the same time wait for each other
        try(Statement statement = getDatabase(MODERN).createStatement()) {
            statement.execute("SELECT pg_advisory_lock(" + SETUP_LOCK + ")");
            createSchemas();
            moveTablesToModern();

            for(String schema : SCHEMAS) {
                Logger.log(LogType.DATABASE, "Setting up the '" + schema + "' tables");
                runInitMethods(initMethods, schema);
            }

            statement.execute("SELECT pg_advisory_unlock(" + SETUP_LOCK + ")");
        }
    }

    private static void createSchemas() throws SQLException {
        try(Statement statement = getDatabase(MODERN).createStatement()) {
            for(String schema : SCHEMAS) {
                statement.execute("CREATE SCHEMA IF NOT EXISTS \"" + schema + "\"");
            }
        }
    }

    private static void moveTablesToModern() throws SQLException {
        String sql = """
            SELECT table_name FROM information_schema.tables
            WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
            AND table_name NOT IN (SELECT table_name FROM information_schema.tables WHERE table_schema = ?)
        """;

        List<String> tables = new ArrayList<>();
        try(PreparedStatement statement = getDatabase(MODERN).prepareStatement(sql)) {
            statement.setString(1, MODERN);
            try(ResultSet row = statement.executeQuery()) {
                while(row.next()) {
                    tables.add(row.getString(1));
                }
            }
        }

        if(tables.isEmpty()) {
            return;
        }

        try(Statement statement = getDatabase(MODERN).createStatement()) {
            for(String table : tables) {
                statement.execute("ALTER TABLE public.\"" + table + "\" SET SCHEMA \"" + MODERN + "\"");
            }
        }

        Logger.log(LogType.DATABASE, "Moved " + tables.size() + " tables from public to " + MODERN + ": " + String.join(", ", tables));
    }

    private static void runInitMethods(List<Method> initMethods, String schema) throws SQLException {
        Connection connection = getDatabase(schema);
        for(Method method : initMethods) {
            String onlySchema = method.getAnnotation(DatabaseInit.class).schema();
            if(!onlySchema.isEmpty() && !onlySchema.equals(schema)) {
                continue;
            }

            try {
                method.setAccessible(true);
                method.invoke(null, connection);
            } catch(Exception error) {
                throw new RuntimeException("Failed DB init: " + method.getDeclaringClass().getName() + "#" + method.getName(), error);
            }
        }
    }

    private static void collectInitMethods(Class<?> modalClass, List<Method> initMethods) {
        for(Method method : modalClass.getDeclaredMethods()) {
            if(!method.isAnnotationPresent(DatabaseInit.class)) {
                continue;
            }

            if(!Modifier.isStatic(method.getModifiers()) || !Arrays.equals(method.getParameterTypes(), new Class<?>[] { Connection.class }) || method.getReturnType() != void.class) {
                Logger.log(LogType.WARN, "@DatabaseInit must be static void and take a Connection");
                continue;
            }

            initMethods.add(method);
        }
    }
}
