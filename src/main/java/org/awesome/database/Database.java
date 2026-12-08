package org.awesome.database;

import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Database {
    public static final String MODERN = "modern";
    public static final String OLD = "old";
    private static final List<String> SCHEMAS = List.of(MODERN, OLD);
    private static final Map<String, Connection> connections = new HashMap<>();

    public static boolean connectToDatabase(String host, int port, String username, String password, String databaseName) {
        String connectionUrl = "jdbc:postgresql://" + host + ":" + port + "/" + databaseName + "?currentSchema=";

        try {
            for(String schema : SCHEMAS) {
                connections.put(schema, DriverManager.getConnection(connectionUrl + schema, username, password));
            }

            System.out.println("Successfully connected to database");
            return true;
        } catch (Exception error) {
            error.printStackTrace();
            return false;
        }
    }

    public static Connection getDatabase() {
        return getDatabase(MODERN);
    }

    public static Connection getDatabase(String schema) {
        return connections.get(schema);
    }

    public static void initAll(String basePackage) throws SQLException {
        List<Method> initMethods = new ArrayList<>();

        try (ScanResult scan = new ClassGraph().enableAnnotationInfo().enableMethodInfo().acceptPackages(basePackage).scan()) {
            var modelClasses = scan.getClassesWithAnnotation(DatabaseModal.class.getName());
            if(modelClasses.isEmpty()) {
                System.out.println("No modals found database will not init any modals");
                return;
            }

            for(var classInfo : modelClasses) {
                collectInitMethods(classInfo.loadClass(), initMethods);
            }
        }

        initMethods.sort(Comparator.comparingInt(method -> method.getAnnotation(DatabaseInit.class).order()));
        createSchemas();
        moveTablesToModern();

        for(String schema : SCHEMAS) {
            System.out.println("Setting up the '" + schema + "' tables");
            runInitMethods(initMethods, schema);
        }
    }

    private static void createSchemas() throws SQLException {
        try(Statement statement = getDatabase().createStatement()) {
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
        try(PreparedStatement statement = getDatabase().prepareStatement(sql)) {
            statement.setString(1, MODERN);
            try(ResultSet resultSet = statement.executeQuery()) {
                while(resultSet.next()) {
                    tables.add(resultSet.getString(1));
                }
            }
        }

        if(tables.isEmpty()) {
            return;
        }

        try(Statement statement = getDatabase().createStatement()) {
            for(String table : tables) {
                statement.execute("ALTER TABLE public.\"" + table + "\" SET SCHEMA \"" + MODERN + "\"");
            }
        }

        System.out.println("Moved " + tables.size() + " tables from public to " + MODERN + ": " + String.join(", ", tables));
    }

    private static void runInitMethods(List<Method> initMethods, String schema) {
        Connection connection = getDatabase(schema);
        for(Method method : initMethods) {
            String onlySchema = method.getAnnotation(DatabaseInit.class).schema();
            if(!onlySchema.isEmpty() && !onlySchema.equals(schema)) {
                continue;
            }

            try {
                method.setAccessible(true);
                method.invoke(null, connection);
            } catch (Exception error) {
                throw new RuntimeException("Failed DB init: " + method.getDeclaringClass().getName() + "#" + method.getName(), error);
            }
        }
    }

    private static void collectInitMethods(Class<?> clazz, List<Method> initMethods) {
        for(Method method : clazz.getDeclaredMethods()) {
            if(!method.isAnnotationPresent(DatabaseInit.class)) {
                continue;
            }

            if(!Modifier.isStatic(method.getModifiers()) || method.getParameterCount() != 1 || method.getParameterTypes()[0] != Connection.class || method.getReturnType() != void.class) {
                System.out.println("@DatabaseInit must be static void and take a Connection");
                continue;
            }

            initMethods.add(method);
        }
    }
}
