package org.awesome.util.file;

import org.jspecify.annotations.Nullable;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.Arrays;
import java.util.List;

public class FileHelper {
    public static boolean doesFileExist(Path path) {
        return Files.exists(path);
    }

    public static boolean doesDirectoryExist(Path path) {
        return Files.isDirectory(path);
    }

    public static String getCacheKey(Path path) {
        return path.toAbsolutePath().normalize().toString();
    }

    public static boolean createDirectory(Path path) {
        if(doesDirectoryExist(path)) {
            return true;
        }

        try {
            Files.createDirectories(path);
            return true;
        } catch (Exception error) {
            System.out.println("failed to create directory " + path);
            error.printStackTrace();
            return false;
        }
    }

    public static boolean createFile(Path path, boolean overwrite) {
        if(doesFileExist(path) && !overwrite) {
            return true;
        }

        try {
            Files.deleteIfExists(path);
            Files.createFile(path);
            FileCache.getInstance().remove(getCacheKey(path));
            return true;
        } catch (Exception error) {
            System.out.println("Error occured while creating file for path " + path);
            error.printStackTrace();
            return false;
        }
    }

    public static boolean deleteFile(Path path) {
        if(!doesFileExist(path)) {
            return true;
        }

        try {
            Files.delete(path);
            FileCache.getInstance().remove(getCacheKey(path));
            return true;
        } catch (Exception error) {
            System.out.println("Failed to delete file " + path);
            error.printStackTrace();
            return false;
        }
    }

    public static boolean writeFile(Path path, String text, @Nullable List<StandardOpenOption> standardOpenOptions) {
        if(!doesFileExist(path)) {
            System.out.println("Cannot write to " + path + " as it does not exist");
            return false;
        }

        boolean append = standardOpenOptions != null && standardOpenOptions.contains(StandardOpenOption.APPEND);

        try {
            if(standardOpenOptions == null || standardOpenOptions.isEmpty()) {
                Files.writeString(path, text);
            }

            if(standardOpenOptions != null && !standardOpenOptions.isEmpty()) {
                Files.writeString(path, text, standardOpenOptions.toArray(StandardOpenOption[]::new));
            }
        } catch (Exception error) {
            System.out.println("Error writing to file " + path);
            error.printStackTrace();
            return false;
        }

        updateCache(path, text, append);

        return true;
    }

    private static void updateCache(Path path, String text, boolean append) {
        FileCache fileCache = FileCache.getInstance();
        String key = getCacheKey(path);

        if(append) {
            fileCache.remove(key);
            return;
        }

        fileCache.add(key, Arrays.asList(text.split("\n")));
    }

    public static List<String> readFile(Path path) {
        if(!doesFileExist(path)) {
            return null;
        }

        try {
            List<String> lines = Files.readAllLines(path);
            FileCache.getInstance().add(getCacheKey(path), lines);

            return lines;
        } catch (Exception error) {
            System.out.println("cannot read file " + path);
            error.printStackTrace();
            return null;
        }
    }
}
