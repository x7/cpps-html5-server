package org.awesome.util.file;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

public class FileCache {
    private static final FileCache instance = new FileCache();
    private final Map<String, List<String>> fileContent = new ConcurrentHashMap<>();

    private FileCache() {}

    public void add(String key, List<String> value) {
        this.fileContent.put(key, List.copyOf(value));
    }

    public void remove(String key) {
        this.fileContent.remove(key);
    }

    public List<String> get(String key) {
        return this.fileContent.get(key);
    }

    public void clear() {
        this.fileContent.clear();
    }

    public boolean contains(String key) {
        return this.fileContent.containsKey(key);
    }

    public Map<String, List<String>> getAll() {
        return Collections.unmodifiableMap(new HashMap<>(this.fileContent));
    }

    public static FileCache getInstance() {
        return instance;
    }
}
