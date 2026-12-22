package org.awesome.database.cache;

import org.awesome.dto.StaffAction;

import java.util.List;
import java.util.Set;
import java.util.TreeSet;

public class StaffLogCache extends LogCache<StaffAction> {
    private static final String SELECT = "SELECT id, moderator, action, target, details, created_at FROM moderation_log";

    private final Set<String> staff = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);

    StaffLogCache(String schema) {
        super(schema, SELECT, StaffAction::read, Integer.MAX_VALUE);
    }

    public static StaffLogCache of(String schema) {
        return LogCaches.STAFF_LOG.get(schema);
    }

    @Override
    protected void onLoaded(int oldestId) {
        staff.clear();
    }

    @Override
    protected void onAdded(StaffAction entry) {
        staff.add(entry.moderator());
    }

    public synchronized List<String> getStaff() {
        refresh();

        return List.copyOf(staff);
    }
}
