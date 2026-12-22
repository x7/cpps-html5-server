package org.awesome.util;

public class StringHelper {
    public static boolean containsAny(String search, String... texts) {
        if(search.isEmpty()) {
            return true;
        }

        for(String text : texts) {
            if(containsIgnoreCase(text, search)) {
                return true;
            }
        }

        return false;
    }

    private static boolean containsIgnoreCase(String text, String search) {
        for(int start = 0; start <= text.length() - search.length(); start++) {
            if(text.regionMatches(true, start, search, 0, search.length())) {
                return true;
            }
        }

        return false;
    }
}
