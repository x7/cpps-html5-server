package org.awesome.game.hockey;

import org.awesome.game.world.GameWorld;

import java.awt.geom.Line2D;
import java.util.ArrayList;
import java.util.List;

public class PuckGame {
    private static final int TICKS_PER_SECOND = 24;
    private static final int MAX_TICKS = 3000;
    private static final int MAX_LAG_SECONDS = 10;
    private static final int MAX_BEHIND_SECONDS = 15;
    private static final int MAX_PUCKS = 50;
    private static final int LEEWAY = 10;

    private final Rink rink;
    // newest first, a laggy player can still see the puck from before the last hits
    private final List<Puck> pucks = new ArrayList<>();

    private PuckGame(Rink rink, String roomName) {
        this.rink = rink;
        pucks.add(new Puck(roomName, rink.puck().getCenterX(), rink.puck().getCenterY(), 0, 0, System.currentTimeMillis()));
    }

    public static PuckGame create(GameWorld world, String roomName) {
        Rink rink = Rink.find(world, roomName);

        return rink == null ? null : new PuckGame(rink, roomName);
    }

    public Rink getRink() {
        return rink;
    }

    public synchronized Puck getPuck() {
        return pucks.getFirst();
    }

    public synchronized void hit(Puck puck) {
        pucks.addFirst(puck);
        forgetOldPucks();
    }

    private void forgetOldPucks() {
        while(pucks.size() > MAX_PUCKS || pucks.size() > 1 && pucks.get(pucks.size() - 2).getAge() > MAX_LAG_SECONDS * 1000) {
            pucks.removeLast();
        }
    }

    public synchronized boolean canBeAt(double x, double y) {
        forgetOldPucks();

        return pucks.stream().anyMatch(puck -> passes(puck, x, y));
    }

    // a slow game can be a bit behind, and the hit can have reached us late
    private boolean passes(Puck puck, double x, double y) {
        PuckPhysics physics = new PuckPhysics(rink, puck);
        long seconds = puck.getAge() / 1000;
        long ticks = Math.min(MAX_TICKS, (seconds + MAX_LAG_SECONDS) * TICKS_PER_SECOND);
        long firstTick = Math.min(ticks - 1, (seconds - MAX_BEHIND_SECONDS) * TICKS_PER_SECOND);
        for(int tick = 0; tick < ticks; tick++) {
            double lastX = physics.getX();
            double lastY = physics.getY();
            physics.tick();
            if(tick >= firstTick && Line2D.ptSegDist(lastX, lastY, physics.getX(), physics.getY(), x, y) <= LEEWAY) {
                return true;
            }
        }

        return false;
    }
}
