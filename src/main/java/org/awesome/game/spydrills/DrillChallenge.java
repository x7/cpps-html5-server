package org.awesome.game.spydrills;

import org.awesome.game.cardjitsu.AnimationWatch;

import java.util.List;

public class DrillChallenge {
    private final List<String> drills;
    private final int medals;
    private final long startedAt = System.nanoTime();
    private int won;
    private int shortestTime;

    public DrillChallenge(List<String> drills, int medals) {
        this.drills = drills;
        this.medals = medals;
    }

    public synchronized String win(String drill) {
        int round = drills.indexOf(drill);
        // losing a drill sends them back to the first one
        if(round == 0) {
            won = 0;
        }

        if(round == -1 || round != won) {
            return "won " + drill + " as drill " + (won + 1) + " of " + String.join(", ", drills);
        }

        // counted from the start of the challenge, so a packet that comes in late can't look too fast
        int neededTime = shortestTime + SpyDrills.getShortestTime(drill);
        long seconds = AnimationWatch.getMillisSince(startedAt) / 1000;
        if(seconds < neededTime) {
            return "won " + drill + " after " + seconds + " of at least " + neededTime + " seconds";
        }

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
