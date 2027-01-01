package org.awesome.game.world;

import org.awesome.database.Database;
import org.awesome.util.JsonUtil;
import org.awesome.util.LogType;
import org.awesome.util.Logger;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

// the walking triggers of every room, black is where nobody can walk
// igloos have none, every building has its own walls
public class RoomWalls {
    private static final int PIXELS_PER_DOT = 2;
    private static final int WHITE = 0xFFFFFF;

    private static final Map<String, Map<String, BufferedImage>> walls = Map.of(
        Database.MODERN, loadWalls("walls"),
        Database.OLD, loadWalls("old/walls")
    );

    private static Map<String, BufferedImage> loadWalls(String folder) {
        Map<String, BufferedImage> loaded = new HashMap<>();
        File[] files = JsonUtil.GAME_DATA.resolve(folder).toFile().listFiles((dir, name) -> name.endsWith(".png"));
        if(files == null) {
            return loaded;
        }

        for(File file : files) {
            try {
                loaded.put(file.getName().replace(".png", ""), ImageIO.read(file));
            } catch(IOException e) {
                Logger.log(LogType.WARN, "Couldn't read the walls of " + file.getName());
            }
        }

        return loaded;
    }

    public static boolean hasWalls(GameWorld world, String roomName) {
        return walls.get(world.getSchema()).containsKey(RoomManager.getConfigName(roomName));
    }

    // true when there's nothing but wall for that many pixels around the spot
    public static boolean isInsideWall(GameWorld world, String roomName, double x, double y, int depth) {
        BufferedImage map = walls.get(world.getSchema()).get(RoomManager.getConfigName(roomName));
        for(int side = -1; side <= 1; side++) {
            double spotX = x + side * depth;
            if(!isWall(map, spotX, y - depth) || !isWall(map, spotX, y) || !isWall(map, spotX, y + depth)) {
                return false;
            }
        }

        return true;
    }

    private static boolean isWall(BufferedImage map, double x, double y) {
        int column = (int) Math.floor(x / PIXELS_PER_DOT);
        int row = (int) Math.floor(y / PIXELS_PER_DOT);
        if(column < 0 || row < 0 || column >= map.getWidth() || row >= map.getHeight()) {
            return true;
        }

        return (map.getRGB(column, row) & WHITE) != WHITE;
    }
}
