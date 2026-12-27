import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { dropCard } from "./snowAttacks.js";
import { SnowActor, SnowEnemy } from "./snowFighters.js";
import { playEffect, wait } from "./snowHelper.js";

const COLUMNS = 9;
const PUSH_DELAY = 1850;
const PUSH_TIME = 2250;
const BLOCK_TIME = 750;

export class SnowTusk extends SnowEnemy {
    constructor(scene) {
        super(scene, { id: "tusk", kind: "tusk", x: 8, y: 2 });
        this.rest();
    }

    getHealthBar() {
        return { group: "tuskhud", frames: 240 };
    }

    getTileNear({ x, y }) {
        return { x: Math.max(x, this.tile.x - 1), y: Math.min(Math.max(y, this.tile.y - 1), this.tile.y + 1) };
    }

    getNumberOffset() {
        return 0.003;
    }

    async fall() {
        await this.hold("ko");
        this.takePart("bar")?.destroy();
    }

    async celebrate() {
        playSound(this.scene, "tusk_laugh");
        await this.hold("celebrate");
    }

    async summon() {
        playSound(this.scene, "tusk_summon");
        await this.hold("summon", { duration: 1300 });
        playSound(this.scene, "tusk_summon_end");
        this.attacking = this.act("summon_end");
        await wait(this.scene, 1100);
    }

    async push(ninjas) {
        playSound(this.scene, "tusk_push");
        this.attacking = this.act("push");
        await wait(this.scene, PUSH_DELAY);

        const slides = ninjas.map(({ fighter, x, y }) => fighter.slideTo(x, y, PUSH_TIME));
        this.pushing = Promise.all([throwBlocks(this.scene), ...slides]);
        await wait(this.scene, PUSH_TIME / 1.5);
    }
}

async function throwBlocks(scene) {
    const halfTime = PUSH_TIME / COLUMNS / 2;
    for(let column = COLUMNS - 1; column >= 0; column--) {
        throwBlockColumn(scene, [[column - 1, 0], [column - 1, 2], [column, 4]]);
        await wait(scene, halfTime);
        throwBlockColumn(scene, [[column, 4], [column, 1], [column - 1, 3]]);
        await wait(scene, halfTime);
    }

    await wait(scene, BLOCK_TIME);
}

function throwBlockColumn(scene, tiles) {
    for(const [x, y] of tiles.filter((tile) => tile[0] >= 0)) {
        playEffect(scene, "tusk", "ice_block", { x: x, y: y }, { duration: BLOCK_TIME });
    }
}

export function dropIcicles(scene, tiles) {
    for(const [x, y] of tiles) {
        playEffect(scene, "tusk", "icicle", { x: x, y: y }, { duration: 800 });
    }
}

export class SnowSensei extends SnowActor {
    constructor(scene) {
        super(scene, { id: "sensei", x: 0, y: 2 }, "sensei");
        this.power = null;
        this.rest();
    }

    getRestPose() {
        return this.power == null ? "idle" : `${this.power}_loop`;
    }

    async charge(element) {
        this.power = element;
        await this.act(element);
    }

    async attack({ element, tiles }) {
        const beams = { fire: { x: 0.1, y: -0.8 }, water: { x: -0.1, y: 0 }, snow: { x: 0.25, y: 0 } };
        const impactTimes = { fire: 1000, water: 1800, snow: 2000 };
        const { x, y } = beams[element];
        await wait(this.scene, 500);
        playSound(this.scene, `sensei_${element}`);
        await this.hold("attack", { duration: 500 });
        this.hold("attack_loop", { loop: true });
        playEffect(this.scene, element, `${element}_beam`, { x: this.tile.x + x, y: this.tile.y + y }, { time: 1350 + impactTimes[element] });
        await wait(this.scene, 650);

        for(const [tileX, tileY] of tiles) {
            dropCard(this.scene, element, { x: tileX, y: tileY });
            await wait(this.scene, 350);
        }

        if(element === "snow") {
            playSound(this.scene, "sensei_igloos");
        }

        await wait(this.scene, impactTimes[element] - 350);
        this.power = null;
        this.rest();
    }

    async celebrate() {
        await this.hold("celebrate");
    }

    async lose() {
        await this.hold("lose");
    }
}
