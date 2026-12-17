package org.awesome.dto;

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
}
