package org.awesome.dto;

public record ChatTotals(long messages, long flagged) {
    public static final ChatTotals NONE = new ChatTotals(0, 0);

    public ChatTotals plus(ChatTotals other) {
        return new ChatTotals(messages + other.messages, flagged + other.flagged);
    }
}
