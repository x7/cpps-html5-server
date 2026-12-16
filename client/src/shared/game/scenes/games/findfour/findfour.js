import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { TableGameScene } from '../tables/tableGame.js';
import { bindCloseButton, createSpinAnimation, ROW_TURN, ROW_WAIT, setTurn, TABLE_FONT, updateRows } from '../tables/tableGameHelper.js';
import { ATLAS, clickColumn, COLUMN_SPACE, COLUMNS, FIND_FOUR_EVENTS, setupBoard, showHover } from './findfourHelper.js';

const ASSET_PATH = "/shared/assets/games/findfour";

export class FindFourScene extends TableGameScene {
	constructor(key) {
		super(key);
		this.tableEvents = FIND_FOUR_EVENTS;
		this.nameColors = { [ROW_WAIT]: "#d5f1ff", [ROW_TURN]: "#ffffff" };
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: ATLAS,
			paths: [`${ASSET_PATH}/findfour.json`]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: TABLE_FONT,
			paths: [`/shared/assets/fonts/${TABLE_FONT}.ttf`]
		});

		this.load.audio("findfour_drop", `${ASSET_PATH}/findfour_drop.mp3`);
		this.load.audio("findfour_gromb", `${ASSET_PATH}/findfour_gromb.mp3`);
		this.load.audio("findfour_win", `${ASSET_PATH}/findfour_win.wav`);
	}

	createContent() {
		const spin = createSpinAnimation(this, ATLAS);

		// fourBackground
		const fourBackground = this.add.image(0, 0, ATLAS, "background");

		// fourPlayer0
		const fourPlayer0 = this.add.image(0, 0, ATLAS, "player0:0");

		// fourSpinner0
		const fourSpinner0 = this.add.sprite(78.9, 436, ATLAS, "spinner:0");
		fourSpinner0.play(spin);

		// fourName0
		const fourName0 = this.add.text(122.8, 415, "", { fontFamily: TABLE_FONT, fontSize: "32px", color: "#ffffff" });

		// fourPlayer1
		const fourPlayer1 = this.add.image(0, 0, ATLAS, "player1:0");

		// fourSpinner1
		const fourSpinner1 = this.add.sprite(78.9, 496, ATLAS, "spinner:0");
		fourSpinner1.play(spin);

		// fourName1
		const fourName1 = this.add.text(122.8, 475, "", { fontFamily: TABLE_FONT, fontSize: "32px", color: "#ffffff" });

		// fourGame
		const fourGame = this.add.container(58, 98);

		// fourBack
		const fourBack = this.add.image(0, 0, ATLAS, "back");

		// fourCoins
		const fourCoins = this.add.container(0, 0);

		// fourFront
		const fourFront = this.add.image(0, 0, ATLAS, "front");

		// fourHover
		const fourHover = this.add.image(0, -40, ATLAS, "coin1");
		fourHover.visible = false;

		fourGame.add([fourBack, fourCoins, fourFront, fourHover]);

		// fourCloseButton
		const fourCloseButton = this.add.image(384.1, 21, ATLAS, "close/up");

		// fourWidget
		const fourWidget = this.add.container(528, 74);
		fourWidget.add([fourBackground, fourPlayer0, fourSpinner0, fourName0, fourPlayer1, fourSpinner1, fourName1, fourGame, fourCloseButton]);

		// Setting global instances starts here
		this.rows = [
			{ art: fourPlayer0, spinner: fourSpinner0, name: fourName0, prefix: "player0" },
			{ art: fourPlayer1, spinner: fourSpinner1, name: fourName1, prefix: "player1" }
		];
		this.coins = fourCoins;
		this.hover = fourHover;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		fourBackground.setInteractive({ pixelPerfect: true });
		bindCloseButton(this, fourCloseButton);
		const columns = [];
		for(let x = 0; x < COLUMNS; x++) {
			const column = this.add.zone(x * COLUMN_SPACE - 23, -54, 46, 320).setOrigin(0, 0);
			column.setInteractive({ useHandCursor: true });
			fourGame.add(column);
			columns.push(column);
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		columns.forEach((column, x) => {
			column.on("pointerover", () => {
				showHover(this, x);
			});

			column.on("pointerout", () => {
				fourHover.visible = false;
			});

			column.on("pointerup", () => {
				clickColumn(this, x);
			});
		});

		addWidgetDrag(this, fourWidget, fourBackground);
		// All interactive events end here

		setupBoard(this);
		updateRows(this);
		if(this.started) {
			setTurn(this, this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}
}
