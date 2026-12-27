import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { explode, hitField, playAttack, playPowerCard, swipe, throwScraps } from "./snowAttacks.js";
import { SnowEnemy } from "./snowFighters.js";
import { playEffect, wait } from "./snowHelper.js";
import { showCombo, showRound } from "./snowRounds.js";
import { dropIcicles } from "./snowTusk.js";

export class SnowSteps {
    constructor(game) {
        this.game = game;
        this.scene = game.scene;
        this.running = new Set();
    }

    async play(steps) {
        for(const step of steps) {
            await this[STEPS[step.type]]?.(step);
        }
    }

    track(action) {
        this.running.add(action);
        action.finally(() => this.running.delete(action));
    }

    getFighter({ id }) {
        return this.game.fighters.get(id);
    }

    async waitForActions({ limit = 6000 } = {}) {
        await Promise.race([Promise.all(this.running), wait(this.scene, limit)]);
    }

    async pause({ time }) {
        await wait(this.scene, time);
    }

    // rounds

    async startRound(step) {
        const title = showRound(this.scene, this.game.windows, step);
        await wait(this.scene, 1600);
        this.addEnemies(step.enemies);
        await title;
        this.game.showHud();
    }

    addEnemies(enemies) {
        const tusk = this.game.fighters.get("tusk");
        if(tusk != null) {
            tusk.maxHealth = enemies[0].health;
            return;
        }

        playSound(this.scene, "snowmen_appear");
        for(const enemy of enemies) {
            const fighter = new SnowEnemy(this.scene, enemy);
            this.game.fighters.set(enemy.id, fighter);
            this.track(fighter.spawn());
        }
    }

    endTurn() {
        this.game.endTurn();
    }

    endGame() {
        this.game.hideHud();
    }

    showPayout(step) {
        this.game.showPayout(step);
    }

    showStamp({ stamp }) {
        this.scene.showStamp(stamp);
    }

    // fighters

    removeFighter(step) {
        this.getFighter(step)?.remove();
        this.game.fighters.delete(step.id);
    }

    move(step) {
        this.track(this.getFighter(step).moveTo(step.x, step.y));
    }

    async attack(step) {
        const attacker = this.getFighter(step);
        const target = this.game.fighters.get(step.target);
        if(attacker instanceof SnowEnemy) {
            target.sprite.setFlipX(target.tile.x > attacker.tile.x);
        }

        await playAttack(this.scene, attacker, target);
        this.track(attacker.attacking);
    }

    hurt(step) {
        const fighter = this.getFighter(step);
        this.track(fighter.hurt(step));
        if(fighter instanceof SnowEnemy && step.health <= 0) {
            this.game.fighters.delete(step.id);
        }
    }

    heal(step) {
        this.track(this.getFighter(step).heal(step));
    }

    healOther(step) {
        this.track(this.getFighter(step).act("heal_other"));
    }

    helpUp(step) {
        this.track(this.getFighter(step).helpUp());
    }

    wakeUp(step) {
        this.getFighter(step)?.wakeUp();
    }

    celebrate(step) {
        this.getFighter(step).celebrate();
    }

    popShield(step) {
        this.track(this.getFighter(step).popShield());
    }

    throwRage(step) {
        this.track(this.getFighter(step).throwRage(step));
    }

    addShield(step) {
        this.getFighter(step).addPart("shield", "shield", 0.0015);
    }

    addRage(step) {
        this.getFighter(step).addPart("rage", "rage", 0.0025);
    }

    addFlame(step) {
        this.getFighter(step)?.addPart("flame", "flame", 0.0025);
    }

    loseFlame(step) {
        this.getFighter(step)?.loseFlame();
    }

    // snowman attacks

    async hitWithScraps(step) {
        await throwScraps(this.scene, step);
    }

    async hitField(step) {
        await hitField(this.scene, step);
    }

    async swipe(step) {
        await swipe(this.scene, step);
    }

    explode(step) {
        explode(this.scene, step);
    }

    // tusk battle

    async pushNinjas({ moves }) {
        const tusk = this.game.fighters.get("tusk");
        await tusk.push(moves.map(({ id, x, y }) => ({ fighter: this.game.fighters.get(id), x: x, y: y })));
        this.track(tusk.attacking);
        this.track(tusk.pushing);
    }

    async summonIcicles(step) {
        const tusk = this.getFighter(step);
        await tusk.summon();
        this.track(tusk.attacking);
    }

    dropIcicles({ tiles }) {
        dropIcicles(this.scene, tiles);
    }

    chargeSensei({ element }) {
        this.track(this.game.fighters.get("sensei").charge(element));
    }

    async attackWithSensei(step) {
        await this.game.fighters.get("sensei").attack(step);
    }

    async celebrateTusk(step) {
        this.game.fighters.get("sensei").lose();
        await this.getFighter(step).celebrate();
    }

    // cards

    updateStamina(step) {
        this.game.hud?.updateStamina(step);
    }

    showNoCards() {
        this.game.hud?.showNoCards();
    }

    async showCombo({ elements }) {
        await showCombo(this.scene, this.game.windows, elements);
    }

    async playCard(step) {
        const isOwn = step.id === this.game.element;
        if(isOwn) {
            this.game.hud.playCard(step.card);
        }

        if(!isOwn) {
            this.game.hud.showOtherCard(step.card);
        }

        await wait(this.scene, 1200);
        await playPowerCard(this.scene, this.getFighter(step), step);
    }

    async useReviveCard(step) {
        const ninja = this.getFighter(step);
        if(step.id === this.game.element) {
            this.game.hud.playReviveCard();
        }

        if(step.id !== this.game.element) {
            this.game.hud.showOtherReviveCard();
        }

        await wait(this.scene, 2000);
        playSound(this.scene, "revive_start");
        playEffect(this.scene, "effects", "revive_beam", { x: ninja.tile.x, y: ninja.tile.y + 0.001 }, { duration: 1200 });
        ninja.usesReviveCard = true;
    }

    async finishReviveCard() {
        await wait(this.scene, 1200);
        playSound(this.scene, "revive_end");
    }
}

const STEPS = {
    round: "startRound",
    remove: "removeFighter",
    turn_end: "endTurn",
    move: "move",
    wait: "waitForActions",
    attack: "attack",
    stamina: "updateStamina",
    no_cards: "showNoCards",
    hurt: "hurt",
    heal: "heal",
    lose_shield: "popShield",
    heal_other: "healOther",
    revive_other: "helpUp",
    pause: "pause",
    use_rage: "throwRage",
    combo: "showCombo",
    card: "playCard",
    explosion: "explode",
    shield: "addShield",
    rage: "addRage",
    flame: "addFlame",
    lose_flame: "loseFlame",
    revive_card: "useReviveCard",
    revive_card_end: "finishReviveCard",
    idle: "wakeUp",
    scrap_impact: "hitWithScraps",
    scrap_field: "hitField",
    tank_swipe: "swipe",
    tusk_push: "pushNinjas",
    tusk_summon: "summonIcicles",
    icicles: "dropIcicles",
    sensei_charge: "chargeSensei",
    sensei_attack: "attackWithSensei",
    tusk_win: "celebrateTusk",
    stamp: "showStamp",
    game_end: "endGame",
    celebrate: "celebrate",
    payout: "showPayout"
};
