import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { NUGGETS_NEEDED, getNuggets, hasAllNuggets } from "../../../quests/goldPuffleQuest.js";
import { SCENE_INTERFACE_GOLD_QUEST, SCENE_ROOM_CAVE_MINE } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { scaleFromCenter, setMovieButton } from "./questMovie.js";

const HUD_X = 710;
const HUD_Y = 100;

export class GoldQuestScene extends MovieScene {
	constructor() {
		super(SCENE_INTERFACE_GOLD_QUEST);
	}

	init(data) {
		super.init(data);
		this.isFirstTime = data.isFirstTime ?? false;
		this.showsCompletion = data.showsCompletion ?? false;
		this.isShrinking = false;
		this.setMovie({ assetKey: "goldquest", assetPath: "assets/interfaces/goldquest", fontPath: "assets/fonts" });
	}

	createContent() {
		// goldquestBlocker
		const goldquestBlocker = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.6);
		goldquestBlocker.setOrigin(0, 0);
		goldquestBlocker.setInteractive();

		super.createContent();
	}

	startGame(movieHolder) {
		super.startGame(movieHolder);

		this.view = this.movie.root.child("questView");
		this.progress = this.view.child("progress");
		this.firstTime = this.view.child("firstTime");
		this.progress.visible = !this.isFirstTime;
		this.firstTime.visible = this.isFirstTime;
		this.view.child("closeButton").onRelease = () => this.shrink(() => {});

		this.firstTime.child("firstTimeInstructionsText").setText("Walk your puffle anywhere to dig up gold nuggets.");
		setMovieButton(this.firstTime.child("okButton"), () => {
			this.firstTime.visible = false;
			this.progress.visible = true;
		}, { name: "firstTimeInstructionsText", text: "OK" });

		this.progress.child("goldNuggetsCollectedProgressText").setText(`${getNuggets()}/${NUGGETS_NEEDED}`);
		this.showState();
		this.showMap();
	}

	showState() {
		const instructions = this.progress.child("instructionsText");
		const state = this.progress.child("state");
		if(!hasAllNuggets()) {
			state.gotoAndStop("lock");
			instructions.setText(`Dig up ${NUGGETS_NEEDED} gold nuggets!`);
			state.child("noteText").setText("You can dig for gold nuggets until you log off. Any gold nuggets you collect will be saved.");
			return;
		}

		state.gotoAndStop("unlock");
		instructions.setText("Take the gold nuggets to the Gold Mine to activate the jackhammer.");
		setMovieButton(state.child("goThereButton"), () => {
			this.shrink(() => onJoinRoomTrigger(SCENE_ROOM_CAVE_MINE, 760, 580));
		}, { name: "buttonText", text: "Go There!" });
	}

	showMap() {
		const map = this.progress.child("goldPuffleNuggetProgress");
		if(this.showsCompletion) {
			map.gotoAndPlay("completed");
			return;
		}

		if(hasAllNuggets()) {
			map.gotoAndPlay("questmap");
			return;
		}

		map.gotoAndStop(`count${getNuggets()}`);
	}

	shrink(onDone) {
		if(this.isShrinking) {
			return;
		}

		this.isShrinking = true;
		const shape = { scale: 1, x: 380, y: 240 };
		const place = () => scaleFromCenter(this.view, shape.scale, shape.x, shape.y);

		this.tweens.chain({
			targets: shape,
			tweens: [
				{ scale: 0.2, duration: 100, ease: "Quad.easeInOut", onUpdate: place },
				{ scale: 0.01, x: HUD_X, y: HUD_Y, duration: 200, ease: "Quad.easeInOut", onUpdate: place }
			],
			onComplete: () => {
				this.sceneManager.stop(SCENE_INTERFACE_GOLD_QUEST);
				onDone();
			}
		});
	}

	pressKey() {}
}
