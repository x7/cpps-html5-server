import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { addNotePiece, switchTask } from "./rainbowpufflequestHelper";

export class RainbowPuffleQuestScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rainbowpufflequest",
			paths: ["assets/closeups/rainbowpufflequest/rainbowpufflequest.json"]
		});
	}

	createContent() {
		// rainbowpufflequestBackground
		const rainbowpufflequestBackground = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/background");
		rainbowpufflequestBackground.setOrigin(0, 0);

		// rainbowpufflequestNotes
		const rainbowpufflequestNotes = this.add.container(0, 0);

		// rainbowpufflequestTask4Note
		const rainbowpufflequestTask4Note = this.add.container(0, 0);
		const rainbowpufflequestTask4 = addNotePiece(this, rainbowpufflequestTask4Note, "task4NotReady");
		const rainbowpufflequestTask4Check = addNotePiece(this, rainbowpufflequestTask4Note, "task4CheckNotComplete");
		const rainbowpufflequestTask4Coins = addNotePiece(this, rainbowpufflequestTask4Note, "task4CoinsUnavailable");
		const rainbowpufflequestTask4Item = addNotePiece(this, rainbowpufflequestTask4Note, "task4ItemUnavailable");
		rainbowpufflequestNotes.add(rainbowpufflequestTask4Note);

		// rainbowpufflequestTask3Note
		const rainbowpufflequestTask3Note = this.add.container(0, 0);
		const rainbowpufflequestTask3 = addNotePiece(this, rainbowpufflequestTask3Note, "task3NotReady");
		const rainbowpufflequestTask3Check = addNotePiece(this, rainbowpufflequestTask3Note, "task3CheckNotComplete");
		const rainbowpufflequestTask3Coins = addNotePiece(this, rainbowpufflequestTask3Note, "task3CoinsUnavailable");
		const rainbowpufflequestTask3Item = addNotePiece(this, rainbowpufflequestTask3Note, "task3ItemUnavailable");
		rainbowpufflequestNotes.add(rainbowpufflequestTask3Note);

		// rainbowpufflequestTask2Note
		const rainbowpufflequestTask2Note = this.add.container(0, 0);
		const rainbowpufflequestTask2 = addNotePiece(this, rainbowpufflequestTask2Note, "task2NotReady");
		const rainbowpufflequestTask2Check = addNotePiece(this, rainbowpufflequestTask2Note, "task2CheckNotComplete");
		const rainbowpufflequestTask2Coins = addNotePiece(this, rainbowpufflequestTask2Note, "task2CoinsUnavailable");
		const rainbowpufflequestTask2Item = addNotePiece(this, rainbowpufflequestTask2Note, "task2ItemUnavailable");
		rainbowpufflequestNotes.add(rainbowpufflequestTask2Note);

		// rainbowpufflequestTask1Note
		const rainbowpufflequestTask1Note = this.add.container(0, 0);
		const rainbowpufflequestTask1 = addNotePiece(this, rainbowpufflequestTask1Note, "task1Ready");
		const rainbowpufflequestTask1Check = addNotePiece(this, rainbowpufflequestTask1Note, "task1CheckNotComplete");
		const rainbowpufflequestTask1Coins = addNotePiece(this, rainbowpufflequestTask1Note, "task1CoinsUnavailable");
		const rainbowpufflequestTask1Item = addNotePiece(this, rainbowpufflequestTask1Note, "task1ItemUnavailable");
		const rainbowpufflequestTask1GoThere = addNotePiece(this, rainbowpufflequestTask1Note, "task1GoThere");
		rainbowpufflequestNotes.add(rainbowpufflequestTask1Note);

		this.taskNotesGroup = rainbowpufflequestNotes;
		this.taskNotes = [rainbowpufflequestTask1Note, rainbowpufflequestTask2Note, rainbowpufflequestTask3Note, rainbowpufflequestTask4Note];
		this.taskGoThere = rainbowpufflequestTask1GoThere;

		// rainbowpufflequestBonusBanner
		const rainbowpufflequestBonusBanner = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/bonusBanner");
		rainbowpufflequestBonusBanner.setOrigin(0, 0);

		// rainbowpufflequestBonusPanel
		const rainbowpufflequestBonusPanel = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/bonusPanelItemUnavailable");
		rainbowpufflequestBonusPanel.setOrigin(0, 0);

		// rainbowpufflequestBonusBannerText
		const rainbowpufflequestBonusBannerText = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/bonusBannerText");
		rainbowpufflequestBonusBannerText.setOrigin(0, 0);

		// rainbowpufflequestRainbowPanel
		const rainbowpufflequestRainbowPanel = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/rainbowPanelUnavailable");
		rainbowpufflequestRainbowPanel.setOrigin(0, 0);

		// rainbowpufflequestBonusLight
		const rainbowpufflequestBonusLight = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/bonusLight1");
		rainbowpufflequestBonusLight.setOrigin(0, 0);

		// rainbowpufflequestRainbowLight
		const rainbowpufflequestRainbowLight = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/rainbowLight1");
		rainbowpufflequestRainbowLight.setOrigin(0, 0);

		// rainbowpufflequestCloseButton
		const rainbowpufflequestCloseButton = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/close");
		rainbowpufflequestCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		rainbowpufflequestBackground.setInteractive();
		rainbowpufflequestTask1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask1GoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		rainbowpufflequestTask1.on("pointerup", () => {
			switchTask(this, 1);
		});

		rainbowpufflequestTask2.on("pointerup", () => {
			switchTask(this, 2);
		});

		rainbowpufflequestTask3.on("pointerup", () => {
			switchTask(this, 3);
		});

		rainbowpufflequestTask4.on("pointerup", () => {
			switchTask(this, 4);
		});

		addButtonStates(rainbowpufflequestTask1GoThere, "rainbowpufflequest/task1GoThere");

		rainbowpufflequestTask1GoThere.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_SPA);
		});

		rainbowpufflequestCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});
		// All interactive events end here

		switchTask(this, 1);

		this.sceneManager.sendToTop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
	}
}
