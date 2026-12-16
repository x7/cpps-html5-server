import { obstacles } from "../../../gamedata/games/pufflelaunch/levelItems.json";
import { hitTest } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { restart } from "./pufflelaunchClips.js";
import { GameplayObstacle } from "./pufflelaunchObstacles.js";
import { findAngle, motionX, motionY, random } from "./pufflelaunchPhysics.js";

const SLIDE_DOWN = { axis: "y", distance: 240, startsAt: 2 };
const SLIDE_RIGHT = { axis: "x", distance: 240, startsAt: 2 };
const SLIDE_UP = { axis: "y", distance: -240, startsAt: 1 };

const SLIDES = {
    [obstacles.pianoDown]: SLIDE_DOWN,
    [obstacles.pianoRight]: SLIDE_RIGHT,
    [obstacles.pianoUp]: SLIDE_UP,
    [obstacles.anvilDown]: SLIDE_DOWN,
    [obstacles.anvilRight]: SLIDE_RIGHT,
    [obstacles.anvilUp]: SLIDE_UP
};

export class Piano extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.measure();
        this.setupSlide(SLIDES[settingN]);
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 90) {
            this.art?.gotoAndStop("slam");
            this.slamPlayer();
        }

        this.stepSlide();
    }
}

export class Cactus extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.measure();
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            this.art?.gotoAndStop("bump");
            this.slamPlayer();
        }
    }
}

export class Anvil extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.measure();
        this.setupSlide(SLIDES[settingN]);
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen());
        if(this.loose()) {
            this.checkSlam();
        }

        this.stepSlide();
    }

    checkSlam() {
        const distance = this.distanceToPlayer();
        if(distance >= 100) {
            return;
        }

        const art = this.art;
        const body = this.player.movie;
        if(hitTest(art.child("hitBox1"), body) || hitTest(art.child("hitBox2"), body) || distance < 40) {
            art.gotoAndStop("slam");
            this.slamPlayer();
        }
    }
}

export class FattyBird extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor();
        this.measure();
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            this.bump();
        }

        this.pullToGround(0.01, speedMod);
        this.drift(0.1, speedMod);
    }

    bump() {
        const player = this.player;
        const angle = findAngle(player.getPosX(), player.getPosY(), this.movie.x, this.movie.y);
        const pushX = motionX(angle, 50);
        const pushY = motionY(angle, 50);
        this.motionX += pushX;
        this.motionY += pushY;
        if(player.motionY >= 0) {
            player.motionY = (Math.abs(pushY) + Math.abs(pushX)) * -0.5;
            player.motionX *= 0.5;
            player.motionR = Math.abs(pushX) + Math.abs(pushY);
        }

        this.art.gotoAndPlay("bump");
    }
}

export class FattyBirdRed extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.anchor(0.15);
        this.measure();
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.distanceToPlayer() < 50) {
            const player = this.player;
            const push = this.bouncePlayer(this.angleFrom({ x: player.getPosX(), y: player.getPosY() }), 20, -0.5, -1.5);
            this.motionX += push.x;
            this.motionY += push.y;
            restart(this.movie, "art", "still", "shake");
        }

        this.recoverElastic();
        this.springBack(speedMod, 0.2);
    }

    recoverElastic() {
        if(this.elasticMultiplier > this.elasticMultiplierDefault) {
            this.elasticMultiplier = this.elasticMultiplierDefault;
            return;
        }

        const missing = 100 - this.elasticMultiplier / this.elasticMultiplierDefault * 100;
        if(missing > 10) {
            this.elasticMultiplier *= 1.05;
        }
    }

    setElasticPull(value) {
        this.elasticMultiplier = value;
    }
}

export class PoofyCloud extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;
        this.dissipated = false;
        this.measure();
    }

    onShow() {
        this.art.gotoAndStop("gameplay");
    }

    updateGameplay() {
        this.updateVisibility(this.isOnScreen(), this.dissipated ? null : this.settingN);
        if(this.loose() && this.distanceToPlayer() < 90) {
            const art = this.movie.child("art.art");
            if(art != null) {
                art.vars.master = this;
            }

            art?.gotoAndStop("poof");
            this.dissipated = true;
        }
    }
}

export class Asteroid extends GameplayObstacle {
    constructor(game, holder, id, posX, posY, posR, settingN) {
        super(game, holder, id, posX, posY, posR, settingN);
        this.motionX = 0;
        this.motionY = 0;
        this.motionR = 0;
        this.groundX = posX;
        this.groundY = posY;
        this.measure();
        this.variantN = random(3) + 1;
        this.shrinking = false;
        this.collidable = true;
    }

    onShow() {
        this.movie.child("art.art")?.gotoAndStop(this.variantN);
    }

    updateGameplay(speedMod) {
        this.updateVisibility(this.isOnScreen());
        if(this.loose() && this.collidable === true && this.distanceToPlayer() < 50) {
            this.art?.gotoAndStop("bump");
            this.movie.child("art.art.art")?.gotoAndStop(this.variantN);
            this.game.forceSlowMode = false;
            const push = this.slamPlayer();
            this.motionX -= push.x / 4;
            this.motionY -= push.y / 4;
        }

        this.pullToGround(0.001, speedMod);
        if(this.shrinking === true) {
            this.shrink();
        }

        this.motionR *= 1 - 0.1 * speedMod;
        this.drift(0.1, speedMod);
        this.movie.angle += this.motionR;
    }

    shrink() {
        this.motionR += 4;
        this.movie.scaleX *= 0.9;
        this.movie.scaleY *= 0.9;
        if(this.movie.scaleX < 0.01) {
            this.movie?.remove();
        }
    }
}
