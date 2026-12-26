package org.awesome.game.cardjitsu;

import org.awesome.game.cardjitsu.fire.FireProgress;
import org.awesome.game.cardjitsu.snow.SnowProgress;
import org.awesome.game.cardjitsu.water.WaterProgress;

import java.util.ArrayList;
import java.util.List;

public class NinjaGems {
    public static List<String> getGems(String schema, int userId) {
        List<String> gems = new ArrayList<>();
        if(FireProgress.PROGRESS.isFinished(schema, userId)) {
            gems.add("fire");
        }

        if(WaterProgress.PROGRESS.isFinished(schema, userId)) {
            gems.add("water");
        }

        if(SnowProgress.isFinished(schema, userId)) {
            gems.add("snow");
        }

        return gems;
    }
}
