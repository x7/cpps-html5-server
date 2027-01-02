package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.StreamSupport;

// same rules as roundupGame.js
public class RoundupRun extends GameReplay {
    private static final JsonNode data = JsonUtil.readGameData("replays/roundup.json");
    private static final int STEPS_PER_SECOND = 24;
    private static final int FRAMES_PER_SECOND_LEFT = 12;
    private static final int[] PEN = { 678, 548 };
    private static final int[] WALL = { 590, 493 };

    private final List<Pet> pets = new ArrayList<>();
    private int playedFrames;
    private int totalCoins;
    private boolean playing;

    public RoundupRun() {
        super(STEPS_PER_SECOND);
    }

    @Override
    protected int findScore() {
        return totalCoins * 10;
    }

    @Override
    protected void event(String name, JsonNode move) {
        List<String> colors = new ArrayList<>();
        for(int i = 1; i < move.size(); i++) {
            colors.add(move.get(i).asText());
        }

        if(name.equals("round") && !playing && isLineup(colors)) {
            startRound(colors);
        }
    }

    private static boolean isLineup(List<String> colors) {
        List<String> sorted = colors.stream().sorted().toList();

        return StreamSupport.stream(data.path("lineups").spliterator(), false)
            .map(lineup -> StreamSupport.stream(lineup.spliterator(), false).map(JsonNode::asText).sorted().toList())
            .anyMatch(sorted::equals);
    }

    private void startRound(List<String> colors) {
        pets.clear();
        for(int i = 0; i < colors.size(); i++) {
            JsonNode start = data.path("startPositions").get(i);
            JsonNode puffle = data.path("puffles").path(colors.get(i));
            pets.add(new Pet(start.path("x").asInt(), start.path("y").asInt(), puffle.path("scaredDistance").asInt(), puffle.path("speed").asInt()));
        }

        playedFrames = 0;
        playing = true;
    }

    @Override
    protected void step(JsonNode input) {
        if(!playing) {
            return;
        }

        playedFrames++;
        double mouseX = input.path(0).asInt() / 2.0 - 80.3;
        double mouseY = input.path(1).asInt() / 2.0 - 52;
        for(Pet pet : pets) {
            if(!pet.escaped) {
                pet.runFrom(mouseX, mouseY);
            }
        }

        checkEnd();
    }

    private void checkEnd() {
        int escaped = (int) pets.stream().filter(pet -> pet.escaped).count();
        int captured = (int) pets.stream().filter(pet -> pet.captured).count();
        int seconds = data.path("timeLimitSeconds").asInt() - playedFrames / FRAMES_PER_SECOND_LEFT;
        if(escaped + captured != pets.size() && seconds >= 1) {
            return;
        }

        totalCoins += seconds * captured / 10;
        playing = false;
    }

    private static boolean hitsMask(String name, int[] corner, double x, double y) {
        int column = (int) Math.floor((80.3 + x) * 2 - corner[0]);
        int row = (int) Math.floor((52 + y) * 2 - corner[1]);
        String line = data.path(name).path(row).asText("");

        return column >= 0 && column < line.length() && line.charAt(column) == '#';
    }

    private static class Pet {
        private final int scaredDistance;
        private final int speed;
        private double x;
        private double y;
        private boolean captured;
        private boolean escaped;

        private Pet(int x, int y, int scaredDistance, int speed) {
            this.x = x;
            this.y = y;
            this.scaredDistance = scaredDistance;
            this.speed = speed;
        }

        private void runFrom(double mouseX, double mouseY) {
            double distanceX = mouseX - x;
            double distanceY = mouseY - y;
            double distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
            if(distance == 0 || distance >= scaredDistance) {
                return;
            }

            double stepX = distanceX / (distance / speed);
            double stepY = distanceY / (distance / speed);
            boolean hitWall = hitsMask("wallMask", WALL, x - stepX, y - stepY);
            x = hitWall ? x + stepX * 1.5 : x - stepX;
            y = hitWall ? y + stepY * 1.5 : y - stepY;
            captured = hitsMask("penMask", PEN, x, y);
            escaped = x < 0 || x > 600 || y < 0 || y > 400;
        }
    }
}
