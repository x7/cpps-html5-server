import { BaseScene } from '../../baseScene.js';

export const TABLE_FONT = "cpCCFaceFront";
export const FRAME_MS = 1000 / 24;
export const ROW_EMPTY = 0;
export const ROW_WAIT = 4;
export const ROW_TURN = 14;

const OVER_DELAY = 1500;
const SPIN_FRAMES = 20;

// widget flow shared by every table game: seats, turns, quitting
export class TableGameScene extends BaseScene {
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

	createSpinAnimation(atlas) {
		const key = `${atlas}_spin`;
		if(!this.anims.exists(key)) {
			this.anims.create({
				key: key,
				frames: this.anims.generateFrameNames(atlas, { prefix: "spinner:", start: 0, end: SPIN_FRAMES - 1 }),
				frameRate: 24,
				repeat: -1
			});
		}

		return key;
	}

	bindCloseButton(button) {
		button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		button.on("pointerover", () => {
			button.setFrame("close/over");
		});

		button.on("pointerout", () => {
			button.setFrame("close/up");
		});

		button.on("pointerdown", () => {
			button.setFrame("close/down");
		});

		button.on("pointerup", () => {
			button.setFrame("close/up");
			this.clickClose();
		});
	}

	isMyTurn() {
		return this.started && !this.over && this.seat === this.turn;
	}

	setTurn(turn) {
		this.turn = turn;
		this.setRow(0, turn === 0 ? ROW_TURN : ROW_WAIT);
		this.setRow(1, turn === 1 ? ROW_TURN : ROW_WAIT);
	}

	setRow(seat, frame) {
		const row = this.rows[seat];
		const name = this.names[seat];
		const shown = name !== "" ? frame : ROW_EMPTY;
		row.art.setFrame(`${row.prefix}:${shown}`);
		row.name.visible = shown !== ROW_EMPTY;
		row.spinner.visible = shown === ROW_EMPTY;
		row.name.setText(name.toUpperCase());
		row.name.setColor(this.nameColors[shown] ?? "#ffffff");
		this.updateRow(seat, shown);
	}

	// extra row bits per game
	updateRow(seat, shown) {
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

	receiveOver(packet) {
		this.over = true;
		this.onGameOver(packet);
	}

	closeLater() {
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
