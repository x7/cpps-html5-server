package org.awesome.game.dance;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

// scores the key presses like danceNotes.js and danceGame.js, both have to stay in step
public class DanceRun {
    private static final double[] TIME_ON_SCREEN = { 4000, 2500, 1750, 1500 };
    private static final double NOTE_TARGET = 29.45;
    private static final double NOTE_FADE = -90;
    private static final double TRAVEL = 373.45 - NOTE_TARGET;
    private static final int PRESS_RANGE = 100;
    private static final int BUCKET_MILLIS = 10000;
    private static final int NOTES_PER_LEVEL = 10;
    private static final int[] MULTIPLIERS = { 1, 2, 3, 4, 5, 6, 8, 10 };

    private final List<DanceNote> notes;
    private final List<DanceNote> presses = new ArrayList<>();
    private final double timeOnScreen;
    private final int difficultyBonus;
    private double lastTime = Double.NEGATIVE_INFINITY;
    private int combo;
    private int multiplier = 1;
    private int score;

    public DanceRun(int song, int difficulty, int seed) {
        notes = new ArrayList<>(DanceSongs.createNotes(song, difficulty, seed));
        notes.sort(Comparator.comparingInt(note -> getBucket(note.time())));
        timeOnScreen = TIME_ON_SCREEN[difficulty];
        difficultyBonus = difficulty == DanceSongs.EXPERT ? 2 : 1;
    }

    public static boolean isDifficulty(int difficulty) {
        return difficulty >= 0 && difficulty < TIME_ON_SCREEN.length;
    }

    public double getLastTime() {
        return lastTime;
    }

    public int getScore() {
        return score;
    }

    public void pressKey(int type, double time) {
        missNotes(time);
        DanceNote note = findClosestNote(type, time);
        if(note == null) {
            return;
        }

        presses.add(note);
        if(Math.abs(getDistance(note, time)) >= PRESS_RANGE) {
            breakCombo();
            return;
        }

        note.press(time);
        int points = getPoints(note);
        if(points < 2) {
            breakCombo();
            score += points * difficultyBonus;
            return;
        }

        setCombo(combo + 1);
        score += points * multiplier * difficultyBonus;
    }

    public void releaseKey(int type, double time) {
        missNotes(time);
        // the game never looks at the first press either
        for(int i = presses.size() - 1; i > 0; i--) {
            DanceNote note = presses.get(i);
            if(note.type() == type && note.length() > 0 && !note.isReleased()) {
                release(note, time);
                return;
            }
        }
    }

    private void release(DanceNote note, double time) {
        if(!note.isPressed()) {
            return;
        }

        note.release();
        double held = Math.min(time - note.pressTime(), note.length());
        score += (int) Math.round(getPoints(note) * multiplier * held / 500) * difficultyBonus;
    }

    private void missNotes(double time) {
        lastTime = time;
        for(DanceNote note : notes) {
            double end = NOTE_TARGET + getDistance(note, time) + TRAVEL * note.length() / timeOnScreen;
            if(!note.isPressed() && !note.isMissed() && end <= NOTE_FADE) {
                note.miss();
                breakCombo();
            }
        }
    }

    private DanceNote findClosestNote(int type, double time) {
        int bucket = getBucket(time);

        return notes.stream()
            .filter(note -> note.type() == type && !note.isPressed() && Math.abs(getBucket(note.time()) - bucket) <= 1)
            .min(Comparator.comparingDouble(note -> Math.abs(getDistance(note, time))))
            .orElse(null);
    }

    private void breakCombo() {
        setCombo(0);
    }

    private void setCombo(int notesInRow) {
        combo = notesInRow;
        multiplier = MULTIPLIERS[Math.min(combo / NOTES_PER_LEVEL, MULTIPLIERS.length - 1)];
    }

    private int getPoints(DanceNote note) {
        double distance = Math.abs(getDistance(note, note.pressTime()));
        if(distance < 5) {
            return 10;
        }

        if(distance < 10) {
            return 5;
        }

        if(distance < 25) {
            return 2;
        }

        return distance < 50 ? 1 : 0;
    }

    private double getDistance(DanceNote note, double time) {
        return TRAVEL * (note.time() - time) / timeOnScreen;
    }

    private static int getBucket(double time) {
        return (int) Math.floor(time / BUCKET_MILLIS);
    }
}
