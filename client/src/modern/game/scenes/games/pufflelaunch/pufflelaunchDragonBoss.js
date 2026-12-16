import { Boss } from "./pufflelaunchBoss.js";
import { contactPoint, inBox, restart } from "./pufflelaunchClips.js";
import { findAngle, findDistance, motionX, motionY, random } from "./pufflelaunchPhysics.js";

const DRAGON_PARTS = [
    { area: "c1", halfWidth: 136, halfHeight: 103 },
    { area: "c2", halfWidth: 123, halfHeight: 69 },
    { area: "c3", halfWidth: 188, halfHeight: 139 },
    { area: "c4", halfWidth: 119, halfHeight: 113 }
];

const FIRE_ROUNDS = [
    {
        healthAbove: 6,
        startsAttack: true,
        flyAt: 24,
        flySpeed: 10,
        fireSpeed: -5,
        driftLeft: 0,
        shots: [{ time: 25, life: 48 }, { time: 45, life: 48 }, { time: 55, life: 48 }]
    },
    {
        healthAbove: 4,
        flyAt: 25,
        flySpeed: 10,
        fireSpeed: -5,
        driftLeft: 0.1,
        shots: [{ time: 25, life: 48 }, { time: 45, life: 18 }, { time: 55, life: 48 }]
    },
    {
        healthAbove: 2,
        flyAt: 25,
        flySpeed: 11,
        fireSpeed: -5,
        driftLeft: 0.2,
        shots: [{ time: 25, life: 48 }, { time: 45, life: 18 }, { time: 55, life: 18 }]
    },
    {
        healthAbove: -Infinity,
        flyAt: 25,
        flySpeed: 12,
        fireSpeed: -7,
        driftLeft: 0.3,
        shots: [{ time: 25 }, { time: 35 }, { time: 45 }, { time: 50 }, { time: 55 }]
    }
];

export class DragonBoss extends Boss {
    setup() {
        super.setup();
        this.phase = 1;
        this.dragonFlyX = 0;
    }

    update() {
        if(this.phase === 1 && this.playerDistance() < 320 && this.player.movie.y > this.movie.y) {
            this.phase = 2;
            this.movie.child("art.art")?.gotoAndStop("cutscene");
        }

        if(this.phase === 2) {
            this.dragonCutscene();
        }

        if(this.phase === 3) {
            this.dragonFight();
        }

        if(this.phase === 4) {
            this.dragonDefeat();
        }

        this.move();
    }

    dragonCutscene() {
        this.timeN++;
        if(this.timeN === 1) {
            this.game.inCutscene = true;
            this.startIntro();
        }

        if(this.timeN === 48) {
            for(const cannon of [...this.game.level1cannonArray]) {
                cannon.destroy();
            }
        }

        if(this.timeN === 192) {
            this.game.inCutscene = false;
            this.game.forceSlowMode = false;
            this.phase = 3;
            this.timeN = 0;
            this.dragonFlyX = 6;
        }
    }

    dragonFight() {
        this.timeN++;
        this.breatheFire(FIRE_ROUNDS.find((round) => this.hp > round.healthAbove));
        const newest = this.game.fireboxNewest;
        if(newest?.alive === true) {
            this.player.startX = newest.movie.x + newest.motionX * 10;
            this.player.startY = newest.movie.y - 80;
        }

        const distance = this.playerDistance(33, -16);
        let zoom = Math.round(100 - distance / 10);
        if(zoom < 50) {
            zoom = 50;
            this.game.gameplayZoomMotion = 0;
        }

        this.game.gameplayZoomLevel = zoom;
        if(this.player.inCannon === false && this.alive === true && this.collidable === true && distance < 70) {
            restart(this.movie, "art.art.art.crab", "still", "hit");
            this.bumpDragon();
            this.dragonDamage();
        }

        this.groundX += this.dragonFlyX;
        if(this.player.inCannon !== false) {
            return;
        }

        for(const part of DRAGON_PARTS) {
            this.dragonDetectPlayer(part);
        }
    }

    breatheFire(round) {
        if(this.timeN === round.flyAt) {
            this.dragonFlyX = round.flySpeed;
        }

        if(this.timeN === 24 && round.startsAttack) {
            restart(this.movie, "art.art.art.head", "still", "attackbegin");
        }

        const shot = round.shots.find(({ time }) => time === this.timeN);
        if(shot != null) {
            this.game.generateFireBox(this.movie.x - 80, this.movie.y + 160, round.fireSpeed, random(12), shot.life ?? random(10) + 8, round.driftLeft);
        }

        if(this.timeN === 55) {
            this.timeN = 26;
        }
    }

    dragonDefeat() {
        this.timeN++;
        const finale = this.particleHolder?.child("bossfinaldefeat");
        if(finale != null) {
            finale.x = 380 - this.gameplayHolder.x - this.gameplayWorld.x;
            finale.y = 240 - this.gameplayHolder.y - this.gameplayWorld.y;
        }

        if(this.timeN === 48) {
            this.game.gameplayZoomLevel = 100;
            this.game.restoreBoxDragon(this);
            this.movie?.gotoAndStop("hide");
        }
    }

    dragonDetectPlayer(part) {
        const art = this.art;
        const area = art?.child(part.area);
        if(area == null || this.alive !== true) {
            return;
        }

        const centerX = this.movie.x + art.x + area.x;
        const centerY = this.movie.y + art.y + area.y;
        const player = this.player;
        const distance = findDistance(centerX, centerY, player.movie.x, player.movie.y);
        const point = contactPoint(player.contactPoints(), (x, y) => distance < part.halfWidth && inBox(x, y, centerX, centerY, part.halfWidth, part.halfHeight));
        if(point == null) {
            return;
        }

        const pushY = Math.sign(motionY(findAngle(point.x, point.y, centerX, centerY), 20)) * 20;
        this.pushX = 20;
        player.motionY = pushY * -1;
        player.motionX = this.pushX * -1;
        player.motionR = Math.abs(pushY);
    }

    bumpDragon() {
        const player = this.player;
        const angle = findAngle(player.movie.x, player.movie.y, this.movie.x, this.movie.y);
        this.pushX = motionX(angle, 40);
        this.pushY = motionY(angle, 20);
        if(this.pushX < 0) {
            this.pushX *= -0.5;
        }

        this.pushX += 10;
        this.knockPlayer(-0.6);
    }

    dragonDamage() {
        if(this.hp <= 0) {
            return;
        }

        this.hp--;
        this.hitPlayerFx(3);
        if(this.hp === 0) {
            this.dragonDown();
            this.countDefeat();
        }
    }

    dragonDown() {
        const game = this.game;
        const player = this.player;
        const giant = game.giantPuffleOObj;
        this.alive = false;
        this.phase = 4;
        this.timeN = 0;
        this.dragonFlyX = 0;
        this.movie.child("art.art.art.head")?.gotoAndStop("attackend");
        this.movie.child("art.art.art.crab")?.gotoAndStop("hide");
        player.motionX = 0;
        player.motionY = -27;
        giant.movie.x = this.movie.x;
        giant.movie.y = this.movie.y + 1000;
        giant.startX = this.movie.x + 1500;
        giant.startY = this.movie.y;
        this.groundX = this.movie.x;
        this.groundY = this.movie.y;

        const finale = this.particleHolder?.attach("bossfinaldefeat", "bossfinaldefeat", 2);
        finale.x = this.movie.x + 33;
        finale.y = this.movie.y - 16;
        player.startX = this.movie.x;
        player.startY = this.movie.y - 200;
        game.playMusic("win");
    }
}
