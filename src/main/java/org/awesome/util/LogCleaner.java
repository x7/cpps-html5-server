package org.awesome.util;

import org.springframework.util.FileSystemUtils;

import java.io.File;
import java.time.LocalDate;

public class LogCleaner {
    private static final File LOGS_FOLDER = new File("logs");
    private static final int DAYS_TO_KEEP = 7;

    public static void deleteOldLogs() {
        File[] dateFolders = LOGS_FOLDER.listFiles((folder, name) -> name.matches("\\d{4}-\\d{2}-\\d{2}"));
        if(dateFolders == null) {
            return;
        }

        String oldestDate = LocalDate.now().minusDays(DAYS_TO_KEEP).toString();
        for(File dateFolder : dateFolders) {
            if(dateFolder.getName().compareTo(oldestDate) < 0) {
                FileSystemUtils.deleteRecursively(dateFolder);
            }
        }
    }
}
