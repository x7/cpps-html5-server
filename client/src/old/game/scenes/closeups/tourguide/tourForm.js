import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';
import { answerQuestion, clickActionButton, getStartScreen, showScreen } from './tourFormHelper.js';
import { SCENE_FORM_TOUR_GUIDE } from '../../sceneNames.js';

const QUIZ_X = 758.6;
const QUIZ_Y = 440.9;
const ANSWER_X = 760;

export class TourGuideFormScene extends BaseScene {
	constructor() {
		super(SCENE_FORM_TOUR_GUIDE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "tourform",
			paths: ["assets/closeups/tourguide/tourform.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.JSON,
			name: "tourformData",
			paths: ["assets/closeups/tourguide/tourformData.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpArialNarrow",
			paths: ["assets/fonts/cpArialNarrow.ttf"]
		});
	}

	createContent() {
		// tourFormBlocker
		const tourFormBlocker = this.add.zone(0, 0, 1520, 960);
		tourFormBlocker.setOrigin(0, 0);

		// tourFormBackground
		this.add.image(0, 0, "tourform", "background");

		// tourFormAction
		const tourFormAction = this.add.image(760, 635.1, "tourform", "button");

		// tourFormText
		const tourFormText = this.add.image(0, 0, "tourform", "text/start");

		// tourFormMessage
		const tourFormMessage = this.add.text(760, 436.5, "", { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000", align: "center" });
		tourFormMessage.setOrigin(0.5, 0);

		// quizGroup
		const quizGroup = this.add.container(0, 0);

		// tourFormAnswers
		const tourFormAnswers = [];
		for(let idx = 0; idx < 4; idx++) {
			const answer = this.add.image(ANSWER_X, 0, "tourform", "button");
			quizGroup.add(answer);
			tourFormAnswers.push(answer);
		}

		// tourFormQuestion
		const tourFormQuestion = this.add.image(QUIZ_X, QUIZ_Y, "tourform", "quiz/1");
		quizGroup.add(tourFormQuestion);

		// tourFormClose
		const tourFormClose = this.add.image(1056.1, 206.1, "tourform", "close");

		// Setting global instances starts here
		this.quizData = this.cache.json.get("tourformData").quiz;
		this.textImage = tourFormText;
		this.messageText = tourFormMessage;
		this.actionButton = tourFormAction;
		this.quizGroup = quizGroup;
		this.questionImage = tourFormQuestion;
		this.answerButtons = tourFormAnswers;
		this.quizTop = QUIZ_Y;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		tourFormBlocker.setInteractive();
		tourFormAction.setInteractive({ pixelPerfect: true, useHandCursor: true });
		tourFormClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		for(const answer of tourFormAnswers) {
			answer.setInteractive({ pixelPerfect: true, useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(tourFormAction, "button");
		addButtonStates(tourFormClose, "close");

		tourFormAction.on("pointerup", () => {
			clickActionButton(this);
		});

		tourFormClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_FORM_TOUR_GUIDE);
		});

		tourFormAnswers.forEach((answer, idx) => {
			addButtonStates(answer, "button");
			answer.on("pointerup", () => {
				answerQuestion(this, idx);
			});
		});
		// All interactive events end here

		showScreen(this, getStartScreen());
		sendGetInventoryPacket();
		this.sceneManager.sendToTop(SCENE_FORM_TOUR_GUIDE);
	}

	refreshStart() {
		if(this.screen !== "start") {
			return;
		}

		showScreen(this, getStartScreen());
	}
}
