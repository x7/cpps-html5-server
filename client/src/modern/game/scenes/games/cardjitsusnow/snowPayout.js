import { findStamp } from "../../../../../shared/game/scenes/stampbook/stampCounts.js";
import stampsData from "../../../gamedata/interfaces/stamps.json";
import { SNOW_FILMS } from "../../interfaces/ninjaprogress/ninjaProgressData";
import { addButton, playFrames, STAGE_HEIGHT, STAGE_WIDTH, tween, wait } from "./snowHelper.js";

const FIRST_STAMP = 467;
const LAST_STAMP = 487;
const LAST_RANK = 25;
const TUSK_FILM = 9;
const BAR_STEPS = ["round1", "round2", "round3", "unlock", "bonus1", "bonus2", "bonus3", "bonus4"];

export class SnowPayout {
    constructor(scene, holder, { payout, round, damage }) {
        this.scene = scene;
        this.payout = payout;
        this.round = round;
        this.damage = damage;
        this.isTusk = damage != null;
        this.rank = payout.rank;
        this.view = holder.attach("background", "payout", holder.nextLayer);
        this.view.setPosition(STAGE_WIDTH * 0.08, STAGE_HEIGHT * 0.05);
        this.progress = this.view.child("progressSection");
        this.reward = this.view.child("rewardItem");
        this.experience = this.view.child("xpBar");
        this.setUp();
        this.setUpProgress();
        this.showStamps();
        this.play();
    }

    setUp() {
        const { view, payout } = this;
        view.child("enemyFlavour").gotoAndStop(this.isTusk ? 2 : 1);
        view.child("title_field").setText(this.isTusk ? getTuskTitle(this.damage) : getTitle(this.round));
        view.child("iconCoin").gotoAndStop(payout.double ? 2 : 1);
        view.child("coin_counter").gotoAndStop(1);
        view.child("stampCountField").setText(`${payout.stamps.length} / ${LAST_STAMP - FIRST_STAMP + 1}`);
        for(const name of ["reward_1", "reward_2", "reward_3"]) {
            view.child(name).visible = false;
        }

        const isLastRank = payout.rank >= LAST_RANK;
        view.child("rewardsComplete").visible = isLastRank;
        view.child("reward_field").visible = !isLastRank;
        this.reward.visible = !isLastRank;
        this.showReward();
        this.showExperience(Math.max(1, payout.from));

        const content = view.child("memberSection.content");
        content.gotoAndStop(Math.random() < 0.5 ? "moreCards" : "reviveCard");
        content.child("book_mc")?.gotoAndStop("en_US");
        this.addBuyButton(content.child("buyCardsBtn"));
        addButton(this.scene, view.child("btn_done"), () => this.scene.closeGame());
    }

    addBuyButton(button) {
        if(button == null) {
            return;
        }

        button.gotoAndStop(1);
        button.onRollOver = () => button.gotoAndStop(2);
        button.onRollOut = () => button.gotoAndStop(1);
        button.onPress = () => button.gotoAndStop(3);
        button.onRelease = () => this.scene.openCardShop();
    }

    showReward() {
        this.reward.gotoAndStop(this.rank);
        this.reward.child("starburst").visible = false;
    }

    showExperience(frame) {
        this.experience.gotoAndStop(frame);
        this.experience.child("percent").setText(`${frame >= 100 ? 100 : frame - 1}%`);
    }

    // rounds

    setUpProgress() {
        if(this.isTusk) {
            this.setUpTusk();
            return;
        }

        this.progress.gotoAndStop(1);
        this.progress.child("bar").gotoAndStop(1);
        this.progress.child("lock").gotoAndStop(1);
        this.progress.child("smoke").visible = false;
        for(const name of ["icon1", "icon2", "icon3"]) {
            this.progress.child(name).gotoAndStop("disabled");
        }

        for(const name of ["minion1", "minion2", "minion3", "minion4"]) {
            this.progress.child(name).visible = false;
        }
    }

    async play() {
        await (this.isTusk ? this.fillTuskBar() : this.fillRounds());

        const counter = this.view.child("coin_counter");
        counter.gotoAndStop(2);
        counter.child("field").setText(String(this.payout.coins).padStart(5, "0"));
        await this.fillExperience();
    }

    async fillRounds() {
        this.enableIcon(1);
        for(let step = 1; step < Math.min(this.round, BAR_STEPS.length); step++) {
            await playFrames(this.scene, this.progress.child("bar"), BAR_STEPS[step - 1], BAR_STEPS[step]);
            this.reachStep(step + 1);
        }
    }

    // tusk battle

    setUpTusk() {
        this.progress.gotoAndStop(2);
        this.battle = this.progress.child("tusk_battle");
        this.battle.gotoAndStop(2);
        this.showCloak(false);
        this.showTuskHealth(1);
    }

    showCloak(isVisible) {
        this.battle.child("starburst").visible = isVisible;
        this.battle.child("playButton").visible = isVisible;
    }

    showTuskHealth(frame) {
        const bar = this.progress.child("tuskbar");
        bar.gotoAndStop(frame);
        bar.child("percent").setText(`${101 - frame}%`);
    }

    async fillTuskBar() {
        await this.runFrames(1, this.damage + 1, (frame) => this.showTuskHealth(frame));
        if(this.damage < 100) {
            return;
        }

        this.showCloak(true);
        addButton(this.scene, this.battle.child("playButton"), () => this.scene.watchFilm(TUSK_FILM));
    }

    reachStep(step) {
        if(step <= 3) {
            this.enableIcon(step);
            return;
        }

        if(step === 4) {
            this.unlockBonus();
            return;
        }

        this.progress.child(`minion${step - 4}`).visible = true;
    }

    enableIcon(number) {
        playFrames(this.scene, this.progress.child(`icon${number}`), "disabled", "enabled", { fps: 15 });
    }

    async unlockBonus() {
        if(this.round <= 4) {
            return;
        }

        const smoke = this.progress.child("smoke");
        this.progress.child("lock").gotoAndStop(2);
        smoke.visible = true;
        await playFrames(this.scene, smoke, 1, smoke.totalFrames, { fps: 15 });
        smoke.visible = false;
    }

    // experience and rewards

    async fillExperience() {
        let left = this.payout.to;
        let frame = Math.max(1, this.payout.from);
        while(left >= 100 && this.rank < LAST_RANK) {
            await this.runExperience(frame, 100);
            this.reward.child("starburst").visible = true;
            await wait(this.scene, 1500);
            this.rank++;
            this.showReward();
            left -= 100;
            frame = 1;
        }

        await this.runExperience(frame, this.rank >= LAST_RANK ? 100 : Math.min(100, left + 1));
        await wait(this.scene, 1000);
        this.showEarnedRewards();
    }

    async runExperience(from, to) {
        await this.runFrames(from, to, (frame) => this.showExperience(frame));
    }

    async runFrames(from, to, show) {
        const counter = { frame: from };
        await tween(this.scene, counter, Math.max(0, to - from) * 1000 / 24, { frame: to, onUpdate: () => show(Math.round(counter.frame)) });
        show(to);
    }

    showEarnedRewards() {
        const count = Math.min(3, this.rank - this.payout.rank);
        if(count === 0) {
            return;
        }

        const rewards = this.view.child(`reward_${count}`);
        this.reward.visible = false;
        this.experience.visible = false;
        this.view.child("reward_field").visible = false;
        rewards.visible = true;
        this.addWatchButton(rewards.child("rewardThumbs.playButton"));
        for(let i = 0; i < count; i++) {
            const name = count === 1 ? "rewardItem" : `rewardItem${i + 1}`;
            rewards.child(`rewardThumbs.${name}`).gotoAndStop(this.payout.rank + i);
        }

        playFrames(this.scene, rewards, 1, rewards.totalFrames, { fps: 15 });
    }

    addWatchButton(button) {
        const film = SNOW_FILMS.findLastIndex(({ rank }) => rank >= this.payout.rank && rank < this.rank) + 1;
        button.visible = film > 0;
        addButton(this.scene, button, () => this.scene.watchFilm(film));
    }

    // stamps

    showStamps() {
        const list = this.view.child("stampsView.stampListAllInstance");
        this.view.child("stampsView.tooltip").visible = false;
        for(let id = FIRST_STAMP; id <= LAST_STAMP; id++) {
            const isOwned = this.payout.stamps.includes(id);
            const active = list.child(`activeStampListInstance.active${id}`);
            const inactive = list.child(`deactiveStampListInstance.deactive${id}`);
            active.visible = isOwned;
            inactive.visible = !isOwned;
            list.child(`starburst${id}`).visible = this.payout.newStamps.includes(id);
            this.addTooltip(isOwned ? active : inactive, id);
        }

        this.addScrolling(list);
    }

    addTooltip(clip, id) {
        const tooltip = this.view.child("stampsView.tooltip");
        const { name, description } = findStamp(stampsData.categories, id);
        clip.vars.useHandCursor = false;
        clip.onRollOver = () => {
            tooltip.child("titleText").setText(name);
            tooltip.child("descriptionText").setText(description);
            tooltip.visible = true;
            this.moveTooltip();
        };
        clip.onRollOut = () => {
            tooltip.visible = false;
        };
    }

    moveTooltip() {
        const view = this.view.child("stampsView");
        const { x, y } = view.mouse;
        view.child("tooltip").setPosition(x, y);
    }

    addScrolling(list) {
        const bar = this.view.child("scrollBar");
        const handle = bar.child("scrollHandle");
        this.list = list;
        this.handle = handle;
        this.hiddenWidth = Math.max(0, list.width - this.view.child("stampsView.mcMask").width);
        this.trackWidth = bar.child("track").width - handle.width;
        this.scrolled = 0;
        this.isDragging = false;
        handle.onPress = () => {
            this.isDragging = true;
            this.grabbedAt = bar.mouse.x - handle.x;
        };
        bar.child("leftBtn").onPress = () => this.scrollTo(this.scrolled - 0.2);
        bar.child("rightBtn").onPress = () => this.scrollTo(this.scrolled + 0.2);
    }

    scrollTo(position) {
        this.scrolled = Math.max(0, Math.min(1, position));
        this.handle.x = this.trackWidth * this.scrolled;
        this.listTween?.stop();
        this.listTween = this.scene.tweens.add({ targets: this.list, x: -this.hiddenWidth * this.scrolled, duration: 500, ease: "Expo.Out" });
    }

    moveMouse() {
        if(this.view.child("stampsView.tooltip").visible) {
            this.moveTooltip();
        }

        if(this.isDragging) {
            this.scrollTo((this.handle.parent.mouse.x - this.grabbedAt) / this.trackWidth);
        }
    }

    releaseMouse() {
        this.isDragging = false;
    }
}

function getTuskTitle(damage) {
    if(damage === 100) {
        return "Ultimate Victory!";
    }

    return damage >= 90 ? "Very Impressive!" : "Defeated!";
}

function getTitle(round) {
    if(round < 4) {
        return "Defeated!";
    }

    if(round === 4) {
        return "You Win!";
    }

    return round < 9 ? "Exceptional Skills!" : "Victory!";
}
