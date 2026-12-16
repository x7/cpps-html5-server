import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_TOUR_GUIDE } from "../../sceneNames";
import { answerQuestion, clickActionButton, openApplication, showScreen } from "./tourguideHelper";

const TOUR_GUIDE_FONTS = [
	"cpBurbankSmall",
	"cpBurbankSmallBold",
	"cpCCComicrazyBoldItal"
];

const ANSWER_COUNT = 4;

export class TourGuideScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TOUR_GUIDE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "tourguide",
			paths: ["assets/closeups/tourguide/tourguide.json"]
		});

		for(const font of TOUR_GUIDE_FONTS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		const textStyle = { fontFamily: "cpBurbankSmall", fontSize: "27px", color: "#000000", align: "center", lineSpacing: 6 };
		const buttonStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: "#ffffff", align: "center" };

		// tourGuideBlocker
		const tourGuideBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		tourGuideBlocker.setOrigin(0, 0);

		// posterGroup
		const posterGroup = this.add.container(0, 0);

		// tourGuidePoster
		const tourGuidePoster = this.add.image(760, 480, "tourguide", "tourguide/poster");

		// tourGuidePosterClose
		const tourGuidePosterClose = this.add.image(1077.5, 93, "tourguide", "tourguide/poster_close");

		// tourGuidePosterDetails
		const tourGuidePosterDetails = this.add.zone(760, 800, 660, 120);
		posterGroup.add([tourGuidePoster, tourGuidePosterClose, tourGuidePosterDetails]);

		// cardGroup
		const cardGroup = this.add.container(0, 0);

		// tourGuideBg
		const tourGuideBg = this.add.image(760, 480, "tourguide", "tourguide/bg");

		// tourGuideClose
		const tourGuideClose = this.add.image(1052, 206, "tourguide", "tourguide/close");

		// tourGuideTitle
		const tourGuideTitle = this.add.text(760, 224, "", {
			fontFamily: "cpCCComicrazyBoldItal",
			fontSize: "42px",
			color: "#ffffff",
			stroke: "#003366",
			strokeThickness: 8,
			align: "center",
			padding: { left: 20, right: 20, top: 10, bottom: 10 }
		});
		tourGuideTitle.setOrigin(0.5, 0.5);
		cardGroup.add([tourGuideBg, tourGuideClose, tourGuideTitle]);

		// messageGroup
		const messageGroup = this.add.container(0, 0);

		// tourGuideBody
		const tourGuideBody = this.add.text(760, 415, "", textStyle);
		tourGuideBody.setOrigin(0.5, 0.5);

		// tourGuideAction
		const tourGuideAction = this.add.image(760, 646, "tourguide", "tourguide/btn");

		// tourGuideActionLabel
		const tourGuideActionLabel = this.add.text(760, 644, "", buttonStyle);
		tourGuideActionLabel.setOrigin(0.5, 0.5);
		messageGroup.add([tourGuideBody, tourGuideAction, tourGuideActionLabel]);

		// quizGroup
		const quizGroup = this.add.container(0, 0);

		// tourGuideQuestion
		const tourGuideQuestion = this.add.text(760, 294, "", { ...textStyle, fontSize: "26px", lineSpacing: 4 });
		tourGuideQuestion.setOrigin(0.5, 0.5);
		quizGroup.add(tourGuideQuestion);

		// tourGuideAnswers
		const tourGuideAnswers = [];
		const tourGuideAnswerLabels = [];
		for(let position = 0; position < ANSWER_COUNT; position++) {
			const y = 386 + position * 102;
			const answer = this.add.image(760, y, "tourguide", "tourguide/btn");
			const label = this.add.text(760, y - 2, "", { ...buttonStyle, fontSize: "26px" });
			label.setOrigin(0.5, 0.5);
			quizGroup.add([answer, label]);
			tourGuideAnswers.push(answer);
			tourGuideAnswerLabels.push(label);
		}

		// tourGuideProgress
		const tourGuideProgress = this.add.text(760, 766, "", { ...buttonStyle, fontSize: "20px", color: "#003366" });
		tourGuideProgress.setOrigin(0.5, 0.5);
		quizGroup.add(tourGuideProgress);

		// Setting all interactives sprites starts here
		tourGuideBlocker.setInteractive();
		tourGuidePosterClose.setInteractive({ useHandCursor: true });
		tourGuidePosterDetails.setInteractive({ useHandCursor: true });
		tourGuideClose.setInteractive({ useHandCursor: true });
		tourGuideAction.setInteractive({ useHandCursor: true });

		for(const answer of tourGuideAnswers) {
			answer.setInteractive({ useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(tourGuidePosterClose, "tourguide/poster_close");
		addButtonStates(tourGuideClose, "tourguide/close");
		addButtonStates(tourGuideAction, "tourguide/btn");

		tourGuidePosterClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TOUR_GUIDE);
		});

		tourGuidePosterDetails.on("pointerup", () => {
			openApplication(this);
		});

		tourGuideClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TOUR_GUIDE);
		});

		tourGuideAction.on("pointerup", () => {
			clickActionButton(this);
		});

		for(let i = 0; i < tourGuideAnswers.length; i++) {
			addButtonStates(tourGuideAnswers[i], "tourguide/btn");
			tourGuideAnswers[i].on("pointerup", () => {
				answerQuestion(this, i);
			});
		}
		// All interactive events end here

		this.posterGroup = posterGroup;
		this.cardGroup = cardGroup;
		this.messageGroup = messageGroup;
		this.quizGroup = quizGroup;
		this.titleText = tourGuideTitle;
		this.bodyText = tourGuideBody;
		this.actionLabel = tourGuideActionLabel;
		this.questionText = tourGuideQuestion;
		this.answerLabels = tourGuideAnswerLabels;
		this.progressText = tourGuideProgress;

		showScreen(this, "poster");
		this.sceneManager.sendToTop(SCENE_CLOSEUP_TOUR_GUIDE);
	}
}
