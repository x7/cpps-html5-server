import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { queueMovie } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { RoomMovie, createMovieLayer, setRoomMovie } from "../../../../../shared/game/scenes/world/rooms/roomMovie.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import eventEmitter from "../../../../util/eventEmitter";
import { NUGGETS_NEEDED, getNuggets, openGoldQuest, refreshNuggetHud } from "../../../quests/goldPuffleQuest.js";
import { SCENE_INTERFACE_NUGGET_HUD } from "../../sceneNames";
import { isInIgloo } from "../igloo/iglooLikes";

const APPEAR_SOUND = "nuggethud_sound_14";
const APPEAR_END_FRAME = 99;
const IGLOO_SHIFT = 200;

export class InterfaceNuggetHudScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_NUGGET_HUD);
	}

	init(data) {
		super.init(data);
		this.animated = data.animated ?? false;
		this.isFirstTime = data.isFirstTime ?? false;
		this.nuggetHud = null;
		setRoomMovie(this, { assetKey: "nuggethud", assetPath: "assets/interfaces/nuggethud", groups: ["hud"] });
	}

	preloadContent() {
		queueMovie(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: APPEAR_SOUND,
			paths: [`assets/interfaces/nuggethud/${APPEAR_SOUND}.mp3`]
		});
	}

	createContent() {
		this.nuggetHud = new NuggetHud(this);

		// nuggetHudButton
		const nuggetHudButton = this.add.zone(1440, 136, 116, 124);
		nuggetHudButton.setInteractive({ useHandCursor: true });
		nuggetHudButton.on("pointerover", () => this.nuggetHud.setHover(true));
		nuggetHudButton.on("pointerout", () => this.nuggetHud.setHover(false));
		nuggetHudButton.on("pointerup", () => openGoldQuest());

		const showCount = () => this.nuggetHud.showCount();
		eventEmitter.on("gold-nuggets", showCount);
		eventEmitter.on("my-walking-puffle", refreshNuggetHud);
		this.events.once("shutdown", () => {
			eventEmitter.off("gold-nuggets", showCount);
			eventEmitter.off("my-walking-puffle", refreshNuggetHud);
		});

		this.sceneManager.sendToTop(SCENE_INTERFACE_NUGGET_HUD);
	}

	update(time, delta) {
		this.cameras.main.scrollX = isInIgloo() ? IGLOO_SHIFT : 0;
		this.nuggetHud?.update(delta);
	}
}

class NuggetHud extends RoomMovie {
    constructor(scene) {
        super(scene);
        this.isAppearing = scene.animated;
        this.open();
    }

    createLayers() {
        this.icon = this.root.child("goldNuggetsIcon");
        this.icon.gotoAndStop("appear");
        this.updateCount();
        if(this.isAppearing) {
            this.icon.gotoAndPlay("appearAnim");
        }

        return [createMovieLayer(this.scene, this.icon, 0)];
    }

    setHover(isOver) {
        if(!this.isAppearing) {
            this.run(() => this.icon.gotoAndStop(isOver ? "over" : "appear"));
        }
    }

    showCount() {
        this.run(() => this.updateCount());
    }

    updateCount() {
        this.icon.child("numGoldNuggetsCollected.valueText")?.setText(`${getNuggets()}/${NUGGETS_NEEDED}`);
    }

    tick() {
        this.updateCount();
        if(!this.isAppearing) {
            return;
        }

        if(this.icon.frame < APPEAR_END_FRAME) {
            return;
        }

        this.isAppearing = false;
        this.icon.gotoAndStop("appear");
        if(this.scene.isFirstTime) {
            openGoldQuest({ isFirstTime: true });
        }
    }
}
