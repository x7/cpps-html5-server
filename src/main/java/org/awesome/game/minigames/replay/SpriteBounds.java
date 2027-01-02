package org.awesome.game.minigames.replay;

// same numbers as getBounds in phaser, even the rounding matters when two sprites only just touch
record SpriteBounds(double left, double top, double right, double bottom) {
    static SpriteBounds of(double x, double y, double width, double height, double angle) {
        double turn = wrap(wrap(angle, 180) * (Math.PI / 180), Math.PI);
        double left = x - width * 0.5;
        double top = y - height * 0.5;
        double[][] corners = { { left, top }, { left + width, top }, { left, top + height }, { left + width, top + height } };

        double[] min = { Double.MAX_VALUE, Double.MAX_VALUE };
        double[] max = { -Double.MAX_VALUE, -Double.MAX_VALUE };
        for(double[] corner : corners) {
            double[] spot = turn == 0 ? corner : rotate(corner, x, y, turn);
            min = new double[] { Math.min(min[0], spot[0]), Math.min(min[1], spot[1]) };
            max = new double[] { Math.max(max[0], spot[0]), Math.max(max[1], spot[1]) };
        }

        return new SpriteBounds(min[0], min[1], min[0] + (max[0] - min[0]), min[1] + (max[1] - min[1]));
    }

    private static double wrap(double value, double limit) {
        double range = limit + limit;

        return -limit + ((value + limit) % range + range) % range;
    }

    private static double[] rotate(double[] spot, double x, double y, double turn) {
        double cos = StrictMath.cos(turn);
        double sin = StrictMath.sin(turn);
        double fromX = spot[0] - x;
        double fromY = spot[1] - y;

        return new double[] { fromX * cos - fromY * sin + x, fromX * sin + fromY * cos + y };
    }

    boolean overlaps(SpriteBounds other) {
        return right >= other.left && bottom >= other.top && left <= other.right && top <= other.bottom;
    }
}
