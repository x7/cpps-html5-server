package org.awesome.util.logger;

import java.util.ArrayList;
import java.util.List;

public class LoggerQueueHelper {
    private static final List<LoggerQueue> queueList = new ArrayList<>();

    public static synchronized int addToQueue(LoggerQueue loggerQueue) {
        queueList.add(loggerQueue);

        return queueList.size();
    }

    public static synchronized int getQueueSize() {
        return queueList.size();
    }

    public static synchronized List<LoggerQueue> drainQueue() {
        List<LoggerQueue> copy = new ArrayList<>(queueList);
        queueList.clear();

        return copy;
    }
}
