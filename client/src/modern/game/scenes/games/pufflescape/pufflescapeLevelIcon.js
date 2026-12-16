import { loadLevel } from "./pufflescapeLevelLoader.js";
import { newPart, placePart } from "./pufflescapeParts.js";

const TOTAL_LEVELS = 23;
const LEVELS_PER_TAB = 8;

export class LevelIcon {
    constructor(game, levelInfo) {
        const { levelIcons, normalLevelIcons } = game.ui;
        this.game = game;
        this.clip = newPart(game, "ui.LevelIcon");
        this.name = levelInfo.Name;
        this.isChallenge = this.name.includes("Challenge");
        this.id = this.isChallenge ? levelIcons[this.name.replace("Challenge", "")].id : normalLevelIcons.length;
        this.isFinal = this.id + 1 === TOTAL_LEVELS;
        this.score = { normalCollectables: 0, totalNormalCollectables: Number(levelInfo.NumberOfNormalPuffleOs ?? 0), hardCollectable: false };
        this.collectableIcons = [];
        this.clip.stop();
        this.clip.mouseChildren = false;
        this.clip.getPart("challengeIcon").visible = false;
        this.addMouseEvents();
        levelIcons[this.name] = this;
        if(!this.isChallenge) {
            normalLevelIcons.push(this);
        }
    }

    get region() {
        if(this.id >= TOTAL_LEVELS - 1) {
            return "final";
        }

        return `tab${Math.floor(this.id / LEVELS_PER_TAB)}${this.isChallenge ? "Bottom" : "Top"}`;
    }

    get nextIcon() {
        return this.isChallenge ? null : this.game.ui.normalLevelIcons[this.id + 1];
    }

    addMouseEvents() {
        const labels = { mouseOver: "_over", mouseOut: "_up", mouseDown: "_down", mouseUp: "_up" };
        for(const [type, label] of Object.entries(labels)) {
            this.clip.on(type, () => {
                this.clip.gotoAndStop(label);
                this.showBorder();
            });
        }

        this.clip.on("mouseOver", () => this.setHandCursor(true));
        this.clip.on("mouseOut", () => this.setHandCursor(false));
        this.clip.on("mouseUp", () => this.setHandCursor(false));
        this.clip.on("click", () => loadLevel(this.game, this.name));
    }

    setHandCursor(shown) {
        this.game.handCursor = shown;
    }

    showBorder() {
        const border = this.clip.getPart("border");
        border.gotoAndStop(this.region);
        this.setNumber(border);
    }

    setNumber(parent) {
        const label = parent.getPart("levelNumber");
        if(label != null) {
            label.text = this.id + 1;
        }
    }

    setup() {
        const { clip, isChallenge, isFinal, region } = this;
        this.addCollectableIcons();
        clip.getPart("lockIcon").gotoAndStop(region);
        this.showBorder();
        this.setLocked(isChallenge || (this.id > 0 && this.id >= this.game.ui.levelSelect.unlockedLevels));
        if(!isFinal) {
            clip.getPart("challengeIcon").gotoAndStop(region);
        }

        clip.getPart("startIcon").gotoAndStop(isChallenge ? "challenge" : "normal");
        if(isChallenge) {
            const label = clip.getPart("levelNumber");
            label.setTextColor(0xdb1f00);
            label.setGlow({ color: 0xffffff, blur: 1.5, strength: 10 });
        }
    }

    addCollectableIcons() {
        for(let i = 0; i < this.score.totalNormalCollectables; i++) {
            const icon = newPart(this.game, "art.StaticO");
            const x = this.isFinal ? 190 - 15 * (i % 11) : 26 - 15 * i;
            placePart(icon, x, this.isFinal && i >= 11 ? 25.5 : 0);
            icon.gotoAndStop(this.region);
            this.clip.attachClip(icon);
            this.collectableIcons.push(icon);
        }
    }

    updateScore(score) {
        const { levelIcons } = this.game.ui;
        const challengeIcon = this.clip.getPart("challengeIcon");
        this.score.totalNormalCollectables = score.totalNormalCollectables;
        this.score.normalCollectables = Math.max(this.score.normalCollectables, score.normalCollectables);
        this.score.hardCollectable ||= score.hardCollectable;
        if(!this.isFinal) {
            challengeIcon.visible = true;
        }

        if(this.score.hardCollectable) {
            challengeIcon.gotoAndStop("on");
            levelIcons[this.name + "Challenge"]?.setLocked(false);
        }

        for(const icon of this.collectableIcons.slice(0, this.score.normalCollectables)) {
            icon.gotoAndStop("on");
        }

        this.nextIcon?.setLocked(false);
    }

    setLocked(locked) {
        const { clip } = this;
        clip.mouseEnabled = !locked;
        clip.getPart("lockIcon").visible = locked;
        for(const name of ["border", "levelNumber", "startIcon"]) {
            clip.getPart(name).visible = !locked;
        }

        clip.getPart("challengeIcon").visible = !locked && !this.isFinal;
        for(const icon of this.collectableIcons) {
            icon.visible = !locked;
        }

        this.setNumber(clip.getPart(locked ? "lockIcon" : "border"));
    }
}
