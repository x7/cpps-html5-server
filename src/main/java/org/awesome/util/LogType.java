package org.awesome.util;

import org.slf4j.event.Level;
import org.springframework.boot.ansi.AnsiColor;

public enum LogType {
    SUCCESS(Level.INFO, AnsiColor.GREEN),
    INFO(Level.INFO, AnsiColor.CYAN),
    WARN(Level.WARN, AnsiColor.YELLOW),
    ERROR(Level.ERROR, AnsiColor.RED),
    DATABASE(Level.INFO, AnsiColor.MAGENTA),
    QUERIES(Level.INFO, AnsiColor.MAGENTA),
    API(Level.INFO, AnsiColor.BLUE),
    WEBSOCKET(Level.INFO, AnsiColor.BRIGHT_CYAN),
    PACKETS_IN(Level.INFO, AnsiColor.BRIGHT_GREEN),
    PACKETS_OUT(Level.INFO, AnsiColor.BRIGHT_YELLOW);

    private final Level level;
    private final AnsiColor color;

    LogType(Level level, AnsiColor color) {
        this.level = level;
        this.color = color;
    }

    public Level getLevel() {
        return level;
    }

    public AnsiColor getColor() {
        return color;
    }

    public String getConfigKey() {
        return name().toLowerCase();
    }
}
