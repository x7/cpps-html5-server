package org.awesome.game.dance;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.List;

// makes the same notes as danceHelper.js, both have to stay in step
public class DanceSongs {
    public static final int EXPERT = 3;

    private static final JsonNode songs = JsonUtil.readGameData("dance_songs.json");
    private static final int BEATS_PER_BAR = 4;

    public static int count() {
        return songs.size();
    }

    public static int getLength(int song) {
        return songs.get(song).path("lengthMillis").asInt();
    }

    public static List<DanceNote> createNotes(int song, int difficulty, int seed) {
        double beatLength = songs.get(song).path("millisPerBar").asDouble() / BEATS_PER_BAR;
        if(difficulty == EXPERT) {
            return new ExpertNotes(beatLength, seed).create(songs.get(song).path("beats").asInt());
        }

        JsonNode notes = songs.get(song).path("notes").get(difficulty);
        List<DanceNote> result = new ArrayList<>();
        for(int i = 0; i < notes.path("types").size(); i++) {
            double time = notes.path("beats").get(i).asDouble() * beatLength;
            double length = notes.path("lengths").get(i).asDouble() * beatLength;
            result.add(new DanceNote(notes.path("types").get(i).asInt(), time, length));
        }

        return result;
    }

    private static class ExpertNotes {
        private static final long MULTIPLIER = 48271;
        private static final long MODULUS = Integer.MAX_VALUE;

        private final List<DanceNote> notes = new ArrayList<>();
        private final double beatLength;
        private long state;

        private ExpertNotes(double beatLength, int seed) {
            this.beatLength = beatLength;
            this.state = seed;
        }

        private List<DanceNote> create(int songBeats) {
            for(int beat = BEATS_PER_BAR; beat < songBeats; beat++) {
                addBeat(beat);
            }

            add(songBeats, 0);

            return notes;
        }

        private void addBeat(int beat) {
            if(beat % 4 == 0) {
                add(beat, 4);
                if(isLucky(beat % 8 == 0 ? 2 : 4)) {
                    add(beat, 0);
                }

                return;
            }

            if(beat % 2 == 0) {
                add(beat, 2);
                return;
            }

            if(isLucky(4)) {
                return;
            }

            add(beat, 0);
            if(isLucky(4)) {
                add(beat + 0.5, 0);
            }
        }

        private void add(double beat, int maxBeats) {
            double length = Math.floor(random() * maxBeats) * beatLength;
            double time = beat * beatLength;
            int type = (int) (random() * 4);
            DanceNote lastNote = notes.reversed().stream().filter(note -> note.type() == type).findFirst().orElse(null);
            if(lastNote == null || time > lastNote.time() + lastNote.length()) {
                notes.add(new DanceNote(type, time, length));
            }
        }

        private boolean isLucky(int sides) {
            return (int) (random() * sides) == 0;
        }

        private double random() {
            state = state * MULTIPLIER % MODULUS;

            return (double) state / MODULUS;
        }
    }
}
