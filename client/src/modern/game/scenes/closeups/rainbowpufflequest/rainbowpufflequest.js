import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import questData from "../../../gamedata/closeups/rainbowPuffleQuest.json";
import { SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST } from "../../sceneNames";
import { addNotePiece, addNoteTimer, addNoteZone, collectBonus, collectCoins, collectItem, goToCannon, goToTask, openQuest, switchTask } from "./rainbowpufflequestHelper";

const QUEST_SOUNDS = ["rainbowpufflequest_openUI", "rainbowpufflequest_switchTask", "rainbowpufflequest_checkmark"];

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

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "CatseyeCyrillicBold",
			paths: ["assets/fonts/CatseyeCyrillicBold.ttf"]
		});

		for(const name of QUEST_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: name,
				paths: ["assets/closeups/rainbowpufflequest/" + name + ".mp3"]
			});
		}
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
		const rainbowpufflequestTask4GoThere = addNotePiece(this, rainbowpufflequestTask4Note, "task4GoThere");
		const rainbowpufflequestTask4CoinsZone = addNoteZone(this, rainbowpufflequestTask4Note, questData.coinButtons[4]);
		const rainbowpufflequestTask4ItemZone = addNoteZone(this, rainbowpufflequestTask4Note, questData.itemButtons[4]);
		const rainbowpufflequestTask4Timer = addNoteTimer(this, rainbowpufflequestTask4Note, 4);
		rainbowpufflequestTask4Check.setData("task", 4);
		rainbowpufflequestNotes.add(rainbowpufflequestTask4Note);

		// rainbowpufflequestTask3Note
		const rainbowpufflequestTask3Note = this.add.container(0, 0);
		const rainbowpufflequestTask3 = addNotePiece(this, rainbowpufflequestTask3Note, "task3NotReady");
		const rainbowpufflequestTask3Check = addNotePiece(this, rainbowpufflequestTask3Note, "task3CheckNotComplete");
		const rainbowpufflequestTask3Coins = addNotePiece(this, rainbowpufflequestTask3Note, "task3CoinsUnavailable");
		const rainbowpufflequestTask3Item = addNotePiece(this, rainbowpufflequestTask3Note, "task3ItemUnavailable");
		const rainbowpufflequestTask3GoThere = addNotePiece(this, rainbowpufflequestTask3Note, "task3GoThere");
		const rainbowpufflequestTask3CoinsZone = addNoteZone(this, rainbowpufflequestTask3Note, questData.coinButtons[3]);
		const rainbowpufflequestTask3ItemZone = addNoteZone(this, rainbowpufflequestTask3Note, questData.itemButtons[3]);
		const rainbowpufflequestTask3Timer = addNoteTimer(this, rainbowpufflequestTask3Note, 3);
		rainbowpufflequestTask3Check.setData("task", 3);
		rainbowpufflequestNotes.add(rainbowpufflequestTask3Note);

		// rainbowpufflequestTask2Note
		const rainbowpufflequestTask2Note = this.add.container(0, 0);
		const rainbowpufflequestTask2 = addNotePiece(this, rainbowpufflequestTask2Note, "task2NotReady");
		const rainbowpufflequestTask2Check = addNotePiece(this, rainbowpufflequestTask2Note, "task2CheckNotComplete");
		const rainbowpufflequestTask2Coins = addNotePiece(this, rainbowpufflequestTask2Note, "task2CoinsUnavailable");
		const rainbowpufflequestTask2Item = addNotePiece(this, rainbowpufflequestTask2Note, "task2ItemUnavailable");
		const rainbowpufflequestTask2GoThere = addNotePiece(this, rainbowpufflequestTask2Note, "task2GoThere");
		const rainbowpufflequestTask2CoinsZone = addNoteZone(this, rainbowpufflequestTask2Note, questData.coinButtons[2]);
		const rainbowpufflequestTask2ItemZone = addNoteZone(this, rainbowpufflequestTask2Note, questData.itemButtons[2]);
		const rainbowpufflequestTask2Timer = addNoteTimer(this, rainbowpufflequestTask2Note, 2);
		rainbowpufflequestTask2Check.setData("task", 2);
		rainbowpufflequestNotes.add(rainbowpufflequestTask2Note);

		// rainbowpufflequestTask1Note
		const rainbowpufflequestTask1Note = this.add.container(0, 0);
		const rainbowpufflequestTask1 = addNotePiece(this, rainbowpufflequestTask1Note, "task1Ready");
		const rainbowpufflequestTask1Check = addNotePiece(this, rainbowpufflequestTask1Note, "task1CheckNotComplete");
		const rainbowpufflequestTask1Coins = addNotePiece(this, rainbowpufflequestTask1Note, "task1CoinsUnavailable");
		const rainbowpufflequestTask1Item = addNotePiece(this, rainbowpufflequestTask1Note, "task1ItemUnavailable");
		const rainbowpufflequestTask1GoThere = addNotePiece(this, rainbowpufflequestTask1Note, "task1GoThere");
		const rainbowpufflequestTask1CoinsZone = addNoteZone(this, rainbowpufflequestTask1Note, questData.coinButtons[1]);
		const rainbowpufflequestTask1ItemZone = addNoteZone(this, rainbowpufflequestTask1Note, questData.itemButtons[1]);
		const rainbowpufflequestTask1Timer = addNoteTimer(this, rainbowpufflequestTask1Note, 1);
		rainbowpufflequestTask1Check.setData("task", 1);
		rainbowpufflequestNotes.add(rainbowpufflequestTask1Note);

		this.taskNotesGroup = rainbowpufflequestNotes;
		this.taskNotes = [
			{ container: rainbowpufflequestTask1Note, note: rainbowpufflequestTask1, check: rainbowpufflequestTask1Check, coins: rainbowpufflequestTask1Coins, item: rainbowpufflequestTask1Item, goThere: rainbowpufflequestTask1GoThere, coinsZone: rainbowpufflequestTask1CoinsZone, itemZone: rainbowpufflequestTask1ItemZone, timer: rainbowpufflequestTask1Timer },
			{ container: rainbowpufflequestTask2Note, note: rainbowpufflequestTask2, check: rainbowpufflequestTask2Check, coins: rainbowpufflequestTask2Coins, item: rainbowpufflequestTask2Item, goThere: rainbowpufflequestTask2GoThere, coinsZone: rainbowpufflequestTask2CoinsZone, itemZone: rainbowpufflequestTask2ItemZone, timer: rainbowpufflequestTask2Timer },
			{ container: rainbowpufflequestTask3Note, note: rainbowpufflequestTask3, check: rainbowpufflequestTask3Check, coins: rainbowpufflequestTask3Coins, item: rainbowpufflequestTask3Item, goThere: rainbowpufflequestTask3GoThere, coinsZone: rainbowpufflequestTask3CoinsZone, itemZone: rainbowpufflequestTask3ItemZone, timer: rainbowpufflequestTask3Timer },
			{ container: rainbowpufflequestTask4Note, note: rainbowpufflequestTask4, check: rainbowpufflequestTask4Check, coins: rainbowpufflequestTask4Coins, item: rainbowpufflequestTask4Item, goThere: rainbowpufflequestTask4GoThere, coinsZone: rainbowpufflequestTask4CoinsZone, itemZone: rainbowpufflequestTask4ItemZone, timer: rainbowpufflequestTask4Timer }
		];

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

		// rainbowpufflequestBonusButton
		const bonusButton = questData.bonusButton;
		const rainbowpufflequestBonusButton = this.add.zone(bonusButton.x, bonusButton.y, bonusButton.width, bonusButton.height);
		rainbowpufflequestBonusButton.setOrigin(0, 0);

		// rainbowpufflequestRainbowButton
		const rainbowButton = questData.rainbowButton;
		const rainbowpufflequestRainbowButton = this.add.zone(rainbowButton.x, rainbowButton.y, rainbowButton.width, rainbowButton.height);
		rainbowpufflequestRainbowButton.setOrigin(0, 0);

		// rainbowpufflequestCloseButton
		const rainbowpufflequestCloseButton = this.add.image(0, 0, "rainbowpufflequest", "rainbowpufflequest/close");
		rainbowpufflequestCloseButton.setOrigin(0, 0);

		this.bonusPanel = rainbowpufflequestBonusPanel;
		this.rainbowPanel = rainbowpufflequestRainbowPanel;
		this.bonusLight = rainbowpufflequestBonusLight;
		this.rainbowLight = rainbowpufflequestRainbowLight;
		this.bonusButton = rainbowpufflequestBonusButton;
		this.rainbowButton = rainbowpufflequestRainbowButton;

		// Setting all interactives sprites starts here
		rainbowpufflequestBackground.setInteractive();
		rainbowpufflequestTask1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask1GoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask1CoinsZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask1ItemZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask2GoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask2CoinsZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask2ItemZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask3GoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask3CoinsZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask3ItemZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask4GoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowpufflequestTask4CoinsZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestTask4ItemZone.setInteractive({ useHandCursor: true });
		rainbowpufflequestBonusButton.setInteractive({ useHandCursor: true });
		rainbowpufflequestRainbowButton.setInteractive({ useHandCursor: true });
		rainbowpufflequestCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		rainbowpufflequestTask1.on("pointerup", () => {
			switchTask(this, 1, true);
		});

		addButtonStates(rainbowpufflequestTask1GoThere, "rainbowpufflequest/task1GoThere");

		rainbowpufflequestTask1GoThere.on("pointerup", () => {
			goToTask(this, 1);
		});

		rainbowpufflequestTask1CoinsZone.on("pointerup", () => {
			collectCoins(this, 1);
		});

		rainbowpufflequestTask1ItemZone.on("pointerup", () => {
			collectItem(this, 1);
		});

		rainbowpufflequestTask2.on("pointerup", () => {
			switchTask(this, 2, true);
		});

		addButtonStates(rainbowpufflequestTask2GoThere, "rainbowpufflequest/task2GoThere");

		rainbowpufflequestTask2GoThere.on("pointerup", () => {
			goToTask(this, 2);
		});

		rainbowpufflequestTask2CoinsZone.on("pointerup", () => {
			collectCoins(this, 2);
		});

		rainbowpufflequestTask2ItemZone.on("pointerup", () => {
			collectItem(this, 2);
		});

		rainbowpufflequestTask3.on("pointerup", () => {
			switchTask(this, 3, true);
		});

		addButtonStates(rainbowpufflequestTask3GoThere, "rainbowpufflequest/task3GoThere");

		rainbowpufflequestTask3GoThere.on("pointerup", () => {
			goToTask(this, 3);
		});

		rainbowpufflequestTask3CoinsZone.on("pointerup", () => {
			collectCoins(this, 3);
		});

		rainbowpufflequestTask3ItemZone.on("pointerup", () => {
			collectItem(this, 3);
		});

		rainbowpufflequestTask4.on("pointerup", () => {
			switchTask(this, 4, true);
		});

		addButtonStates(rainbowpufflequestTask4GoThere, "rainbowpufflequest/task4GoThere");

		rainbowpufflequestTask4GoThere.on("pointerup", () => {
			goToTask(this, 4);
		});

		rainbowpufflequestTask4CoinsZone.on("pointerup", () => {
			collectCoins(this, 4);
		});

		rainbowpufflequestTask4ItemZone.on("pointerup", () => {
			collectItem(this, 4);
		});

		rainbowpufflequestBonusButton.on("pointerup", () => {
			collectBonus(this);
		});

		rainbowpufflequestRainbowButton.on("pointerup", () => {
			goToCannon(this);
		});

		rainbowpufflequestCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});
		// All interactive events end here

		openQuest(this);

		this.sceneManager.sendToTop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
	}
}
