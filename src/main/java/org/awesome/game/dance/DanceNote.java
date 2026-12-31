package org.awesome.game.dance;

public class DanceNote {
    private final int type;
    private final double time;
    private final double length;
    private Double pressTime;
    private boolean released;
    private boolean missed;

    public DanceNote(int type, double time, double length) {
        this.type = type;
        this.time = time;
        this.length = length;
    }

    public int type() {
        return type;
    }

    public double time() {
        return time;
    }

    public double length() {
        return length;
    }

    public boolean isPressed() {
        return pressTime != null;
    }

    public double pressTime() {
        return pressTime;
    }

    public void press(double pressTime) {
        this.pressTime = pressTime;
    }

    public boolean isReleased() {
        return released;
    }

    public void release() {
        released = true;
    }

    public boolean isMissed() {
        return missed;
    }

    public void miss() {
        missed = true;
    }
}
