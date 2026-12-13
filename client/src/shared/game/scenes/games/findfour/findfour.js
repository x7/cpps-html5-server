import { BaseScene } from '../../baseScene.js';
import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';

const ASSET_PATH = "/shared/assets/games/findfour";
const ATLAS = "findfour";
const FONT = "cpCCFaceFront";
const WIDTH = 7;
const HEIGHT = 6;
const SPACE = 48.6;
const FRAME_MS = 1000 / 24;
const OVER_DELAY = 1500;
const SPIN_FRAMES = 20;

// coin y per frame of the original coindrop clip, frame 1 is above the board
const DROP_Y = [-40, 0, 48, 98, 146, 194, 242];

const ROW_EMPTY = 0;
const ROW_WAIT = 4;
const ROW_TURN = 14;
const NAME_COLORS = { [ROW_WAIT]: "#d5f1ff", [ROW_TURN]: "#ffffff" };

export class FindFourScene extends BaseScene {
	constructor(key) {
		super(key);
	}

	init(data = {}) {
		super.init(data);
		this.room = data.room;
		this.table = data.table;
		this.seat = data.seat;
		this.names = data.names ?? ["", ""];
		this.board = data.board ?? [];
		this.turn = data.turn ?? 0;
		this.started = data.started ?? false;
		this.over = false;
		this.closed = false;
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
			name: FONT,
			paths: [`/shared/assets/fonts/${FONT}.ttf`]
		});

		this.load.audio("findfour_drop", `${ASSET_PATH}/findfour_drop.mp3`);
		this.load.audio("findfour_gromb", `${ASSET_PATH}/findfour_gromb.mp3`);
		this.load.audio("findfour_win", `${ASSET_PATH}/findfour_win.wav`);
	}

	createContent() {
		this.createAnimations();

		// fourBackground
		const fourBackground = this.add.image(0, 0, ATLAS, "background");

		// fourPlayer0
		const fourPlayer0 = this.add.image(0, 0, ATLAS, "player0:0");

		// fourSpinner0
		const fourSpinner0 = this.add.sprite(78.9, 436, ATLAS, "spinner:0");
		fourSpinner0.play("findfour_spin");

		// fourName0
		const fourName0 = this.add.text(122.8, 415, "", { fontFamily: FONT, fontSize: "32px", color: "#ffffff" });

		// fourPlayer1
		const fourPlayer1 = this.add.image(0, 0, ATLAS, "player1:0");

		// fourSpinner1
		const fourSpinner1 = this.add.sprite(78.9, 496, ATLAS, "spinner:0");
		fourSpinner1.play("findfour_spin");

		// fourName1
		const fourName1 = this.add.text(122.8, 475, "", { fontFamily: FONT, fontSize: "32px", color: "#ffffff" });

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
		fourCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		for(let idx = 0; idx < WIDTH; idx++) {
			const column = this.add.zone(idx * SPACE - 23, -54, 46, 320).setOrigin(0, 0);
			column.setInteractive({ useHandCursor: true });
			fourGame.add(column);
			this.columns.push(column);
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		fourCloseButton.on("pointerover", () => {
			fourCloseButton.setFrame("close/over");
		});

		fourCloseButton.on("pointerout", () => {
			fourCloseButton.setFrame("close/up");
		});

		fourCloseButton.on("pointerdown", () => {
			fourCloseButton.setFrame("close/down");
		});

		fourCloseButton.on("pointerup", () => {
			fourCloseButton.setFrame("close/up");
			this.clickClose();
		});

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

	createAnimations() {
		if(this.anims.exists("findfour_spin")) {
			return;
		}

		this.anims.create({
			key: "findfour_spin",
			frames: this.anims.generateFrameNames(ATLAS, { prefix: "spinner:", start: 0, end: SPIN_FRAMES - 1 }),
			frameRate: 24,
			repeat: -1
		});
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

	isMyTurn() {
		return this.started && !this.over && this.seat === this.turn;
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
		this.turn = turn;
		this.setRow(0, turn === 0 ? ROW_TURN : ROW_WAIT);
		this.setRow(1, turn === 1 ? ROW_TURN : ROW_WAIT);
		this.hover.visible = this.hover.visible && this.isMyTurn();
		if(this.seat >= 0) {
			this.hover.setFrame(`coin${this.seat + 1}`);
		}
	}

	setRow(seat, frame) {
		const row = this.rows[seat];
		const name = this.names[seat];
		const shown = name !== "" ? frame : ROW_EMPTY;
		row.art.setFrame(`${row.prefix}:${shown}`);
		row.name.visible = shown !== ROW_EMPTY;
		row.spinner.visible = shown === ROW_EMPTY;
		row.name.setText(name.toUpperCase());
		row.name.setColor(NAME_COLORS[shown] ?? "#ffffff");
	}

	updateRows() {
		this.setRow(0, ROW_WAIT);
		this.setRow(1, ROW_WAIT);
	}

	receiveUpdate(packet) {
		this.names[packet.seat] = packet.name;
		this.updateRows();
	}

	receiveStart() {
		this.started = true;
		this.setTurn(0);
	}

	receiveMove(packet) {
		this.dropCoin(packet.seat + 1, packet.x, packet.y);
	}

	receiveOver(packet) {
		this.over = true;
		this.hover.visible = false;
		if(!packet.draw) {
			this.sound.play("findfour_win", { volume: 0.5 });
		}

		this.time.delayedCall(OVER_DELAY, () => this.close(false));
	}

	receiveClose(packet) {
		this.over = true;
		this.showQuitMessage(`${packet.name} has left the game.`);
		this.close(false);
	}

	clickClose() {
		if(!this.started || this.over || this.seat < 0) {
			this.close(!this.over);
			return;
		}

		this.askQuit(() => this.close(true));
	}

	close(sendLeave) {
		if(this.closed) {
			return;
		}

		this.closed = true;
		this.leaveTable(sendLeave);
		this.sceneManager.stop(this.scene.key);
	}
}
