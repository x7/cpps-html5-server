package org.awesome.game.dance;

class Dancer {
    private final String displayName;
    private DanceRun run;

    Dancer(String displayName) {
        this.displayName = displayName;
    }

    String getDisplayName() {
        return displayName;
    }

    int getScore() {
        return run == null ? 0 : run.getScore();
    }

    double getLastTime() {
        return run == null ? Double.NEGATIVE_INFINITY : run.getLastTime();
    }

    void play(DanceKeys keys, int song) {
        if(run == null) {
            run = new DanceRun(song, keys.difficulty(), keys.seed());
        }

        keys.keys().forEach(this::playKey);
    }

    private void playKey(DanceKeys.Key key) {
        if(key.down()) {
            run.pressKey(key.type(), key.time());
            return;
        }

        run.releaseKey(key.type(), key.time());
    }
}
