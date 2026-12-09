package org.awesome.game.stamps.list;

import org.awesome.annotations.RegisterStamp;
import org.awesome.game.stamps.base.AgeStamp;

@RegisterStamp(id = 20)
public class YearOldPenguinStamp extends AgeStamp {
    public YearOldPenguinStamp() {
        super(365);
    }
}
