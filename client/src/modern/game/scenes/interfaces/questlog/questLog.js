import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_QUEST_LOG } from "../../sceneNames";
import { createQuestDetails } from "./questDetails.js";
import { closePanel, createQuestList, openPanel, showQuestList, togglePanel } from "./questLogHelper.js";
import { createQuestMap } from "./questMap.js";
import introData from "../../../gamedata/interfaces/introQuests.json";

const QUEST_LOG_SOUNDS = ["questlog_reward", "questlog_select"];

export class InterfaceQuestLogScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_QUEST_LOG);
	}

	init(data) {
		super.init(data);
		this.guideScene = data.guide ?? null;
		this.startsOpen = data.isOpen ?? false;
		this.isOpen = false;
		this.isLocked = false;
		this.selectedQuest = 0;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "questlog",
			paths: ["assets/interfaces/questlog/questlog.json"]
		});

		for(const font of ["cpBurbankSmall", "cpBurbankSmallBold"]) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "hint",
			paths: ["assets/interfaces/hint/hint.png"]
		});

		for(const sound of QUEST_LOG_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: sound,
				paths: [`assets/interfaces/questlog/sound/${sound}.mp3`]
			});
		}
	}

	createContent() {
		createQuestMap(this);

		// questPanel
		const questPanel = this.add.container(1410, 0);

		// questPanelBackground
		const questPanelBackground = this.add.image(310.5, 500, "questlog", "questlog/panel");
		questPanelBackground.setInteractive({ pixelPerfect: true });

		// questTab
		const questTab = this.add.image(56, 283.5, "questlog", "questlog/tab");
		questTab.setInteractive({ useHandCursor: true });
		addButtonStates(questTab, "questlog/tab");

		// questClose
		const questClose = this.add.image(563, 35, "questlog", "questlog/close");
		questClose.setInteractive({ useHandCursor: true });

		// questBack
		const questBack = this.add.image(329, 908, "questlog", "questlog/back");
		questBack.setInteractive({ useHandCursor: true });
		addButtonStates(questBack, "questlog/back");

		// questBackLabel
		const questBackLabel = this.add.text(329, 908, introData.log.back, { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#1f4673" });
		questBackLabel.setOrigin(0.5, 0.5);

		questPanel.add([questPanelBackground, questTab, questClose, questBack, questBackLabel]);
		this.questPanel = questPanel;
		this.questBack = [questBack, questBackLabel];

		createQuestList(this);
		createQuestDetails(this);
		showQuestList(this);

		questTab.on("pointerup", () => togglePanel(this));
		questClose.on("pointerup", () => closePanel(this));
		questBack.on("pointerup", () => showQuestList(this));

		if(this.startsOpen) {
			openPanel(this);
		}
	}

	closePanel() {
		closePanel(this);
	}
}
