package org.awesome.dto;

import java.time.LocalDate;

public record HiddenPin(int itemId, String room, int x, int y, LocalDate startsOn, LocalDate endsOn) {
}
