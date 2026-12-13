import { BaseScene } from '../../baseScene.js';

export const TABLE_FONT = "cpCCFaceFront";
export const FRAME_MS = 1000 / 24;
export const ROW_EMPTY = 0;
export const ROW_WAIT = 4;
export const ROW_TURN = 14;

const SPIN_FRAMES = 20;

// widget flow shared by every table game: seats, turns, quitting
export class TableGameScene extends BaseScene {
	constructor(key) {
		super(key);
		this.overDelay = 1500;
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

	createClip(atlas, key, prefix, start, end, repeat) {
		if(this.anims.exists(key)) {
			return;
		}

		this.anims.create({
			key: key,
			frames: this.anims.generateFrameNames(atlas, { prefix: prefix, start: start, end: end }),
			frameRate: 24,
			repeat: repeat
		});
	}

	bindButton(button, prefix, onClick) {
		button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		button.on("pointerover", () => {
			button.setFrame(`${prefix}/over`);
		});

		button.on("pointerout", () => {
			button.setFrame(`${prefix}/up`);
		});

		button.on("pointerdown", () => {
			button.setFrame(`${prefix}/down`);
		});

		button.on("pointerup", () => {
			button.setFrame(`${prefix}/up`);
			onClick();
		});
	}

	bindCloseButton(button) {
		this.bindButton(button, "close", () => this.clickClose());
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
		if(row.art != null) {
			row.art.setFrame(`${row.prefix}:${shown}`);
		}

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
		this.time.delayedCall(this.overDelay, () => this.close(false));
	}

	receiveClose(packet) {
		this.over = true;
		this.showQuitMessage(this.quitText(packet.name));
		this.close(false);
	}

	quitText(name) {
		return `${name} has left the game.`;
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
