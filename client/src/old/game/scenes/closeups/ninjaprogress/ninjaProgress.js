import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { sendGetNinjaPacket } from '../../../../network/packets/world/waddlePacket.js';
import { SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO_COURTYARD } from '../../sceneNames.js';
import { createBook, openBook, preloadBook, setBookCards } from './ninjaProgressBook.js';
import { toCardList } from '../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js';

const BELTS = ["white", "yellow", "orange", "green", "blue", "red", "purple", "brown", "black"];
const BLACK_BELT = 9;
const NO_BELT_ALPHA = 0.25;

// progressBarClip, 100 frames, scaled 1.28 in the view
const BAR = { x: 507.8, scale: 2.56, fillX: 518, fillY: 467, first: -198.3, end: 4.05, step: 202.35 / 99, textRight: 24.4 };

// frame offsets from the atlas layout
const LAYOUT = {
	bar: { x: -552.6, y: 12.2 },
	barOpen: { x: -553.6, y: 11.9 },
	panel: { x: 173.3, y: -846 },
	scrollTrack: { x: 1206, y: 326 },
	scrollUp: { x: 1202, y: 299 },
	scrollDown: { x: 1201, y: 730 }
};

export class NinjaProgressScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_NINJA_PROGRESS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ninjaprogress",
			paths: ["assets/closeups/ninjaprogress/ninjaprogress.json"]
		});

		preloadBook(this);

		for(const font of ["cpBurbankSmall", "cpBurbankSmallBold"]) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		// ninjaprogressBlocker
		const ninjaprogressBlocker = this.add.zone(0, 0, 1520, 960);
		ninjaprogressBlocker.setOrigin(0, 0);

		// ninjaprogressBackdrop
		const ninjaprogressBackdrop = this.add.image(92, 110, "ninjaprogress", "ninjaprogress/backdrop");
		ninjaprogressBackdrop.setOrigin(0, 0);

		// ninjaprogressView
		const ninjaprogressView = this.add.container(0, 0);
		ninjaprogressView.visible = false;

		// ninjaprogressPanel
		const ninjaprogressPanel = this.add.image(225, 381, "ninjaprogress", "ninjaprogress/progress");
		ninjaprogressPanel.setOrigin(0, 0);

		// ninjaprogressBar
		const ninjaprogressBar = this.add.image(645.6 + LAYOUT.bar.x, 213.8 + LAYOUT.bar.y, "ninjaprogress", "ninjaprogress/bar");
		ninjaprogressBar.setOrigin(0, 0);

		// ninjaprogressCurrentBelt
		const ninjaprogressCurrentBelt = this.add.image(252, 454, "ninjaprogress", "ninjaprogress/belt_white");
		ninjaprogressCurrentBelt.setOrigin(0, 0);
		ninjaprogressCurrentBelt.alpha = NO_BELT_ALPHA;

		// ninjaprogressNextBelt
		const ninjaprogressNextBelt = this.add.image(1138.7, 458, "ninjaprogress", "ninjaprogress/belt_white");
		ninjaprogressNextBelt.setOrigin(0, 0);
		ninjaprogressNextBelt.setScale(0.531);

		// ninjaprogressNextBeltLabel
		const ninjaprogressNextBeltLabel = this.add.image(1149, 410, "ninjaprogress", "ninjaprogress/nextBeltLabel");
		ninjaprogressNextBeltLabel.setOrigin(0, 0);

		// ninjaprogressBarTrack
		const ninjaprogressBarTrack = this.add.image(507, 457, "ninjaprogress", "ninjaprogress/barTrack");
		ninjaprogressBarTrack.setOrigin(0, 0);

		// ninjaprogressBarFill
		const ninjaprogressBarFill = this.add.image(BAR.fillX, BAR.fillY, "ninjaprogress", "ninjaprogress/barFill");
		ninjaprogressBarFill.setOrigin(0, 0);

		// ninjaprogressPercent
		const ninjaprogressPercent = this.add.text(0, 485, "0%", { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#333333" });
		ninjaprogressPercent.setOrigin(1, 0.5);

		// ninjaprogressBarMask
		const ninjaprogressBarMask = this.make.image({ x: BAR.fillX, y: BAR.fillY, key: "ninjaprogress", frame: "ninjaprogress/barFill" }, false);
		ninjaprogressBarMask.setOrigin(0, 0);

		// ninjaprogressBlackBelt
		const ninjaprogressBlackBelt = this.add.image(497, 355, "ninjaprogress", "ninjaprogress/blackBelt");
		ninjaprogressBlackBelt.setOrigin(0, 0);
		ninjaprogressBlackBelt.visible = false;

		// ninjaprogressViewCardsButton
		const ninjaprogressViewCardsButton = this.add.image(340, 668, "ninjaprogress", "ninjaprogress/viewCards");
		ninjaprogressViewCardsButton.setOrigin(0, 0);

		// ninjaprogressAddCardsButton
		const ninjaprogressAddCardsButton = this.add.image(800, 690, "ninjaprogress", "ninjaprogress/addCards");
		ninjaprogressAddCardsButton.setOrigin(0, 0);

		// ninjaprogressTotalCards
		const ninjaprogressTotalCards = this.add.text(587, 729, "", { fontFamily: "cpBurbankSmallBold", fontSize: "48px", color: "#ffffff", stroke: "#000000", strokeThickness: 10 });
		ninjaprogressTotalCards.setOrigin(0.5, 0.5);

		// ninjaprogressEmblemButton
		const ninjaprogressEmblemButton = this.add.zone(646, 226.3, 192, 71.7);
		ninjaprogressEmblemButton.setOrigin(0, 0);

		// ninjaprogressProgressButton
		const ninjaprogressProgressButton = this.add.zone(226, 382, 1070, 192);
		ninjaprogressProgressButton.setOrigin(0, 0);

		ninjaprogressView.add([ninjaprogressPanel, ninjaprogressBar, ninjaprogressCurrentBelt, ninjaprogressNextBelt, ninjaprogressNextBeltLabel, ninjaprogressBarTrack, ninjaprogressBarFill, ninjaprogressPercent, ninjaprogressBlackBelt, ninjaprogressViewCardsButton, ninjaprogressAddCardsButton, ninjaprogressTotalCards, ninjaprogressEmblemButton, ninjaprogressProgressButton]);

		const book = createBook(this, LAYOUT);

		// ninjaprogressAddCards
		const ninjaprogressAddCards = this.add.container(0, 0);
		ninjaprogressAddCards.visible = false;

		// ninjaprogressAddPanel
		const ninjaprogressAddPanel = this.add.image(0, 0, "ninjaprogress", "ninjaprogress/addPanel");
		ninjaprogressAddPanel.setOrigin(0, 0);

		// ninjaprogressLogOutButton
		const ninjaprogressLogOutButton = this.add.image(580, 583, "ninjaprogress", "ninjaprogress/logOut");
		ninjaprogressLogOutButton.setOrigin(0, 0);

		// ninjaprogressAddCloseButton
		const ninjaprogressAddCloseButton = this.add.image(1115, 220, "ninjaprogress", "ninjaprogress/addClose");
		ninjaprogressAddCloseButton.setOrigin(0, 0);

		ninjaprogressAddCards.add([ninjaprogressAddPanel, ninjaprogressLogOutButton, ninjaprogressAddCloseButton]);

		// ninjaprogressCloseButton
		const ninjaprogressCloseButton = this.add.image(1271, 147, "ninjaprogress", "ninjaprogress/close");
		ninjaprogressCloseButton.setOrigin(0, 0);

		// ninjaprogressTorii
		const ninjaprogressTorii = this.add.image(43, 38, "ninjaprogress", "ninjaprogress/torii");
		ninjaprogressTorii.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		ninjaprogressBlocker.setInteractive();
		ninjaprogressViewCardsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ninjaprogressAddCardsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ninjaprogressEmblemButton.setInteractive({ useHandCursor: true });
		ninjaprogressProgressButton.setInteractive({ useHandCursor: true });
		ninjaprogressLogOutButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ninjaprogressAddCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ninjaprogressCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(ninjaprogressViewCardsButton, "ninjaprogress/viewCards");
		addButtonStates(ninjaprogressAddCardsButton, "ninjaprogress/addCards");
		addButtonStates(ninjaprogressLogOutButton, "ninjaprogress/logOut");
		addButtonStates(ninjaprogressAddCloseButton, "ninjaprogress/addClose");
		addButtonStates(ninjaprogressCloseButton, "ninjaprogress/close");

		ninjaprogressCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		ninjaprogressProgressButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
			sendJoinRoomPacket(SCENE_ROOM_DOJO_COURTYARD);
		});

		for(const button of [ninjaprogressViewCardsButton, ninjaprogressEmblemButton]) {
			button.on("pointerup", () => {
				this.showBook();
			});
		}

		ninjaprogressAddCardsButton.on("pointerup", () => {
			ninjaprogressAddCards.visible = true;
		});

		ninjaprogressAddCloseButton.on("pointerup", () => {
			ninjaprogressAddCards.visible = false;
		});

		ninjaprogressLogOutButton.on("pointerup", () => {
			window.location.reload();
		});
		// All interactive events end here

		ninjaprogressBarFill.enableFilters();
		ninjaprogressBarFill.filters.external.addMask(ninjaprogressBarMask);
		ninjaprogressPercent.enableFilters();
		ninjaprogressPercent.filters.external.addMask(ninjaprogressBarMask);

		this.view = ninjaprogressView;
		this.book = book;
		this.currentBelt = ninjaprogressCurrentBelt;
		this.nextBelt = ninjaprogressNextBelt;
		this.nextBeltLabel = ninjaprogressNextBeltLabel;
		this.barTrack = ninjaprogressBarTrack;
		this.barFill = ninjaprogressBarFill;
		this.percent = ninjaprogressPercent;
		this.blackBelt = ninjaprogressBlackBelt;
		this.totalCards = ninjaprogressTotalCards;

		sendGetNinjaPacket();

		this.sceneManager.sendToTop(SCENE_INTERFACE_NINJA_PROGRESS);
	}

	onNinjaData(packet) {
		const cards = toCardList(packet.cards);

		this.totalCards.text = String(cards.length);
		setBookCards(this.book, cards);
		this.setNinjaLevel(packet.rank ?? 0, packet.progress ?? 0);
		this.view.visible = true;
	}

	showBook() {
		this.view.visible = false;
		openBook(this.book, () => {
			this.view.visible = true;
		});
	}

	setNinjaLevel(rank, percent) {
		this.currentBelt.alpha = rank > 0 ? 1 : NO_BELT_ALPHA;
		this.currentBelt.setFrame("ninjaprogress/belt_" + BELTS[Math.max(rank, 1) - 1]);
		this.nextBelt.setFrame("ninjaprogress/belt_" + BELTS[Math.min(rank, BLACK_BELT - 1)]);
		this.setProgress(percent);

		if(rank < BLACK_BELT) {
			return;
		}

		for(const clip of [this.barTrack, this.barFill, this.percent, this.nextBelt, this.nextBeltLabel]) {
			clip.visible = false;
		}

		this.blackBelt.visible = true;
	}

	// progressBarClip.gotoAndStop(percent), frame 0 stays on 1
	setProgress(percent) {
		const local = BAR.first + BAR.step * (Math.max(percent, 1) - 1);
		this.barFill.x = BAR.fillX + (local - BAR.end) * BAR.scale;
		this.percent.text = `${percent}%`;
		this.percent.x = BAR.x + (BAR.textRight + local - BAR.first) * BAR.scale;
	}
}
