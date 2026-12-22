package org.awesome.dto;

import java.time.Instant;

public interface LogEntry {
    int id();

    Instant createdAt();
}
