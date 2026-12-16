import { Boss } from "./pufflelaunchBoss.js";
import { motionX, motionY } from "./pufflelaunchPhysics.js";

const ROCKS_PER_RING = 8;
const RINGS = [
    { radius: 800, spin: 1, firstAngle: 0 },
    { radius: 500, spin: -1, firstAngle: 23 },
    { radius: 1000, spin: -1, firstAngle: 0 }
];

const STAIRS = [
    { box: 25, x: 480, y: -1650 },
    { box: 26, x: 610, y: -2260 },
    { box: 27, x: 760, y: -2840 },
    { box: 28, x: 930, y: -3430 },
    { box: 29, x: 1110, y: -4000 }
];
const STAIR_DROP = 800;

function createOrbits() {
    return RINGS.flatMap(({ radius, spin, firstAngle }) => Array.from({ length: ROCKS_PER_RING }, (_, position) => ({
        radius: radius,
        spin: spin,
        angle: firstAngle + position * 360 / ROCKS_PER_RING
    })));
}

export class OrbitBoss extends Boss {
    setup() {
        super.setup();
        this.hp = 9;
        this.phase = 1;
        this.orbits = createOrbits();
    }

    update() {
        this.timeN++;
        if(this.phase === 1) {
            this.groundX += 10;
            this.orbitIntro();
        }

        if(this.checkHit()) {
            this.scatterAsteroids(false);
            this.checkOrbitDefeat();
        }

        if(this.alive === true) {
            this.spinOrbits();
        }

        this.move();
        if(this.phase === 2 && this.alive === true) {
            this.swapSides(300);
        }
    }

    orbitIntro() {
        if(this.timeN === 1) {
            this.movie.x = this.groundX;
            this.movie.y = this.groundY;
        }

        this.introTimeline(() => {
            this.phase = 2;
            this.groundX = 250;
            this.groundY = -940;
            this.startX = this.groundX;
            this.startY = this.groundY;
        });
    }

    scatterAsteroids(shrink) {
        const rocks = this.game.asteroidArray.slice(0, this.orbits.length);
        rocks.forEach((rock, position) => {
            const { angle } = this.orbits[position];
            rock.motionX = motionX(angle, 50);
            rock.motionY = motionY(angle, 50);
            if(shrink) {
                rock.shrinking = true;
                rock.collidable = false;
            }
        });
    }

    checkOrbitDefeat() {
        if(this.hp >= 2) {
            return;
        }

        const spin = this.particleHolder?.attach("bossspinout", "bossspinout", 2);
        spin.x = this.movie.x;
        spin.y = this.movie.y;

        const player = this.player;
        player.camTarget = spin;
        player.camTargetTimeN = 54;
        player.camLocked = false;
        this.scatterAsteroids(true);
        this.dropStairs();
        player.motionX = 0;
        player.motionY = -27;
        this.destroy();
    }

    dropStairs() {
        for(const stair of STAIRS) {
            const box = this.game.level1obstacleArray[stair.box];
            if(box == null) {
                continue;
            }

            box.movie.x = stair.x;
            box.movie.y = stair.y;
            box.groundX = stair.x;
            box.groundY = stair.y + STAIR_DROP;
        }
    }

    spinOrbits() {
        this.orbits.forEach((orbit, position) => {
            orbit.angle = wrapOrbit(orbit.angle + orbit.spin * 1.5 * this.speedMod, orbit.spin);
            const rock = this.game.asteroidArray[position];
            if(rock != null) {
                rock.groundX = this.movie.x + motionX(orbit.angle, orbit.radius);
                rock.groundY = this.movie.y + motionY(orbit.angle, orbit.radius);
            }
        });
    }
}

function wrapOrbit(angle, spin) {
    if(spin > 0 && angle >= 360) {
        return angle - 360;
    }

    if(spin < 0 && angle <= 0) {
        return angle + 360;
    }

    return angle;
}
