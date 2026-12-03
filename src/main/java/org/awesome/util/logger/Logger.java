package org.awesome.util.logger;

/*
    params - @String message, @LoggerType loggerType, @Exception error (optional)

    if the logger type is null set it to default
    generate reference id
    setup message that will be printed to console
    print it out
    queue it and save to logs/text and logs/json once the queue is full (or when the server stops)
*/

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.awesome.enums.LoggerType;
import org.awesome.util.TimeHelper;
import org.awesome.util.config.ConfigHelper;
import org.awesome.util.file.FileHelper;
import org.jspecify.annotations.Nullable;

import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Logger {
    private static final int maxLogs = 2;
    private static final ObjectMapper objectMapper = new ObjectMapper();
    private static final Path logsFolder = Path.of("").toAbsolutePath().resolve("logs");

    static {
        Runtime.getRuntime().addShutdownHook(new Thread(Logger::saveLogs));
    }

    public static void log(String message, LoggerType loggerType, @Nullable Exception error) {
        if(loggerType == null) {
            System.out.println("No log type was provided. Defaulting to DEFAULT");
            loggerType = LoggerType.DEFAULT;
        }

        long referenceId = LoggerUtil.generateReferenceId();
        String date = TimeHelper.getShortDate(true);
        String logMessage = LoggerUtil.generateLogMessage(loggerType, date, referenceId) + "- " + message;

        String errorTrace = null;
        if(error != null) {
            errorTrace = LoggerUtil.errorToString(error);
            logMessage = logMessage + " | Error: " + errorTrace.split("\n")[0];
        }

        JsonNode isLoggingEnabled = ConfigHelper.getValue("logging." + loggerType.toString().toLowerCase());
        if(isLoggingEnabled != null && isLoggingEnabled.isBoolean() && isLoggingEnabled.asBoolean()) {
            System.out.println(logMessage);
        }

        LoggerQueue loggerQueue = new LoggerQueue(message, loggerType, date, referenceId, errorTrace);
        int queueSize = LoggerQueueHelper.addToQueue(loggerQueue);
        if(queueSize < maxLogs) {
            return;
        }

        saveLogs();
    }

    public static synchronized void saveLogs() {
        List<LoggerQueue> queue = LoggerQueueHelper.drainQueue();
        if(queue.isEmpty()) {
            return;
        }

        Map<LoggerType, List<LoggerQueue>> logsByType = new LinkedHashMap<>();
        for(LoggerQueue loggerQueue : queue) {
            logsByType.computeIfAbsent(loggerQueue.getLoggerType(), type -> new ArrayList<>()).add(loggerQueue);
        }

        for(Map.Entry<LoggerType, List<LoggerQueue>> entry : logsByType.entrySet()) {
            String fileName = entry.getKey().toString().toLowerCase();
            writeTextLogs(fileName, entry.getValue());
            writeJsonLogs(fileName, entry.getValue());
        }
    }

    private static void writeTextLogs(String fileName, List<LoggerQueue> logs) {
        StringBuilder stringBuilder = new StringBuilder();

        for(LoggerQueue log : logs) {
            stringBuilder.append("[").append(log.getDate()).append("] ");
            stringBuilder.append("[").append(log.getReferenceId()).append("] ");
            stringBuilder.append("[").append(log.getLoggerType().toString()).append("] - ");
            stringBuilder.append(log.getMessage());

            if(log.getErrorTrace() != null) {
                stringBuilder.append(" | ").append(log.getErrorTrace());
            }

            stringBuilder.append("\n");
        }

        appendToLogFile(logsFolder.resolve("text").resolve(fileName + ".txt"), stringBuilder.toString());
    }

    private static void writeJsonLogs(String fileName, List<LoggerQueue> logs) {
        StringBuilder stringBuilder = new StringBuilder();

        for(LoggerQueue log : logs) {
            ObjectNode objectNode = objectMapper.createObjectNode();
            objectNode.put("message", log.getMessage());
            if(log.getErrorTrace() != null) {
                objectNode.put("error", log.getErrorTrace());
            }

            objectNode.put("reference_id", log.getReferenceId());
            objectNode.put("current_date", log.getDate());
            objectNode.put("log_type", log.getLoggerType().toString().toUpperCase());

            try {
                stringBuilder.append(objectMapper.writeValueAsString(objectNode)).append("\n");
            } catch (Exception exception) {
                System.out.println("there was an error converting the json to a string");
            }
        }

        appendToLogFile(logsFolder.resolve("json").resolve(fileName + ".jsonl"), stringBuilder.toString());
    }

    private static void appendToLogFile(Path path, String text) {
        if(!FileHelper.createDirectory(path.getParent())) {
            return;
        }

        if(!FileHelper.createFile(path, false)) {
            return;
        }

        FileHelper.writeFile(path, text, List.of(StandardOpenOption.APPEND));
    }
}
