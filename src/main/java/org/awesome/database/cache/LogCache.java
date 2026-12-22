package org.awesome.database.cache;

import org.awesome.database.Query;
import org.awesome.dto.LogEntry;

import java.time.Instant;
import java.util.List;
import java.util.TreeMap;
import java.util.function.Predicate;
import java.util.stream.Stream;

public abstract class LogCache<T extends LogEntry> {
    private static final int RECHECKED_ROWS = 50;

    protected final String schema;
    private final String select;
    private final Query.RowReader<T> reader;
    private final int maxRows;
    private final TreeMap<Integer, T> rows = new TreeMap<>();
    private boolean hasOlder;

    protected LogCache(String schema, String select, Query.RowReader<T> reader, int maxRows) {
        this.schema = schema;
        this.select = select;
        this.reader = reader;
        this.maxRows = maxRows;
    }

    protected abstract void onLoaded(int oldestId);

    protected abstract void onAdded(T entry);

    public synchronized int refresh() {
        boolean firstLoad = rows.isEmpty();
        int after = firstLoad ? 0 : rows.lastKey() - RECHECKED_ROWS;
        List<T> found = Query.getAll(schema, select + " WHERE id > ? ORDER BY id DESC LIMIT ?", reader, after, maxRows);
        if(!firstLoad && found.size() == maxRows) {
            clear();
            return refresh();
        }

        if(firstLoad && !found.isEmpty()) {
            hasOlder = found.size() == maxRows;
            onLoaded(found.getLast().id());
        }

        found.reversed().forEach(this::add);
        removeOldest();

        return rows.size();
    }

    private void add(T entry) {
        if(rows.putIfAbsent(entry.id(), entry) == null) {
            onAdded(entry);
        }
    }

    private void removeOldest() {
        while(rows.size() > maxRows) {
            rows.pollFirstEntry();
            hasOlder = true;
        }
    }

    public synchronized void clear() {
        rows.clear();
        hasOlder = false;
    }

    public synchronized List<T> find(Predicate<T> matches, int before, int limit) {
        refresh();

        return newestFirst(before).filter(matches).limit(limit).toList();
    }

    public synchronized int count(Predicate<T> matches) {
        refresh();

        return (int) rows.values().stream().filter(matches).count();
    }

    public synchronized T get(int id) {
        return rows.get(id);
    }

    public synchronized boolean hasOlder() {
        return hasOlder;
    }

    public synchronized boolean reachesBack(Instant time) {
        return !hasOlder || rows.firstEntry().getValue().createdAt().isBefore(time);
    }

    public synchronized int getOldestId() {
        return rows.isEmpty() ? 0 : rows.firstKey();
    }

    private Stream<T> newestFirst(int before) {
        return rows.headMap(before, false).descendingMap().values().stream();
    }
}
