package org.awesome.util;

import ch.qos.logback.classic.Level;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.pattern.color.ForegroundCompositeConverterBase;
import org.springframework.boot.ansi.AnsiColor;

public class LogColor extends ForegroundCompositeConverterBase<ILoggingEvent> {
    @Override
    protected String getForegroundColorCode(ILoggingEvent event) {
        return getColor(event).toString();
    }

    private static AnsiColor getColor(ILoggingEvent event) {
        for(LogType type : LogType.values()) {
            if(type.getConfigKey().equals(event.getLoggerName())) {
                return type.getColor();
            }
        }

        if(event.getLevel() == Level.ERROR) {
            return LogType.ERROR.getColor();
        }

        return event.getLevel() == Level.WARN ? LogType.WARN.getColor() : AnsiColor.WHITE;
    }
}
