package org.awesome.game.spydrills;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.game.cardjitsu.AnimationWatch;

import java.util.List;

public class DrillChallenge {
    private final List<String> drills;
    private final int medals;
    private final long startedAt = System.nanoTime();
    private DrillPuzzle puzzle;
    private int won;
    private int shortestTime;

    public DrillChallenge(List<String> drills, int medals) {
        this.drills = drills;
        this.medals = medals;
    }

    public synchronized DrillPuzzle start(String drill) {
        int round = drills.indexOf(drill);
        if(round == -1) {
            return null;
        }

        // losing a drill sends them back to the first one
        if(round == 0) {
            won = 0;
        }

        puzzle = DrillPuzzle.deal(drill);

        return puzzle;
    }

    public synchronized String win(String drill, JsonNode moves) {
        int round = drills.indexOf(drill);
        if(round == -1 || round != won) {
            return "won " + drill + " as drill " + (won + 1) + " of " + String.join(", ", drills);
        }

        // counted from the start of the challenge, so a packet that comes in late can't look too fast
        int neededTime = shortestTime + SpyDrills.getShortestTime(drill);
        long seconds = AnimationWatch.getMillisSince(startedAt) / 1000;
        if(seconds < neededTime) {
            return "won " + drill + " after " + seconds + " of at least " + neededTime + " seconds";
        }

        if(puzzle == null || !puzzle.drill().equals(drill) || !puzzle.isSolvedBy(moves)) {
            return "won " + drill + " without solving it";
        }

        puzzle = null;
        shortestTime = neededTime;
        won++;

        return null;
    }

    public synchronized boolean isWon() {
        return won == drills.size();
    }

    public int getMedals() {
        return medals;
    }
}
