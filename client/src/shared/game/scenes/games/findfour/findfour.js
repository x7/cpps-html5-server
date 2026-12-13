import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { FRAME_MS, ROW_TURN, ROW_WAIT, TABLE_FONT, TableGameScene } from '../tables/tableGame.js';

const ASSET_PATH = "/shared/assets/games/findfour";
const ATLAS = "findfour";
const WIDTH = 7;
const HEIGHT = 6;
const SPACE = 48.6;

// coin y per frame of the original coindrop clip, frame 1 is above the board
const DROP_Y = [-40, 0, 48, 98, 146, 194, 242];

export class FindFourScene extends TableGameScene {
	constructor(key) {
		super(key);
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
		const spin = this.createSpinAnimation(ATLAS);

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
		this.columns = [];
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		fourBackground.setInteractive({ pixelPerfect: true });
		this.bindCloseButton(fourCloseButton);
		for(let idx = 0; idx < WIDTH; idx++) {
			const column = this.add.zone(idx * SPACE - 23, -54, 46, 320).setOrigin(0, 0);
			column.setInteractive({ useHandCursor: true });
			fourGame.add(column);
			this.columns.push(column);
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		this.columns.forEach((column, idx) => {
			column.on("pointerover", () => {
				this.hover.x = idx * SPACE;
				this.hover.visible = this.isMyTurn();
			});

			column.on("pointerout", () => {
				this.hover.visible = false;
			});

			column.on("pointerup", () => {
				this.clickColumn(idx);
			});
		});

		addWidgetDrag(this, fourWidget, fourBackground);
		// All interactive events end here

		this.setupBoard();
		this.updateRows();
		if(this.started) {
			this.setTurn(this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}

	setupBoard() {
		for(let x = 0; x < WIDTH; x++) {
			for(let y = 0; y < HEIGHT; y++) {
				this.addCoin(this.board[x * HEIGHT + y], x, y);
			}
		}
	}

	addCoin(player, x, y) {
		if(!player) {
			return null;
		}

		this.board[x * HEIGHT + y] = player;
		const coin = this.add.image(x * SPACE, DROP_Y[y + 1], ATLAS, `coin${player}`);
		this.coins.add(coin);

		return coin;
	}

	dropCoin(player, x, y) {
		const coin = this.addCoin(player, x, y);
		let frame = 0;
		coin.y = DROP_Y[0];
		this.time.addEvent({
			delay: FRAME_MS,
			repeat: y,
			callback: () => {
				frame++;
				coin.y = DROP_Y[frame];
				if(frame === y + 1) {
					this.sound.play("findfour_drop", { volume: 0.5 });
					this.setTurn(2 - player);
				}
			}
		});
	}

	isColumnFull(x) {
		return this.board[x * HEIGHT] > 0;
	}

	clickColumn(x) {
		if(!this.isMyTurn()) {
			return;
		}

		if(this.isColumnFull(x)) {
			this.sound.play("findfour_gromb", { volume: 0.5 });
			return;
		}

		this.sendMove(x);
	}

	setTurn(turn) {
		super.setTurn(turn);
		this.hover.visible = this.hover.visible && this.isMyTurn();
		if(this.seat >= 0) {
			this.hover.setFrame(`coin${this.seat + 1}`);
		}
	}

	receiveMove(packet) {
		this.dropCoin(packet.seat + 1, packet.x, packet.y);
	}

	onGameOver(packet) {
		this.hover.visible = false;
		if(!packet.draw) {
			this.sound.play("findfour_win", { volume: 0.5 });
		}

		this.closeLater();
	}
}
