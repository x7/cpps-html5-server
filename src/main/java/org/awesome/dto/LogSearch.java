package org.awesome.dto;

import org.awesome.util.StringHelper;

import java.time.Duration;
import java.time.Instant;

public record LogSearch(String action, String staff, String target, String search, Integer days, Integer before) {
    private static final int ANY_DATE = 36500;

    public LogSearch {
        action = action == null ? "" : action;
        staff = staff == null ? "" : staff;
        target = target == null ? "" : target.trim();
        search = search == null ? "" : search.trim();
        days = days == null ? ANY_DATE : Math.clamp(days, 1, ANY_DATE);
        before = before == null ? Integer.MAX_VALUE : before;
    }

    public boolean matches(StaffAction entry) {
        return matchesAction(entry)
            && (staff.isEmpty() || staff.equals(entry.moderator()))
            && StringHelper.containsAny(target, entry.target())
            && entry.createdAt().isAfter(Instant.now().minus(Duration.ofDays(days)))
            && StringHelper.containsAny(search, entry.moderator(), entry.target(), entry.details());
    }

    private boolean matchesAction(StaffAction entry) {
        return action.isEmpty() || action.equals(entry.action()) || (action.equals("staff") && entry.isAboutStaff());
    }
}
