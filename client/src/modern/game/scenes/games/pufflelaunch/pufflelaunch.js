import Phaser from "phaser";
import { MovieGameScene } from "../../../../../shared/game/scenes/games/movie/movieGameScene.js";
import { getColorTint } from "../../../penguin/penguinClothing.js";
import { SCENE_GAME_PUFFLE_LAUNCH } from "../../sceneNames.js";
import { endMinigame, loadProgress, saveProgress, showRoom, startMinigame } from "../gameHelper.js";
import { startGame } from "./pufflelaunchGame.js";
import { takeBrowserSave } from "./pufflelaunchProgress.js";
import { A, ARROW_KEYS, SPACE } from "../../../../../shared/game/scenes/games/keys.js";

const ASSET_KEY = "pufflelaunch_";
const KEYS = [SPACE, A, ...ARROW_KEYS];

export class PuffleLaunchScene extends MovieGameScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_LAUNCH);
        this.setMovie({
            assetKey: ASSET_KEY,
            assetPath: "/modern/assets/games/pufflelaunch",
            atlasPrefix: "pufflelaunch-",
            keys: KEYS,
            firstGroups: ["menus"],
            options: { masks: "textures", tints: "combined", fontKey: ASSET_KEY, exactLabels: true, replaysSameFrame: true, runsSkippedFrames: true }
        });
    }

    init(data) {
        super.init(data);
        this.cannonId = data.cannonId ?? 0;
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }

    getBodyColor() {
        return getColorTint(this.getClient().getColor());
    }

    hideWorld() {
        startMinigame(this);
    }

    showWorld() {
        showRoom(this);
    }

    sendGameOver(score) {
        endMinigame(this, score);
    }

    startGame(movieHolder) {
        startGame(this, movieHolder);
    }

    saveProgress(progress) {
        saveProgress(this, progress);
    }

    async loadSave() {
        const progress = await loadProgress(this);
        const browserSave = takeBrowserSave();
        if(progress.level1 != null || browserSave == null) {
            return progress;
        }

        this.saveProgress(browserSave);

        return browserSave;
    }

    async createContent() {
        const { getMyPuffles, getPuffleBaseColour } = await import("../../../puffles/puffleHelper.js");
        this.puffles = getMyPuffles().map((puffle) => ({ id: puffle.id, name: puffle.name, colour: getPuffleBaseColour(puffle) }));
        this.savedGame = await this.loadSave();

        super.createContent();

        // stageBackground
        const stageBackground = this.add.rectangle(0, 0, this.ui.width, this.ui.height, Phaser.Display.Color.HexStringToColor(this.ui.background).color);
        stageBackground.setOrigin(0, 0);
        this.children.sendToBack(stageBackground);
    }
}
