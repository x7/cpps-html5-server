package org.awesome.game.spydrills;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

// plays the moves of a drill again, the rules have to stay the same as in the client's spydrills folder
class DrillSolutions {
    private static final int MAX_GUESSES = 7;
    private static final int GRID_COLUMNS = 10;
    private static final int GRID_SPOTS = 70;
    private static final int KILLS_NEEDED = 20;
    private static final int TUMBLERS_NEEDED = 10;
    private static final int MAX_MISSES = 2;
    private static final int GOALS = 3;
    private static final int MAZE_COLUMNS = 24;
    private static final int WALL_RIGHT = 2;
    private static final int WALL_DOWN = 4;
    private static final List<String> DIRECTIONS = List.of("left", "right", "up", "down");
    private static final List<String> OPPOSITES = List.of("right", "left", "down", "up");

    static boolean isSolved(String drill, JsonNode setup, JsonNode moves) {
        if(!moves.isArray()) {
            return false;
        }

        return switch(drill) {
            case "codebreak" -> moves.size() <= MAX_GUESSES && moves.path(moves.size() - 1).equals(setup.path("code"));
            case "circuitmatch" -> moves.size() == setup.path("paths").size() && toSet(moves).equals(toSet(setup.path("paths")));
            case "passcodedecrypt" -> moves.equals(setup.path("matches"));
            case "firewall" -> breaksFirewall(setup, moves);
            case "gridcommand" -> clearsGrid(setup.path("spots"), moves);
            case "radarstrike" -> followsArrows(setup.path("turns"), moves);
            case "rhythmhack" -> hitsNotes(setup.path("measures"), moves);
            case "tumblers" -> unlocksTumblers(setup.path("targets"), moves);
            case "commandline" -> reachesGoals(setup, moves);
            case "chipmaze" -> chargesChips(setup, moves);
            default -> false;
        };
    }

    private static Set<JsonNode> toSet(JsonNode list) {
        Set<JsonNode> values = new HashSet<>();
        list.forEach(values::add);

        return values;
    }

    private static boolean breaksFirewall(JsonNode setup, JsonNode moves) {
        JsonNode rows = setup.path("rows");
        for(int i = 0; i < rows.size(); i++) {
            List<Integer> symbols = new ArrayList<>();
            rows.get(i).forEach(symbol -> symbols.add(symbol.asInt()));
            int above = rows.get(i).path(moves.path(i).path(0).asInt(-1)).asInt();
            int hit = rows.get(i).path(moves.path(i).path(1).asInt(-1)).asInt();
            symbols.remove(Integer.valueOf(above));

            int wanted = i == 0 ? above : symbols.get(setup.path("picks").get(i).asInt());
            if(above == 0 || hit != wanted) {
                return false;
            }
        }

        return moves.size() == rows.size();
    }

    private static boolean clearsGrid(JsonNode spots, JsonNode moves) {
        Set<Integer> enemies = new HashSet<>();
        int added = 0;
        int kills = 0;
        for(JsonNode move : moves) {
            if(move.isArray()) {
                kills += enemies.remove(move.path(1).asInt() * GRID_COLUMNS + move.path(0).asInt()) ? 1 : 0;
                continue;
            }

            if(added == spots.size()) {
                return false;
            }

            enemies.add(findFreeSpot(enemies, spots.get(added).asInt()));
            added++;
        }

        return kills == KILLS_NEEDED;
    }

    private static int findFreeSpot(Set<Integer> enemies, int number) {
        List<Integer> free = new ArrayList<>();
        for(int spot = 0; spot < GRID_SPOTS; spot++) {
            if(!enemies.contains(spot)) {
                free.add(spot);
            }
        }

        return free.get(number % free.size());
    }

    private static boolean followsArrows(JsonNode turns, JsonNode moves) {
        String direction = "up";
        for(int i = 0; i < turns.size(); i++) {
            List<String> answers = new ArrayList<>(DIRECTIONS);
            answers.remove(getOpposite(direction));
            direction = answers.get(turns.get(i).asInt());
            if(!direction.equals(moves.path(i).asText())) {
                return false;
            }
        }

        return moves.size() == turns.size();
    }

    private static String getOpposite(String direction) {
        return OPPOSITES.get(DIRECTIONS.indexOf(direction));
    }

    private static boolean hitsNotes(JsonNode measures, JsonNode moves) {
        for(int loop = 0; loop < measures.size(); loop++) {
            Set<Integer> hits = new HashSet<>();
            moves.path(loop).forEach(note -> hits.add(note.asInt()));
            if(!hits.equals(findPlayerNotes(measures.get(loop).asText()))) {
                return false;
            }
        }

        return true;
    }

    private static Set<Integer> findPlayerNotes(String measure) {
        Set<Integer> notes = new HashSet<>();
        for(int i = 0; i < measure.length(); i++) {
            if(measure.charAt(i) == 'x') {
                notes.add((i + 1) * 4);
                notes.add((i + 1) * 4 + 2);
            }
        }

        return notes;
    }

    private static boolean unlocksTumblers(JsonNode targets, JsonNode moves) {
        int correct = 0;
        for(int i = 0; i < moves.size() && i < targets.size(); i++) {
            int distance = Math.abs(targets.get(i).asInt() - moves.get(i).asInt(-1000));
            if(Math.min(distance, 360 - distance) * 2 < getMargin(i) && distance <= 360) {
                correct++;
            }
        }

        return correct == TUMBLERS_NEEDED && moves.size() - correct <= MAX_MISSES;
    }

    private static int getMargin(int tumbler) {
        if(tumbler >= 10) {
            return 10;
        }

        if(tumbler >= 7) {
            return 15;
        }

        return tumbler >= 4 ? 20 : 25;
    }

    private static boolean reachesGoals(JsonNode map, JsonNode moves) {
        JsonNode columns = map.path("columns");
        int column = columns.size() - 1;
        int row = map.path("startRow").asInt();
        int heading = 270;
        Set<Integer> goals = new HashSet<>();
        for(JsonNode move : moves) {
            if(!move.asText().equals("forward")) {
                heading += move.asText().equals("left") ? 270 : 90;
                continue;
            }

            int nextColumn = column + (int) Math.round(Math.sin(Math.toRadians(heading)));
            int nextRow = row - (int) Math.round(Math.cos(Math.toRadians(heading)));
            String cells = columns.path(nextColumn).asText();
            if(nextRow < 0 || nextRow >= cells.length() || cells.charAt(nextRow) == 't') {
                return false;
            }

            if(cells.charAt(nextRow) == 'w') {
                continue;
            }

            column = nextColumn;
            row = nextRow;
            if(cells.charAt(row) == 'g') {
                goals.add(column);
            }
        }

        return goals.size() == GOALS;
    }

    private static boolean chargesChips(JsonNode maze, JsonNode moves) {
        Set<Integer> visited = new HashSet<>();
        int key = getSpot(maze.path("key"), 0, 0);
        int last = getSpot(maze.path("charger"), 0, 0);
        for(JsonNode move : moves) {
            int spot = move.asInt(-1);
            if(spot != last && !canStep(maze, last, spot, visited.contains(key))) {
                return false;
            }

            visited.add(spot);
            last = spot;
        }

        for(JsonNode chip : maze.path("chips")) {
            if(!visited.contains(getSpot(chip, 1, 2))) {
                return false;
            }
        }

        return true;
    }

    private static boolean canStep(JsonNode maze, int from, int to, boolean isUnlocked) {
        if(to < 0) {
            return false;
        }

        // the left or upper one of the two, its walls are enough to know
        int first = Math.min(from, to);
        int column = first % MAZE_COLUMNS;
        int walls = Character.digit(maze.path("walls").get(first / MAZE_COLUMNS).asText().charAt(column), 16);
        if(Math.abs(to - from) == 1) {
            return column < MAZE_COLUMNS - 1 && (walls & WALL_RIGHT) == 0;
        }

        boolean isOpen = (walls & WALL_DOWN) == 0 || isUnlocked && first == getSpot(maze.path("lock"), 0, 0);

        return Math.abs(to - from) == MAZE_COLUMNS && isOpen;
    }

    private static int getSpot(JsonNode place, int x, int y) {
        return (place.path("y").asInt() + y) * MAZE_COLUMNS + place.path("x").asInt() + x;
    }
}
