package org.awesome.database;

import io.github.classgraph.ClassGraph;
import io.github.classgraph.ScanResult;
import org.awesome.annotations.DatabaseInit;
import org.awesome.annotations.DatabaseModal;

import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.sql.Connection;
import java.sql.DriverManager;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Database {
    private static Connection database;

    public static boolean connectToDatabase(String host, int port, String username, String password, String databaseName) {
        String connectionUrl = "jdbc:postgresql://" + host + ":" + port + "/" + databaseName;

        try {
            database = DriverManager.getConnection(connectionUrl, username, password);
            System.out.println("Successfully connected to database");
            return true;
        } catch (Exception error) {
            error.printStackTrace();
            return false;
        }
    }

    public static Connection getDatabase() {
        return database;
    }

    public static void initAll(String basePackage) {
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

        for(Method method : initMethods) {
            try {
                method.setAccessible(true);
                method.invoke(null);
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

            if(!Modifier.isStatic(method.getModifiers()) || method.getParameterCount() != 0 || method.getReturnType() != void.class) {
                System.out.println("@DatabaseInit must be static void with no args");
                continue;
            }

            initMethods.add(method);
        }
    }
}
