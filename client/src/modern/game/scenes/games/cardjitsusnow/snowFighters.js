import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addBoardSprite, moveBoardSprite, playEffect, playSprite, tween, wait } from "./snowHelper.js";

const HEALTH_FRAMES = 60;
const NUMBER_FRAMES = 5;
const DAMAGE_NUMBERS = [3, 4, 5, 6, 8, 9, 10, 11, 12, 15, 18, 20, 22, 24];
const HEAL_NUMBERS = [1, 6, 9, 10, 11, 12];

class SnowFighter {
    constructor(scene, { id, x, y }, kind, maxHealth) {
        this.scene = scene;
        this.id = id;
        this.kind = kind;
        this.maxHealth = maxHealth;
        this.tile = { x: x, y: y };
        this.isDown = false;
        this.actions = 0;
        this.sprite = addBoardSprite(scene, kind, `${kind}_idle`, x, y);
        this.parts = new Map([["bar", { sprite: addBoardSprite(scene, "hud", "health", x, y), offset: 0.005 }]]);
        this.place(x, y);
    }

    getRestPose() {
        return "idle";
    }

    rest() {
        this.actions++;
        this.sprite.setFlipX(false);
        playSprite(this.sprite, `${this.kind}_${this.getRestPose()}`, { loop: true });
    }

    async act(pose) {
        const action = ++this.actions;
        await playSprite(this.sprite, `${this.kind}_${pose}`);
        if(action === this.actions && !this.removed) {
            this.rest();
        }
    }

    place(x, y) {
        this.tile = { x: x, y: y };
        moveBoardSprite(this.sprite, x, y);
        for(const { sprite, offset } of this.parts.values()) {
            moveBoardSprite(sprite, x, y + offset);
        }
    }

    async slideTo(x, y, time) {
        const position = { ...this.tile };
        await tween(this.scene, position, time, { x: x, y: y, onUpdate: () => this.place(position.x, position.y) });
        this.place(x, y);
    }

    addPart(name, animation, offset) {
        if(this.parts.has(name)) {
            return;
        }

        const { x, y } = this.tile;
        const sprite = addBoardSprite(this.scene, "effects", animation, x, y + offset);
        this.parts.set(name, { sprite: sprite, offset: offset });
        playSprite(sprite, animation, { loop: true });
    }

    takePart(name) {
        const sprite = this.parts.get(name)?.sprite ?? null;
        this.parts.delete(name);

        return sprite;
    }

    animateHealth(health) {
        const { sprite } = this.parts.get("bar");
        const target = Math.max(1, HEALTH_FRAMES - Math.floor(health / this.maxHealth * HEALTH_FRAMES));
        const current = Number(sprite.frame.name.split("/")[1]);
        this.scene.tweens.addCounter({
            from: current,
            to: target,
            duration: 500,
            onUpdate: (counter) => {
                if(sprite.active) {
                    sprite.setFrame(`health/${String(Math.round(counter.getValue())).padStart(2, "0")}`);
                }
            }
        });
    }

    showNumber(name, amounts, amount) {
        const index = amounts.indexOf(amount);
        if(index < 0) {
            return;
        }

        const { x, y } = this.tile;
        playEffect(this.scene, "hud", name, { x: x, y: y - 0.0005 }, { first: index * NUMBER_FRAMES, count: NUMBER_FRAMES, duration: 500 });
    }

    hurt({ health, amount }) {
        const { x, y } = this.tile;
        this.animateHealth(health);
        this.showNumber("damage", DAMAGE_NUMBERS, amount);
        playEffect(this.scene, "hud", "tile_attack", { x: x, y: y - 0.0002 }, { time: 200 });
    }

    remove() {
        this.removed = true;
        this.sprite.destroy();
        for(const { sprite } of this.parts.values()) {
            sprite.destroy();
        }
    }
}

export class SnowNinja extends SnowFighter {
    constructor(scene, ninja) {
        const maxHealth = { fire: 30, water: 40, snow: 25 };
        super(scene, ninja, ninja.id, maxHealth[ninja.id]);
        this.isReviving = false;
        this.usesReviveCard = false;
        this.rest();
    }

    getRestPose() {
        if(this.isDown) {
            return "ko_loop";
        }

        return this.isReviving ? "revive_loop" : "idle";
    }

    wakeUp() {
        this.isReviving = false;
        this.rest();
    }

    async moveTo(x, y) {
        const flipped = x < this.tile.x;
        playSound(this.scene, this.id === "fire" ? "step_fire" : "step_ninja");
        const moving = this.act("move");
        this.sprite.setFlipX(flipped);
        await Promise.all([this.slideTo(x, y, 600), moving]);
    }

    async hurt(step) {
        super.hurt(step);
        if(step.health > 0) {
            playSound(this.scene, "ninja_hit");
            await this.act("hit");

            return;
        }

        this.isDown = true;
        this.isReviving = false;
        playSound(this.scene, "ninja_down");
        await this.act("ko");
    }

    async heal({ health, amount }) {
        const { x, y } = this.tile;
        this.isDown = false;
        this.animateHealth(health);
        this.showNumber("healing", HEAL_NUMBERS, amount);
        if(this.usesReviveCard) {
            this.usesReviveCard = false;
            await this.act("revive_card");

            return;
        }

        playEffect(this.scene, "hud", "heal_glow", { x: x, y: y + 0.0005 }, { duration: 737 });
        await this.act("heal");
    }

    helpUp() {
        this.isReviving = true;

        return this.act("revive");
    }

    async celebrate() {
        const pose = `${this.kind}_celebrate`;
        this.actions++;
        await playSprite(this.sprite, pose);
        if(this.id === "fire") {
            playSprite(this.sprite, `${pose}_loop`, { loop: true });
        }
    }

    async popShield() {
        const sprite = this.takePart("shield");
        if(sprite == null) {
            return;
        }

        await playSprite(sprite, "shield_pop", { duration: 200 });
        sprite.destroy();
    }

    async throwRage(tile) {
        const sprite = this.takePart("rage");
        if(sprite == null) {
            return;
        }

        const position = { ...this.tile };
        tween(this.scene, position, 100, { x: tile.x, y: tile.y, onUpdate: () => moveBoardSprite(sprite, position.x, position.y + 0.0025) });
        playSprite(sprite, "rage_hit", { duration: 750 });
        await wait(this.scene, 700);
        sprite.destroy();
    }
}

export class SnowEnemy extends SnowFighter {
    constructor(scene, enemy) {
        const maxHealth = { sly: 30, scrap: 45, tank: 60 };
        super(scene, enemy, enemy.kind, maxHealth[enemy.kind]);
        this.isStunned = false;
    }

    getRestPose() {
        return this.isStunned ? "daze" : "idle";
    }

    wakeUp() {
        this.isStunned = false;
        this.rest();
    }

    async spawn() {
        const { tile } = this;
        this.sprite.setVisible(false);
        await playEffect(this.scene, "effects", "spawn", tile);
        this.sprite.setVisible(true);
        this.rest();
    }

    async moveTo(x, y) {
        const flipped = x > this.tile.x;
        playSound(this.scene, `step_${this.kind}`);
        this.actions++;
        playSprite(this.sprite, `${this.kind}_move`, { loop: true });
        this.sprite.setFlipX(flipped);
        await this.slideTo(x, y, this.kind === "tank" ? 1100 : 1200);
        this.rest();
    }

    async hurt(step) {
        super.hurt(step);
        this.isStunned = step.stunned;
        if(step.health > 0) {
            playSound(this.scene, `hit_${this.kind}`);
            await this.act("hit");

            return;
        }

        this.isDown = true;
        this.takePart("flame")?.destroy();
        playSound(this.scene, "snowman_explode");
        this.actions++;
        await playSprite(this.sprite, `${this.kind}_ko`);
        this.remove();
    }

    loseFlame() {
        this.takePart("flame")?.destroy();
    }
}
