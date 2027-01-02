package org.awesome.game.hockey;

import java.awt.geom.Rectangle2D;

// has to move the puck exactly like puckPhysics.js
class PuckPhysics {
    private static final double FRICTION = 0.2;
    private static final double BOUNCE_SPEED = 0.8;
    private static final int IDLE_TICKS = 1000;
    private static final int PUCK_RADIUS = 16;

    private final Rink rink;
    private double x;
    private double y;
    private double speedX;
    private double speedY;
    private int idleTicks;

    PuckPhysics(Rink rink, Puck puck) {
        this.rink = rink;
        hit(puck.x(), puck.y(), puck.speedX(), puck.speedY());
    }

    double getX() {
        return x;
    }

    double getY() {
        return y;
    }

    void tick() {
        Rectangle2D net = findTouchedNet();
        slowDown();
        move();

        if(net != null) {
            hitNet(net);
        }

        hitWalls();
    }

    private void hit(double newX, double newY, double newSpeedX, double newSpeedY) {
        x = newX;
        y = newY;
        speedX = newSpeedX;
        speedY = newSpeedY;
    }

    private void reset() {
        hit(rink.puck().getCenterX(), rink.puck().getCenterY(), 0, 0);
    }

    private void move() {
        x += speedX;
        y += speedY;
    }

    private void scaleSpeed(double scale) {
        speedX *= scale;
        speedY *= scale;
    }

    private void slowDown() {
        double speed = Math.hypot(speedX, speedY);
        if(speed > FRICTION) {
            idleTicks = 0;
            scaleSpeed((speed - FRICTION) / speed);
            return;
        }

        scaleSpeed(0);
        idleTicks++;
        if(idleTicks > IDLE_TICKS) {
            reset();
        }
    }

    private Rectangle2D findTouchedNet() {
        if(isTouching(rink.leftNet())) {
            return rink.leftNet();
        }

        return isTouching(rink.rightNet()) ? rink.rightNet() : null;
    }

    private boolean isTouching(Rectangle2D net) {
        boolean touchesX = Math.abs(x - net.getCenterX()) < (net.getWidth() + rink.puck().getWidth()) / 2;
        boolean touchesY = Math.abs(y - net.getCenterY()) < (net.getHeight() + rink.puck().getHeight()) / 2;

        return touchesX && touchesY;
    }

    private void hitNet(Rectangle2D net) {
        if(isGoal(net)) {
            reset();
            return;
        }

        scaleSpeed(-1);
        move();
        move();
        scaleSpeed(BOUNCE_SPEED);
    }

    private boolean isGoal(Rectangle2D net) {
        double speedToNet = net == rink.leftNet() ? -speedX : speedX;
        boolean inFrontOfGoal = Math.abs(y - net.getCenterY()) < net.getHeight() / 3;

        return inFrontOfGoal && speedToNet > Math.abs(speedY);
    }

    private void hitWalls() {
        for(Rink.Wall wall : rink.walls()) {
            if(reachesWall(wall)) {
                bounceOff(wall);
                return;
            }
        }

        Rectangle2D area = rink.area();
        if(x < area.getMinX() || x > area.getMaxX() || y < area.getMinY() || y > area.getMaxY()) {
            reset();
        }
    }

    private boolean reachesWall(Rink.Wall wall) {
        double speedToWall = (wall.width() * speedY - wall.height() * speedX) / wall.length();
        double distance = (wall.width() * (wall.y() - y) - wall.height() * (wall.x() - x)) / wall.length();
        double ticks = (distance - PUCK_RADIUS) / speedToWall;
        if(speedToWall == 0 || Math.abs(ticks) > 1) {
            return false;
        }

        double hitX = x + speedX * ticks - wall.x();
        double hitY = y + speedY * ticks - wall.y();
        double position = (hitX * wall.width() + hitY * wall.height()) / wall.length();

        return position > 0 && position < wall.length();
    }

    private void bounceOff(Rink.Wall wall) {
        double speedAlongWall = (speedX * wall.width() + speedY * wall.height()) / wall.length();

        speedX = 2 * speedAlongWall * wall.width() / wall.length() - speedX;
        speedY = 2 * speedAlongWall * wall.height() / wall.length() - speedY;
        scaleSpeed(BOUNCE_SPEED);
        move();
    }
}
